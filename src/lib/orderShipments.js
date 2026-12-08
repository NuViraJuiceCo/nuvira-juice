import catalog from './merch-products.json' with { type: 'json' };

const normalize = value => String(value || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const products = catalog.map(product => ({
  product,
  names: [normalize(product.name), normalize(product.handle).replace(/^nuvira /, '')],
}));
const variants = new Map();
for (const product of catalog) {
  for (const variant of product.variants) {
    for (const key of [variant.sku, variant.id]) variants.set(key, { product, variant });
  }
}

function shipmentItem(item, declared) {
  const ids = [item.sku, item.product_id, item.variant_id, item.shopify_variant_id];
  const match = ids.map(id => variants.get(String(id || '').replace(/^printify:|^gid:\/\/shopify\/ProductVariant\//, ''))).find(Boolean);
  const name = normalize(item.title || item.name).replace(/^nuvira /, '');
  const product = match?.product || products.find(({ names }) => names.some(alias => name === alias || name.startsWith(alias + ' ')))?.product;
  if (!product && !declared && !String(item.product_id).startsWith('printify:')) return null;
  const options = item.variant_title || [item.color, item.size].filter(Boolean).join(' / ');
  // Imported orders may use size/color, color/size, or omit a single-valued option.
  const selection = normalize(options);
  const matches = product?.variants.filter(v => selection && [
    v.color + ' / ' + v.size, v.size + ' / ' + v.color, v.color, v.size,
  ].some(value => normalize(value) === selection)) || [];
  const variant = match?.variant || (matches.length && matches.every(v => v.image === matches[0].image) ? matches[0] : null);
  return { ...item, title: product?.name || item.title || item.name || 'Merchandise', quantity: item.quantity ?? 1,
    options, photo: variant?.image || item.image_url || product?.image,
    price: item.unitCents != null ? item.unitCents / 100 : item.price };
}

export function orderShipments(order = {}, hub = {}) {
  const declared = order.shipped_goods?.items || [];
  const merch = declared.map(item => shipmentItem(item, true));
  const local = [];
  for (const item of order.items?.length ? order.items : hub.line_items || order.line_items || []) {
    const line = shipmentItem(item, false);
    if (!line) local.push(item);
    else if (!declared.length) merch.push(line);
  }
  const onlyMerch = merch.length > 0 && local.length === 0;
  const whole = [order.payment_status, order.financial_status, order.status, hub.status].map(normalize);
  const supplier = normalize(order.shipped_goods?.shipment_status || order.shipped_goods?.fulfillment_status ||
    (onlyMerch && (order.fulfillment_status || hub.fulfillment_status)));
  let label = 'Order received';
  if (whole.includes('refunded')) label = 'Refunded';
  else if (whole.some(s => ['cancelled', 'canceled', 'voided'].includes(s))) label = 'Cancelled';
  else if (whole.includes('failed')) label = 'Payment failed';
  else if (supplier === 'delivered') label = 'Delivered';
  else if (['shipped', 'fulfilled', 'in transit'].includes(supplier)) label = 'Shipped';
  else if (['partial', 'partially fulfilled'].includes(supplier)) label = 'Partially shipped';
  else if (['in production', 'producing'].includes(supplier)) label = 'In production';
  const localTotesOnly = local.length > 0 && local.every(item =>
    ['nuvira tote', 'large nuvira tote bag', 'nuvira tote bag'].includes(normalize(item.title || item.name)));
  return { local, localTotesOnly, merch, onlyMerch, label, closed: ['Delivered', 'Refunded', 'Cancelled', 'Payment failed'].includes(label) };
}

export function isCustomerOrderClosed(order) {
  const shipment = orderShipments(order);
  const localClosed = ['delivered', 'picked_up', 'cancelled', 'refunded', 'failed'].includes(order.status);
  if (shipment.onlyMerch) return shipment.closed;
  return localClosed && (!shipment.merch.length || shipment.closed);
}
