(function () {
  /* Build the playlist from the shared list in videos.js */
  var plist = document.getElementById('pl-list');
  (window.VIDEOS || []).forEach(function (v) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pl-item';
    b.setAttribute('data-clip', v.clip); b.setAttribute('data-cat', v.cat);
    b.setAttribute('data-title', v.title); b.setAttribute('data-kind', v.kind);
    b.setAttribute('data-thumb', v.thumb); b.setAttribute('data-ar', v.ar);
    var img = document.createElement('img');
    img.src = v.thumb; img.alt = v.alt || v.title; img.width = 366; img.height = 650; img.loading = 'lazy';
    if (v.pos) img.style.objectPosition = v.pos;
    var nm = document.createElement('span'); nm.className = 'pl-name'; nm.textContent = v.title;
    b.appendChild(img); b.appendChild(nm); li.appendChild(b); plist.appendChild(li);
  });

  /* Services: build the cards from services.js */
  var ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    diamond: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l-1 6 4 12 4-12-1-6"/>',
    bag: '<path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 016 0"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    book: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    spark: '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M19 17l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'
  };
  var svcGrid = document.getElementById('svc-grid');
  if (svcGrid) {
    var thumbFor = {};
    (window.VIDEOS || []).forEach(function (v) { thumbFor[v.clip] = v; });
    (window.SERVICES || []).forEach(function (sv) {
      var card = document.createElement('article'); card.className = 'svc';
      var ic = document.createElement('span'); ic.className = 'svc-ic';
      ic.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[sv.icon] || ICONS.spark) + '</svg>';
      var h3 = document.createElement('h3'); h3.textContent = sv.title;
      var p = document.createElement('p'); p.textContent = sv.desc;
      var ul = document.createElement('ul'); ul.className = 'svc-tags';
      (sv.tags || []).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      var a = document.createElement('a');
      var vid = sv.sample && thumbFor[sv.sample];
      if (vid) {
        a.className = 'svc-link'; a.href = '#work';
        var im = document.createElement('img'); im.src = vid.thumb; im.alt = ''; im.width = 36; im.height = 36; im.loading = 'lazy';
        a.appendChild(im);
        a.appendChild(document.createTextNode('Watch an example '));
        a.addEventListener('click', function (e) { e.preventDefault(); if (window.AIPlay) window.AIPlay(sv.sample); });
      } else {
        a.className = 'svc-link ask'; a.href = '#contact';
        a.appendChild(document.createTextNode('Ask about this '));
      }
      var ar = document.createElement('span'); ar.className = 'arrow'; ar.setAttribute('aria-hidden', 'true'); ar.textContent = '→';
      a.appendChild(ar);
      card.appendChild(ic); card.appendChild(h3); card.appendChild(p); card.appendChild(ul); card.appendChild(a);
      svcGrid.appendChild(card);
    });
    var inc = document.getElementById('svc-includes');
    (window.SERVICE_INCLUDES || []).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; inc.appendChild(li); });
  }

  /* Work: featured player with a playlist. Videos play one after another; filters narrow the list. */
  var items = Array.prototype.slice.call(document.querySelectorAll('.pl-item'));
  var pv = document.getElementById('pl-video');
  if (pv && items.length) {
    var pBg = document.getElementById('pl-bg'), pTitle = document.getElementById('pl-title');
    var pKind = document.getElementById('pl-kind'), pN = document.getElementById('pl-n');
    var pProg = document.getElementById('pl-prog'), list = document.getElementById('pl-list');
    var pSound = document.getElementById('pl-sound'), pPlay = document.getElementById('pl-play');
    var player = document.getElementById('player');
    var chips = document.querySelectorAll('.chip');
    var shown = items.slice(), cur = 0, wantSound = false, userPaused = false, filter = 'all';

    function icons() {
      document.getElementById('pl-sound-on').hidden = !wantSound;
      document.getElementById('pl-sound-off').hidden = wantSound;
      pSound.setAttribute('aria-pressed', wantSound ? 'true' : 'false');
      pSound.setAttribute('aria-label', wantSound ? 'Turn sound off' : 'Turn sound on');
      document.getElementById('pl-pause-ic').hidden = userPaused;
      document.getElementById('pl-play-ic').hidden = !userPaused;
      pPlay.setAttribute('aria-label', userPaused ? 'Play' : 'Pause');
    }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tryPlay() { var p = pv.play(); if (p && p.catch) p.catch(function () {}); }
    function load(i, play) {
      if (!shown.length) return;
      cur = (i + shown.length) % shown.length;
      var it = shown[cur];
      pv.src = it.getAttribute('data-clip');
      pv.poster = it.getAttribute('data-thumb');
      pv.muted = !wantSound;
      pBg.src = it.getAttribute('data-thumb');
      pTitle.textContent = it.getAttribute('data-title');
      pKind.textContent = it.getAttribute('data-kind');
      pN.textContent = pad(cur + 1) + ' / ' + pad(shown.length);
      pProg.style.width = '0';
      items.forEach(function (x) { x.removeAttribute('aria-current'); });
      it.setAttribute('aria-current', 'true');
      /* scroll the playlist to the active item without moving the page */
      if (list.scrollHeight > list.clientHeight + 2) {
        list.scrollTop = it.parentNode.offsetTop - 4;
      } else if (list.scrollWidth > list.clientWidth + 2) {
        list.scrollLeft = it.parentNode.offsetLeft - 4;
      }
      if (play && !userPaused) tryPlay();
    }
    function applyFilter(startClip) {
      shown = items.filter(function (it) {
        var ok = filter === 'all' || it.getAttribute('data-cat').split(' ').indexOf(filter) > -1;
        it.parentNode.hidden = !ok;
        return ok;
      });
      if (shown.length) {
        var s0 = 0;
        if (startClip) shown.forEach(function (it, k) { if (it.getAttribute('data-clip') === startClip) s0 = k; });
        load(s0, true);
      }
      else { pv.removeAttribute('src'); pTitle.textContent = 'Nothing here yet'; pN.textContent = '00 / 00'; pKind.textContent = ''; }
    }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        applyFilter();
      });
    });
    items.forEach(function (it) {
      it.addEventListener('click', function () {
        var i = shown.indexOf(it);
        if (i < 0) return;
        userPaused = false; icons();
        load(i, true);
      });
    });
    document.getElementById('pl-next').addEventListener('click', function () { load(cur + 1, true); });
    document.getElementById('pl-prev').addEventListener('click', function () { load(cur - 1, true); });
    pSound.addEventListener('click', function () {
      wantSound = !wantSound; pv.muted = !wantSound; icons();
      if (pv.paused && !userPaused) tryPlay();
    });
    pPlay.addEventListener('click', function () {
      userPaused = !userPaused; icons();
      if (userPaused) pv.pause(); else tryPlay();
    });
    pv.addEventListener('timeupdate', function () {
      if (pv.duration) pProg.style.width = Math.min(100, (pv.currentTime / pv.duration) * 100) + '%';
    });
    pv.addEventListener('ended', function () { load(cur + 1, true); });
    pv.addEventListener('error', function () { if (shown.length > 1 && pv.getAttribute('src')) setTimeout(function () { load(cur + 1, true); }, 800); });
    /* Only play while the player is on screen */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { if (!userPaused && pv.getAttribute('src')) tryPlay(); }
          else pv.pause();
        });
      }, { threshold: 0.25 }).observe(player);
    }
    /* Lets the Services cards play one of the videos in this player */
    window.AIPlay = function (clip) {
      filter = 'all';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === 'all' ? 'true' : 'false'); });
      userPaused = false; icons();
      applyFilter(clip);
      player.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    icons();
    applyFilter();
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
