import CustomerBackLink from '@/components/layout/CustomerBackLink';
import { customerBack } from '@/lib/customerBackNavigation';
import React, {useEffect, useRef, useState} from 'react';
import { useNavigate} from 'react-router-dom';
import useDesktopStorefront from '@/hooks/useDesktopStorefront';
import PurchaseHeader from './PurchaseHeader';
import './checkout-experience.css';
import {base44} from '@/api/base44Client';
import {Input} from '@/components/ui/input';
import {goodsRequestItems} from '@/lib/bagFulfillment';
import { ArrowLeft, ArrowRight, ChevronDown, LockKeyhole } from 'lucide-react';
import SEO from '@/components/SEO';
import { BRAND_IMAGES } from '@/lib/brandImages';
import ShippedOrderItems, { ShippedItemPhoto } from './ShippedOrderItems';
import './shipped-checkout.css';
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
  const desktop = useDesktopStorefront();
  const navigate = useNavigate();
  const [quote,setQuote]=useState(null),[payment,setPayment]=useState(null),[paid,setPaid]=useState(false);
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  const attempt=useRef(crypto.randomUUID()), locked=useRef(false);
  const emailRef=useRef(''), nameRef=useRef('');
  const summaryRef = useRef(null);
  const paymentHeading = useRef(null);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = quote?.subtotalCents ?? items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  useEffect(() => {
    const width = window.matchMedia('(min-width: 840px)');
    function syncSummary() { if (summaryRef.current) summaryRef.current.open = width.matches; }
    syncSummary();
    width.addEventListener('change', syncSummary);
    return () => width.removeEventListener('change', syncSummary);
  }, []);
  useEffect(() => { if (payment) paymentHeading.current?.focus(); }, [payment]);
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
        destination:{...address,provinceCode:address.provinceCode.trim().toUpperCase(),countryCode:'US'},items:goodsRequestItems(items),
        attempt:attempt.current,expectedTotal:quote?.totalCents});
      if(result.paid)finish();
      else if(result.clientSecret)setPayment(result);
      else setQuote(result.quote);
    } catch {setError('Checkout could not confirm this order. Review your address and shipping total, then try again.');setQuote(null);}
    finally{locked.current=false;setBusy(false);}
  }
  function finish() {setPaid(true);onPaid();}
  if(paid)return <p role="status">Payment received. Your merchandise receipt will go to {emailRef.current}.</p>;
  return <main className={desktop ? "ship-page" : "ship-page ship-native nv-purchase-theme"}>
    <SEO title="Checkout" noindex />
    <div className="ship-wrap">
      {desktop ? <>
      <header className="ship-brand"><img src={BRAND_IMAGES.wordmark} alt="NuVira Juice Company" /><span><LockKeyhole size={15} /> Secure checkout</span></header>
      <CustomerBackLink className="ship-back" to="/cart"><ArrowLeft size={16} /> Back to bag</CustomerBackLink>
      <h1>Checkout</h1>
      </> : <PurchaseHeader onBack={() => customerBack(navigate, '/cart', true)} disabled={busy} backLabel="Back to cart"
        title="Checkout" description="Shipping and payment for your merchandise." />}
      <div className="ship-layout">
        <aside className="ship-summary" aria-label="Order summary">
          <details ref={summaryRef}>
            <summary><span className="ship-mini">{items.slice(0,2).map(item => <ShippedItemPhoto key={item.product_id} item={item} />)}</span>
              <span className="ship-summary-title">Order summary<small>{count} {count === 1 ? 'item' : 'items'}</small></span><ChevronDown size={18} /></summary>
            <ShippedOrderItems items={items} quote={quote} />
          </details>
          <dl className="ship-totals" aria-live="polite">
            <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
            {quote ? <>
              <div><dt>Shipping</dt><dd>{money(quote.shippingCents)}</dd></div>
              <div><dt>Estimated tax</dt><dd>{money(quote.taxCents)}</dd></div>
              <div className="ship-total"><dt>Total</dt><dd>{money(quote.totalCents)}</dd></div>
            </> : <div className="ship-pending"><dt>Shipping &amp; tax</dt><dd>Enter address</dd></div>}
          </dl>
        </aside>
        <div className="ship-main">
          <form onSubmit={submit} onChange={reset}>
            <fieldset disabled={busy || !!payment}>
              <legend>Contact</legend>
              <label>Email<Input name="email" type="email" required readOnly={!!user?.email} defaultValue={user?.email} autoComplete="email" /></label>
            </fieldset>
            <fieldset disabled={busy || !!payment}>
              <legend>Shipping address</legend>
              <div className="ship-fields">{fields.map(([name,label,autoComplete]) =>
                <label className={'ship-field-' + name} key={name}>{label}<Input name={name} autoComplete={autoComplete}
                  placeholder={name === 'provinceCode' ? 'MO' : undefined} pattern={name === 'provinceCode' ? '[A-Za-z]{2}' : undefined}
                  required={name !== 'address2'} maxLength={name === 'provinceCode' ? 2 : 160} /></label>)}</div>
            </fieldset>
            {error && <p role="alert" className="ship-error">{error}</p>}
            {!payment && <button className="ship-next" type="submit" disabled={busy}>{busy ? 'Checking…' : quote ? 'Continue to payment · ' + money(quote.totalCents) : 'Calculate shipping and tax'}<ArrowRight size={18} /></button>}
          </form>
          {payment && <section className="ship-payment"><h2 ref={paymentHeading} tabIndex="-1">Payment</h2>
            <EmbeddedPayment clientSecret={payment.clientSecret} publishableKey={payment.publishableKey}
              total={quote.totalCents/100} customerName={nameRef.current} customerEmail={emailRef.current} isSubmitting={busy}
              setIsSubmitting={setBusy} onSuccess={finish} onError={setError} /></section>}
        </div>
      </div>
    </div>
  </main>;
}
