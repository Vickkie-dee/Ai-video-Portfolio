/* Shared by every page: the light / dark theme button. */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-btn');
  if (!themeBtn) return;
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
})();
