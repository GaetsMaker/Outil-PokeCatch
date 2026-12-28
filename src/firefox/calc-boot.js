// Firefox, the calculator's tab: finds the language (the player's choice, else the game's, both kept in the add-on's
// storage: see content.js), then loads the calculator.
'use strict';
(async () => {
  const api = globalThis.browser ?? globalThis.chrome;
  const s = await api.storage.local.get(['langChoice', 'gameLang']).catch(() => ({}));
  globalThis.PCE_LANG = globalThis.PCELang.pick(s.langChoice, s.gameLang);
  document.documentElement.lang = globalThis.PCE_LANG;
  for (const src of ['engine.js', 'calc-core.js', 'calc-page.js']) {
    await new Promise((ok) => { document.body.append(Object.assign(document.createElement('script'), { src, onload: ok, onerror: ok })); });
  }
})();
