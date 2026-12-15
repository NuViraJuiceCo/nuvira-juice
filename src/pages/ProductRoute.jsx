import React from 'react';
import {useParams} from 'react-router-dom';
import {normalizeProductIdentifier} from '@/lib/seo-slugs';
import ProductDetail from './ProductDetail';
import { Navigate } from 'react-router-dom';
import merchProducts, { pausedHandles } from '@/lib/saleMerch';
import MerchProduct from '@/components/shop/MerchProduct';
export default function ProductRoute() {
  const {id, slug, handle} = useParams();
  const key = normalizeProductIdentifier(slug || handle || id);
  if (pausedHandles.has(key)) return <Navigate replace to="/shop"/>;
  const merch = merchProducts.find(product => product.handle === key);
  if (merch) return <MerchProduct key={merch.handle} product={merch}/>;
  return <ProductDetail/>;
}

