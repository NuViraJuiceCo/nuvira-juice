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
