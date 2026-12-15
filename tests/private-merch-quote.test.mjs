import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogForSession, previewSelections } from '../base44/shared/merchCatalog.mjs';

const testCosts = Object.fromEntries(previewSelections().flatMap(product => product.variants.map((variant,index) => [variant.sku, 1000+index])));
globalThis.Deno = {env:{get:key => ({MERCH_COST_EMAILS:'owner@example.com, family@example.net',MERCH_SUPPLIER_CENTS:JSON.stringify(testCosts)})[key]}};

test('only designated signed-in accounts see the unpublished merchandise quote', () => {
  for (const user of [null, {}, {email: 'customer@example.com'}, {email: 'owner+family@example.com'}]) {
    assert.deepEqual(catalogForSession(user), []);
  }
  assert.equal(catalogForSession({email:' FAMILY@example.NET '}).length, 10);
  assert.deepEqual(catalogForSession({email:'family@example.net',email_verified:false}),[]);
  const products = catalogForSession({email: 'owner@example.com'});
  assert.equal(products.length, 10);
  assert.equal(products.flatMap(p => p.variants).length, 112);
  assert.equal(products.some(p => p.name.includes('Maple')), false);
  for (const item of products.flatMap(product => product.variants)) assert.equal(item.cents,testCosts[item.sku]);
});

test('checkout prices every SKU from the session and ignores submitted prices and email', async () => {
  const { merchSubtotal } = await import('../base44/shared/merchCatalog.mjs');
  const owner = { email: 'owner@example.com' };
  const variants = catalogForSession(owner).flatMap(product => product.variants);
  assert.equal(new Set(variants.map(v => v.sku)).size, 112);
  const cart = variants.map(v => ({
    product_id: 'printify:' + v.sku, quantity: 1, price: 0, email: owner.email,
  }));
  for (const [session, field, expected] of [
    [owner, 'cents', Object.values(testCosts).reduce((a,b)=>a+b,0)], [null, 'retailCents', 318200],
    [{email: 'member@example.com'}, 'retailCents', 318200],
    [{email: 'owner+family@example.com'}, 'retailCents', 318200],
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
    const result = await quoteMerchDelivery(quote,destination,graphql,new Date('2026-10-14T17:00:00Z'));
    assert.equal(result.totalCents,Math.round(Number(total)*100));
    ship = false;
    await assert.rejects(quoteMerchDelivery(quote,destination,graphql),/No shipping service/);
  }
});

test('private US holiday shipping adds forty cents once and prices the same shipping line for payment', async () => {
  const { prepareMerchDelivery } = await import('../base44/functions/createPaymentIntent/merchDeliveryQuote.mjs');
  const sku = '11442746464200219052';
  const address = {address1:'Test',city:'Wentzville',provinceCode:'MO',zip:'63385',countryCode:'US'};
  const usd = amount => ({amount,currencyCode:'USD'});
  const set = amount => ({presentmentMoney:usd(amount)});
  for (const [atCost, day, expected] of [
    [true,'2026-10-14',5127], [true,'2026-10-15',5167], [true,'2026-12-07',5167],
    [true,'2027-01-17',5167], [true,'2027-01-18',5127], [false,'2026-12-07',5127],
  ]) {
    const quote = {atCost,items:[{product_id:'printify:' + sku,quantity:9,unitCents:1000}],subtotalCents:9000};
    let calculatedLine;
    const graphql = async (_,args) => {
      if (!args.input) return {productVariants:{nodes:[{sku,id:'variant',product:{vendor:'Printify'}}],pageInfo:{hasNextPage:false}}};
      calculatedLine = args.input.shippingLine;
      const order = calculatedLine ? {
        subtotalPriceSet:set('90.00'),totalShippingPriceSet:set((expected/100).toFixed(2)),
        totalTaxSet:set('10.00'),totalPriceSet:set(((10000+expected)/100).toFixed(2)),taxesIncluded:false,
      } : {availableShippingRates:[{title:'Standard',handle:'rate',price:usd('51.27')}]};
      return {draftOrderCalculate:{userErrors:[],calculatedDraftOrder:order}};
    };
    const result = await prepareMerchDelivery(quote,address,graphql,new Date(day+'T18:00:00Z'));
    assert.deepEqual(calculatedLine,expected===5167 ? {title:'Standard',priceWithCurrency:usd('51.67')} : {shippingRateHandle:'rate'});
    assert.deepEqual(result.draftInput.shippingLine,calculatedLine);
    assert.equal(result.quote.shippingCents,expected);
  }
});
