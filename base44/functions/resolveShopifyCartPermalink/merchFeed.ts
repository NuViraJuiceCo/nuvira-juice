import { readMerchInventory } from '../../shared/merchInventory.ts';
import { merchShopifyClient } from '../../shared/merchShopify.ts';
import { merchSubtotal, previewSelections } from '../../shared/merchCatalog.mjs';
function xml(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
export async function merchFeed(req: Request) {
  if (req.method !== 'GET') return new Response(null,{status:405});
  if (Deno.env.get('MERCH_PAYMENTS_ENABLED') !== 'true') return new Response('Collection pending',{status:503});
  try {
    const variants = await readMerchInventory(await merchShopifyClient());
    const selections = new Map(previewSelections().flatMap(p=>p.variants.map(v=>[v.sku,v])));
    const rows = variants.map(v=>{
      const retail = merchSubtotal(null,[{product_id:'printify:'+v.sku,quantity:1}]).subtotalCents;
      if (Math.round(Number(v.price)*100)!==retail) throw Error('Price mismatch');
      const selection = selections.get(v.sku);
      const id = v.id.split('/').pop();
      const link = 'https://nuvirajuice.com/product/'+encodeURIComponent(v.product.handle)+'.html?variant='+id;
      const fields = {id,item_group_id:v.product.id.split('/').pop(),title:v.product.title+' – '+selection.color+' / '+selection.size,
        description:v.product.description,link,image_link:(v.image||v.product.featuredImage).url,
        availability:v.product.status==='ACTIVE' && v.inventoryQuantity>0?'in_stock':'out_of_stock',condition:'new',
        price:(retail/100).toFixed(2)+' USD',brand:'NuVira Juice Co.',color:selection.color,size:selection.size};
      return '<item>'+Object.entries(fields).map(([name,value])=>'<g:'+name+'>'+xml(value)+'</g:'+name+'>').join('')+'</item>';
    });
    return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>NuVira Goods</title><link>https://nuvirajuice.com/merch</link><description>NuVira merchandise</description>'+rows.join('')+'</channel></rss>',
      {headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'public, max-age=300'}});
  } catch {return new Response('Catalog temporarily unavailable',{status:503});}
}
