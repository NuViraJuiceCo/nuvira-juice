import React, {useEffect, useRef, useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {base44} from '@/api/base44Client';
import {useAuth} from '@/lib/AuthContext';
import SEO from '@/components/SEO';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import products from '@/lib/merch-products.json';
import MerchGallery from './MerchGallery';
import { GoodsCard } from './MerchCollection';
import EmbeddedPayment from '@/components/checkout/EmbeddedPayment';

const money = cents => '$'+(cents/100).toFixed(2);
const fields = [
  ['firstName','First name','given-name'],['lastName','Last name','family-name'],
  ['address1','Street address','address-line1'],['address2','Apartment or suite (optional)','address-line2'],
  ['city','City','address-level2'],['provinceCode','State','address-level1'],['zip','ZIP code','postal-code']
];
async function checkout(body) {
  const {data}=await base44.functions.invoke('merchCheckout',body);
  if (!data || data.error) throw Error(data?.error || 'Checkout unavailable');
  return data;
}

function Purchase({variant, user}) {
  const [quote,setQuote]=useState(null),[payment,setPayment]=useState(null),[paid,setPaid]=useState(false);
  const [error,setError]=useState(''),[busy,setBusy]=useState(false),[unit,setUnit]=useState(variant.retailCents);
  const [quantity,setQuantity]=useState(1),[shipping,setShipping]=useState(false);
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
    const {email,...address}=values;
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
  return <div className="goods-purchase space-y-5">
    <p className="text-xl font-semibold">{money(unit)}{unit<variant.retailCents?' · Your at-cost price':''}</p>
    <div className="flex flex-wrap items-end gap-3">
      <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Quantity</p>
        <div className="goods-stepper flex items-center gap-1 rounded-xl bg-secondary p-1" role="group" aria-label="Quantity">
          {[[-1,Minus,'Decrease'],[0,null,'Count'],[1,Plus,'Increase']].map(([delta,Icon,label])=>Icon ?
            <button type="button" key={label} aria-label={label+' quantity'} disabled={busy || !!payment || quantity+delta<1 || quantity+delta>99}
              className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-background/60 disabled:opacity-40" onClick={()=>{reset();setQuantity(quantity+delta);}}><Icon size={15}/></button>
            : <span key={label} aria-live="polite" className="w-6 text-center text-sm font-semibold">{quantity}</span>)}
        </div></div>
      {!shipping && <Button className="nuvira-gradient-button min-h-12 flex-1 gap-2 rounded-xl" onClick={()=>setShipping(true)}><ShoppingBag size={16}/>Checkout · {money(unit*quantity)}</Button>}
    </div>
    {!shipping && <p className="goods-shipping-note">Shipping and tax calculated before payment.</p>}
    {shipping && <form onSubmit={submit} onChange={reset} className="goods-shipping-form rounded-2xl border border-border/60 bg-card p-4 sm:p-5">
      <fieldset disabled={busy||!!payment} className="grid min-w-0 grid-cols-2 gap-3">
      <legend className="mb-3 font-heading text-xl font-bold">Shipping details</legend>
      <label className="col-span-2 text-sm font-semibold">Email<Input className="mt-1 min-h-11 rounded-xl" name="email" type="email" required readOnly={!!user?.email} defaultValue={user?.email} autoComplete="email"/></label>
      {fields.map(([name,label,autoComplete])=><label className={'min-w-0 text-sm font-semibold '+((name.startsWith('address') || name==='city')?'col-span-2':'')} key={name}>{label}
        <Input className="mt-1 min-h-11 rounded-xl" name={name} autoComplete={autoComplete} placeholder={name==='provinceCode'?'MO':undefined} pattern={name==='provinceCode'?'[A-Za-z]{2}':undefined} required={name!=='address2'} maxLength={name==='provinceCode'?2:160}/></label>)}
      {quote && <dl className="col-span-2 space-y-1">{[['Merchandise',quote.subtotalCents],[quote.shippingMethod,quote.shippingCents],['Estimated tax',quote.taxCents],['Total',quote.totalCents]].map(([label,cents])=><div key={label} className="flex justify-between"><dt>{label}</dt><dd>{money(cents)}</dd></div>)}</dl>}
      {!payment && <button type="submit" className="nuvira-gradient-button col-span-2 min-h-12 rounded-xl px-5 font-semibold">{busy?'Checking…':quote?'Continue to payment':'Calculate shipping and tax'}</button>}
    </fieldset></form>}
    {payment && <EmbeddedPayment clientSecret={payment.clientSecret} publishableKey={payment.publishableKey}
      total={quote.totalCents/100} customerName={nameRef.current} customerEmail={emailRef.current} isSubmitting={busy}
      setIsSubmitting={setBusy} onSuccess={()=>setPaid(true)} onError={setError}/>}
    {error&&<p role="alert">{error}</p>}
  </div>;
}
export default function MerchProduct({product}) {
  const {user}=useAuth();const [params,setParams]=useSearchParams();
  const requestedVariant = params.get('variant');
  const selectedVariant = product.variants.find(item=>item.id===requestedVariant);
  const variant=selectedVariant || product.variants.find(item=>item.retailCents) || product.variants[0];
  const path='/product/'+product.handle+'.html';
  const colors = [...new Set(product.variants.map(item => item.color))];
  const sizes = product.variants.filter(item => item.color === variant.color);
  const chooseColor = color => {
    const choices = product.variants.filter(item => item.color === color);
    setParams({variant:(choices.find(item => item.size === variant.size) || choices[0]).id},{replace:true,preventScrollReset:true});
  };
  const drinkware = ['Daily Tumbler','Juice Glass','Press Apron'];
  const pairings = drinkware.includes(product.name)
    ? ['Juice Glass','Press Apron','Daily Tumbler','Embroidered Cuff Beanie','Logo Tee']
    : /Hoodie|Crewneck/.test(product.name)
      ? ['Heavyweight Logo Tee','Embroidered Cuff Beanie','Daily Tumbler','Two-Tone Cap','Logo Tee']
      : ['Everyday Fleece Hoodie','Two-Tone Cap','Daily Tumbler','Heavyweight Logo Tee','Logo Crewneck'];
  const suggestions = pairings
    .filter(name => name !== product.name).slice(0,4).map(name => products.find(item => item.name === name));
  return <div className="goods-detail">
    <SEO title={product.name} description={product.summary} image={variant.image || product.image} canonicalPath={path}/>
    <Link to="/merch" className="goods-back"><ArrowLeft size={16}/>NuVira Goods</Link>
    <div className="goods-overview">
      <MerchGallery key={product.handle+variant.color} product={product} variant={variant}/>
      <section className="goods-buy">
        <h1>{product.name}</h1><p className="goods-summary">{product.summary}</p>
        {requestedVariant && !selectedVariant && <p role="status">The original selection is no longer available. Choose an option below.</p>}
        <div className="goods-picker">
          <fieldset className="goods-options"><legend>{product.optionLabel}</legend>
            {colors.length===1 ? <span>{variant.color}</span> : colors.map(color=><button key={color} type="button" aria-pressed={color===variant.color} onClick={()=>chooseColor(color)}>{color}</button>)}
          </fieldset>
          <fieldset className="goods-options"><legend>Size</legend>
            {sizes.length===1 ? <span>{variant.size}</span> : sizes.map(item=><button key={item.id} aria-pressed={item.id===variant.id} onClick={()=>setParams({variant:item.id},{replace:true,preventScrollReset:true})}>{item.size}{item.outOfStock?' · Sold out':''}</button>)}
          </fieldset>
        </div>
        {variant.outOfStock ? <p role="status">Out of stock in this selection.</p> : variant.retailCents ? <Purchase key={variant.sku+'-'+(user?.id || 'guest')} variant={variant} user={user}/> : <p role="status">Pricing for this selection is being confirmed.</p>}
        <details className="goods-facts"><summary>Product details</summary>
          <dl>{Object.entries(product.specifications).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </details>
      </section>
    </div>
    <section className="goods-pair"><div><h2>Pair it with</h2><Link to="/merch">Shop all goods <span aria-hidden="true">↗</span></Link></div>
      <div className="goods-grid">{suggestions.filter(Boolean).map(item=><GoodsCard key={item.handle} product={item}/>)}</div>
    </section>
  </div>;
}
