import React, {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {base44} from '@/api/base44Client';
import {Input} from '@/components/ui/input';
import {goodsRequestItems} from '@/lib/bagFulfillment';
import EmbeddedPayment from './EmbeddedPayment';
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

export default function ShippedGoodsCheckout({items, user, onPaid}) {
  const [quote,setQuote]=useState(null),[payment,setPayment]=useState(null),[paid,setPaid]=useState(false);
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  const attempt=useRef(crypto.randomUUID()), locked=useRef(false);
  const emailRef=useRef(''), nameRef=useRef('');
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
        destination:{...address,countryCode:'US'},items:goodsRequestItems(items),
        attempt:attempt.current,expectedTotal:quote?.totalCents});
      if(result.paid)finish();
      else if(result.clientSecret)setPayment(result);
      else setQuote(result.quote);
    } catch {setError('Checkout could not confirm this order. Review your address and shipping total, then try again.');setQuote(null);}
    finally{locked.current=false;setBusy(false);}
  }
  function finish() {setPaid(true);onPaid();}
  if(paid)return <p role="status">Payment received. Your merchandise receipt will go to {emailRef.current}.</p>;
  return <section className="mx-auto my-4 max-w-2xl space-y-5 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:my-8 sm:p-8">
    <Link to="/cart" className="inline-flex min-h-11 items-center underline underline-offset-4">Back to bag</Link>
    <h1 className="font-heading text-3xl">Shipping and payment</h1>
    <ul aria-label="Items to ship" className="divide-y divide-border border-y border-border">
      {items.map(item => <li key={item.cart_line_key || item.product_id} className="flex items-baseline gap-3 py-2">
        <span className="shrink-0 tabular-nums">{item.quantity} ×</span>
        <span className="min-w-0"><strong>{item.title}</strong>{item.size && <span className="block text-sm text-muted-foreground">{item.size}</span>}</span>
      </li>)}
    </ul>
    <form onSubmit={submit} onChange={reset} className="rounded-2xl border border-border bg-background p-4 text-foreground sm:p-5">
      <fieldset disabled={busy||!!payment} className="grid min-w-0 grid-cols-2 gap-3">
      <legend className="mb-3 font-heading text-xl font-bold">Shipping details</legend>
      <label className="col-span-2 text-sm font-semibold">Email<Input className="mt-1 min-h-11 rounded-xl border-foreground/40 bg-card text-base text-card-foreground md:text-base" name="email" type="email" required readOnly={!!user?.email} defaultValue={user?.email} autoComplete="email"/></label>
      {fields.map(([name,label,autoComplete])=><label className={'min-w-0 text-sm font-semibold '+((name.startsWith('address') || name==='city')?'col-span-2':'')} key={name}>{label}
        <Input className="mt-1 min-h-11 rounded-xl border-foreground/40 bg-card text-base text-card-foreground md:text-base" name={name} autoComplete={autoComplete} placeholder={name==='provinceCode'?'MO':undefined} pattern={name==='provinceCode'?'[A-Za-z]{2}':undefined} required={name!=='address2'} maxLength={name==='provinceCode'?2:160}/></label>)}
      {quote && <dl className="col-span-2 space-y-1">{[['Merchandise',quote.subtotalCents],['Shipping',quote.shippingCents],['Estimated tax',quote.taxCents],['Total',quote.totalCents]].map(([label,cents])=><div key={label} className="flex justify-between"><dt>{label}</dt><dd>{money(cents)}</dd></div>)}</dl>}
      {!payment && <button type="submit" className="col-span-2 min-h-12 rounded-xl bg-[#17543c] px-5 font-semibold text-white hover:bg-[#123c2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{busy?'Checking…':quote?'Continue to payment':'Calculate shipping and tax'}</button>}
    </fieldset></form>
    {payment && <EmbeddedPayment clientSecret={payment.clientSecret} publishableKey={payment.publishableKey}
      total={quote.totalCents/100} customerName={nameRef.current} customerEmail={emailRef.current} isSubmitting={busy}
      setIsSubmitting={setBusy} onSuccess={finish} onError={setError}/>}
    {error&&<p role="alert">{error}</p>}
  </section>;
}
