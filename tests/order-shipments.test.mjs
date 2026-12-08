import test from 'node:test';
import assert from 'node:assert/strict';
import { orderShipments, isCustomerOrderClosed } from '../src/lib/orderShipments.js';

test('imported merchandise uses product photos and shipping status', () => {
  const items = [{ title: 'NuVira Two-Tone Cap', size: 'Natural / Army / One size', quantity: 2 }, { title: 'NuVira Daily Tumbler — 20 oz' }];
  const order = { items, status: 'scheduled_for_juicing', fulfillment_status: 'unfulfilled' };
  const shipment = orderShipments(order);
  assert.ok(shipment.onlyMerch && shipment.merch.every(item => item.photo));
  assert.equal(shipment.label, 'Order received');
  assert.equal(orderShipments({ ...order, status: 'delivered', fulfillment_status: 'fulfilled' }).label, 'Shipped');
  assert.equal(orderShipments({}, { line_items: items, fulfillment_status: 'delivered' }).label, 'Delivered');
  assert.ok(isCustomerOrderClosed({ ...order, payment_status: 'refunded' }));
});

test('mixed shipments progress independently from local juice and the stocked tote', () => {
  const items = [{ title: 'AURA' }, { title: 'NuVira Tote' }];
  const order = { status: 'delivered', items, shipped_goods: { items: [{ title: 'Logo Tee', unitCents: 3400, quantity: 1 }] } };
  const shipment = orderShipments(order);
  assert.deepEqual(shipment.local, items);
  assert.equal(shipment.merch[0].price, 34);
  assert.equal(shipment.label, 'Order received');
  assert.equal(isCustomerOrderClosed(order), false);
  assert.equal(isCustomerOrderClosed({ ...order, shipped_goods: { ...order.shipped_goods, shipment_status: 'delivered' } }), true);
  assert.equal(isCustomerOrderClosed({ items, status: 'delivered' }), true);
});

test('imported size-first variants use the purchased color photo', async () => {
  const { default: catalog } = await import('../src/lib/merch-products.json', { with: { type: 'json' } });
  const product = catalog.find(p => p.name === 'Micro-Rib Baby Tee');
  const natural = product.variants.find(v => v.size === 'S' && v.color === 'Solid Natural Blend');
  const shipment = orderShipments({items: [{title: product.name, size: 'S / Solid Natural Blend'}]});
  assert.equal(shipment.merch[0].photo, natural.image);
});

test('a locally stocked tote has neutral pickup and delivery wording', async () => {
  const { getCustomerOrderJourney } = await import('../src/lib/customer-order-journey.js');
  const order = {items: [{title: 'Large NuVira Tote Bag'}], shipped_goods: {items: [{title: 'Logo Tee'}]}};
  const { localTotesOnly } = orderShipments(order);
  assert.ok(localTotesOnly);
  for (const fulfillmentType of ['pickup', 'delivery']) {
    const journey = getCustomerOrderJourney({status:'pending', fulfillmentType, localTotesOnly});
    assert.doesNotMatch(JSON.stringify([journey.statusLabel, journey.statusDescription, ...journey.stages.map(s => s.label + s.description)]), /juice|fresh|bottl|pressing/i);
  }
});
