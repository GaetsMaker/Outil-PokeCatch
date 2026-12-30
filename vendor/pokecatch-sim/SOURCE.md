# Moteur de combat : pokecatch-sim

`engine.js` est copié sans modification depuis le projet open source
[nukoahgnay/pokecatch-sim](https://github.com/nukoahgnay/pokecatch-sim) (fichier `src/engine.js` de la branche `main`,
récupéré le 29/12/2026, données du jeu v0.6.353 ; sha256 `23498b93…96f435`), sous licence MIT (voir `LICENSE` dans ce dossier).

Ce moteur reproduit les combats de PokeCatch (boss légendaires, Élite I à V, rangs, goûts, bonus
chromatique, météo, statuts), lit la sauvegarde du jeu et cherche les équipes avec le meilleur taux de
victoire. L'addon l'utilise tel quel, à ces quelques ajouts près ; l'interface en français, la lecture automatique de la sauvegarde
et l'intégration au navigateur sont propres à l'addon.

**Quelques petits ajouts à la construction.** `build/build.mjs` (fonction `patchEngine`) ajoute au combat de
Ligue (`simulateLeagueGym`) de la copie construite, et seulement à elle : un Pokémon peut commencer le combat avec
moins de PV (`startHp`), et le résultat donne les PV qui restent à chacun (`hpLeft`). La Fabrique de bonbons s'en
sert, car les PV restent d'un combat à l'autre. Pour le Souterrain, un Pokémon peut aussi commencer le combat avec
son statut (`startSt`), et le résultat donne le statut qui reste à chacun (`stLeft`) et la durée du combat en actions
(`steps`). Elle ajoute aussi la règle du jeu sur les Pokémon prêtés par les
amis : un seul par équipe (dans `validateTeam` et dans la recherche d'équipe, `canAdd`), et deux règles du jeu
depuis la v0.6.354 : la rage d'un légendaire monte de 6 / (Pokémon encore debout) à chaque coup reçu, donc plus vite
quand l'équipe perd des Pokémon ; un légendaire chromatique a 15 % de stats en plus. Ce fichier-ci reste identique à
celui du projet.

Pour mettre le moteur à jour : recopier `src/engine.js` du projet à la place de ce fichier, puis
relancer `node build/build.mjs`.
