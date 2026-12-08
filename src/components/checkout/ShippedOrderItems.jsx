import React, { useState } from 'react';
import { Package } from 'lucide-react';
import catalog from '@/lib/merch-products.json';
import { merchImageProps } from '@/lib/merchImages';

const variants = new Map(catalog.flatMap(product => product.variants.map(variant => ['printify:' + variant.sku, variant])));
const money = cents => '$' + (cents / 100).toFixed(2);

export function ShippedItemPhoto({ item }) {
  const [failed, setFailed] = useState([]);
  const src = [variants.get(item.product_id)?.image, item.image_url].find(url => url && !failed.includes(url));
  return <span className="ship-thumb" aria-hidden="true">{src
    ? <img {...merchImageProps(src, [96, 192], '56px')} alt="" onError={() => setFailed(previous => [...previous, src])} />
    : <Package size={19} />}</span>;
}

export default function ShippedOrderItems({ items, quote }) {
  const prices = new Map(quote?.items?.map(line => [line.product_id, line.unitCents]));
  return <ul className="ship-items" aria-label="Items to ship">{items.map(item => {
    const cents = prices.get(item.product_id) ?? Math.round(item.price * 100);
    return <li key={item.cart_line_key || item.product_id}>
      <ShippedItemPhoto item={item} />
      <div><strong>{item.title}</strong><small>{item.size}</small><small>Qty {item.quantity}</small></div>
      <b>{money(cents * item.quantity)}</b>
    </li>;
  })}</ul>;
}
