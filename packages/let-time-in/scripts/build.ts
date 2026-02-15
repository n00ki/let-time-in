/// <reference types="bun-types" />

import { copyFile, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const packageRoot = process.cwd();
const srcDir = join(packageRoot, 'src');
const distDir = join(packageRoot, 'dist');

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });

const cssContent = await readFile(join(srcDir, 'let-time-in.css'), 'utf8');
await writeFile(join(distDir, 'let-time-in.css'), cssContent);
await writeFile(join(packageRoot, 'let-time-in.css'), cssContent);

const moduleBuild = await Bun.build({
  entrypoints: [join(srcDir, 'index.ts')],
  outdir: distDir,
  format: 'esm',
  target: 'browser',
  minify: true,
  sourcemap: 'none'
});

if (!moduleBuild.success) {
  for (const log of moduleBuild.logs) {
    console.error(log);
  }
  throw new Error('Failed to build module output.');
}

const browserBuild = await Bun.build({
  entrypoints: [join(srcDir, 'browser.ts')],
  outdir: distDir,
  target: 'browser',
  minify: true,
  sourcemap: 'none'
});

if (!browserBuild.success) {
  for (const log of browserBuild.logs) {
    console.error(log);
  }
  throw new Error('Failed to build browser output.');
}

await rename(join(distDir, 'browser.js'), join(distDir, 'let-time-in.js'));
await copyFile(join(distDir, 'let-time-in.js'), join(packageRoot, 'let-time-in.js'));
