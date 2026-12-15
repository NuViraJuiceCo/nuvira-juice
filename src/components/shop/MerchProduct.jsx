import CustomerBackLink from '@/components/layout/CustomerBackLink';
import { isNativeAppRuntime } from '@/lib/nativeRuntime';
import React, {useEffect, useState} from 'react';
import {Link,useLocation,useSearchParams} from 'react-router-dom';
import {base44} from '@/api/base44Client';
import {useAuth} from '@/lib/AuthContext';
import SEO from '@/components/SEO';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import products from '@/lib/saleMerch';
import MerchGallery from './MerchGallery';
import { GoodsCard } from './MerchCollection';
import {useCart} from '@/lib/cartContext';

const money = cents => '$'+(cents/100).toFixed(2);
async function checkout(body) {
  const {data}=await base44.functions.invoke('merchCheckout',body);
  if (!data || data.error) throw Error(data?.error || 'Checkout unavailable');
  return data;
}

function Purchase({variant, user, product}) {
  const {addItem}=useCart();
  const [quantity,setQuantity]=useState(1);
  const [unit,setUnit]=useState(variant.retailCents);
  useEffect(()=>{
    let active=true;
    checkout({mode:'subtotal',items:[{product_id:'printify:'+variant.sku,quantity:1}]}).then(r=>{
      if(active)setUnit(r.quote.subtotalCents);
    }).catch(()=>{});
    return ()=>{active=false;};
  },[variant.sku]);
  function add(event) {
    addItem({id:'printify:'+variant.sku, title:product.name, category:'merch',
      size:variant.color+' / '+variant.size, image_url:variant.image || product.image,
      price:variant.retailCents/100, shopify_variant_id:variant.id},quantity,{}, {preview:true,triggerElement:event.currentTarget});
  }
  return <div className="goods-purchase space-y-4">
    <p className="text-xl font-semibold">{money(unit)}{unit<variant.retailCents?' · Your at-cost price':''}</p>
    <p className="text-sm">Ships separately from local deliveries. Shipping and tax are calculated at checkout.</p>
    <div className="flex items-center gap-3">
      <div className="goods-stepper flex items-center rounded-xl" role="group" aria-label="Quantity">
        <button className="grid h-11 w-11 place-items-center" disabled={quantity<=1} onClick={()=>setQuantity(quantity-1)} aria-label="Decrease quantity"><Minus size={16}/></button>
        <span aria-live="polite">{quantity}</span>
        <button className="grid h-11 w-11 place-items-center" disabled={quantity>=99} onClick={()=>setQuantity(quantity+1)} aria-label="Increase quantity"><Plus size={16}/></button>
      </div>
      <Button className="nuvira-gradient-button min-h-12 flex-1 gap-2 rounded-xl" onClick={add}><ShoppingBag size={16}/>Add to bag</Button>
    </div>
  </div>;
}
export default function MerchProduct({product}) {
  const {user}=useAuth();const [params,setParams]=useSearchParams();
  const {state} = useLocation();
  const shopQuery = typeof state?.shopQuery === 'string' ? state.shopQuery : '';
  const requestedVariant = params.get('variant');
  const selectedVariant = product.variants.find(item=>item.id===requestedVariant);
  const variant=selectedVariant || product.variants.find(item=>item.retailCents) || product.variants[0];
  const path='/product/'+product.handle+'.html';
  const colors = [...new Set(product.variants.map(item => item.color))];
  const sizes = product.variants.filter(item => item.color === variant.color);
  const chooseColor = color => {
    const choices = product.variants.filter(item => item.color === color);
    setParams({variant:(choices.find(item => item.size === variant.size) || choices[0]).id},{replace:true,preventScrollReset:true,state});
  };
  const drinkware = ['Daily Tumbler','Juice Glass','Press Apron'];
  const pairings = drinkware.includes(product.name)
    ? ['Juice Glass','Press Apron','Daily Tumbler','Embroidered Cuff Beanie','Logo Tee']
    : /Hoodie|Crewneck/.test(product.name)
      ? ['Heavyweight Logo Tee','Embroidered Cuff Beanie','Daily Tumbler','Two-Tone Cap','Logo Tee']
      : ['Everyday Fleece Hoodie','Two-Tone Cap','Daily Tumbler','Heavyweight Logo Tee','Logo Crewneck'];
  const suggestions = [...new Set([...pairings, ...products.map(item => item.name)])]
    .filter(name => name !== product.name).map(name => products.find(item => item.name === name)).filter(Boolean).slice(0,4);
  return <div className="goods-detail" data-native-shop={isNativeAppRuntime() || undefined}>
    <SEO title={product.name} description={product.summary} image={variant.image || product.image} canonicalPath={path}/>
    <CustomerBackLink to={{pathname: '/shop', search: shopQuery}} className="goods-back"><ArrowLeft size={16}/>Back to shop</CustomerBackLink>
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
            {sizes.length===1 ? <span>{variant.size}</span> : sizes.map(item=><button key={item.id} aria-pressed={item.id===variant.id} onClick={()=>setParams({variant:item.id},{replace:true,preventScrollReset:true,state})}>{item.size}{item.outOfStock?' · Sold out':''}</button>)}
          </fieldset>
        </div>
        {variant.outOfStock ? <p role="status">Out of stock in this selection.</p> : variant.retailCents ? <Purchase key={variant.sku+'-'+(user?.id || 'guest')} variant={variant} user={user} product={product}/> : <p role="status">Pricing for this selection is being confirmed.</p>}
        <details className="goods-facts"><summary>Product details</summary>
          <dl>{Object.entries(product.specifications).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </details>
      </section>
    </div>
    <section className="goods-pair"><div><h2>Pair it with</h2><Link to="/shop">Shop all products <span aria-hidden="true">↗</span></Link></div>
      <div className="goods-grid">{suggestions.filter(Boolean).map(item=><GoodsCard key={item.handle} product={item}/>)}</div>
    </section>
  </div>;
}
