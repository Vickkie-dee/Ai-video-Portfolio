/* Full portfolio page: a grid of every video in videos.js, with filters, search and a pop-up player. */
(function () {
  var grid = document.getElementById('grid');
  var videos = window.VIDEOS || [];
  var empty = document.getElementById('empty'), emptyText = document.getElementById('empty-text');
  var countEl = document.getElementById('count');
  var qIn = document.getElementById('q'), qClear = document.getElementById('q-clear');
  var chips = document.querySelectorAll('.chip');
  var filter = 'all', query = '';

  /* Build the cards */
  var cards = videos.map(function (v) {
    var card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('data-cat', v.cat);
    card.setAttribute('data-clip', v.clip);
    card.setAttribute('data-ar', v.ar);
    card.setAttribute('data-q', (v.title + ' ' + v.desc + ' ' + v.kind + ' ' + (v.q || '')).toLowerCase());

    var thumb = document.createElement('div'); thumb.className = 'thumb';
    var tag = document.createElement('span'); tag.className = 'tag tl'; tag.textContent = v.ar === 'wide' ? '16:9' : 'Vertical';
    var frame = document.createElement('div'); frame.className = 'frame' + (v.ar === 'wide' ? ' wide' : '');
    var img = document.createElement('img');
    img.src = v.thumb; img.alt = v.alt || v.title; img.width = 366; img.height = 650; img.loading = 'lazy';
    if (v.pos) img.style.objectPosition = v.pos;
    var play = document.createElement('span'); play.className = 'play';
    play.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff"/></svg>';
    frame.appendChild(img); frame.appendChild(play); thumb.appendChild(tag); thumb.appendChild(frame);

    var body = document.createElement('div'); body.className = 'card-body';
    var h3 = document.createElement('h3');
    var a = document.createElement('a'); a.href = v.clip; a.target = '_blank'; a.rel = 'noopener'; a.textContent = v.title;
    h3.appendChild(a);
    var p = document.createElement('p'); p.textContent = v.desc;
    var kind = document.createElement('span'); kind.className = 'kind'; kind.textContent = v.kind;
    body.appendChild(h3); body.appendChild(p); body.appendChild(kind);

    card.appendChild(thumb); card.appendChild(body);
    grid.appendChild(card);
    return card;
  });

  function render() {
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean), matched = 0;
    cards.forEach(function (card) {
      var catOk = filter === 'all' || card.getAttribute('data-cat').split(' ').indexOf(filter) > -1;
      var hay = card.getAttribute('data-q');
      var ok = catOk && terms.every(function (t) { return hay.indexOf(t) > -1; });
      card.hidden = !ok;
      if (ok) matched++;
    });
    empty.hidden = matched > 0;
    if (!matched) {
      emptyText.textContent = terms.length
        ? 'Nothing matches “' + query.trim() + '” here. Try another word, or send me a message and I’ll show you something close.'
        : 'Projects in this category are coming soon. Pick another category or get in touch to see more.';
    }
    countEl.textContent = matched + (matched === 1 ? ' video' : ' videos');
    qClear.hidden = !qIn.value;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      render();
    });
  });
  qIn.addEventListener('input', function () { query = qIn.value; render(); });
  qClear.addEventListener('click', function () { qIn.value = ''; query = ''; render(); qIn.focus(); });
  document.getElementById('search-form').addEventListener('submit', function (e) { e.preventDefault(); });
  render();

  /* Pop-up player: a card plays its video here, with sound */
  var dlg = document.getElementById('vm'), stage = document.getElementById('vm-stage'), vmTitle = document.getElementById('vm-title');
  function clearStage() { stage.textContent = ''; }
  if (dlg && typeof dlg.showModal === 'function') {
    grid.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var a = e.target.closest('h3 a');
      if (!a) return;
      var card = a.closest('.card');
      if (!card || card.hidden) return;
      e.preventDefault();
      clearStage();
      vmTitle.textContent = a.textContent.trim();
      var v = document.createElement('video');
      v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.src = card.getAttribute('data-clip');
      v.setAttribute('aria-label', vmTitle.textContent);
      stage.appendChild(v);
      dlg.classList.toggle('tall', card.getAttribute('data-ar') !== 'wide');
      dlg.showModal();
    });
    document.getElementById('vm-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', clearStage);
  }
})();
