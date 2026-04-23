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
 * Credit card toggle — expand/collapse the author info card.
 */
function toggleCredit() {
  var card = document.getElementById('creditCard');
  var btn = document.getElementById('creditToggle');
  card.classList.toggle('visible');
  btn.classList.toggle('open');
}
