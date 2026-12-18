// Builds each demo: _src/page.html (shared structure) + _src/themes/<name>.html (head, hero, body class)
// → <name>/index.html. Run: node _src/build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..');
const page = readFileSync(join(SRC, 'page.html'), 'utf8');

function parseTheme(text, name) {
  const parts = text.split(/<!--(HEAD|HERO|BODY)-->\n?/);
  const map = {};
  for (let i = 1; i < parts.length; i += 2) map[parts[i]] = parts[i + 1];
  for (const k of ['HEAD', 'HERO', 'BODY']) {
    if (map[k] === undefined) throw new Error(`${name}: missing <!--${k}--> block`);
  }
  return map;
}

for (const file of readdirSync(join(SRC, 'themes')).filter(f => f.endsWith('.html'))) {
  const name = file.replace(/\.html$/, '');
  const t = parseTheme(readFileSync(join(SRC, 'themes', file), 'utf8'), name);
  const html = page
    .replace('%%HEAD%%', () => t.HEAD.trim())
    .replace('%%HERO%%', () => t.HERO.trimEnd())
    .replace('%%BODY%%', () => t.BODY.trim());
  if (html.includes('%%')) throw new Error(`${name}: unreplaced token`);
  mkdirSync(join(OUT, name), { recursive: true });
  writeFileSync(join(OUT, name, 'index.html'), html);
  console.log(`built ${name}/index.html`);
}
