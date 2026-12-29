# D'où viennent ces données

| Fichier | Contenu | Origine |
|---|---|---|
| `game-data.json` | règles et données du jeu | [pokecatch-sim](https://github.com/nukoahgnay/pokecatch-sim), licence MIT (texte dans `vendor/pokecatch-sim/LICENSE`) ; PV et force des boss Élite et chromatiques remis à jour d'après le jeu v0.6.354 |
| `move-names.csv` | noms des attaques, anglais et français | [PokéAPI](https://github.com/PokeAPI/pokeapi) (voir sa licence dans son dépôt) |
| `pokemon-fr.json`, `pokemon-en.json` | noms, types, lieux de capture, en français et en anglais | noms : PokéAPI ; lieux : [PokeCatch Online Guide](https://github.com/eeeeeeeedison/pokecatch-online-guide), les explications longues réécrites plus court (`build/places.mjs`) |
| `sprite-sheet.json` | images des Pokémon | images du jeu, prises dans le même guide |

Pokémon et les noms associés sont des marques de Nintendo, Game Freak et Creatures.

Pour les mettre à jour : `node build/import-data.mjs DOSSIER` (le script dit quels fichiers mettre dans `DOSSIER`).
