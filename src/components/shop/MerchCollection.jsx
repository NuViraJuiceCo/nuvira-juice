import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import products from '@/lib/merch-products.json';
import { merchImageProps } from '@/lib/merchImages';
import './merch.css';

const departments = ['All goods', 'Apparel', 'Headwear', 'Accessories'];
const featuredOrder = [
  'Heavyweight Logo Tee', 'Two-Tone Cap', 'Heavyweight Logo Hoodie', 'Daily Tumbler',
  'Micro-Rib Baby Tee', 'Embroidered Cuff Beanie', 'Logo Crewneck', 'Press Apron',
  'Women’s Heavyweight Crop Tee', 'Foam Trucker Hat', 'Juice Glass', 'Logo Tee', 'Everyday Fleece Hoodie',
];
const coverColors = {
  'Two-Tone Cap': 'Natural / Army', 'Heavyweight Logo Tee': 'Faded Black', 'Heavyweight Logo Hoodie': 'Bone',
  'Embroidered Cuff Beanie': 'Olive', 'Logo Crewneck': 'Pepper', 'Micro-Rib Baby Tee': 'Solid Natural Blend',
  'Foam Trucker Hat': 'Dark Green / White / Dark Green', 'Women’s Heavyweight Crop Tee': 'Faded Bone',
};
const money = cents => '$'+(cents/100).toFixed(2);
function department(name) {
  if (/Cap|Hat|Beanie/.test(name)) return 'Headwear';
  if (/Hoodie|Crewneck|Tee/.test(name)) return 'Apparel';
  return 'Accessories';
}
function cover(product) {
  const options = product.variants?.filter(v => v.image && !v.outOfStock) || [];
  return options.find(v => v.color === coverColors[product.name]) || options.find(v => v.image === product.image) || options[0];
}
function prices(product) {
  if (product.legacy) return [Math.round(product.legacy.price * 100)];
  return product.variants.filter(v => !v.outOfStock && v.retailCents > 0).map(v => v.retailCents);
}
function path(product, variant) {
  if (product.legacy) return product.legacy.path || '/shop?filter=merch';
  return '/product/'+product.handle+'.html'+(variant ? '?variant='+variant.id : '');
}
export function GoodsCard({product, onAdd}) {
  const variant = cover(product);
  const colors = new Set(product.variants?.map(v => v.color));
  const amounts = prices(product);
  const price = amounts.length ? (Math.min(...amounts) !== Math.max(...amounts) ? 'From ' : '')+money(Math.min(...amounts)) : 'Check availability';
  const detail = product.legacy?.sizes?.join(' / ') || (colors.size > 1 ? colors.size+' colors' : variant?.color === 'Standard' ? variant.size : variant?.color);
  return <article className="goods-card">
    <Link to={path(product,variant)}>
      <div className="goods-card-photo"><img {...merchImageProps(variant?.image || product.image, [240, 400, 640, 960], '(max-width: 680px) 48vw, (max-width: 1024px) 33vw, 320px')} alt="" loading="lazy" width="500" height="500"/>
        {!product.legacy && <span aria-hidden="true"><ArrowUpRight size={17}/></span>}</div>
      <div className="goods-card-info"><h3>{product.name}</h3><span>{price}</span></div>
      {detail && <p className="goods-card-color">{detail}</p>}
    </Link>
    {product.legacy && onAdd && <button className="goods-quick-add" aria-label={'Add '+product.name+' to bag'} disabled={!product.legacy.is_available}
      onClick={event=>onAdd(product.legacy,event.currentTarget)}><Plus size={17}/></button>}
  </article>;
}

export default function MerchCollection({items = [], onAdd}) {
  const [params,setParams] = useSearchParams();
  const selected = departments.includes(params.get('goods')) ? params.get('goods') : departments[0];
  const sort = ['ascending','descending'].includes(params.get('sort')) ? params.get('sort') : 'featured';
  function select(key,value,defaultValue) {
    const next = new URLSearchParams(params);
    if (value === defaultValue) next.delete(key);
    else next.set(key,value);
    setParams(next,{replace:true,preventScrollReset:true});
  }
  const legacy = items.filter(item=>!products.some(product=>path(product)===item.path))
    .map(item=>({handle:item.id,name:item.name,image:item.image_url,legacy:item}));
  const sorted = [...featuredOrder.map(name=>products.find(p=>p.name===name)).filter(Boolean),
    ...products.filter(p=>!featuredOrder.includes(p.name)), ...legacy].filter(p=>selected===departments[0] || department(p.name)===selected);
  if (sort !== 'featured') sorted.sort((a,b)=>(sort==='ascending'?1:-1)*(Math.min(...prices(a))-Math.min(...prices(b))));
  const hero = products.find(p=>p.name==='Logo Crewneck');
  const selectedCover = cover(hero);
  return <div className="goods-store">
    <header className="goods-hero"><div className="goods-hero-copy"><h1>NuVira<br/><em>Goods</em></h1><p>Apparel and everyday essentials from our juice company.</p></div>
      <Link className="goods-feature" to={path(hero,selectedCover)}><img {...merchImageProps(selectedCover.image, [400, 640, 960, 1440], '(max-width: 680px) 100vw, 50vw')} alt={'Logo Crewneck in '+selectedCover.color} width="720" height="720" fetchPriority="high"/><span>Shop crewneck <ArrowRight size={18}/></span></Link>
    </header>
    <section className="goods-catalog" aria-label="Shop NuVira goods"><h2 className="sr-only">Shop the collection</h2><div className="goods-tools">
      <div role="group" aria-label="Product category" className="goods-filters">{departments.map(name=><button key={name} aria-pressed={selected===name} onClick={()=>select('goods',name,departments[0])}>{name}</button>)}</div>
      <div className="goods-order"><span className="goods-count" aria-live="polite">{sorted.length} products</span><select aria-label="Sort products" value={sort} onChange={e=>select('sort',e.target.value,'featured')}><option value="featured">Featured</option><option value="ascending">Price: low to high</option><option value="descending">Price: high to low</option></select></div>
    </div>
    <div className="goods-grid">{sorted.map(product=><GoodsCard key={product.handle} product={product} onAdd={onAdd}/>)}</div></section>
  </div>;
}
