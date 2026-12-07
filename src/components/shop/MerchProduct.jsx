import React, {useEffect, useRef, useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {base44} from '@/api/base44Client';
import {useAuth} from '@/lib/AuthContext';
import SEO from '@/components/SEO';
import EmbeddedPayment from '@/components/checkout/EmbeddedPayment';

const money = cents => '$'+(cents/100).toFixed(2);
const fields = [
  ['firstName','First name','given-name'],['lastName','Last name','family-name'],
  ['address1','Street address','address-line1'],['address2','Apartment or suite (optional)','address-line2'],
  ['city','City','address-level2'],['provinceCode','State abbreviation','address-level1'],['zip','ZIP code','postal-code']
];
async function checkout(body) {
  const {data}=await base44.functions.invoke('resolveShopifyCartPermalink',{...body,action:'merch-checkout'});
  if (!data || data.error) throw Error(data?.error || 'Checkout unavailable');
  return data;
}

function Purchase({variant, user}) {
  const [quote,setQuote]=useState(null),[payment,setPayment]=useState(null),[paid,setPaid]=useState(false);
  const [error,setError]=useState(''),[busy,setBusy]=useState(false),[unit,setUnit]=useState(variant.retailCents);
  const attempt=useRef(crypto.randomUUID()), locked=useRef(false);
  const emailRef=useRef(''), nameRef=useRef('');
  useEffect(()=>{
    let active=true;
    checkout({mode:'subtotal',items:[{product_id:'printify:'+variant.sku,quantity:1}]}).then(r=>{
      if(active)setUnit(r.quote.subtotalCents);
    }).catch(()=>{});return ()=>{active=false;};
  },[variant.sku]);
  function reset() {
    setQuote(null);setPayment(null);setError('');attempt.current=crypto.randomUUID();
  }
  async function submit(event) {
    event.preventDefault();if(locked.current)return;
    locked.current=true;setBusy(true);setError('');
    const values=Object.fromEntries(new FormData(event.currentTarget));
    const {email,quantity,...address}=values;
    emailRef.current=user?.email || email;
    nameRef.current=address.firstName+' '+address.lastName;
    try {
      const result=await checkout({mode:quote?'pay':'quote',email:emailRef.current,
        destination:{...address,countryCode:'US'},items:[{product_id:'printify:'+variant.sku,quantity:Number(quantity)}],
        attempt:attempt.current,expectedTotal:quote?.totalCents});
      if(result.paid)setPaid(true);
      else if(result.clientSecret)setPayment(result);
      else setQuote(result.quote);
    } catch {setError('Checkout could not confirm this order. Review your address and shipping total, then try again.');setQuote(null);}
    finally{locked.current=false;setBusy(false);}
  }
  if(paid)return <p role="status" className="rounded-xl bg-muted p-5">Payment received. Your merchandise receipt will go to {emailRef.current}.</p>;
  return <div className="space-y-5">
    <p className="text-xl font-semibold">{money(unit)}{unit<variant.retailCents?' · Your at-cost price':''}</p>
    <form onSubmit={submit} onChange={reset}><fieldset disabled={busy||!!payment} className="grid grid-cols-2 gap-3">
      <legend className="mb-3 font-semibold">US shipping</legend>
      <label className="col-span-2">Email<input className="block min-h-11 w-full rounded-md border p-2" name="email" type="email" required readOnly={!!user?.email} defaultValue={user?.email} autoComplete="email"/></label>
      {fields.map(([name,label,autoComplete])=><label className={name.startsWith('address')?'col-span-2':''} key={name}>{label}
        <input className="block min-h-11 w-full rounded-md border p-2" name={name} autoComplete={autoComplete} required={name!=='address2'} maxLength={name==='provinceCode'?2:160}/></label>)}
      <label>Quantity<input className="block min-h-11 w-full rounded-md border p-2" type="number" name="quantity" defaultValue="1" min="1" max="99" required/></label>
      {quote && <dl className="col-span-2 space-y-1">{[['Merchandise',quote.subtotalCents],[quote.shippingMethod,quote.shippingCents],['Estimated tax',quote.taxCents],['Total',quote.totalCents]].map(([label,cents])=><div key={label} className="flex justify-between"><dt>{label}</dt><dd>{money(cents)}</dd></div>)}</dl>}
      {!payment && <button type="submit" className="col-span-2 min-h-12 rounded-md bg-primary px-5 font-semibold text-primary-foreground">{busy?'Checking…':quote?'Continue to payment':'Calculate shipping and tax'}</button>}
    </fieldset></form>
    {payment && <EmbeddedPayment clientSecret={payment.clientSecret} publishableKey={payment.publishableKey}
      total={quote.totalCents/100} customerName={nameRef.current} customerEmail={emailRef.current} isSubmitting={busy}
      setIsSubmitting={setBusy} onSuccess={()=>setPaid(true)} onError={setError}/>}
    {error&&<p role="alert">{error}</p>}
  </div>;
}
export default function MerchProduct({product}) {
  const {user}=useAuth();const [params,setParams]=useSearchParams();
  const variant=product.variants.find(v=>v.id===params.get('variant')) || product.variants[0];
  const path='/product/'+product.handle+'.html';
  return <main className="mx-auto max-w-6xl px-5 py-6 md:px-8">
    <SEO title={product.name} description={product.description} image={variant.image} canonicalPath={path}/>
    <Link to="/merch" className="inline-block py-3 underline">NuVira Goods</Link>
    <div className="grid items-start gap-7 md:grid-cols-2"><img className="aspect-square w-full rounded-xl bg-muted object-contain" src={variant.image} alt={product.name+' in '+variant.color}/>
      <div className="space-y-5"><h1 className="font-heading text-3xl font-bold">{product.name}</h1><p>{product.description}</p>
        <label className="block">Color and size<select className="mt-1 block min-h-12 w-full rounded-md border p-2" value={variant.id} onChange={e=>setParams({variant:e.target.value},{replace:true})}>
          {product.variants.map(v=><option key={v.id} value={v.id}>{v.color} · {v.size}</option>)}</select></label>
        <Purchase key={variant.sku+'-'+(user?.id || 'guest')} variant={variant} user={user}/>
      </div></div>
  </main>;
}
