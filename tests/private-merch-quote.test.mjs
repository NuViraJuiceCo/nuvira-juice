import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogForSession, previewSelections } from '../base44/shared/merchCatalog.mjs';

const testCosts = Object.fromEntries(previewSelections().flatMap(product => product.variants.map((variant,index) => [variant.sku, 1000+index])));
globalThis.Deno = {env:{get:key => ({MERCH_COST_EMAILS:'owner@example.com, family@example.net',MERCH_SUPPLIER_CENTS:JSON.stringify(testCosts)})[key]}};

test('only designated signed-in accounts see the unpublished merchandise quote', () => {
  for (const user of [null, {}, {email: 'customer@example.com'}, {email: 'owner+family@example.com'}]) {
    assert.deepEqual(catalogForSession(user), []);
  }
  assert.equal(catalogForSession({email:' FAMILY@example.NET '}).length,13);
  assert.deepEqual(catalogForSession({email:'family@example.net',email_verified:false}),[]);
  const products = catalogForSession({email: 'owner@example.com'});
  assert.equal(products.length, 13);
  assert.equal(products.flatMap(p => p.variants).length, 121);
  assert.equal(products.some(p => p.name.includes('Maple')), false);
  for (const item of products.flatMap(product => product.variants)) assert.equal(item.cents,testCosts[item.sku]);
});

test('checkout prices every SKU from the session and ignores submitted prices and email', async () => {
  const { merchSubtotal } = await import('../base44/shared/merchCatalog.mjs');
  const owner = { email: 'owner@example.com' };
  const variants = catalogForSession(owner).flatMap(product => product.variants);
  assert.equal(new Set(variants.map(v => v.sku)).size, 121);
  const cart = variants.map(v => ({
    product_id: 'printify:' + v.sku, quantity: 1, price: 0, email: owner.email,
  }));
  for (const [session, field, expected] of [
    [owner, 'cents', Object.values(testCosts).reduce((a,b)=>a+b,0)], [null, 'retailCents', 335200],
    [{email: 'member@example.com'}, 'retailCents', 335200],
    [{email: 'owner+family@example.com'}, 'retailCents', 335200],
  ]) {
    const batches = [cart.slice(0, 80), cart.slice(80)].map(items => merchSubtotal(session, items));
    const quote = {items: batches.flatMap(batch => batch.items), subtotalCents: batches.reduce((sum, batch) => sum + batch.subtotalCents, 0)};
    assert.equal(quote.subtotalCents, expected);
    assert.deepEqual(quote.items.map(line => line.unitCents), variants.map(v => v[field]));
  }
  assert.equal(merchSubtotal(owner, [{...cart[0], quantity: 3}]).subtotalCents, 3000);
  for (const item of [{...cart[0], quantity: -1}, {...cart[0], quantity: 0.5},
    {...cart[0], product_id: 'printify:missing'}]) {
    assert.throws(() => merchSubtotal(owner, [item]));
  }
});

test('delivery quote matches Shopify admin reference totals and rejects missing shipping', async () => {
  const {quoteMerchDelivery} = await import('../base44/functions/createPaymentIntent/merchDeliveryQuote.mjs');
  const {merchSubtotal} = await import('../base44/shared/merchCatalog.mjs');
  const sku = '11442746464200219052';
  const items = [{product_id:'printify:' + sku, quantity:1}];
  const destination = {address1:'Test address',city:'Wentzville',provinceCode:'MO',zip:'63385',countryCode:'US'};
  const usd = amount => ({amount,currencyCode:'USD'});
  for (const [user,price,tax,total] of [[null,'34.00','3.30','42.25'],[{email:'owner@example.com'},(testCosts[sku]/100).toFixed(2),'1.00',((testCosts[sku]+595)/100).toFixed(2)]]) {
    const quote = merchSubtotal(user,items);
    let ship = true;
    async function graphql(query, args) {
      if (!args.input) return {productVariants:{nodes:[{sku,id:'variant-1',product:{vendor:'Printify'}}],pageInfo:{hasNextPage:false}}};
      assert.equal(args.input.lineItems[0].priceOverride.amount,price);
      assert.equal(args.input.acceptAutomaticDiscounts,false);
      const set = value => ({presentmentMoney:usd(value)});
      const calculatedDraftOrder = args.input.shippingLine ? {
        totalPriceSet:set(total),subtotalPriceSet:set(price),totalShippingPriceSet:set('4.95'),totalTaxSet:set(tax),taxesIncluded:false,
      } : {availableShippingRates:ship ? [{title:'Standard Delivery',handle:'standard',price:usd('4.95')}] : []};
      return {draftOrderCalculate:{calculatedDraftOrder,userErrors:[]}};
    }
    const result = await quoteMerchDelivery(quote,destination,graphql);
    assert.equal(result.totalCents,Math.round(Number(total)*100));
    ship = false;
    await assert.rejects(quoteMerchDelivery(quote,destination,graphql),/No shipping service/);
  }
});
