// Cross-check the authored token map against the shipped design platform.
// tools/dsh-tokens.txt is a snapshot of the --dsw-* names defined by DSH.
import fs from 'node:fs';

const client = fs.readFileSync('client.js', 'utf8');
const snapshot = fs.readFileSync(new URL('./dsh-tokens.txt', import.meta.url), 'utf8');
const shipped = new Set(
  snapshot
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
);

const match = client.match(/const THEME_CSS = `([\s\S]*?)`;/);
if (!match) throw new Error('THEME_CSS not found');
const css = match[1];

const darkAt = css.indexOf('body[data-ds-dark-theme]');
const lightCss = css.slice(0, darkAt);
const darkCss = css.slice(darkAt);

const names = (text) => new Set(text.match(/--dsw-[a-z0-9-]+(?=\s*:)/g) ?? []);
const light = names(lightCss);
const dark = names(darkCss);

const unknown = [...new Set([...light, ...dark])].filter((n) => !shipped.has(n));
const lightOnly = [...light].filter((n) => !dark.has(n));
const darkOnly = [...dark].filter((n) => !light.has(n));

console.log(`shipped tokens: ${shipped.size}`);
console.log(`light tokens: ${light.size}  dark tokens: ${dark.size}`);
console.log(`unknown: ${unknown.length}`, unknown);
console.log(`light-only: ${lightOnly.length}`, lightOnly);
console.log(`dark-only: ${darkOnly.length}`, darkOnly);

const braces = (css.match(/{/g) ?? []).length === (css.match(/}/g) ?? []).length;
console.log(`braces balanced: ${braces}`);
