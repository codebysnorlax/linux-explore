/**
 * TOC toggle — expand/collapse the table of contents.
 */
function toggleToc() {
  var title = document.getElementById('tocToggle');
  var ol = title.nextElementSibling;
  title.classList.toggle('collapsed');
  ol.classList.toggle('toc-hidden');
}

/**
 * Credit card toggle — expand/collapse the author
 */
function toggleCredit(){
  var card = document.getElementById('creditCard');
  var btn = document.getElementById('creditToggle');
  card.classList.toggle('visible');
  btn.classList.toggle('open');
}

// ── Theme Switcher ──
document.addEventListener('DOMContentLoaded', function() {
  var themeBtns = document.querySelectorAll('.theme-btn');
  themeBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      // Remove active class from all
      themeBtns.forEach(function(b) { b.classList.remove('active'); });
      // Add active to clicked
      this.classList.add('active');
      // Set theme
      document.documentElement.setAttribute('data-theme', this.dataset.theme);
    });
  });
});
