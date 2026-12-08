import React, { useRef, useState } from 'react';
import { merchImageProps } from '@/lib/merchImages';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

export default function MerchGallery({ product, variant }) {
  const dialog = useRef(null);
  const [enlarged, setEnlarged] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [failedPhotos, setFailedPhotos] = useState([]);
  const photos = [...new Set([variant.image, ...(product.galleryByColor?.[variant.color] || product.gallery || [])].filter(Boolean))]
    .filter(src => !failedPhotos.includes(src));
  const index = Math.max(0, photos.indexOf(selectedPhoto));
  function skipUnavailable(src) {
    setFailedPhotos(previous => previous.includes(src) ? previous : [...previous, src]);
  }
  const move = step => setSelectedPhoto(photos[(index + step + photos.length) % photos.length]);
  const shownColor = product.variants.find(item=>item.image===photos[index])?.color || (product.galleryByColor ? variant.color : null);
  const alt = shownColor ? product.name+' in '+shownColor : product.name+', product photo '+(index+1);
  const control = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card';
  if (!photos.length) return <div className="grid min-h-64 place-items-center rounded-2xl bg-secondary px-6 text-center">A photo for this selection is currently unavailable.</div>;
  const controls = photos.length > 1 && <div className="flex items-center justify-center gap-4 py-2">
    <button className={control} aria-label="Previous photo" onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
    <span aria-live="polite" className="text-sm tabular-nums">{index+1} of {photos.length}</span>
    <button className={control} aria-label="Next photo" onClick={()=>move(1)}><ChevronRight size={18}/></button>
  </div>;
  return <div className="goods-gallery">
    <button className="goods-main-photo" aria-label={'Enlarge '+alt} onClick={()=>{setEnlarged(true);dialog.current.showModal();}}>
      <img {...merchImageProps(photos[index], [480, 768, 1200, 1600], '(max-width: 767px) 94vw, 50vw')} onError={()=>skipUnavailable(photos[index])} alt={alt} className="h-full w-full object-contain"/>
      <span><Expand size={16}/></span>
    </button>
    {shownColor && shownColor!==variant.color && <p className="goods-photo-caption">Pictured in {shownColor}. Selected color: {variant.color}.</p>}
    {photos.length>1 && <div className="goods-filmstrip" role="group" aria-label="Product photos">{photos.map((src,i)=><button key={src} aria-label={'Show photo '+(i+1)+' of '+photos.length} aria-pressed={index===i} onClick={()=>setSelectedPhoto(src)}><img {...merchImageProps(src, [80, 160, 240], '72px')} onError={()=>skipUnavailable(src)} alt="" loading="lazy"/></button>)}</div>}
    <dialog onClose={()=>setEnlarged(false)} ref={dialog} aria-label={product.name+' photo gallery'} className="m-auto w-[min(94vw,840px)] rounded-2xl bg-card p-3 text-foreground backdrop:bg-black/70"
      onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);}}>
      <div className="flex items-center justify-between gap-3 pl-2"><strong>{product.name}</strong><button className={control} aria-label="Close gallery" onClick={()=>dialog.current.close()}><X size={18}/></button></div>
      {enlarged && <img src={photos[index]} onError={()=>skipUnavailable(photos[index])} alt={alt} className="mx-auto my-2 block max-h-[60dvh] max-w-full rounded-xl object-contain"/>}{controls}
    </dialog>
  </div>;
}
