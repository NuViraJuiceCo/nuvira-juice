import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

export default function MerchGallery({ product, variant }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photos = [...new Set([variant.image, ...product.gallery].filter(Boolean))];
  const move = step => setIndex(current => (current + step + photos.length) % photos.length);
  const alt = index === 0 && variant.image ? product.name + ' in ' + variant.color : product.name + ', product photo ' + (index + 1);
  const control = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card';
  if (!photos.length) return <div className="grid min-h-64 place-items-center rounded-2xl bg-secondary px-6 text-center">A photo for this selection is currently unavailable.</div>;
  const controls = photos.length > 1 && <div className="flex items-center justify-center gap-4 py-2">
    <button className={control} aria-label="Previous photo" onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
    <span aria-live="polite" className="text-sm tabular-nums">{index+1} of {photos.length}</span>
    <button className={control} aria-label="Next photo" onClick={()=>move(1)}><ChevronRight size={18}/></button>
  </div>;
  return <div className="nv-product-gallery md:px-4 xl:px-0">
    <button className="relative block h-[44vh] min-h-[260px] w-full overflow-hidden bg-secondary/40 md:rounded-[28px] xl:h-[min(64vh,620px)]" aria-label={'Enlarge '+alt} onClick={()=>dialog.current.showModal()}>
      <img src={photos[index]} alt={alt} className="h-full w-full object-contain"/>
      <span className="absolute bottom-3 right-3 rounded-full border bg-card p-3"><Expand size={16}/></span>
    </button>
    {controls}
    <dialog ref={dialog} aria-label={product.name+' photo gallery'} className="m-auto w-[min(94vw,840px)] rounded-2xl bg-card p-3 text-foreground backdrop:bg-black/70"
      onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);}}>
      <div className="flex items-center justify-between gap-3 pl-2"><strong>{product.name}</strong><button className={control} aria-label="Close gallery" onClick={()=>dialog.current.close()}><X size={18}/></button></div>
      <img src={photos[index]} alt={alt} className="mx-auto h-[60vh] w-full object-contain"/>{controls}
    </dialog>
  </div>;
}
