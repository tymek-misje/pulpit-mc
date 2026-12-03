/* Scena MC: widok sceniczny wspólny dla aplikacji (index.html), strony scena/ i pobranego pliku HTML.
   Musi być samowystarczalny: mountStage jest też wklejany do pobranego pliku przez mountStage.toString().
   Wielkość tekstu ustawia się w aplikacji (menu ⋯ → Tekst sceny), zapis w localStorage „mc-stage-fs”. */
var STAGE_CSS = `
.st{position:fixed;inset:0;z-index:100;background:#000;color:#fff;display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,system-ui,sans-serif;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);-webkit-user-select:none;user-select:none;touch-action:manipulation;color-scheme:dark}
.st *{box-sizing:border-box}
.st svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;display:block}

/* Pasek u góry */
.st-top{display:flex;align-items:center;gap:8px;padding:8px max(12px,env(safe-area-inset-right,0px)) 8px max(12px,env(safe-area-inset-left,0px))}
.st-sp{flex:1}
.st-btn{min-width:48px;height:48px;border-radius:14px;border:1px solid #26302b;background:#101512;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.st-count{gap:7px;padding:0 12px;color:#e8eaf0;font-variant-numeric:tabular-nums}
.st-count svg{color:#5fbf93;width:20px;height:20px}
.st-clock{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
.st-wake{width:12px;height:12px;border-radius:50%;background:#555;border:0;padding:0;margin-left:2px}
.st-wake.on{background:#3ecf8e}.st-wake.off{background:#ff8a7a}
.st-modes{display:inline-flex;gap:2px;padding:3px;border-radius:15px;border:1px solid #26302b;background:#101512}
.st-modes button{width:44px;height:44px;border:0;border-radius:11px;background:none;color:#8b93a3;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s}
.st-modes button[aria-pressed="true"]{background:#5fbf93;color:#04140c}
.st-exit{position:relative;overflow:hidden;padding:0 14px;font-size:16px}
.st-exit::before{content:"";position:absolute;inset:0;background:rgba(95,191,147,.35);transform:scaleX(0);transform-origin:left;transition:transform .1s}
.st-exit.holding::before{transform:scaleX(1);transition:transform .7s linear}
.st-exit span{position:relative}
.st-prog{height:4px;background:#18201b;margin:0 12px;border-radius:2px;overflow:hidden}
.st-prog i{display:block;height:100%;background:#5fbf93;transition:width .2s}

/* Treść: jeden punkt */
.st-body{flex:1;overflow-y:auto;padding:24px max(20px,env(safe-area-inset-right,0px)) 24px max(20px,env(safe-area-inset-left,0px));-webkit-overflow-scrolling:touch}
.st-prevline{display:block;max-width:100%;background:none;border:0;padding:0 0 12px;margin:0;color:#6b7280;font:inherit;font-size:calc(var(--fs) * .5);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.st-eyebrow{font-size:calc(var(--fs) * .55);letter-spacing:.07em;text-transform:uppercase;color:#5fbf93;font-weight:800;margin-bottom:10px;line-height:1.25}
.st-title{font-size:calc(var(--fs) * 1.35);line-height:1.12;margin:0 0 14px;font-weight:800;letter-spacing:-.01em;overflow-wrap:anywhere}
.st-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.st-chip{font-size:calc(var(--fs) * .55);padding:5px 12px;border-radius:999px;background:#5fbf93;color:#04140c;font-weight:800}
.st-say{font-size:var(--fs);line-height:1.4;color:#eef0f3;white-space:pre-wrap;overflow-wrap:anywhere}
.st-note{margin-top:26px;font-size:calc(var(--fs) * .72);line-height:1.38;color:#bfe6d3;border-left:4px solid #5fbf93;padding:4px 0 4px 14px;white-space:pre-wrap;overflow-wrap:anywhere}
.st-note b{display:block;font-size:13px;letter-spacing:.09em;text-transform:uppercase;color:#5fbf93;margin-bottom:4px}
.st-empty{font-size:calc(var(--fs) * .65);color:#6b7280}
.st-center{min-height:100%;display:flex;flex-direction:column;justify-content:center}
.st-div .st-title{font-size:calc(var(--fs) * 1.6);color:#5fbf93;text-transform:uppercase;letter-spacing:.04em}
.st-sub{font-size:calc(var(--fs) * .62);color:#a8aebb;line-height:1.4}

/* Treść: cały tekst (aktualny punkt podświetlony, reszta przygaszona) */
.st-textmode .st-body{padding-bottom:45vh;-webkit-mask:linear-gradient(transparent,#000 28px);mask:linear-gradient(transparent,#000 28px)}
.st-tx{font-size:calc(var(--fs) * .8);line-height:1.42}
.st-tx-head{padding:6px 0 4px}
.st-tx-title{font-size:calc(var(--fs) * 1.1);font-weight:800;margin:0 0 4px;letter-spacing:-.01em}
.st-tx-blk{display:flex;align-items:center;gap:10px;font-size:calc(var(--fs) * .62);font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#5fbf93;margin:36px 0 8px;padding-top:14px;border-top:1px solid #1f2a24}
.st-tx-it{padding:10px 12px;margin:0 -12px;border-left:4px solid transparent;border-radius:8px;scroll-margin-top:14vh;cursor:pointer;transition:opacity .25s,background .25s}
.st-tx-it.done{opacity:.35}
.st-tx-it.next{opacity:.8}
.st-tx-it.later{opacity:.6}
.st-tx-it.now{opacity:1;border-left-color:#5fbf93;background:#0e2219}
.st-tx-name{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;font-size:1.05em}
.st-tx-name b{font-weight:800}
.st-tx-lead{font-size:.62em;font-weight:800;padding:2px 10px;border-radius:999px;background:#5fbf93;color:#04140c}
.st-tx-say{margin-top:6px;font-size:.92em;color:#dfe3e8;white-space:pre-wrap;overflow-wrap:anywhere}
.st-tx-note{margin-top:8px;padding-left:12px;border-left:3px solid #2f6b50;font-size:.78em;color:#a9dcc3;white-space:pre-wrap;overflow-wrap:anywhere}
.st-tx-div{display:flex;align-items:center;gap:14px;margin-top:36px;color:#5fbf93;font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:1.05em}
.st-tx-div::before,.st-tx-div::after{content:"";flex:1;height:1px;background:#2f6b50}
.st-tx-end{margin-top:32px;padding:10px 0;color:#6b7280;text-align:center;scroll-margin-top:14vh}

/* Lista planu (☰) */
.st-plan{position:absolute;inset:0;z-index:5;background:#000;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
.st-plan[hidden]{display:none}
.st-plan-h{padding:18px 20px 8px;font-size:24px;font-weight:800}
.st-plan-list{list-style:none;margin:0;padding:0 12px 12px;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.st-plan-blk{color:#5fbf93;font-size:14px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;padding:18px 8px 4px}
.st-plan-it{width:100%;display:block;text-align:left;min-height:52px;padding:10px;border:1px solid transparent;border-radius:12px;background:none;color:#fff;font:inherit;font-size:19px;font-weight:600;cursor:pointer}
.st-plan-it.sub{padding-left:20px}
.st-plan-it.div{color:#a8aebb;text-transform:uppercase;letter-spacing:.06em;font-size:15px}
.st-plan-it.done{opacity:.45}
.st-plan-it.now{border-color:#5fbf93;background:#0e2219}
.st-plan-it small{display:block;color:#a8aebb;font-size:14px;font-weight:500}
.st-plan-back{margin:8px 12px 12px;min-height:64px;border-radius:14px;border:0;background:#5fbf93;color:#04140c;font:inherit;font-size:20px;font-weight:700;cursor:pointer}

/* Nawigacja na dole */
.st-nav{display:grid;grid-template-columns:1fr 2fr;gap:8px;padding:8px max(12px,env(safe-area-inset-right,0px)) 12px max(12px,env(safe-area-inset-left,0px))}
.st-prev,.st-next{min-height:80px;border-radius:16px;border:1px solid #26302b;background:#101512;color:#fff;font:inherit;font-weight:700;cursor:pointer;min-width:0}
.st-prev{font-size:34px}
.st-next{background:#5fbf93;color:#04140c;border-color:#5fbf93;text-align:left;padding:10px 16px;display:flex;flex-direction:column;justify-content:center;gap:2px;font-size:20px}
.st-next small{font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.st-next span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.st-prev:disabled,.st-next:disabled{opacity:.3;cursor:default}
.st button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.st-msg{position:absolute;left:12px;right:12px;bottom:calc(110px + env(safe-area-inset-bottom,0px));background:#18201b;color:#fff;border:1px solid #26302b;border-radius:12px;padding:12px 14px;font-size:16px;text-align:center}
@media (max-width:360px){.st-clock{display:none}}
@media (prefers-reduced-motion:reduce){.st-exit.holding::before,.st-prog i,.st-tx-it{transition:none}}
`;

function mountStage(root, meeting, opts){
  opts = opts || {};
  var esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var ICON = {
    list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    slide: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10h8M8 14h5"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 9.5h16M4 14h16M4 18.5h10"/></svg>'
  };

  /* Slajdy: start, punkty (bloki bez podpunktów są punktem), przerywniki, koniec. */
  var slides = [];
  (meeting.items || []).forEach(function(b){
    if (b.hidden) return;
    var kids = (b.children || []).filter(function(c){ return !c.hidden; });
    if (b.kind === 'divider') { slides.push({t:'div', id:b.id, title:b.title, leader:b.leader}); return; }
    if (b.say || b.note || !kids.length) slides.push({t:'item', id:b.id, eyebrow:'', block:b.title, title:b.title, leader:b.leader, say:b.say, note:b.note});
    kids.forEach(function(c){ slides.push({t:'item', id:c.id, blockId:b.id, eyebrow:b.title, block:b.title, title:c.title, leader:c.leader || b.leader, say:c.say, note:c.note}); });
  });
  slides.unshift({t:'start'});
  slides.push({t:'end'});
  var last = slides.length - 1, points = slides.length - 2;

  var fs = 30;
  try { var saved = Number(localStorage.getItem('mc-stage-fs')); if (saved >= 20 && saved <= 60) fs = saved; } catch (e) {}
  var idx = 0;
  if (opts.startId) { for (var q = 0; q < slides.length; q++) { if (slides[q].id === opts.startId || slides[q].blockId === opts.startId) { idx = q; break; } } }
  var mode = opts.mode;
  if (mode !== 'text' && mode !== 'slide') { try { mode = localStorage.getItem('mc-stage-mode'); } catch (e) {} }
  if (mode !== 'text') mode = 'slide';
  var lock = null, wakeOn = null, msgT = null, holdT = null, tick = null;

  root.innerHTML =
    '<div class="st" style="--fs:' + fs + 'px" role="application" aria-label="Widok sceniczny">' +
      '<div class="st-top">' +
        '<button class="st-btn st-count" type="button" aria-label="Pokaż cały plan">' + ICON.list + '<span class="st-count-n" aria-live="polite"></span></button>' +
        '<span class="st-clock"></span>' +
        '<button class="st-wake" type="button" aria-label="Stan blokady wygaszania ekranu"></button>' +
        '<span class="st-sp"></span>' +
        '<span class="st-modes" role="group" aria-label="Widok sceny">' +
          '<button type="button" data-m="slide" aria-label="Punkt po punkcie" title="Punkt po punkcie">' + ICON.slide + '</button>' +
          '<button type="button" data-m="text" aria-label="Cały tekst" title="Cały tekst">' + ICON.text + '</button>' +
        '</span>' +
        (opts.standalone ? '' : '<button class="st-btn st-exit" type="button" aria-label="Przytrzymaj, aby wyjść ze sceny"><span>Wyjdź</span></button>') +
      '</div>' +
      '<div class="st-prog"><i></i></div>' +
      '<div class="st-body"></div>' +
      '<div class="st-plan" hidden role="dialog" aria-label="Cały plan"><div class="st-plan-h">Cały plan</div><ol class="st-plan-list"></ol>' +
        '<button class="st-plan-back" type="button">Wróć do bieżącego punktu</button></div>' +
      '<div class="st-nav">' +
        '<button class="st-prev" type="button" aria-label="Poprzedni punkt">‹</button>' +
        '<button class="st-next" type="button"><small>Dalej</small><span></span></button>' +
      '</div>' +
    '</div>';

  var el = root.querySelector('.st'), body = el.querySelector('.st-body'), prev = el.querySelector('.st-prev'), next = el.querySelector('.st-next');
  var countEl = el.querySelector('.st-count-n'), planEl = el.querySelector('.st-plan'), planList = el.querySelector('.st-plan-list'), clockEl = el.querySelector('.st-clock'), prog = el.querySelector('.st-prog i'), wakeEl = el.querySelector('.st-wake');

  function titleOf(s){ if (!s) return ''; if (s.t === 'start') return 'Start'; if (s.t === 'end') return 'Koniec planu'; return s.title || 'Bez nazwy'; }
  function plural(n){ var a = n % 10, b = n % 100; return n === 1 ? 'punkt' : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 'punkty' : 'punktów'; }
  function eyebrowOf(){ return esc(meeting.initiativeName || '') + (meeting.date ? ' · ' + esc(meeting.date.split('-').reverse().join('.')) : ''); }

  function slideHtml(s){
    if (s.t === 'start') {
      return '<div class="st-center"><div class="st-eyebrow">' + eyebrowOf() + '</div>' +
        '<h1 class="st-title">' + esc(meeting.title || 'Spotkanie') + '</h1>' +
        '<div class="st-sub">' + points + ' ' + plural(points) + '</div>' +
        (meeting.mc ? '<div class="st-sub">MC: ' + esc(meeting.mc) + '</div>' : '') +
        (opts.exported ? '<div class="st-sub" style="margin-top:16px">Kopia z ' + esc(opts.exported) + '. Zmiany wprowadzone później tu nie występują.</div>' : '') +
        '</div>';
    }
    if (s.t === 'end') return '<div class="st-center"><h1 class="st-title">Koniec planu</h1><div class="st-sub">' + (opts.standalone ? 'To był ostatni punkt.' : 'Przytrzymaj „Wyjdź”, aby wrócić do edytora.') + '</div></div>';
    var chips = s.leader ? '<div class="st-chips"><span class="st-chip">' + esc(s.leader) + '</span></div>' : '';
    if (s.t === 'div') return '<div class="st-center st-div"><h1 class="st-title">' + esc(s.title) + '</h1>' + chips + '</div>';
    var pv = slides[idx - 1];
    return (pv && pv.t !== 'start' ? '<button type="button" class="st-prevline" aria-label="Wróć do poprzedniego punktu">było: ' + esc(titleOf(pv)) + '</button>' : '') +
      (s.eyebrow ? '<div class="st-eyebrow">' + esc(s.eyebrow) + '</div>' : '') +
      '<h1 class="st-title">' + esc(s.title || 'Bez nazwy') + '</h1>' + chips +
      (s.say ? '<div class="st-say">' + esc(s.say) + '</div>' : (s.note ? '' : '<div class="st-empty">Brak notatki do tego punktu.</div>')) +
      (s.note ? '<div class="st-note"><b>Dla Ciebie</b>' + esc(s.note) + '</div>' : '');
  }

  function textHtml(){
    var h = '<div class="st-tx">', lastBlock = null;
    slides.forEach(function(s, i){
      if (s.t === 'start') { h += '<div class="st-tx-head" data-i="' + i + '"><div class="st-eyebrow">' + eyebrowOf() + '</div><h1 class="st-tx-title">' + esc(meeting.title || 'Spotkanie') + '</h1>' + (meeting.mc ? '<div class="st-sub">MC: ' + esc(meeting.mc) + '</div>' : '') + (opts.exported ? '<div class="st-sub">Kopia z ' + esc(opts.exported) + '</div>' : '') + '</div>'; return; }
      if (s.t === 'end') { h += '<div class="st-tx-end" data-i="' + i + '">Koniec planu</div>'; return; }
      var lead = s.leader ? '<span class="st-tx-lead">' + esc(s.leader) + '</span>' : '';
      if (s.t === 'div') { lastBlock = null; h += '<div class="st-tx-it st-tx-div" data-i="' + i + '"><span>' + esc(s.title || '') + '</span>' + lead + '</div>'; return; }
      var blockKey = s.blockId || s.id;
      if (blockKey !== lastBlock) h += '<h2 class="st-tx-blk">' + esc(s.block || '') + (s.blockId ? '' : lead) + '</h2>';
      lastBlock = blockKey;
      var name = s.blockId ? '<div class="st-tx-name"><b>' + esc(s.title || 'Bez nazwy') + '</b>' + lead + '</div>' : '';
      h += '<div class="st-tx-it" data-i="' + i + '">' + name +
        (s.say ? '<div class="st-tx-say">' + esc(s.say) + '</div>' : '') + (s.note ? '<div class="st-tx-note">' + esc(s.note) + '</div>' : '') +
        (!name && !s.say && !s.note ? '<div class="st-empty">Brak notatki.</div>' : '') + '</div>';
    });
    return h + '</div>';
  }
  function markText(scroll){
    var its = body.querySelectorAll('[data-i]');
    for (var k = 0; k < its.length; k++) {
      var n = Number(its[k].getAttribute('data-i'));
      its[k].classList.toggle('now', n === idx); its[k].classList.toggle('done', n < idx);
      its[k].classList.toggle('next', n === idx + 1); its[k].classList.toggle('later', n > idx + 1);
    }
    if (!scroll) return;
    var c = body.querySelector('.now'); if (!c) return;
    var red = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { c.scrollIntoView({ block: 'start', behavior: red || scroll === 'jump' ? 'auto' : 'smooth' }); } catch (e) { c.scrollIntoView(true); }
  }
  function setMode(m){
    mode = m; try { localStorage.setItem('mc-stage-mode', m); } catch (e) {}
    el.classList.toggle('st-textmode', m === 'text');
    var bs = el.querySelectorAll('.st-modes button'); for (var k = 0; k < bs.length; k++) bs[k].setAttribute('aria-pressed', String(bs[k].getAttribute('data-m') === m));
    body.innerHTML = ''; show('jump');
  }
  function show(how){
    var s = slides[idx];
    if (mode === 'text') { if (!body.querySelector('.st-tx')) body.innerHTML = textHtml(); markText(how || true); }
    else { body.innerHTML = slideHtml(s); body.scrollTop = 0; }
    countEl.textContent = (s.t === 'start' || s.t === 'end') ? 'Plan' : idx + '/' + points;
    var pl = body.querySelector('.st-prevline'); if (pl) pl.addEventListener('click', function(){ go(-1); });
    prog.style.width = (idx / last * 100) + '%';
    prev.disabled = idx === 0;
    next.disabled = idx === last;
    next.querySelector('span').textContent = idx === last ? '' : titleOf(slides[idx + 1]);
  }
  function jump(n){ closePlan(); if (n !== idx) { idx = n; show(); if (opts.onIndex) opts.onIndex(idx); } }
  function go(d){ var n = idx + d; if (n < 0 || n > last) return; idx = n; show(); if (opts.onIndex) opts.onIndex(idx); }

  function openPlan(){
    var h = '', lastBlock = null;
    slides.forEach(function(s, i){
      if (s.t === 'start' || s.t === 'end') return;
      if (s.blockId && s.blockId !== lastBlock) h += '<li class="st-plan-blk">' + esc(s.block || '') + '</li>';
      lastBlock = s.blockId || null;
      h += '<li><button type="button" data-i="' + i + '" class="st-plan-it' + (s.blockId ? ' sub' : '') + (s.t === 'div' ? ' div' : '') + (i === idx ? ' now' : i < idx ? ' done' : '') + '">' +
        esc(titleOf(s)) + (s.leader ? '<small>' + esc(s.leader) + '</small>' : '') + '</button></li>';
    });
    planList.innerHTML = h;
    planEl.hidden = false;
    var cur = planList.querySelector('.now'); if (cur) cur.scrollIntoView({ block: 'center' });
  }
  function closePlan(){ planEl.hidden = true; }

  function updateClock(){ var now = new Date(); clockEl.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'); }
  function msg(t){ var m = el.querySelector('.st-msg'); if (!m) { m = document.createElement('div'); m.className = 'st-msg'; m.setAttribute('role', 'status'); el.appendChild(m); } m.textContent = t; m.hidden = false; clearTimeout(msgT); msgT = setTimeout(function(){ m.hidden = true; }, 3500); }
  function setWake(on, silent){ wakeOn = on; wakeEl.className = 'st-wake ' + (on ? 'on' : 'off'); if (!silent && !on) msg('Ten widok nie może zablokować wygaszania. Wydłuż czas blokady ekranu w telefonie.'); }
  function reqLock(silent){
    try {
      if (!navigator.wakeLock) { setWake(false, silent); return; }
      navigator.wakeLock.request('screen').then(function(l){ lock = l; setWake(true); l.addEventListener('release', function(){ if (lock === l) { lock = null; setWake(false, true); } }); }).catch(function(){ setWake(false, silent); });
    } catch (e) { setWake(false, silent); }
  }
  function onVis(){ if (document.visibilityState === 'visible' && !lock) reqLock(true); }
  function onKey(e){
    if (!planEl.hidden) { if (e.key === 'Escape' || e.key === 'p') { e.preventDefault(); closePlan(); } return; }
    if (e.key === 'p') { openPlan(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
    else if (e.key === 'Escape' && !opts.standalone) exit();
  }
  var tx = null, ty = null;
  function ts(e){ var t = e.touches[0]; tx = t.clientX; ty = t.clientY; }
  function te(e){ if (tx == null) return; var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null; if (Math.abs(dx) > 60 && Math.abs(dy) < 50) go(dx < 0 ? 1 : -1); }

  el.querySelector('.st-count').addEventListener('click', function(){ planEl.hidden ? openPlan() : closePlan(); });
  el.querySelector('.st-plan-back').addEventListener('click', closePlan);
  el.querySelector('.st-modes').addEventListener('click', function(e){ var b = e.target.closest('[data-m]'); if (b && b.getAttribute('data-m') !== mode) setMode(b.getAttribute('data-m')); });
  body.addEventListener('click', function(e){ if (mode !== 'text') return; var b = e.target.closest('[data-i]'); if (b) jump(Number(b.getAttribute('data-i'))); });
  planList.addEventListener('click', function(e){ var b = e.target.closest('[data-i]'); if (b) jump(Number(b.getAttribute('data-i'))); });
  prev.addEventListener('click', function(){ go(-1); });
  next.addEventListener('click', function(){ go(1); });
  wakeEl.addEventListener('click', function(){ msg(wakeOn ? 'Ekran nie zgaśnie, dopóki ten widok jest otwarty.' : 'Ekran może zgasnąć. Wydłuż czas blokady ekranu w ustawieniach telefonu.'); });
  body.addEventListener('touchstart', ts, {passive:true});
  body.addEventListener('touchend', te, {passive:true});
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVis);

  var exitBtn = el.querySelector('.st-exit');
  function exit(){ cleanup(); if (opts.onExit) opts.onExit(idx); }
  if (exitBtn) {
    var endHold = function(){ clearTimeout(holdT); exitBtn.classList.remove('holding'); };
    exitBtn.addEventListener('pointerdown', function(){ exitBtn.classList.add('holding'); holdT = setTimeout(exit, 700); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function(n){ exitBtn.addEventListener(n, endHold); });
    exitBtn.addEventListener('click', function(){ if (!exitBtn.classList.contains('holding')) msg('Przytrzymaj przycisk, aby wyjść.'); });
    exitBtn.addEventListener('keydown', function(e){ if (e.key === 'Enter') exit(); });
  }
  function cleanup(){
    clearInterval(tick); clearTimeout(msgT); clearTimeout(holdT);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('visibilitychange', onVis);
    try { if (lock) lock.release(); } catch (e) {}
    lock = null; root.innerHTML = '';
  }
  updateClock(); tick = setInterval(updateClock, 1000);
  reqLock(false);
  setMode(mode);
  return cleanup;
}
