// Where to find a Pokémon, in French and English, from the community guide's entries (addon-data.json). The guide writes
// a place as "Ch.2 Route 3 (Night)", which its French dictionary (addon.fr) translates; its long explanations (fossils, Mega
// Stones, legendaries) are written again here, short, in both languages.
const fold = (s) => s.replace(/\s+/g, ' ').trim();

// how the legendaries whose entry is not a plain sentence are met (by Pokémon id)
const MOUNT = (item, itemFr, extra = '', extraFr = '') => [
  `Sinnoh · Colonnes Lances · Posséder Créhelf, Créfollet et Créfadet, et trouver l’${itemFr} au Mont Couronné (Ch.51 ou Ch.58)${extraFr}`,
  `Sinnoh · Spear Pillar · Own Uxie, Mesprit and Azelf, and find the ${item} on Mt. Coronet (Ch.51 or Ch.58)${extra}`];
const GLASS = (a, aFr) => [
  `Unys · Sanctuaire de l’Abondance · Posséder ${aFr}, et trouver le Miroir Sacré sur la Route 14 (Ch.84)`,
  `Unova · Abundant Shrine · Own ${a}, and find the Reveal Glass on Route 14 (Ch.84)`];
const ARCEUS = ['Cette forme ne s’attrape pas directement : elle vient d’Arceus (world boss, après la Ligue de Sinnoh)',
  'This form can’t be caught directly: it comes from Arceus (World boss, after the Sinnoh League)'];
const LEGENDS = {
  377: ['Hoenn · Ruines du Désert · Avoir le Badge Balance, puis y montrer un Pokémon Combat de ton équipe',
    'Hoenn · Desert Ruins · Have the Balance Badge, then show a Fighting-type Pokémon from your team there'],
  378: ['Hoenn · Grotte de l’Île · Avoir le Badge Poing, y choisir « Attendre » et rester 120 secondes dans la salle',
    'Hoenn · Island Cave · Have the Knuckle Badge, choose “Wait” there and stay in the hall for 120 seconds'],
  379: ['Hoenn · Tombeau Ancien · Avoir le Badge Plume, puis y montrer un Pokémon Vol de ton équipe',
    'Hoenn · Ancient Tomb · Have the Feather Badge, then show a Flying-type Pokémon from your team there'],
  386: ['Hoenn · Île Aurore · Franchir l’étage 40 de la Tour de Combat, puis y échanger 1 000 PCo contre le billet de l’Île Aurore. La forme change chaque semaine',
    'Hoenn · Birth Island · Clear floor 40 of the Battle Tower, then trade 1,000 BP there for the Birth Island ticket. The form changes every week'],
  483: MOUNT('Adamant Orb', 'Orbe Adamant'),
  484: MOUNT('Lustrous Orb', 'Orbe Perlé', ', after the Adamant Orb', ', après l’Orbe Adamant'),
  486: ['Sinnoh · Temple de Frimapic · Gagner la Ligue de Sinnoh, mettre Regirock, Regice et Registeel ensemble dans l’équipe d’aventure, puis en montrer un au temple',
    'Sinnoh · Snowpoint Temple · Win the Sinnoh League, put Regirock, Regice and Registeel together in your adventure team, then show one of them at the temple'],
  493: ['Sinnoh · Salle Originelle (world boss) · Gagner la Ligue de Sinnoh, participer au world boss Arceus, puis le capturer une fois son bouclier tombé',
    'Sinnoh · Hall of Origin (World boss) · Win the Sinnoh League, take part in the Arceus World boss, then catch it once its shield has fallen'],
  643: ['Unys · Tour Dragospire · Gagner la Ligue d’Unys, et trouver le Galet Blanc au Château Enfoui (Ch.70)',
    'Unova · Dragonspiral Tower · Win the Unova League, and find the Light Stone in the Relic Castle (Ch.70)'],
  644: ['Unys · Tour Dragospire · Gagner la Ligue d’Unys, et trouver le Galet Noir au Château Enfoui (Ch.70), après le Galet Blanc',
    'Unova · Dragonspiral Tower · Win the Unova League, and find the Dark Stone in the Relic Castle (Ch.70), after the Light Stone'],
  645: ['Unys · Sanctuaire de l’Abondance · Gagner la Ligue d’Unys, mettre Boréas et Fulguris ensemble dans l’équipe d’aventure, puis en montrer un au sanctuaire',
    'Unova · Abundant Shrine · Win the Unova League, put Tornadus and Thundurus together in your adventure team, then show one of them at the shrine'],
  647: ['Unys · Marais de Flocombe · Gagner la Ligue d’Unys, mettre Cobaltium, Terrakium et Viridium ensemble dans l’équipe d’aventure, puis en montrer un au marais',
    'Unova · Moor of Icirrus · Win the Unova League, put Cobalion, Terrakion and Virizion together in your adventure team, then show one of them at the moor'],
  716: ['Kalos · QG secret de la Team Flare · Gagner la Ligue de Kalos, puis faire éclore un Œuf à 50 cubes (ceux d’avant la Ligue ne comptent pas)',
    'Kalos · Team Flare Secret HQ · Win the Kalos League, then hatch a 50-cube Egg (those hatched before the League don’t count)'],
  717: ['Kalos · QG secret de la Team Flare · Gagner la Ligue de Kalos et battre 30 000 Pokémon au total (ceux d’avant la Ligue comptent)',
    'Kalos · Team Flare Secret HQ · Win the Kalos League and beat 30,000 Pokémon in total (those beaten before the League count)'],
  718: ['Kalos · Grotte Coda · Posséder Xerneas et Yveltal, et trouver 100 Cellules Zygarde (5 % de chance par combat sauvage gagné à Kalos, par exemple au Ch.85)',
    'Kalos · Terminus Cave · Own Xerneas and Yveltal, and find 100 Zygarde Cells (5% chance per wild battle won in Kalos, for example in Ch.85)'],
  719: ['Kalos · Grotte Miroitante · Posséder Strassie (dans les hordes de la Grotte Miroitante, Ch.89)',
    'Kalos · Reflection Cave · Own Carbink (found in the hordes of Reflection Cave, Ch.89)'],
  49201: ['Sinnoh · Paradis Fleuri · Trouver la Gracidée au Pré de Floraville (Ch.50), le jour, avec Shaymin dans ton équipe',
    'Sinnoh · Flower Paradise · Find the Gracidea in Floaroma Meadow (Ch.50), by day, with Shaymin in your team'],
  64101: GLASS('Tornadus and Landorus', 'Boréas et Démétéros'),
  64201: GLASS('Thundurus and Landorus', 'Fulguris et Démétéros'),
  64501: GLASS('Landorus', 'Démétéros'),
};

// the guide's long explanations: [what it looks like, French, English] ($1… = the captured text, already translated:
// {p} a Pokémon name, {l} a place, {w} a weather)
const RULES = [
  [/^(Ch\.\d+) Pokémon Tower: return with the Silph Scope/, () => ['$1 Tour Pokémon : y revenir avec le Scope Sylphe (Repaire Rocket, Ch.6) et battre le fantôme', '$1 Pokémon Tower: come back with the Silph Scope (Rocket Hideout, Ch.6) and beat the ghost']],
  [/^Game Corner Pachinko \(Shiny\): (?:Clear the|Reach) (\w+)(?: League)?\. Spend ([\d,]+) Coins in tier (\d)/, (m, t) => [`Pachinko du Casino (chromatique, une seule fois) : ${m[1] === 'Kanto' ? 'gagner la Ligue de Kanto' : `arriver à ${t.region(m[1])}`}, puis dépenser ${m[2].replace(',', ' ')} jetons au palier ${m[3]}`,
    `Game Corner Pachinko (shiny, once only): ${m[1] === 'Kanto' ? 'win the Kanto League' : `reach ${m[1]}`}, then spend ${m[2]} Coins on tier ${m[3]}`]],
  [/^(Ch\.\d+ [^:]+): (?:choose|pick up) the ([^.]+)\. Revive it (?:at|in) (.+?)\.$/, (m, t) => [`${t.lab(m[1])} : ${t.fossil(m[2])}, puis le ranimer ${m[3] === 'the museum' ? 'au musée' : `(${t.lab(m[3])})`}`,
    `${m[1]}: take the ${m[2]}, then revive it ${m[3] === 'the museum' ? 'in the museum' : `(${m[3]})`}`]],
  [/^(Ch\.\d+ [^:]+): choose Tyrunt or Amaura/, (m, t) => [`${t.tr(m[1])} : choisir Ptyranidur ou Amagara, ranimé tout de suite`, `${m[1]}: choose Tyrunt or Amaura, revived at once`]],
  [/^Christmas Gifts, day 25/, () => ['Cadeau de Noël du 25 décembre 2026 (à prendre avant le 1er janvier 2027)', 'Christmas gift of 25 December 2026 (to claim before 1 January 2027)']],
  [/^After the Kalos League, defeat eligible wild ([^.]+?) on these routes\..*Base chance: ([\d.]+)%/, (m, t) => [`Méga-Gemme : après la Ligue de Kalos, battre des ${t.names(m[1], ' / ')} sauvages sur ces routes (${t.n(m[2])} % de chance, qui monte)`,
    `Mega Stone: after the Kalos League, beat wild ${m[1]} on these routes (${m[2]}% chance, rising)`]],
  [/^After the Kalos League, defeat the (normal|shiny) boss during a (Ch\.\d+) (?:(?:Kanto|Johto|Hoenn|Sinnoh) )?([^(]+) \((\w+)\) window/, (m, t) => [`Méga-Gemme${m[1] === 'shiny' ? ' chromatique' : ''} : après la Ligue de Kalos, battre le boss ${m[1] === 'shiny' ? 'chromatique' : 'normal'} de ${m[2]} ${t.place(m[3])}, ${t.weather(m[4])} (3 % de chance, qui monte)`,
    `${m[1] === 'shiny' ? 'Shiny ' : ''}Mega Stone: after the Kalos League, beat the ${m[1]} boss of ${m[2]} ${m[3]} ${t.when(m[4])} (3% chance, rising)`]],
  [/^After the Kalos League, use the Lumiose Game Corner Coin Pusher\. Each drop costs 10 Coins\..*Eligible drop ([\d,]+)/, (m) => [`Méga-Gemme : après la Ligue de Kalos, au pousse-pièces du Casino d’Illumis (elle arrive après ${m[1].replace(',', ' ')} jetons lancés)`,
    `Mega Stone: after the Kalos League, at the Coin Pusher of the Lumiose Game Corner (it comes after ${m[1]} drops)`]],
  [/^After the Kalos League, battle at (Ch\.\d+) \w+ · ([^(]+?)(?: \((\w+)\))? with ([^.]+)\./, (m, t) => [`Méga-Gemme : après la Ligue de Kalos, combattre à ${m[1]} ${t.place(m[2])}${m[3] ? `, ${t.weather(m[3])},` : ''} avec ${t.names(m[4], ' + ', ' et ')} dans l’équipe (1 % de chance tous les 15 combats, qui monte)`,
    `Mega Stone: after the Kalos League, battle at ${m[1]} ${m[2]}${m[3] ? ` ${t.when(m[3])}` : ''} with ${m[4].replace(' + ', ' and ')} in your team (1% chance every 15 battles, rising)`]],
  [/^Post-League: hatch a (normal|shiny) Kangaskhan/, (m) => [`Méga-Gemme : après la Ligue, faire éclore un Kangourex ${m[1] === 'shiny' ? 'chromatique' : 'normal'} à la Pension (déjà fait : ça compte)`, `Mega Stone: after the League, hatch a ${m[1]} Kangaskhan at the Day Care (one already hatched counts)`]],
  [/^Post-League: keep a (normal|shiny) Audino/, (m) => [`Méga-Gemme : après la Ligue, laisser un Nanméouïe ${m[1] === 'shiny' ? 'chromatique' : 'normal'} à la Pension pendant l’éclosion de 25 Œufs`, `Mega Stone: after the League, leave a ${m[1]} Audino at the Day Care while 25 Eggs hatch`]],
  [/^Post-League: own a (normal|shiny) Rank 5 (\S+)/, (m, t) => [`Méga-Gemme : après la Ligue, posséder ${t.names(m[2])}${m[1] === 'shiny' ? ' chromatique' : ''} au rang 5 (déjà fait : ça compte)`, `Mega Stone: after the League, own a ${m[1] === 'shiny' ? 'shiny ' : ''}Rank 5 ${m[2]} (one you already have counts)`]],
  [/^Post-League: reach Battle Tower best floor (\d+)/, (m) => [`Méga-Gemme : après la Ligue, atteindre l’étage ${m[1]} de la Tour de Combat (déjà fait : ça compte)`, `Mega Stone: after the League, reach floor ${m[1]} of the Battle Tower (already done counts)`]],
  [/^After the Kalos League, open Supreme Geodes from floor 150\+/, () => ['Méga-Gemme : après la Ligue de Kalos, dans les Géodes suprêmes (Tour de Combat, étage 150 et plus ; sûre à la 45e)', 'Mega Stone: after the Kalos League, in Supreme Geodes (Battle Tower, floor 150 and up; guaranteed by the 45th)']],
  [/^Clear the Kalos League and own (\S+)\. On Tuesday.*Legendary Mega Raid at ([^.]+)\./, (m, t) => [`Raid Méga légendaire du mardi (${t.place(m[2])}) : gagner la Ligue de Kalos et posséder ${t.names(m[1])}`, `Tuesday’s Legendary Mega Raid (${m[2]}): win the Kalos League and own ${m[1]}`]],
  [/^(Ch\.\d+) Tower of Mastery: defeat Korrina/, () => ['$1 Tour Maîtrise : battre Cornélia après avoir reçu Lucario', '$1 Tower of Mastery: beat Korrina once you have received Lucario']],
  [/^After the Kalos League, defeat Korrina/, () => ['Méga-Gemme chromatique : après la Ligue de Kalos, battre Cornélia à la Tour Maîtrise (Ch.90)', 'Shiny Mega Stone: after the Kalos League, beat Korrina at the Tower of Mastery (Ch.90)']],
  [/^(Ch\.\d+) Sycamore Lab: pick (\S+) and defeat/, (m, t) => [`${m[1]} Labo du Prof. Platane : choisir ${t.names(m[2])} et battre le Prof. Platane`, `${m[1]} Sycamore’s Lab: choose ${m[2]} and beat Prof. Sycamore`]],
  [/^(Ch\.\d+ [^:]+): defeat mandatory boss (Mega \S+)/, (m, t) => [`${t.tr(m[1])} : battre le boss ${t.names(m[2])}`, `${m[1]}: beat the boss ${m[2]}`]],
];
const FOSSILS = { 'Helix Fossil': 'prendre le Nautile', 'Dome Fossil': 'prendre le Fossile Dôme', 'Old Amber': 'prendre le Vieil Ambre', 'Root Fossil': 'prendre le Fossile Racine', 'Claw Fossil': 'prendre le Fossile Griffe', 'Skull Fossil': 'prendre le Fossile Crâne', 'Armor Fossil': 'prendre le Fossile Armure', 'Cover Fossil': 'prendre le Fossile Plaque', 'Plume Fossil': 'prendre le Fossile Plume' };
const LABS = { 'Ch.7 Cinnabar Lab': 'Labo de Cramois’Île, Ch.7', 'Ch.68 Nacrene Museum': 'Musée de Maillard, Ch.68', 'Ch.37 Devon Corporation': 'Devon SARL, Ch.37', 'Ch.1 Pewter Museum': 'Ch.1 Musée d’Argenta', 'Ch.49 Oreburgh Mining Museum': 'Ch.49 Musée Minier de Charbourg' };
const WEATHER_EN = { Gale: 'in a gale', Rain: 'in the rain', Storm: 'during a thunderstorm', Fog: 'in the fog', Sun: 'in the sun', Night: 'at night', Snow: 'in the snow', Blizzard: 'in a blizzard' };
const WEATHER = { Gale: 'par bourrasque', Rain: 'sous la pluie', Storm: 'pendant l’orage', Fog: 'dans le brouillard', Sun: 'au soleil', Night: 'la nuit', Snow: 'sous la neige', Blizzard: 'pendant le blizzard' };
// what the guide's French dictionary leaves in English, or words badly
const TIDY_FR = [[/Pokédex de Unys/g, 'Pokédex d’Unys'], [/Ligue de Unys/g, 'Ligue d’Unys'], [/scénario Cadeau/g, 'cadeau de l’histoire'], [/daytime, including morning/g, 'le jour, matin compris'],
  [/Cramois'Ile/g, 'Cramois’Île'], [/^(Ch\.\d+) Combat Dojo/, '$1 Dojo de Combat'], [/Avec le Devon Scope/g, 'avec le Devon Scope'], [/Après la quête/g, 'après la quête'],
  [/« Heat Motisma »/, '« Motisma Chaleur »'], [/« Wash Motisma »/, '« Motisma Lavage »'], [/« Frost Motisma »/, '« Motisma Froid »'], [/« Fan Motisma »/, '« Motisma Hélice »'], [/« Mow Motisma »/, '« Motisma Tonte »'],
  [/^(\w+) Pokédex (\d+) espèces enregistrées/, '$2 espèces dans le Pokédex de $1'], [/· (\w+) Pokédex (\d+) espèces enregistrées/, '· Avoir $2 espèces dans le Pokédex de $1'],
  [/boss mondial/g, 'world boss'], [/Terminer la Ligue/g, 'Gagner la Ligue'], [/ : ni, sauvage/, ' : ni sauvage'], [/Posséder (\S+); Battre \1 en/, 'Posséder $1 et le battre en'], [/; Battre /g, ', et battre '], [/ pour obtenir Orbe Platiné/, ' pour obtenir l’Orbe Platiné'], [/ pour obtenir (Module|Vase)/, ' pour obtenir le $1'], [/, Blizzard\b/g, ', blizzard'], [/\s*\(garanti\)/, '']];
const TIDY_EN = [[/· Owned /g, '· Own '], [/ Pokédex reach (\d+) species/, ' · Have $1 species in the Sinnoh Pokédex'], [/Sinnoh · Acuity Cavern · Sinnoh ·/, 'Sinnoh · Acuity Cavern ·'], [/Collect (\w+) Pokédex All ([^·]+?)-type Pokémon/, 'Catch every $2-type Pokémon of the $1 Pokédex'],
  [/Collect #(\d+)~#(\d+) All ([^·]+?)-type Pokémon/, 'Catch every $3-type Pokémon from no. $1 to no. $2'], [/Clear the/g, 'Win the'], [/Own (\S+); Defeat (Elite \w+) \1 to get/, 'Own $1 and beat it in $2 to get'], [/; Defeat /g, ', and beat '], [/ to get (Griseous|Douse|Shock|Burn|Chill|Prison)/, ' to get the $1'], [/\s*\(guaranteed\)/, ''], [/Defeat /g, 'Beat '], [/(\w+) Roaming/, 'Roaming in $1']];
const tidy = (s, list) => fold(list.reduce((a, [re, to]) => a.replace(re, to), s));

export function placesOf(addon) {
  const tr = (s) => tidy(addon.fr?.[s] ?? s, TIDY_FR);
  const byEn = new Map(Object.values(addon.poke).map((p) => [p[1], p[0]]));
  // a place alone ("Lake of Rage"), taken from the entries of its chapters ("Ch.21 Lake of Rage")
  const place = (s) => {
    for (const [en, fr] of Object.entries(addon.fr || {})) { const m = /^Ch\.\d+ (.+)$/.exec(en); if (m && m[1] === s) return tidy(fr, TIDY_FR).replace(/^Ch\.\d+ /, ''); }
    const known = { 'Cerulean Cave': 'Caverne Azurée', 'Southern Island': 'Île du Sud', 'Cave of Origin': 'Grotte Origine', 'Sky Pillar': 'Pilier Céleste', 'Reflection Cave': 'Grotte Miroitante', 'Glitter Lighthouse': 'Phare d’Oliville', 'Mt. Pyre Summit': 'Sommet du Mont Mémoria', 'Routes 12–13': 'Routes 12–13' };
    if (known[s] || /^Route \d+$/.test(s)) return known[s] || s;
    throw new Error(`place without a French name: ${s}`);
  };
  const names = (s, sep = ' / ', out = sep) => s.split(sep).map((n) => {
    if (!byEn.has(n)) throw new Error(`Pokémon without a French name: ${n}`);
    return byEn.get(n);
  }).join(out);
  const t = { tr, lab: (l) => LABS[l] || tr(l), when: (w) => { if (!WEATHER_EN[w]) throw new Error(`weather: ${w}`); return WEATHER_EN[w]; }, place, names, weather: (w) => { if (!WEATHER[w]) throw new Error(`weather: ${w}`); return WEATHER[w]; }, fossil: (f) => { if (!FOSSILS[f]) throw new Error(`fossil: ${f}`); return FOSSILS[f]; }, region: (r) => (r === 'Unova' ? 'Unys' : r), n: (x) => x.replace('.', ',') };
  const one = (en) => {
    for (const [re, make] of RULES) {
      const m = re.exec(en);
      if (m) return make(m, t).map((s) => s.replace(/\$1/g, m[1]));
    }
    return [tr(en), tidy(en, TIDY_EN)];
  };
  const fr = {}, en = {};
  for (const d of addon.dex || []) {
    const f = {}, e = {};
    if (d.where?.length) { const w = d.where.slice(0, 3).map(one); f.w = w.map((x) => x[0]); e.w = w.map((x) => x[1]); }
    if (d.where?.length > 3) f.more = e.more = d.where.length - 3;
    if (d.legend) {
      const id = Math.floor(d.id / 100);
      const l = LEGENDS[d.id] || (id === 386 && LEGENDS[386]) || (id === 493 && ARCEUS) || [tr(d.legend), tidy(d.legend, TIDY_EN)];
      [f.l, e.l] = l;
    }
    if (d.from) {
      f.f = [d.from[0], tr(d.from[1]).replace(/\bN\.(\d+)/, 'niveau $1').replace(/^(Monter|Objet)/, (x) => x.toLowerCase())];
      e.f = [d.from[0], d.from[1].replace(/\bLv\.(\d+)/, 'level $1').replace(/^(Item|Level)/, (x) => x.toLowerCase()).replace('Daytime', 'by day').replace('Nighttime', 'at night').replace(/Rain or Storm or Fog/, 'in rain, storm or fog').replace('Turn device', 'turn the device').replace('in party', 'in the team')];
    }
    if (d.catch) f.c = e.c = d.catch;
    if (Object.keys(f).length) { fr[d.id] = f; en[d.id] = e; }
  }
  const all = JSON.stringify([fr, en]);
  const han = /[^"]*[\u3400-\u9fff][^"]*/.exec(all);
  if (han) throw new Error(`Chinese left: ${han[0]}`);
  return { fr, en };
}
