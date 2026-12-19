// Capturador: mientras esta activo, anota los grupos que VOS vas abriendo.
(function () {
  if (window.__scCapture) return;
  window.__scCapture = true;
  var SKIP = /^(feed|discover|joins|create|search|notifications)$/i;
  var GENERIC = /^(facebook|grupos|groups|chats|notificaciones|notifications)?$/i;
  var slug = '', seen = 0, sent = false, lastName = '', badge = null, scanning = false;
  var HEAD = /grupos a los que te (has )?unido|groups you('| ha)ve joined|groups you joined/i;
  var MORE = /^(ver m[aá]s|see more)$/i;
  var STOPLINE = /^(activo|active|[uú]ltima|last active|hace |visto|nuevo|new)/i;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function setInfo(state, found, text) {
    try { chrome.storage.local.set({ scanInfo: { state: state, found: found, text: text, at: Date.now() } }); } catch (e) {}
  }
  function scanOn() { return chrome.storage.local.get('scan').then(function (o) { return !!o.scan; }).catch(function () { return false; }); }

  // Titulo "Grupos a los que te has unido" (se busca por texto, en espanol o ingles).
  function findHeading() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var t = (n.nodeValue || '').trim();
      if (t.length > 3 && t.length < 60 && HEAD.test(t)) return n.parentElement;
    }
    return null;
  }
  function linkName(a) {
    var lines = String(a.innerText || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var keep = [];
    for (var i = 0; i < lines.length; i++) { if (STOPLINE.test(lines[i])) break; keep.push(lines[i]); }
    return clean((keep.length ? keep : lines.slice(0, 1)).join(' '));
  }
  // Enlaces de grupos que estan DESPUES del titulo, solo /groups/<id> (no publicaciones).
  function groupLinks(root, after) {
    var out = [], got = {}, as = root.querySelectorAll('a[href*="/groups/"]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i], u;
      try { u = new URL(a.getAttribute('href'), location.origin); } catch (e) { continue; }
      var m = u.pathname.match(/^\/groups\/([^\/]+)\/?$/);
      if (!m || SKIP.test(m[1]) || got[m[1]]) continue;
      if (!(after.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      got[m[1]] = 1;
      out.push({ slug: m[1], name: linkName(a) || 'Grupo ' + m[1], a: a });
    }
    return out;
  }
  function sectionRoot(h) {
    var root = h;
    while (root.parentElement && root !== document.body && groupLinks(root, h).length < 2) root = root.parentElement;
    return root;
  }
  function clickMore(root, h) {
    var bs = root.querySelectorAll('[role="button"],button,div[tabindex="0"]');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (MORE.test((b.innerText || '').trim()) && (h.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)) { try { b.click(); return true; } catch (e) {} }
    }
    return false;
  }

  function refind(slug) {
    var hh = findHeading();
    if (!hh) return null;
    var ls = groupLinks(sectionRoot(hh), hh);
    for (var i = 0; i < ls.length; i++) if (ls[i].slug === slug) return ls[i];
    return null;
  }
  function currentSlug() {
    var m = location.pathname.match(/^\/groups\/([^\/]+)/);
    return m && !SKIP.test(m[1]) ? m[1] : '';
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // Toca cada grupo de la lista, de arriba hacia abajo: entra, anota nombre y enlace y sigue con el siguiente.
  // Cuando no quedan grupos sin tocar a la vista, baja un poco (y toca "Ver más") hasta que no aparece nada nuevo.
  async function scan() {
    var visited = {}, have = {}, tries = {}, total = 0, idle = 0, waited = 0, guard = 0;
    // Si la pagina se recarga en medio del recorrido, los ya capturados no se vuelven a tocar.
    var st0 = await chrome.storage.local.get(['captured', 'scanInfo']);
    (st0.captured || []).forEach(function (g) { have[g.slug] = 1; });
    if (st0.scanInfo && st0.scanInfo.state === 'running') total = st0.scanInfo.found || 0; // sigue contando si la pagina se recargo
    setInfo('running', 0, 'Buscando la sección "Grupos a los que te has unido"...');
    while (guard++ < 3000) {
      if (!(await scanOn())) return;
      var h = findHeading();
      if (!h) {
        if (++waited > 20) { setInfo('error', total, 'No encontré la sección "Grupos a los que te has unido". Entrá a facebook.com/groups/feed y volvé a probar.'); chrome.runtime.sendMessage({ type: 'scanDone' }); return; }
        await sleep(1000); continue;
      }
      waited = 0;
      var root = sectionRoot(h), links = groupLinks(root, h), next = null;
      for (var i = 0; i < links.length; i++) {
        if (!visited[links[i].slug] && !have[links[i].slug]) { next = links[i]; break; }
      }
      if (!next) {
        idle++;
        setInfo('running', total, 'Bajando en la lista para buscar más grupos... (' + total + ' capturados)');
        clickMore(root, h);
        if (links.length) { try { links[links.length - 1].a.scrollIntoView({ block: 'end' }); } catch (e) {} }
        await sleep(1500);
        if (idle >= 5) break;
        continue;
      }
      idle = 0;
      visited[next.slug] = 1;
      setInfo('running', total, 'Tocando el grupo ' + (total + 1) + ': ' + next.name);
      try { next.a.scrollIntoView({ block: 'center' }); } catch (e) {}
      await sleep(rnd(400, 800));
      // La lista se redibuja sola al bajar: se vuelve a buscar el enlace justo antes de tocarlo
      // (tocar uno "viejo" recarga toda la pagina en vez de entrar al grupo).
      var cur = refind(next.slug);
      if (!cur || !document.contains(cur.a)) {
        delete visited[next.slug];
        tries[next.slug] = (tries[next.slug] || 0) + 1;
        if (tries[next.slug] > 4) { visited[next.slug] = 1; have[next.slug] = 1; total++; chrome.runtime.sendMessage({ type: 'groups', items: [{ slug: next.slug, name: next.name }] }); setInfo('running', total, 'Capturado ' + total + ': ' + next.name); }
        await sleep(500); continue;
      }
      next = cur;
      var before = location.pathname;
      if (currentSlug() !== next.slug) next.a.click();
      var t0 = Date.now(), moved = false;
      while (Date.now() - t0 < 8000) {
        var cs = currentSlug();
        if (cs && (cs === next.slug || location.pathname !== before)) { moved = true; break; }
        await sleep(300);
      }
      if (!moved) {
        // El toque no cambio de pagina: se anota igual desde la lista y se abre el enlace directo.
        have[next.slug] = 1; total++;
        chrome.runtime.sendMessage({ type: 'groups', items: [{ slug: next.slug, name: next.name }] });
        setInfo('running', total, 'Capturado ' + total + ': ' + next.name);
        await sleep(300);
        if (currentSlug() !== next.slug) { location.href = next.a.href; return; }
        continue;
      }
      // Ya adentro del grupo: se espera el titulo para tomar el nombre real.
      await sleep(rnd(1200, 2200));
      var slugNow = currentSlug() || next.slug, f = { name: '' }, t1 = Date.now();
      while (Date.now() - t1 < 4000) { f = findName(slugNow); if (f.sure && f.name) break; await sleep(500); }
      var name = (f.sure && f.name) ? f.name : next.name;
      have[next.slug] = 1; have[slugNow] = 1; visited[slugNow] = 1; total++;
      chrome.runtime.sendMessage({ type: 'groups', items: [{ slug: slugNow, name: name }] });
      setInfo('running', total, 'Capturado ' + total + ': ' + name);
      await sleep(rnd(1200, 2500));
    }
    setInfo('done', total, 'Listo: ' + total + ' grupos capturados.');
    chrome.runtime.sendMessage({ type: 'scanDone' });
  }

  function clean(t) {
    return String(t || '').replace(/^\(\d+\+?\)\s*/, '').replace(/(\s*\|\s*(Facebook|Grupos|Groups))+\s*$/i, '').trim();
  }
  function findName(id) {
    var h = Array.prototype.slice.call(document.querySelectorAll('h1'));
    // Lo mas seguro: el titulo que enlaza a este mismo grupo.
    for (var i = 0; i < h.length; i++) {
      var a = h[i].querySelector('a[href*="/groups/' + id + '"]');
      if (a && !GENERIC.test(clean(a.innerText))) return { name: clean(a.innerText), sure: true };
    }
    for (var j = 0; j < h.length; j++) {
      var t = clean(h[j].innerText);
      if (!GENERIC.test(t)) return { name: t };
    }
    var d = clean(document.title);
    return { name: GENERIC.test(d) ? '' : d };
  }

  setInterval(function () {
    try {
      chrome.storage.local.get(['capture', 'captured', 'captureError', 'scan', 'scanInfo'], function (o) {
        if (!o.capture) { if (badge) { badge.remove(); badge = null; } slug = ''; return; }
        if (!badge) {
          badge = document.createElement('div');
          badge.style.cssText = 'position:fixed;right:12px;top:70px;z-index:2147483647;max-width:320px;padding:10px 14px;border-radius:8px;background:#c4314b;color:#fff;font:14px Arial,sans-serif;pointer-events:none';
          document.documentElement.appendChild(badge);
        }
        var list = o.captured || [];
        badge.textContent = o.scan && o.scanInfo ? o.scanInfo.text + ' (no cierres esta pestaña)' : 'Capturando grupos: ' + list.length + (o.captureError ? '. Error: ' + o.captureError : (list[0] ? '. Ultimo: ' + list[0].name : ''));
        if (o.scan && !scanning) {
          chrome.runtime.sendMessage({ type: 'scanReady' }, function (r) {
            if (chrome.runtime.lastError || !r || !r.go || scanning) return;
            scanning = true;
            scan().catch(function (e) { setInfo('error', 0, 'Error: ' + e.message); }).then(function () { scanning = false; });
          });
        }
        var m = location.pathname.match(/^\/groups\/([^\/]+)/);
        if (!m || SKIP.test(m[1])) { slug = ''; return; }
        if (m[1] !== slug) { slug = m[1]; seen = 0; sent = false; lastName = ''; }
        if (sent || list.some(function (g) { return g.slug === slug; })) return;
        seen++;
        var f = findName(slug);
        var stable = f.name && f.name === lastName;
        lastName = f.name;
        // Facebook cambia de grupo sin recargar: sin titulo enlazado se espera mas.
        if ((f.sure && stable) || (stable && seen >= 4) || seen >= 8) {
          sent = true;
          chrome.runtime.sendMessage({ type: 'group', name: f.name || 'Grupo ' + slug, slug: slug });
        }
      });
    } catch (e) {} // la extension se recargo
  }, 1000);
})();
