// Conecta el panel con la extension: la configura sola y ejecuta al instante.
(function () {
  if (location.hostname.indexOf('social-campaign-worker-ai.') !== 0) return;
  function say(text) { window.postMessage({ sc: 'ext', text: text }, location.origin); }
  window.addEventListener('message', function (e) {
    if (e.source !== window || !e.data || e.data.sc !== 'panel') return;
    chrome.runtime.sendMessage({ type: 'panel', action: e.data.action, token: e.data.token, user: e.data.user, id: e.data.id }, function (r) {
      say(chrome.runtime.lastError || !r ? 'La extensión no respondió. Recargala y apretá F5.' : r.text);
    });
  });
  function next() {
    chrome.storage.local.get('st', function (o) {
      var st = o.st || {};
      window.postMessage({ sc: 'next', at: Math.max(st.nextAt || 0, st.pauseUntil || 0) }, location.origin);
    });
  }
  next();
  function power() {
    chrome.storage.local.get('cfg', function (o) { window.postMessage({ sc: 'power', on: !o.cfg || o.cfg.enabled !== false, limit: o.cfg && o.cfg.limitSet ? o.cfg.maxPerDay : 0 }, location.origin); });
  }
  power();
  function capture() {
    chrome.storage.local.get(['capture', 'captured', 'scan', 'scanInfo'], function (o) {
      window.postMessage({ sc: 'capture', on: !!o.capture, list: o.captured || [], scan: o.scan ? o.scanInfo || { state: 'running', text: 'Iniciando...' } : (o.scanInfo || null) }, location.origin);
    });
  }
  capture();
  chrome.storage.onChanged.addListener(function (c) {
    if (c.st) next();
    if (c.cfg) power();
    if (c.capture || c.captured || c.scan || c.scanInfo) capture();
    if (c.ev && c.ev.newValue) window.postMessage({ sc: 'ev', kind: c.ev.newValue.kind, name: c.ev.newValue.name, text: c.ev.newValue.text, at: c.ev.newValue.at }, location.origin);
    if (c.status && c.status.newValue) say(c.status.newValue.text); });
  // Mantiene despierta la extension mientras el panel esta abierto.
  setInterval(function () { try { chrome.runtime.sendMessage({ type: 'alive' }); } catch (e) {} }, 20000);
  window.postMessage({ sc: 'ready' }, location.origin);
})();
