import { cp, mkdir, rm } from 'node:fs/promises';

const outDir = 'dist';

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await cp('index.html', `${outDir}/index.html`);
await cp('src', `${outDir}/src`, { recursive: true });

console.log(`Built static site into ${outDir}/`);