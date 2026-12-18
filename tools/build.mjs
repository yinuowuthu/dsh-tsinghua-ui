// Build client.js from client.src.js, inlining the emblem and campus views
// from assets/ as data URIs. Run from the package root: node tools/build.mjs
import fs from 'node:fs';

const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;

let out = fs.readFileSync('client.src.js', 'utf8');
out = out.replace('__SEAL__', dataUri('assets/seal.png', 'image/png'));
for (const key of ['lockup', 'wordmark']) {
  out = out.replace(`__${key}__`, dataUri(`assets/${key}.png`, 'image/png'));
}
for (const file of fs.readdirSync('assets')) {
  const match = /^scene-(\w+)\.jpg$/.exec(file);
  if (match) out = out.replace(`__SCENE_${match[1]}__`, dataUri(`assets/${file}`, 'image/jpeg'));
}

const left = out.match(/__(lockup|wordmark|SEAL|SCENE_\w+)__/);
if (left) throw new Error(`unfilled placeholder ${left[0]}`);
fs.writeFileSync('client.js', out);
console.log(`client.js ${(out.length / 1024 / 1024).toFixed(2)} MB`);
