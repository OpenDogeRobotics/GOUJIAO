import { spawnSync } from 'node:child_process';
import { mkdtemp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const disabledFiles = [
  'proxy.ts',
  'src/app/api/chat/route.ts',
  'src/app/api/search/route.ts',
];
const backup = await mkdtemp(resolve(root, '.pages-build-'));
const moved = [];

async function prefixPublicAssetLinks(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await prefixPublicAssetLinks(path);
      continue;
    }
    if (!['.html', '.md', '.rsc', '.txt', '.json'].includes(extname(entry.name))) continue;
    const original = await readFile(path, 'utf8');
    const updated = original
      .replaceAll('src="/opendoge/', 'src="/GOUJIAO/opendoge/')
      .replaceAll('href="/opendoge/', 'href="/GOUJIAO/opendoge/')
      .replaceAll('"src":"/opendoge/', '"src":"/GOUJIAO/opendoge/')
      .replaceAll('"href":"/opendoge/', '"href":"/GOUJIAO/opendoge/')
      .replaceAll('](/opendoge/', '](/GOUJIAO/opendoge/');
    if (updated !== original) await writeFile(path, updated);
  }
}

try {
  for (const relativePath of disabledFiles) {
    const source = resolve(root, relativePath);
    const destination = resolve(backup, relativePath.replaceAll('/', '__'));
    await rename(source, destination);
    moved.push([source, destination]);
  }

  const result = spawnSync(process.execPath, [resolve(root, 'node_modules/next/dist/bin/next'), 'build'], {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      GITHUB_PAGES: 'true',
      NEXT_PUBLIC_BASE_PATH: '/GOUJIAO',
      NEXT_PUBLIC_STATIC_SITE: 'true',
    },
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
  if (result.status === 0) {
    const output = resolve(root, '.next-pages');
    await prefixPublicAssetLinks(output);
    await writeFile(resolve(output, '.nojekyll'), '');
  }
} finally {
  for (const [source, destination] of moved.reverse()) {
    await rename(destination, source);
  }
  await rm(backup, { recursive: true, force: true });
}
