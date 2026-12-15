// Require approval of a physical sew-out before restoring these styles.
const held = new Set(['Two-Tone Cap', 'Foam Trucker Hat', 'Embroidered Cuff Beanie']);
export const onQualityHold = name => held.has(String(name || '').replace(/^NuVira /i, ''));
