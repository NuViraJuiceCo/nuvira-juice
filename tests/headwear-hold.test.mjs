import test from 'node:test';
import assert from 'node:assert/strict';
import products from '../src/lib/merch-products.json' with {type:'json'};
import sale, {availableLine, pausedHandles} from '../src/lib/saleMerch.js';
import {previewSelections,merchSubtotal} from '../base44/shared/merchCatalog.mjs';
test('All nine headwear variants stay in history only and fail mixed checkout',()=>{
  const hats=products.filter(p=>/Beanie|Cap|Hat/.test(p.name));
  assert.equal(hats.length,3);
  assert.equal(hats.flatMap(p=>p.variants).length,9);
  assert.deepEqual(sale.map(p=>p.name).sort(),previewSelections().map(p=>p.name).sort());
  const active={product_id:'printify:'+sale[0].variants[0].sku,quantity:1};
  assert.ok(availableLine(active.product_id));
  assert.ok(merchSubtotal(null,[active]).subtotalCents>0);
  for(const hat of hats){
    assert.ok(pausedHandles.has(hat.handle));
    for(const v of hat.variants){
      const id='printify:'+v.sku;
      assert.ok(!availableLine(id) && !availableLine(v.id));
      assert.throws(()=>merchSubtotal(null,[active,{product_id:id,quantity:1}]));
    }
  }
});
