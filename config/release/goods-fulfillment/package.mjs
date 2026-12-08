// Package the reviewed checkout and receipt for independent Base44 deployment.
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../../', import.meta.url));
const output = process.argv[2];
if (!output) throw Error('Pass the output functions directory.');
const checkout = path.join(root,'base44/functions/createPaymentIntent/entry.ts');
const source = await readFile(checkout,'utf8');
const before = '    const submittedRequestBody = await req.json();';
if (source.split(before).length !== 2) throw Error('Review the checkout request boundary before packaging.');
const scoped = source.replace(before, before + `
    if (submittedRequestBody?.mode === 'guest_order_status') {
      return await readGuestOrderStatus(base44, submittedRequestBody);
    }
    if (submittedRequestBody?.bag_version !== 1 ||
        !Array.isArray(submittedRequestBody.items) ||
        !submittedRequestBody.items.some(item => String(item?.product_id || '').startsWith('printify:')) ||
        !submittedRequestBody.items.some(item => !String(item?.product_id || '').startsWith('printify:')) ||
        (submittedRequestBody.mode && submittedRequestBody.mode !== 'prepare_route_review')) {
      return Response.json({error:'A mixed NuVira bag is required.'},{status:400});
    }`);
for (const [name, input] of [
  ['nuviraMixedBagCheckout',{stdin:{contents:scoped,resolveDir:path.dirname(checkout),sourcefile:checkout,loader:'ts'}}],
  ['nuviraGoodsPaymentReceipt',{entryPoints:[fileURLToPath(new URL('receipt.ts',import.meta.url))]}],
]) {
  const dir = path.resolve(output,name);
  await mkdir(dir,{recursive:true});
  await build({...input,outfile:path.join(dir,'entry.ts'),bundle:true,platform:'neutral',format:'esm',
    target:'es2022',external:['npm:*','node:*']});
  await writeFile(path.join(dir,'function.jsonc'), JSON.stringify({name,entry:'entry.ts'}));
}
