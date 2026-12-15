import ProductSort from '@/components/shop/ProductSort';
import React from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import products from '@/lib/saleMerch';
import { merchImageProps } from '@/lib/merchImages';
import './merch.css';

const departments = ['All goods', 'Apparel', 'Headwear', 'Accessories'].filter(key => key === 'All goods' || products.some(p => department(p.name) === key));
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
export function department(name = '') {
  if (/Cap|Hat|Beanie/.test(name)) return 'Headwear';
  if (/Hoodie|Crewneck|Tee/.test(name)) return 'Apparel';
  return 'Accessories';
}
function cover(product) {
  const options = product.variants?.filter(v => v.image && !v.outOfStock) || [];
  return options.find(v => v.color === coverColors[product.name]) || options.find(v => v.image === product.image) || options[0];
}
export function prices(product) {
  if (product.legacy) return [Math.round(product.legacy.price * 100)];
  return product.variants.filter(v => !v.outOfStock && v.retailCents > 0).map(v => v.retailCents);
}
function path(product, variant) {
  if (product.legacy) return product.legacy.path || '/shop?filter=merch';
  return '/product/'+product.handle+'.html'+(variant ? '?variant='+variant.id : '');
}
export function GoodsCard({product, onAdd}) {
  const location = useLocation();
  const shopQuery = location.pathname === '/shop' ? location.search : location.state?.shopQuery;
  const variant = cover(product);
  const colors = new Set(product.variants?.map(v => v.color));
  const amounts = prices(product);
  const price = amounts.length ? (Math.min(...amounts) !== Math.max(...amounts) ? 'From ' : '')+money(Math.min(...amounts)) : 'Check availability';
  const detail = product.legacy?.sizes?.join(' / ') || (colors.size > 1 ? colors.size+' colors' : variant?.color === 'Standard' ? variant.size : variant?.color);
  return <article className="goods-card">
    <Link to={path(product,variant)} state={shopQuery ? {shopQuery} : undefined}>
      <div className="goods-card-photo" data-portrait={['Heavyweight Logo Tee', 'Logo Crewneck'].includes(product.name) || undefined}><img {...merchImageProps(variant?.image || product.image, [240, 400, 640, 960], '(max-width: 680px) 48vw, (max-width: 1024px) 33vw, 320px')} alt="" loading="lazy" width="500" height="500"/>
        {!product.legacy && <span aria-hidden="true"><ArrowUpRight size={17}/></span>}</div>
      <div className="goods-card-info"><h3>{product.name}</h3><span>{price}</span></div>
      {detail && <p className="goods-card-color">{detail}</p>}
    </Link>
    {product.legacy && onAdd && <button className="goods-quick-add" aria-label={'Add '+product.name+' to bag'} disabled={!product.legacy.is_available}
      onClick={event=>onAdd(product.legacy,event.currentTarget)}><Plus size={17}/></button>}
  </article>;
}

export const featuredGoods = [
  ...featuredOrder.map(name => products.find(product => product.name === name)).filter(Boolean),
  ...products.filter(product => !featuredOrder.includes(product.name)),
];
export function matchesGoods(product, search) {
  const category = department(product.name);
  const terms = [
    'NuVira Goods merch', category, product.name,
    category === 'Headwear' ? 'hats' : '',
    /\bTee\b/i.test(product.name) ? 'shirts t-shirts tshirts tees' : '',
    product.summary || product.legacy?.description, ...(product.variants || []).map(v => v.color),
  ].join(' ').toLowerCase();
  return search.trim().toLowerCase().split(/\s+/).every(word => terms.includes(word));
}

export default function MerchCollection({items = [], onAdd, search}) {
  const [params,setParams] = useSearchParams();
  const selected = departments.includes(params.get('goods')) ? params.get('goods') : departments[0];
  const sort = ['ascending','descending'].includes(params.get('sort')) ? params.get('sort') : 'featured';
  function select(key,value,defaultValue) {
    const next = new URLSearchParams(params);
    if (value === defaultValue) next.delete(key);
    else next.set(key,value);
    setParams(next,{replace:true,preventScrollReset:true});
  }
  const legacy = items.filter(item=>departments.includes(department(item.name)) && !products.some(product=>path(product)===item.path))
    .map(item=>({handle:item.id,name:item.name,image:item.image_url,legacy:item}));
  const sorted = [...featuredGoods, ...legacy].filter(product =>
    (selected === departments[0] || department(product.name) === selected) && matchesGoods(product, search)
  );
  if (sort !== 'featured') sorted.sort((a,b)=>(sort==='ascending'?1:-1)*(Math.min(...prices(a))-Math.min(...prices(b))));
  const hero = products.find(p=>p.name==='Logo Crewneck');
  const selectedCover = cover(hero);
  return <div className="goods-store">
    {!search.trim() && selected === departments[0] && sort === 'featured' && (
      <Link className="shop-goods-feature" to={path(hero, selectedCover)}>
        <div><h2>{hero.name}</h2><p>{selectedCover.color}</p><span>Shop crewneck <ArrowRight size={16} aria-hidden="true" /></span></div>
        <div className="shop-goods-feature-photo"><img {...merchImageProps(selectedCover.image, [240, 400, 640], '(max-width: 680px) 42vw, 300px')} alt="" width="720" height="720" /></div>
      </Link>
    )}
    <section className="goods-catalog" aria-label="Shop NuVira goods"><h2 className="sr-only">Shop the collection</h2><div className="goods-tools">
      <div role="group" aria-label="Product category" className="goods-filters">{departments.map(name=><button key={name} aria-pressed={selected===name} onClick={()=>select('goods',name,departments[0])}>{name}</button>)}</div>
      <div className="goods-order"><span className="goods-count" aria-live="polite">{sorted.length} products</span><ProductSort value={sort} onChange={value => select('sort', value, 'featured')} /></div>
    </div>
    <div className="storefront-product-grid grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-4">{sorted.map(product=><GoodsCard key={product.handle} product={product} onAdd={onAdd}/>)}</div>
    {!sorted.length && <div role="status" className="py-10 text-center"><p className="font-semibold">No matching goods</p><button className="min-h-11 underline" onClick={() => {
      const next = new URLSearchParams(params);
      next.delete('q');
      next.delete('goods');
      setParams(next, { replace: true, preventScrollReset: true });
    }}>See all goods</button></div>}
    </section>
  </div>;
}
