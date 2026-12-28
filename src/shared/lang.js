// The add-on speaks French and English. It follows the game's language (French if the game is in French, English for
// every other language), unless the player chooses one at the bottom of the calculator.
// Loaded before everything else: sets PCE_LANG ('fr' or 'en'), which says which of the two versions of each script runs
// (see build/i18n.mjs). The one text file written in both languages at once.
'use strict';
globalThis.PCELang = {
  KEY: 'pce-lang', // the player's choice: 'fr', 'en', or nothing (automatic)
  GAME_KEY: 'pokecatch.lang', // the game's own setting: 'auto' (or nothing), 'fr', 'en', 'de'…
  pick(choice, game) {
    if (choice === 'fr' || choice === 'en') return choice;
    if (game && game !== 'auto') return game === 'fr' ? 'fr' : 'en';
    // as the game does: the browser's first language that the game speaks
    for (const l of navigator.languages || [navigator.language || '']) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (['fr', 'en', 'es', 'de', 'zh', 'ko', 'ja'].includes(c)) return c === 'fr' ? 'fr' : 'en';
    }
    return 'en';
  },
  label: 'Langue · Language',
  options: [['', 'Auto (langue du jeu · game language)'], ['fr', 'Français'], ['en', 'English']],
  // shown once another language has been chosen, in that language
  reload: {
    fr: ['L’addon sera en français au prochain chargement de la page.', 'Recharger maintenant'],
    en: ['The add-on will be in English the next time the page loads.', 'Reload now'],
  },
};
globalThis.PCE_LANG = (() => {
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  return globalThis.PCELang.pick(get(globalThis.PCELang.KEY), get(globalThis.PCELang.GAME_KEY));
})();
