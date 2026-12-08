import React from 'react';
import { Package, Truck } from 'lucide-react';
import { merchImageProps } from '@/lib/merchImages';

export default function MerchShipment({ shipment, detailed = false }) {
  const units = shipment.merch.reduce((sum, item) => sum + Number(item.quantity), 0);
  const items = detailed ? shipment.merch : shipment.merch.slice(0, 3);
  return <section aria-label="Merchandise shipment" className="my-3 rounded-xl border border-border bg-card px-4 py-3 text-foreground">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="flex items-center gap-2 font-semibold text-sm"><Truck size={17} aria-hidden="true" />Merchandise shipment</h2>
      <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold">{shipment.label}</span>
    </div>
    <p className="mt-1 text-xs text-muted-foreground">{units} {units === 1 ? 'item' : 'items'} for shipping</p>
    <ul aria-label="Shipment items" className={detailed ? 'mt-3 divide-y divide-border' : 'mt-3 flex gap-2'}>
      {items.map((item, i) => <li key={i} className={detailed ? 'flex items-center gap-3 py-2' : ''}>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
          {item.photo ? <img {...merchImageProps(item.photo, [80,160], '56px')} alt={detailed ? '' : item.title} className="h-full w-full object-contain" /> : <Package size={18} aria-hidden="true" />}
        </span>
        {detailed && <><div className="min-w-0 flex-1"><strong className="block text-sm">{item.title}</strong><small className="text-muted-foreground">{[item.options, 'Qty ' + item.quantity].filter(Boolean).join(' · ')}</small></div>
          {item.price != null && <span className="text-sm tabular-nums">${(Number(item.price) * item.quantity).toFixed(2)}</span>}</>}
      </li>)}
    </ul>
  </section>;
}
