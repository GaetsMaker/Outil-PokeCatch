// Web Worker of the Firefox page: runs the battle engine off the page (see calc-handler.js).
'use strict';
self.PCE_LANG = self.name; // the language of the progress messages, given by the page that starts the Worker
importScripts('engine.js', 'calc-handler.js');
const handle = self.PCECalcHandler(self.PCBossEngine);
self.onmessage = ({ data }) => handle(data, (out) => self.postMessage(out));
