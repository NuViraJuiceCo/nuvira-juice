import fs from 'node:fs';
import path from 'node:path';

export function verifyBrowserModules(bundle, excludedPackages) {
  const found = new Set();
  for (const chunk of Object.values(bundle)) {
    if (chunk.type !== 'chunk') continue;
    for (const id of Object.keys(chunk.modules)) {
      const normalized = id.replaceAll('\\', '/');
      for (const name of excludedPackages) {
        if (normalized.includes(`/node_modules/${name}/`)) found.add(name);
      }
    }
  }
  if (found.size) throw new Error(`Excluded dependencies entered browser output: ${[...found].sort().join(', ')}`);
}

// This validates web output only; it is not authorization for a native/backend release.
export function browserDependencyBoundary() {
  let root;
  let policy;
  return {
    name: 'website-dependency-boundary',
    apply: 'build',
    configResolved(config) { root = config.root; },
    buildStart() {
      policy = JSON.parse(fs.readFileSync(path.join(root, 'config/release/browser-dependency-policy.json'), 'utf8'));

    },
    generateBundle(_options, bundle) {
      verifyBrowserModules(bundle, policy.excluded_browser_packages);
    },
  };
}
