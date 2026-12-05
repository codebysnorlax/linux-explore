/**
 * TOC toggle — expand/collapse the table of contents.
 */
function toggleToc() {
  var title = document.getElementById('tocToggle');
  var ol = title.nextElementSibling;
  var isCollapsed = title.classList.toggle('collapsed');
  ol.classList.toggle('toc-hidden');
  title.setAttribute('aria-expanded', String(!isCollapsed));
}

/**
 * Credit card toggle — expand/collapse the author card.
 */
function toggleCredit() {
  var card = document.getElementById('creditCard');
  var btn = document.getElementById('creditToggle');
  if (!card || !btn) return;
  var isOpen = card.classList.toggle('visible');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
}

// ── Mode & Pastel Accent Switcher ──
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var modeToggle = document.getElementById('modeToggle');
  var accentBtns = document.querySelectorAll('.theme-btn[data-accent]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  var accentHex = {
    violet: '#d1c3fe',
    mint: '#a1e0a9',
    peach: '#ffc19b',
    amber: '#fad779'
  };

  function applyMode(mode) {
    var isDark = mode === 'dark';
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    localStorage.setItem('linux_explore_mode', isDark ? 'dark' : 'light');

    if (modeToggle) {
      var icon = modeToggle.querySelector('.mode-icon');
      var label = modeToggle.querySelector('.mode-label');
      if (icon) icon.textContent = isDark ? '☾' : '☀';
      if (label) label.textContent = isDark ? 'Dark' : 'Light';
      modeToggle.setAttribute('aria-pressed', String(isDark));
    }
  }

  function applyAccent(accent) {
    if (!accentHex[accent]) accent = 'violet';
    root.setAttribute('data-accent', accent);
    localStorage.setItem('linux_explore_accent', accent);

    if (themeMeta) {
      themeMeta.setAttribute('content', accentHex[accent]);
    }

    accentBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.accent === accent);
    });
  }

  var savedMode = localStorage.getItem('linux_explore_mode') || 'light';
  var savedAccent = localStorage.getItem('linux_explore_accent') || 'violet';
  applyMode(savedMode);
  applyAccent(savedAccent);

  if (modeToggle) {
    modeToggle.addEventListener('click', function () {
      var nextMode = root.classList.contains('dark') ? 'light' : 'dark';
      applyMode(nextMode);
    });
  }

  accentBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyAccent(this.dataset.accent);
    });
  });
});
