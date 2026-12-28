// The English version of the add-on. The sources are written in French; src/lang/en/NAME.txt gives, for src/…/NAME.js, the
// pieces of source to replace, two lines each:
//   - the French piece, exactly as it is in the source (it may hold ${…}, so that the words can change places)
//   + the English one
// (a line starting with # is a note). Every piece is replaced wherever it is found, longest first, in one pass.
// The build stops when a piece is no longer in the source, and when French text is left in the English version: a new
// text therefore always comes with its translation.
import fs from 'node:fs';

export function readPairs(file) {
  const pairs = [];
  let fr = null;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.startsWith('- ')) {
      if (fr != null) throw new Error(`${file}:${i + 1}: two French lines in a row`);
      fr = line.slice(2);
    } else if (line.startsWith('+ ') || line === '+') {
      if (fr == null) throw new Error(`${file}:${i + 1}: English line without its French one`);
      pairs.push([fr, line.slice(2)]);
      fr = null;
    } else if (line.trim() && !line.startsWith('#')) throw new Error(`${file}:${i + 1}: unexpected line`);
  });
  return pairs;
}

// the text of the strings and templates of a script, with their line (comments and code left out)
export function literals(src) {
  const out = [];
  const lineAt = (i) => src.slice(0, i).split('\n').length;
  const ctx = [{ tpl: false, depth: 0 }];
  let i = 0, start = 0, prev = '';
  const top = () => ctx[ctx.length - 1];
  while (i < src.length) {
    const c = src[i];
    if (top().tpl) {
      if (c === '\\') { i += 2; continue; }
      if (c === '`') { out.push([start, src.slice(start, i)]); ctx.pop(); prev = '"'; i++; continue; }
      if (c === '$' && src[i + 1] === '{') { out.push([start, src.slice(start, i)]); ctx.push({ tpl: false, depth: 0 }); prev = ''; i += 2; continue; }
      i++;
      continue;
    }
    if (c === '/' && src[i + 1] === '/') { const j = src.indexOf('\n', i); i = j < 0 ? src.length : j; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      out.push([i, src.slice(i + 1, j)]);
      i = j + 1;
      prev = '"';
      continue;
    }
    if (c === '`') { ctx.push({ tpl: true }); i++; start = i; continue; }
    if (c === '/' && (!prev || '(,=:[!&|?{};+-*%<>~^'.includes(prev) || /\b(return|typeof|case|in|of)\s*$/.test(src.slice(Math.max(0, i - 12), i)))) {
      let j = i + 1, cls = false;
      for (; src[j] !== '/' || cls; j++) { if (src[j] === '\\') j++; else if (src[j] === '[') cls = true; else if (src[j] === ']') cls = false; }
      i = j + 1;
      while (/[a-z]/i.test(src[i])) i++;
      prev = '/';
      continue;
    }
    if (c === '{') top().depth++;
    if (c === '}') {
      if (!top().depth && ctx.length > 1) { ctx.pop(); i++; start = i; continue; }
      top().depth--;
    }
    if (!/\s/.test(c)) prev = c;
    i++;
  }
  return out.map(([at, text]) => [lineAt(at), text]);
}

const FRENCH = / [:;!?](?=\s|$|<)|[àâçèêëîïôùûœ«»]|é(?!(mon|dex|block|bloc)s?\b)|(?<![\w-])(le|la|les|des|du|une|un|est|et|pour|avec|dans|sur|ton|ta|tes|par|qui|que|plus|pas|ce|cette|au|aux|en|il|ils|niveau|rang|Niv|Nv|chromatique|sans|contre|équipe|boîte)(?![\w-])/i;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function toEnglish(src, file, name) {
  const pairs = readPairs(file);
  const map = new Map(pairs);
  if (map.size !== pairs.length) throw new Error(`${file}: the same French piece twice: ${pairs.map((p) => p[0]).filter((x, i, a) => a.indexOf(x) !== i)[0]}`);
  const used = new Set();
  const all = new RegExp([...map.keys()].sort((a, b) => b.length - a.length).map(esc).join('|'), 'g');
  let out = src.replace(all, (m) => { used.add(m); return map.get(m); });
  out = out.replace(/(\d|\}) %(?!\w)/g, '$1%'); // "50 %" is "50%" in English
  const unused = [...map.keys()].filter((k) => !used.has(k));
  const left = literals(out).filter(([, t]) => t !== 'en' && FRENCH.test(t.replace(/<[^>]*>|https?:\S+/g, (h) => (h.startsWith('<') ? (h.match(/(title|placeholder|alt|aria-label)="[^"]*/g) || []).join(' ') : ''))));
  const errors = [...unused.map((k) => `no longer in the source: ${k}`), ...left.map(([l, t]) => `line ${l}, still French: ${t.trim().slice(0, 200)}`)];
  if (errors.length) throw new Error(`English version of ${name}: ${errors.length} problem(s)\n  ${errors.slice(0, 60).join('\n  ')}`);
  return out;
}

// one script holding both versions: only the one of the chosen language runs (PCE_LANG, see src/shared/lang.js)
export const both = (fr, en) => `(() => {\nconst fr = function () {\n${fr}\n};\nconst en = function () {\n${en}\n};\n(globalThis.PCE_LANG === 'en' ? en : fr)();\n})();\n`;
