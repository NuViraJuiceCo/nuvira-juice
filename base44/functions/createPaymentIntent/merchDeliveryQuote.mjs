// Shopify calculates a draft in memory. Neither operation saves an order.
const moneyFields = 'presentmentMoney { amount currencyCode }';
const calculate = `mutation Calculate($input: DraftOrderInput!) {
  draftOrderCalculate(input:$input) { userErrors { message } calculatedDraftOrder {
    availableShippingRates { handle title price { amount currencyCode } }
    subtotalPriceSet { ${moneyFields} } totalShippingPriceSet { ${moneyFields} }
    totalTaxSet { ${moneyFields} } totalPriceSet { ${moneyFields} }
    taxesIncluded
  } }
}`;
function cents(money) {
  if (money?.currencyCode !== 'USD' || !/^\d+(\.\d{1,2})?$/.test(String(money.amount))) throw Error('Unexpected currency or amount');
  return Math.round(Number(money.amount) * 100);
}
// Printify's 2026 holiday US surcharge is per order, regardless of parcel count.
function privateSurchargeCents(quote, address, now) {
  if (!quote.atCost || address.countryCode !== 'US') return 0;
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format(now);
  return day >= '2026-10-15' && day <= '2027-01-17' ? 40 : 0;
}

export async function prepareMerchDelivery(quote, destination, graphql, now = new Date()) {
  const shippingAddress = {};
  for (const key of ['address1', 'city', 'provinceCode', 'zip', 'countryCode']) {
    const value = destination?.[key];
    if (typeof value !== 'string' || !value.trim() || value.length > 160) throw Error('Incomplete shipping address');
    shippingAddress[key] = value.trim();
  }
  for (const field of ['address2','firstName','lastName']) {
    if (destination[field]) {
      if (typeof destination[field] !== 'string' || destination[field].length > 160) throw Error('Invalid shipping details');
      shippingAddress[field] = destination[field].trim();
    }
  }
  const skus = [...new Set(quote.items.map(line => line.product_id.slice('printify:'.length)))];
  const data = await graphql(`query Variants($query:String!){productVariants(first:250,query:$query){
    nodes { id sku product {vendor} } pageInfo {hasNextPage} }}`, { query: skus.map(sku => 'sku:' + sku).join(' OR ') });
  const variants = new Map();
  for (const variant of data.productVariants.nodes) {
    if (!skus.includes(variant.sku)) continue;
    if (variant.product.vendor !== 'Printify' || variants.has(variant.sku)) throw Error('Ambiguous merchandise variant');
    variants.set(variant.sku, variant.id);
  }
  if (data.productVariants.pageInfo.hasNextPage || variants.size !== skus.length) throw Error('Incomplete Shopify mapping');
  const lineItems = quote.items.map(line => ({
    variantId: variants.get(line.product_id.slice('printify:'.length)), quantity: line.quantity,
    priceOverride: { amount: (line.unitCents / 100).toFixed(2), currencyCode:'USD' },
  }));
  const input = { lineItems, shippingAddress, acceptAutomaticDiscounts:false, allowDiscountCodesInCheckout:false, presentmentCurrencyCode:'USD' };
  async function compute(extra) {
    const {draftOrderCalculate: result} = await graphql(calculate, {input:{...input,...extra}});
    if (result.userErrors.length || !result.calculatedDraftOrder) throw Error('Shopify could not calculate this cart');
    return result.calculatedDraftOrder;
  }
  const initial = await compute({});
  const rates = initial.availableShippingRates.filter(rate => rate.handle);
  if (!rates.length) throw Error('No shipping service for this address');
  const rate = rates.reduce((a,b) => cents(a.price) <= cents(b.price) ? a : b);
  const surchargeCents = privateSurchargeCents(quote, shippingAddress, now);
  const expectedShippingCents = cents(rate.price) + surchargeCents;
  const shippingLine = surchargeCents
    ? { title: rate.title, priceWithCurrency: { amount: (expectedShippingCents / 100).toFixed(2), currencyCode: 'USD' } }
    : { shippingRateHandle: rate.handle };
  const final = await compute({shippingLine});
  const shippingCents = cents(final.totalShippingPriceSet.presentmentMoney);
  const taxCents = cents(final.totalTaxSet.presentmentMoney);
  const totalCents = cents(final.totalPriceSet.presentmentMoney);
  if (cents(final.subtotalPriceSet.presentmentMoney) !== quote.subtotalCents ||
      shippingCents !== expectedShippingCents ||
      totalCents !== quote.subtotalCents + shippingCents + (final.taxesIncluded ? 0 : taxCents)) throw Error('Unconfirmed merchandise total');
  return {quote: {...quote, shippingMethod:rate.title, shippingCents, taxCents, totalCents},
    draftInput: {...input, shippingLine}};
}
export async function quoteMerchDelivery(quote, destination, graphql, now) {
  return (await prepareMerchDelivery(quote, destination, graphql, now)).quote;
}
