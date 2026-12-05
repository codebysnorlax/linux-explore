/**
 * TOC toggle — expand/collapse the table of contents.
 */
function applyTocState(collapsed) {
  var title = document.getElementById('tocToggle');
  var ol = title ? title.nextElementSibling : null;
  document.documentElement.classList.toggle('toc-collapsed', collapsed);
  if (title && ol) {
    title.classList.toggle('collapsed', collapsed);
    ol.classList.toggle('toc-hidden', collapsed);
    title.setAttribute('aria-expanded', String(!collapsed));
  }
}

function toggleToc() {
  var title = document.getElementById('tocToggle');
  if (!title) return;
  var isCurrentlyCollapsed = title.classList.contains('collapsed') ||
    document.documentElement.classList.contains('toc-collapsed');
  var nextCollapsed = !isCurrentlyCollapsed;
  applyTocState(nextCollapsed);
  localStorage.setItem('linux_explore_toc', nextCollapsed ? 'collapsed' : 'open');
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

// ── Shared Mode, Terminal Word-Wrap & Pastel Accent Controller ──
(function () {
  var root = document.documentElement;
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

    document.querySelectorAll('.js-mode-toggle').forEach(function (btn) {
      var icon = btn.querySelector('.mode-icon');
      var label = btn.querySelector('.mode-label');
      if (icon) icon.textContent = isDark ? '☾' : '☀';
      if (label) label.textContent = isDark ? 'Dark' : 'Light';
      btn.setAttribute('aria-pressed', String(isDark));
    });
  }

  function applyAccent(accent) {
    if (!accentHex[accent]) accent = 'violet';
    root.setAttribute('data-accent', accent);
    localStorage.setItem('linux_explore_accent', accent);

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', accentHex[accent]);
    }

    document.querySelectorAll('.theme-btn[data-accent]').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.accent === accent);
    });
  }

  function applyWrap(enabled) {
    var isOn = Boolean(enabled);
    root.classList.toggle('term-wrap', isOn);
    localStorage.setItem('linux_explore_term_wrap', isOn ? 'on' : 'off');

    document.querySelectorAll('.js-wrap-toggle').forEach(function (btn) {
      var label = btn.querySelector('.wrap-label');
      if (label) label.textContent = isOn ? 'Wrap: On' : 'Wrap: Off';
      btn.setAttribute('aria-pressed', String(isOn));
    });
  }

  function applyFont(font) {
    var valid = { poppins: true, space: true, brutalist: true };
    if (font === 'editorial') font = 'space';
    if (!valid[font]) font = 'poppins';
    root.setAttribute('data-font', font);
    localStorage.setItem('linux_explore_font', font);

    document.querySelectorAll('.js-font-btn[data-font]').forEach(function (btn) {
      var isActive = btn.dataset.font === font;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function syncControls() {
    applyMode(localStorage.getItem('linux_explore_mode') || 'light');
    applyAccent(localStorage.getItem('linux_explore_accent') || 'violet');
    applyWrap(localStorage.getItem('linux_explore_term_wrap') === 'on');
    applyFont(localStorage.getItem('linux_explore_font') || 'poppins');
    applyTocState(localStorage.getItem('linux_explore_toc') === 'collapsed');
  }

  window.linuxExploreTheme = {
    applyMode: applyMode,
    applyAccent: applyAccent,
    applyWrap: applyWrap,
    applyFont: applyFont,
    syncControls: syncControls
  };

  document.addEventListener('click', function (e) {
    var modeBtn = e.target.closest('.js-mode-toggle');
    if (modeBtn) {
      applyMode(root.classList.contains('dark') ? 'light' : 'dark');
      return;
    }

    var wrapBtn = e.target.closest('.js-wrap-toggle');
    if (wrapBtn) {
      applyWrap(!root.classList.contains('term-wrap'));
      return;
    }

    var fontBtn = e.target.closest('.js-font-btn[data-font]');
    if (fontBtn) {
      applyFont(fontBtn.dataset.font);
      return;
    }

    var accentBtn = e.target.closest('.theme-btn[data-accent]');
    if (accentBtn) {
      applyAccent(accentBtn.dataset.accent);
    }
  });

  document.addEventListener('DOMContentLoaded', syncControls);
})();
