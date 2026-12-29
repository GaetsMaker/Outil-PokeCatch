# Pour les développeurs

```
src/shared/               calculateur (calc-core.js), simulation des combats (calc-handler.js), styles (calc.css),
                          placement d'une équipe dans le jeu (game-team.js), boutons sur les pages des légendaires
                          (game-buttons.js), choix de la langue (lang.js)
src/lang/en/              la version anglaise des textes, un fichier par script (voir « Les deux langues »)
src/firefox/              version Firefox : onglet du calculateur, Worker, script de la page du jeu, page d'arrière-plan
                          (calculs demandés par les boutons du jeu), manifest
src/orion/                version Orion et script : panneau sur la page du jeu (overlay.js), manifest
src/changes.json          nouveautés de chaque version (dist/version.json, lu par l'annonce de mise à jour)
data/                     données du jeu, noms et lieux en français et en anglais, images des Pokémon (origine : data/SOURCES.md)
assets/items.json         images des objets du jeu utilisées comme icônes, en une planche (build/items.py)
assets/fonts/             police Jersey 15 (OFL) et sa licence
icons/                    icônes de l'extension (dessinées par build/icons.py)
vendor/pokecatch-sim/     moteur de combat (MIT), copié tel quel (petits ajouts à la construction) : voir SOURCE.md
build/                    build.mjs (construction), i18n.mjs (version anglaise), config.json (dépôt de publication), import-data.mjs et
                          places.mjs (données, lieux de capture), items.py, icons.py
dist/                     les fichiers à installer, et version.json
```

`node build/build.mjs` reconstruit les trois versions dans `dist/` (il faut Node et la commande `zip`, rien d'autre à installer).

## Les deux langues

Les sources sont écrites en français. `src/lang/en/NOM.txt` donne la version anglaise de chaque morceau de texte de `NOM.js`, sur deux
lignes : `- le texte français, tel qu'il est dans la source` puis `+ le texte anglais` (avec les `${…}`, qui peuvent changer de place).
Chaque fichier construit contient les deux versions, et une seule s'exécute, selon la langue du jeu ou le choix du joueur.

La construction s'arrête si un texte français n'a pas de version anglaise, ou si un morceau traduit n'existe plus dans la source : quand
tu changes un texte, change aussi sa ligne dans `src/lang/en/`. Les noms des Pokémon, des types et les lieux sont dans
`data/pokemon-fr.json` et `data/pokemon-en.json`.

## Publier une nouvelle version

1. Augmente `version` dans `src/orion/manifest.json` et `src/firefox/manifest.json`.
2. Ajoute la version et ses nouveautés en haut de `src/changes.json`, en français (`notes`) et en anglais (`en`).
3. Lance `node build/build.mjs`, puis envoie tout, `dist/` compris : les joueurs sont prévenus à la prochaine ouverture du jeu (au
   plus tard 6 heures après), et le script se met à jour tout seul.
4. Pour que les téléchargements soient comptés, publie la version sur GitHub (**Releases**, **Draft a new release**), avec l'étiquette
   `vX.Y.Z` et les trois fichiers de `dist/`, sans changer leurs noms : `outil-pokecatch-orion.zip`, `outil-pokecatch-firefox.xpi` et
   `outil-pokecatch.user.js`.
5. Une fois la version en ligne, mets son numéro dans `release` (`build/config.json`), reconstruis et envoie : l'annonce dans l'outil donne
   alors les fichiers de cette version, qui sont comptés. Sinon, elle garde ceux de `dist/`, qui ne le sont pas.

L'adresse des mises à jour vient de `build/config.json` : si le dépôt change de nom ou de propriétaire, corrige-la et reconstruis.

### Les téléchargements

`https://api.github.com/repos/GaetsMaker/Outil-PokeCatch/releases` donne le nombre de téléchargements de chaque fichier
(`download_count`). Sont comptés : les fichiers pour Orion et pour Firefox. Le script ne l'est pas : il s'installe et se met à jour
depuis `dist/` (`@downloadURL`), pour que ses mises à jour marchent même si une version n'est pas publiée dans les Releases.

## Bon à savoir

- Au démarrage, le calculateur télécharge les données de pokecatch-sim et les prend si elles sont plus récentes que celles de `data/`
  (`meta.syncedAt`) ; sinon, ou sans réseau, il garde celles de `data/`.
- Les résultats gardés d'une visite à l'autre sont effacés quand les données du jeu changent. Si tu changes la façon de simuler les
  combats (`patchEngine` dans `build/build.mjs`, ou le moteur), augmente `CALC` dans `calc-core.js` : sinon, les anciens pourcentages restent.
- Nombre de calculs en même temps : 3 si l'appareil annonce au moins 6 cœurs, sinon 2. Pour le forcer (1 à 4), mets `pce-par` dans le
  stockage local de la page du jeu (par exemple `localStorage.setItem('pce-par', '1')` dans la console).
- Les icônes : `python3 -I build/items.py DOSSIER`, à partir des images d'objets du jeu copiées dans `DOSSIER/items/` et `DOSSIER/ui/`.
- Vérification : `npx web-ext lint -s dist/extension` et `npx web-ext lint -s dist/orion` (0 erreur ; les avertissements `innerHTML`
  portent sur du texte échappé).
