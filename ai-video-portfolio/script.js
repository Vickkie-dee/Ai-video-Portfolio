(function () {
  var root = document.documentElement;

  /* Theme toggle */
  var themeBtn = document.getElementById('theme-btn');
  function effectiveTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function labelTheme() { themeBtn.textContent = effectiveTheme() === 'dark' ? 'Light' : 'Dark'; }
  try { var saved = localStorage.getItem('vi-ai-theme'); if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved); } catch (e) {}
  labelTheme();
  themeBtn.addEventListener('click', function () {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('vi-ai-theme', next); } catch (e) {}
    labelTheme();
  });

  /* Work grid: category chips, search, and a See more button that opens two more rows per click */
  var chips = document.querySelectorAll('.chip');
  var grid = document.getElementById('grid');
  var cards = grid.querySelectorAll('.card');
  var empty = document.getElementById('empty');
  var emptyText = document.getElementById('empty-text');
  var more = document.getElementById('more');
  var less = document.getElementById('less');
  var qIn = document.getElementById('q');
  var qClear = document.getElementById('q-clear');
  var form = document.getElementById('search-form');
  var filter = 'all', rows = 2, lastCols = 0, query = '';
  function colCount() {
    var n = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    return n > 0 ? n : 1;
  }
  function render(animate) {
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    var limit = terms.length ? Infinity : colCount() * rows, matched = 0;
    lastCols = colCount();
    cards.forEach(function (card) {
      var catOk = filter === 'all' || card.getAttribute('data-cat').split(' ').indexOf(filter) > -1;
      var hay = (card.getAttribute('data-q') + ' ' + card.textContent).toLowerCase();
      var qOk = terms.every(function (t) { return hay.indexOf(t) > -1; });
      var show = false;
      if (catOk && qOk) { matched++; show = matched <= limit; }
      var wasHidden = card.hidden;
      card.hidden = !show;
      card.classList.toggle('reveal', !!(animate && show && wasHidden));
    });
    empty.hidden = matched > 0;
    if (matched === 0) {
      emptyText.textContent = terms.length
        ? 'Nothing matches “' + query.trim() + '” here. Try another word, or send me a message and I’ll show you something close.'
        : 'Projects in this category are coming soon. Pick another category or get in touch to see more.';
    }
    more.hidden = matched <= limit;
    less.hidden = rows <= 2 || terms.length > 0;
    more.parentNode.hidden = more.hidden && less.hidden;
    qClear.hidden = !qIn.value;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.getAttribute('data-filter');
      rows = 2;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      render(false);
    });
  });
  qIn.addEventListener('input', function () { query = qIn.value; rows = 2; render(false); });
  qClear.addEventListener('click', function () { qIn.value = ''; query = ''; render(false); qIn.focus(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  more.addEventListener('click', function () { rows += 2; render(true); });
  less.addEventListener('click', function () {
    rows = Math.max(2, rows - 2);
    render(false);
    (more.hidden ? less : more).scrollIntoView({ block: 'nearest' });
  });
  window.addEventListener('resize', function () { if (colCount() !== lastCols) render(false); });
  render(false);

  /* Pop-up player: a card plays its video here, with sound */
  var dlg = document.getElementById('vm');
  var stage = document.getElementById('vm-stage');
  var vmTitle = document.getElementById('vm-title');
  function clearStage() { stage.textContent = ''; }
  if (dlg && typeof dlg.showModal === 'function') {
    grid.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var a = e.target.closest('h3 a');
      if (!a) return;
      var card = a.closest('.card');
      var clip = card && card.getAttribute('data-clip');
      if (!clip || card.hidden) return;
      e.preventDefault();
      clearStage();
      vmTitle.textContent = a.textContent.trim();
      var v = document.createElement('video');
      v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.src = clip;
      v.setAttribute('aria-label', vmTitle.textContent);
      stage.appendChild(v);
      var img = card.querySelector('.frame img');
      var tall = img && +img.getAttribute('width') < +img.getAttribute('height');
      dlg.classList.toggle('tall', !!tall);
      dlg.showModal();
    });
    document.getElementById('vm-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', clearStage);
  }

  /* Hero background video: a wide version on computers, a vertical version on phones, with a pause button */
  var hv = document.getElementById('hv-video');
  var hvBtn = document.getElementById('hv-toggle');
  if (hv) {
    var mq = window.matchMedia('(max-width: 760px)');
    var DESK = 'assets/clips/hero-ai-trio.mp4', MOB = 'assets/clips/hero-ai-mobile.mp4';
    var DESK_P = 'assets/thumbs/hero-ai-trio.jpg', MOB_P = 'assets/thumbs/hero-ai-mobile.jpg';
    var userPaused = false, current = '';
    function pickSource() {
      var want = mq.matches ? MOB : DESK;
      if (want === current) return;
      current = want;
      hv.poster = mq.matches ? MOB_P : DESK_P;
      hv.src = want;
      if (!userPaused) { var p = hv.play(); if (p && p.catch) p.catch(function () {}); }
    }
    pickSource();
    if (mq.addEventListener) mq.addEventListener('change', pickSource); else if (mq.addListener) mq.addListener(pickSource);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setPaused(v) {
      userPaused = v;
      if (v) hv.pause(); else { var p = hv.play(); if (p && p.catch) p.catch(function () {}); }
      document.getElementById('hv-pause-ic').hidden = v;
      document.getElementById('hv-play-ic').hidden = !v;
      hvBtn.setAttribute('aria-label', v ? 'Play background video' : 'Pause background video');
    }
    if (reduce) setPaused(true);
    hvBtn.addEventListener('click', function () { setPaused(!userPaused); });
  }

  /* Brief form: opens the visitor's email app with the message filled in */
  var f = document.getElementById('brief-form');
  var msg = document.getElementById('bf-msg');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = f.name.value.trim(), m = f.email.value.trim(), c = f.concept.value.trim();
    if (!n || !m || !c || !/^\S+@\S+\.\S+$/.test(m)) {
      msg.textContent = 'Please add your name, a valid email and a few words about the project.';
      msg.className = 'bf-msg err';
      return;
    }
    var body = 'Name: ' + n + '\nEmail: ' + m + '\n\n' + c;
    location.href = 'mailto:idiakevictory909@gmail.com?subject=' + encodeURIComponent('AI video project') + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Your email app should open with the brief ready to send. If it does not, write to idiakevictory909@gmail.com.';
    msg.className = 'bf-msg ok';
  });
})();
