// Standalone, same-origin page for the private rollout. No product or price is embedded.
export function previewPage() {
  const nonce = crypto.randomUUID();
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Private merch preview · NuVira</title>
<style nonce="${nonce}">*{box-sizing:border-box}body{margin:0;background:#faf8f0;color:#163a2c;font:16px/1.5 system-ui}main{max-width:40rem;margin:5vh auto;padding:1.5rem}h1{font-size:1.85rem}input,select,button{display:block;width:100%;min-height:46px;font:inherit;padding:.55rem;border-radius:7px;border:1px solid #829388;background:white;color:inherit}label{display:block;margin:.8rem 0}button{margin:1.2rem 0;background:#175a3d;color:white;border:0;font-weight:600}a{color:inherit}output{display:block;white-space:pre-line;font-variant-numeric:tabular-nums}</style></head>
<body><main><a href="/merch">NuVira Goods</a><h1>Private checkout preview</h1><p id="status" role="status">Checking account…</p>
<form hidden><label>Product<select id="product"></select></label><label>Color and size<select id="variant"></select></label>
<label>Street address<input name="address1" required autocomplete="address-line1"></label><label>City<input name="city" required autocomplete="address-level2"></label>
<label>State abbreviation<input name="provinceCode" required minlength="2" maxlength="2" autocomplete="address-level1"></label><label>ZIP code<input name="zip" required autocomplete="postal-code"></label>
<button>Check delivered total</button></form><output aria-live="polite"></output></main>
<script nonce="${nonce}">
const form=document.querySelector('form'), statusText=document.querySelector('#status'), product=document.querySelector('#product'), variant=document.querySelector('#variant'), output=document.querySelector('output');
let products=[],revision=0;
async function quote(body){
  const session=localStorage.getItem('base44_access_token');
  if(!session)throw Error('Sign in to NuVira to use this preview.');
  const r=await fetch(location.pathname+location.search,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session},body:JSON.stringify(body),cache:'no-store'});
  if(!r.ok)throw Error(r.status===403?'This account does not have preview access.':'Unable to confirm this quote. Check your sign-in and address.');
  return r.json();
}
function selectVariants(){variant.replaceChildren(...products[product.selectedIndex].variants.map(v=>new Option(v.color+' · '+v.size,v.sku)))}
product.onchange=selectVariants;
form.oninput=()=>{revision++;output.textContent=''};
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
form.onsubmit=async e=>{e.preventDefault();const current=++revision;output.textContent='Calculating…';try{
  const dest=Object.fromEntries(new FormData(form));const {quote:q}=await quote({mode:'preview_merch_delivery',items:[{product_id:'printify:'+variant.value,quantity:1}],destination:{...dest,countryCode:'US'}});
  if(current===revision)output.textContent=['Merchandise  '+money(q.subtotalCents),q.shippingMethod+'  '+money(q.shippingCents),'Estimated tax  '+money(q.taxCents),'Total  '+money(q.totalCents)].join('\\n');
}catch(e){if(current===revision)output.textContent=e.message}};
quote({}).then(result=>{products=result.products;if(!products.length)throw Error('This account does not have preview access.');product.replaceChildren(...products.map(p=>new Option(p.name,p.id)));selectVariants();statusText.textContent=result.pricingTier==='cost'?'Your at-cost pricing':'Retail pricing';form.hidden=false}).catch(e=>{statusText.textContent=e.message});
</script></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','Content-Security-Policy':`default-src 'none'; connect-src 'self'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`}});
}
