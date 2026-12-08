import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

function CheckoutSubtotal({ sku }) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    let active = true;
    base44.functions.invoke('resolveShopifyCartPermalink', {action:'merch-preview',
      mode: 'preview_merch_subtotal',
      items: [{ product_id: 'printify:' + sku, quantity: 1 }],
    }).then(({data}) => {
      if (!data?.preview_only || !Number.isSafeInteger(data.quote?.subtotalCents)) throw new Error();
      if (active) setResult('$' + (data.quote.subtotalCents / 100).toFixed(2) + ' before shipping and tax.');
    }).catch(() => { if (active) setResult('Price unavailable. Please try again.'); });
    return () => { active = false; };
  }, [sku]);
  return <p className="mt-3" aria-live="polite">Merchandise subtotal · {result || 'Checking price…'}</p>;
}

function DeliveryPreview({ sku }) {
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function calculate(event) {
    event.preventDefault();
    if (pending) return;
    const destination = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setResult(null);
    setError('');
    try {
      const { data } = await base44.functions.invoke('resolveShopifyCartPermalink', {action:'merch-preview',
        mode: 'preview_merch_delivery', destination: {...destination, countryCode:'US'},
        items: [{product_id:'printify:' + sku, quantity:1}],
      });
      if (!data?.preview_only || !Number.isSafeInteger(data.quote?.totalCents)) throw new Error();
      setResult(data.quote);
    } catch {
      setError('A delivery total is unavailable for this address. Check the address and try again.');
    } finally {
      setPending(false);
    }
  }
  const fields = [['address1','Street address','address-line1'],['city','City','address-level2'],
    ['provinceCode','State abbreviation','address-level1'],['zip','ZIP code','postal-code']];
  const money = value => '$' + (value / 100).toFixed(2);
  return <form onSubmit={calculate} onChange={() => {setResult(null); setError('');}} className="mt-4">
    <fieldset disabled={pending} className="grid gap-3 sm:grid-cols-2">
      <legend className="font-semibold">US delivery estimate</legend>
      {fields.map(([name,label,autoComplete]) => <label key={name}>{label}
        <input name={name} autoComplete={autoComplete} required maxLength={name === 'provinceCode' ? 2 : 160}
          className="block min-h-11 w-full rounded border px-2" />
      </label>)}
      <button className="min-h-11 rounded border px-3" type="submit">{pending ? 'Checking…' : 'Check delivered total'}</button>
    </fieldset>
    <div role="status">{error || (result && <dl className="mt-3">
      {[[result.shippingMethod,result.shippingCents],['Estimated tax',result.taxCents],['Total',result.totalCents]]
        .map(([label,value]) => <div key={label} className="flex justify-between"><dt>{label}</dt><dd>{money(value)}</dd></div>)}
    </dl>)}</div>
  </form>;
}

export function PrivateMerchSelector({ products, pricingTier }) {
  const [productId, setProductId] = useState('');
  const [variantIndex, setVariantIndex] = useState(0);
  const product = products.find(item => item.id === productId) || products[0];
  if (!product) return null;
  const variant = product.variants[variantIndex] || product.variants[0];
  return <section className="mx-auto my-6 max-w-3xl px-5" aria-label="Private merch pricing">
    <h2 className="text-xl font-semibold">{pricingTier === 'cost' ? 'Your at-cost merch preview' : 'Retail merch preview'}</h2>
    <label className="mt-3 block">Product
      <Select value={product.id} onValueChange={id => { setProductId(id); setVariantIndex(0); }}>
        <SelectTrigger aria-label="Product"><SelectValue /></SelectTrigger>
        <SelectContent mobileDrawer={false}>
          {products.map(item => <SelectItem value={item.id} key={item.id}>{item.name}</SelectItem>)}
        </SelectContent>
      </Select>
    </label>
    <label className="mt-2 block">Variant
      <Select value={String(variantIndex)} onValueChange={index => setVariantIndex(Number(index))}>
        <SelectTrigger aria-label="Variant"><SelectValue /></SelectTrigger>
        <SelectContent mobileDrawer={false}>
          {product.variants.map((v, i) => <SelectItem key={v.sku} value={String(i)}>{v.color} · {v.size}</SelectItem>)}
        </SelectContent>
      </Select>
    </label>
    <CheckoutSubtotal key={variant.sku} sku={variant.sku} />
    <DeliveryPreview key={"delivery-" + variant.sku} sku={variant.sku} />
  </section>;
}

export default function PrivateMerchQuote({ user }) {
  const [quote, setQuote] = useState(null);
  const identity = user?.id;
  useEffect(() => {
    let active = true;
    if (identity) base44.functions.invoke('resolveShopifyCartPermalink', {action:'merch-preview',}).then(result => {
      if (active) setQuote({ identity, products: result?.data?.products || [], pricingTier: result?.data?.pricingTier });
    }).catch(() => { if (active) setQuote(null); });
    return () => { active = false; };
  }, [identity]);
  return identity && quote?.identity === identity ? <PrivateMerchSelector key={identity} products={quote.products} pricingTier={quote.pricingTier} /> : null;
}
