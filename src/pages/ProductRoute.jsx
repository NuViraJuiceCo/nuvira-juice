import React from 'react';
import {useParams} from 'react-router-dom';
import {normalizeProductIdentifier} from '@/lib/seo-slugs';
import ProductDetail from './ProductDetail';
import merchProducts from '@/lib/merch-products.json';
import MerchProduct from '@/components/shop/MerchProduct';
export default function ProductRoute() {
  const {id, slug, handle} = useParams();
  const key = normalizeProductIdentifier(slug || handle || id);
  const merch = merchProducts.find(product => product.handle === key);
  if (merch) return <MerchProduct key={merch.handle} product={merch}/>;
  return <ProductDetail/>;
}

