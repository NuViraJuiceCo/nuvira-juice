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
  return <div className="space-y-5">
    <p className="text-xl font-semibold">{money(unit)}{unit<variant.retailCents?' · Your at-cost price':''}</p>
    <div className="flex flex-wrap items-end gap-3">
      <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Quantity</p>
        <div className="flex items-center gap-1 rounded-xl bg-secondary p-1" role="group" aria-label="Quantity">
          {[[-1,Minus,'Decrease'],[0,null,'Count'],[1,Plus,'Increase']].map(([delta,Icon,label])=>Icon ?
            <button type="button" key={label} aria-label={label+' quantity'} disabled={busy || !!payment || quantity+delta<1 || quantity+delta>99}
              className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-background/60 disabled:opacity-40" onClick={()=>{reset();setQuantity(quantity+delta);}}><Icon size={15}/></button>
            : <span key={label} aria-live="polite" className="w-6 text-center text-sm font-semibold">{quantity}</span>)}
        </div></div>
      {!shipping && <Button className="nuvira-gradient-button min-h-12 flex-1 gap-2 rounded-xl" onClick={()=>setShipping(true)}><ShoppingBag size={16}/>Buy now · {money(unit*quantity)}</Button>}
    </div>
    {shipping && <form onSubmit={submit} onChange={reset} className="rounded-2xl border border-border/60 bg-card p-4 sm:p-5">
      <fieldset disabled={busy||!!payment} className="grid min-w-0 grid-cols-2 gap-3">
      <legend className="mb-3 font-heading text-xl font-bold">Shipping details</legend>
      <label className="col-span-2 text-sm font-semibold">Email<Input className="mt-1 min-h-11 rounded-xl" name="email" type="email" required readOnly={!!user?.email} defaultValue={user?.email} autoComplete="email"/></label>
      {fields.map(([name,label,autoComplete])=><label className={'min-w-0 text-sm font-semibold '+(name.startsWith('address')?'col-span-2':'')} key={name}>{label}
        <Input className="mt-1 min-h-11 rounded-xl" name={name} autoComplete={autoComplete} required={name!=='address2'} maxLength={name==='provinceCode'?2:160}/></label>)}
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
    setParams({variant:(choices.find(item => item.size === variant.size) || choices[0]).id},{replace:true});
  };
  const descriptions = product.description.replace(/([.!?])(?=[A-Z])/g,'$1 ').split(/\s*\.\s*:\s*/).filter(Boolean);
  const drinkware = ['Daily Tumbler','Juice Glass','Press Apron'];
  const pairings = drinkware.includes(product.name)
    ? ['Juice Glass','Press Apron','Daily Tumbler','Embroidered Cuff Beanie','Logo Tee']
    : /Hoodie|Crewneck/.test(product.name)
      ? ['Heavyweight Logo Tee','Embroidered Cuff Beanie','Daily Tumbler','Two-Tone Cap','Logo Tee']
      : ['Everyday Fleece Hoodie','Two-Tone Cap','Daily Tumbler','Heavyweight Logo Tee','Logo Crewneck'];
  const suggestions = pairings
    .filter(name => name !== product.name).slice(0,4).map(name => products.find(item => item.name === name));
  const selectClass = 'mt-1 block min-h-12 w-full rounded-xl border border-input bg-card px-3 text-base focus-visible:outline-primary';
  return <div className="nv-product-page min-h-screen bg-background pb-12">
    <SEO title={product.name} description={descriptions[0]} image={variant.image} canonicalPath={path}/>
    <div className="px-4 pt-4 md:px-6"><Link to="/merch" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground"><ArrowLeft size={16}/>NuVira Goods</Link></div>
    <main className="mx-auto w-full max-w-[1360px] md:px-6">
      <h1 className="px-4 py-3 font-heading text-2xl font-bold leading-tight md:hidden">{product.name}</h1>
      <div className="nv-product-overview lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.68fr)] lg:items-start lg:gap-6">
        <MerchGallery key={product.handle+variant.id} product={product} variant={variant}/>
        <div className="nv-product-summary"><div className="nv-product-copy px-4 pt-5 md:px-8 lg:px-0 lg:pt-2"><div className="nv-product-buying space-y-5">
          <h1 className="hidden font-heading text-3xl font-bold leading-tight md:block">{product.name}</h1>
          {requestedVariant && !selectedVariant && <p role="status" className="rounded-xl bg-secondary p-3 text-sm">The original selection is no longer available. Check the options below before ordering.</p>}
          <p className="max-w-prose leading-relaxed text-muted-foreground">{product.summary}</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-semibold">{product.optionLabel}{colors.length>1 ?
              <select className={selectClass} value={variant.color} onChange={e=>chooseColor(e.target.value)}>{colors.map(color=><option key={color}>{color}</option>)}</select> :
              <span className="mt-1 block font-normal">{variant.color}</span>}</label>
            <label className="text-sm font-semibold">Size{sizes.length>1 ?
              <select className={selectClass} value={variant.id} onChange={e=>setParams({variant:e.target.value},{replace:true})}>{sizes.map(item=><option key={item.id} value={item.id}>{item.size}</option>)}</select> :
              <span className="mt-1 block font-normal">{variant.size}</span>}</label>
          </div>
          {variant.outOfStock ? <p role="status">Out of stock in this selection.</p> : variant.retailCents ? <Purchase key={variant.sku+'-'+(user?.id || 'guest')} variant={variant} user={user}/> : <p role="status" className="rounded-xl bg-secondary p-4 text-sm">Pricing for this selection is being confirmed.</p>}
        </div></div></div>
      </div>
      <div className="nv-product-details mt-8 grid gap-4 px-4 md:px-8 xl:grid-cols-[minmax(0,0.68fr)_minmax(280px,0.32fr)] xl:px-0">
        <section className="rounded-3xl border border-border/60 bg-card/70 p-5 md:p-6"><h2 className="font-heading text-2xl font-bold">About this piece</h2><p className="mt-3 text-sm leading-relaxed md:text-base">{descriptions[0]}</p></section>
        {descriptions.length>1 && <section className="rounded-3xl border border-nuvira bg-nuvira-gradient-soft p-5 md:p-6"><h2 className="font-heading text-xl font-bold">Product details</h2><ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{descriptions.slice(1).map((detail,i)=><li key={i}>{detail}</li>)}</ul></section>}
      </div>
      <section className="mt-8 px-4 md:px-8 xl:px-0"><h2 className="mb-3 font-heading text-xl font-bold">Pair it with</h2>
        <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-4">{suggestions.map(item=><Link key={item.handle} to={'/product/'+item.handle+'.html'} className="flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
          <img className="aspect-square w-full bg-secondary/50 object-contain" src={item.image} alt="" loading="lazy"/>
          <span className="px-3 pt-3 font-heading font-bold">{item.name}</span><span className="mt-auto px-3 pb-3 pt-1 text-sm">From {money(Math.min(...item.variants.filter(v=>v.retailCents).map(v=>v.retailCents)))}</span></Link>)}</div>
      </section>
    </main>
  </div>;
}
