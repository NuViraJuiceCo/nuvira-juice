import catalog from './merch-products.json' with { type: 'json' };
import { onQualityHold } from '../../base44/shared/merchHold.mjs';

const paused = catalog.filter(product => onQualityHold(product.name));
export const pausedHandles = new Set(paused.map(product => product.handle));
const pausedIds = new Set(paused.flatMap(product => product.variants.flatMap(v => ['printify:' + v.sku, v.id])));
export const availableLine = id => !pausedIds.has(String(id));
export default catalog.filter(product => !onQualityHold(product.name));
