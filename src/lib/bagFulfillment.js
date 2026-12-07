export const isPrintifyLine = item => String(item?.product_id || '').startsWith('printify:');
export const goodsRequestItems = items => items.filter(isPrintifyLine).map(({product_id, quantity}) => ({product_id, quantity}));
