#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { verifyBrowserModules, browserDependencyBoundary } from '../ci/browser-dependency-boundary.mjs';

const policy = JSON.parse(fs.readFileSync('config/release/browser-dependency-policy.json', 'utf8'));
const bundle = id => ({ 'example.js': { type: 'chunk', modules: { [id]: { renderedLength: 1 } } } });
verifyBrowserModules(bundle('/repo/node_modules/@capacitor-firebase/messaging/dist/esm/index.js'), policy.excluded_browser_packages);
for (const name of policy.excluded_browser_packages) {
  assert.throws(() => verifyBrowserModules(bundle(`/repo/node_modules/${name}/index.js`), policy.excluded_browser_packages));
  assert.throws(() => verifyBrowserModules(bundle(`C:\\repo\\node_modules\\${name.replaceAll('/', '\\')}\\index.js`), policy.excluded_browser_packages));
}
verifyBrowserModules({ 'asset.css': { type: 'asset' } }, policy.excluded_browser_packages);
const plugin = browserDependencyBoundary();
assert.equal(plugin.apply, 'build');
plugin.configResolved({ root: process.cwd() });
plugin.buildStart();
plugin.generateBundle({}, bundle('/repo/src/App.jsx'));
assert.throws(() => plugin.generateBundle({}, bundle('/repo/node_modules/@grpc/grpc-js/build/src/index.js')));
assert.match(fs.readFileSync('vite.config.js', 'utf8'), /browserDependencyBoundary\(\)/);
const baseline = JSON.parse(fs.readFileSync('config/release/diagnostic-baseline.json', 'utf8'));
assert.deepEqual(baseline.audit.vulnerability_waivers, []);
console.log('Browser dependency boundary passed');
