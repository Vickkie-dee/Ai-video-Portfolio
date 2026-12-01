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
    function applyFilter() {
      shown = items.filter(function (it) {
        var ok = filter === 'all' || it.getAttribute('data-cat').split(' ').indexOf(filter) > -1;
        it.parentNode.hidden = !ok;
        return ok;
      });
      if (shown.length) load(0, true);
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
