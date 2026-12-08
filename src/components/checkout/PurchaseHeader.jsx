import React from 'react';
import { ArrowLeft, LockKeyhole } from 'lucide-react';
import { BRAND_IMAGES } from '@/lib/brandImages';

export default function PurchaseHeader({ desktop, onBack, disabled, backLabel, title, description }) {
  return <>
    <header className="nv-checkout-header">
      <button type="button" onClick={onBack} disabled={disabled} aria-label={backLabel}><ArrowLeft size={19} /></button>
      {desktop ? <img className="nv-checkout-wordmark" src={BRAND_IMAGES.wordmark} alt="NuVira Juice Company" /> : <span>NUVIRA JUICE CO.</span>}
      <LockKeyhole size={17} aria-label="Secure checkout" />
    </header>
    <div className="nv-checkout-intro"><h1>{title}</h1><p>{description}</p></div>
  </>;
}
