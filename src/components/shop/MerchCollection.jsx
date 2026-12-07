import React from 'react';
import { Link } from 'react-router-dom';
import products from '@/lib/merch-products.json';

export default function MerchCollection() {
  return <section aria-label="Shop NuVira goods" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-5 py-8 md:grid-cols-3 lg:grid-cols-4">
    {products.map(product => <Link key={product.handle} to={'/product/'+product.handle+'.html'} className="flex flex-col rounded-lg focus-visible:outline">
      <img src={product.image} alt={product.name} loading="lazy" className="aspect-square w-full rounded-lg bg-muted object-contain"/>
      <h2 className="mt-3 font-semibold">{product.name}</h2>
      <span className="mt-auto pt-1 text-sm">From ${(Math.min(...product.variants.filter(v=>v.retailCents).map(v=>v.retailCents))/100).toFixed(2)}</span>
    </Link>)}
  </section>;
}
