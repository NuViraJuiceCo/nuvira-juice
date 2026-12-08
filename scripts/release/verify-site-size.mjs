#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

// Base44 rejects extracted sites above 50 MB. Leave 1 MB of explicit headroom.
export const SITE_SIZE_LIMIT_BYTES = 49_000_000;
export function assertSiteSize(bytes) {
  if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes > SITE_SIZE_LIMIT_BYTES) {
    throw new Error(`Site package is ${bytes} bytes; maximum permitted is ${SITE_SIZE_LIMIT_BYTES} bytes before publishing.`);
  }
  return bytes;
}
export function measureSiteSize(directory) {
  let bytes = 0;
  let files = 0;
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const names = new Set(entries.map(entry => entry.name));
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    // Finder/cloud-sync numbered copies must never silently enter a release.
    const numberedCopy = entry.name.match(/^(.*) \d+(\.[^.]+)$/);
    if (numberedCopy && names.has(`${numberedCopy[1]}${numberedCopy[2]}`)) {
      throw new Error(`Site package contains a numbered copy: ${target}. Rebuild into an empty output directory.`);
    }
    if (entry.isSymbolicLink()) throw new Error(`Site package must not contain a symlink: ${target}`);
    if (entry.isDirectory()) {
      const child = measureSiteSize(target);
      bytes += child.bytes;
      files += child.files;
    } else if (entry.isFile()) {
      bytes += fs.statSync(target).size;
      files++;
    } else throw new Error(`Unsupported site package entry: ${target}`);
  }
  return { bytes, files };
}
export function buildOutputDirectory(args) {
  const { positionals } = parseArgs({ args, options: { mode: { type: 'string' } }, allowPositionals: true });
  if (positionals.length > 1) throw new Error('Supply one build output directory.');
  return path.resolve(positionals[0] || 'dist');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const directory = buildOutputDirectory(process.argv.slice(2));
  const result = measureSiteSize(directory);
  assertSiteSize(result.bytes);
  console.log(JSON.stringify({ ok: true, suite: 'built-site-size', directory, ...result, limit_bytes: SITE_SIZE_LIMIT_BYTES, headroom_bytes: SITE_SIZE_LIMIT_BYTES - result.bytes }));
}
