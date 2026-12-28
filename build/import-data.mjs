// Refreshes data/ from the sources it was made from (only needed when the game's data change):
//   node build/import-data.mjs SOURCES
// SOURCES is a folder with game-data.json (pokecatch-sim), move_names.csv (PokeAPI), addon-data.json (names and places,
// made from the community guide) and sprite-sheet.json (the Pokémon pictures in one sheet).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { placesOf } from './places.mjs';

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node build/import-data.mjs SOURCES'); process.exit(1); }
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data');
const read = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const put = (f, t) => { fs.writeFileSync(path.join(OUT, f), t); console.log(`${f} ${(t.length / 1024).toFixed(0)} KB`); };

put('game-data.json', JSON.stringify(JSON.parse(read('game-data.json'))));
// moves: the English and French names only (languages 9 and 5)
const [head, ...rows] = read('move_names.csv').trim().split('\n');
put('move-names.csv', [head, ...rows.filter((r) => ['5', '9'].includes(r.split(',')[1]))].join('\n') + '\n');
// Pokémon: names, type names, and where to find each one (a few places, how a legendary is met, what it evolves from), in
// French and in English (build/places.mjs)
const addon = JSON.parse(read('addon-data.json'));
const where = placesOf(addon);
const TYPE_EN = Object.fromEntries(Object.keys(addon.typeFr).map((t) => [t, t[0].toUpperCase() + t.slice(1)]));
for (const [lang, i, types] of [['fr', 0, addon.typeFr], ['en', 1, TYPE_EN]]) {
  const poke = Object.fromEntries(Object.entries(addon.poke).map(([id, p]) => [id, p[i]]));
  put(`pokemon-${lang}.json`, JSON.stringify({ poke, types, where: where[lang] }));
}
const spr = read('sprite-sheet.json');
JSON.parse(spr);
put('sprite-sheet.json', spr);
