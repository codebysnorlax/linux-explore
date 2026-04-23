/**
 * Copy-to-clipboard buttons for terminal blocks.
 * Extracts command lines (lines with a `$ ` prompt) and copies them.
 */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.term').forEach(function (term) {
    var bar = term.querySelector('.term-bar');
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>Copy';

    btn.addEventListener('click', function () {
      var body = term.querySelector('.term-body');
      var cmds = [];
      body.querySelectorAll('.ln').forEach(function (ln) {
        var pr = ln.querySelector('.pr');
        if (pr) {
          var text = ln.textContent.trim();
          if (text.startsWith('$ ')) text = text.substring(2);
          cmds.push(text);
        }
      });
      if (cmds.length === 0) return;

      navigator.clipboard.writeText(cmds.join('\n')).then(function () {
        btn.innerHTML =
          '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.innerHTML =
            '<svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>Copy';
          btn.classList.remove('copied');
        }, 2000);
      });
    });

    bar.appendChild(btn);

    // Make individual command lines clickable using event delegation on the terminal block
    term.addEventListener('click', function (e) {
      // Find closest .ln that has a .pr child
      var ln = e.target.closest('.ln');
      if (!ln) return;
      var pr = ln.querySelector('.pr');
      if (!pr) return;

      // If the user is selecting text, don't copy
      if (window.getSelection().toString().length > 0) return;
      
      var text = ln.textContent.trim();
      if (text.startsWith('$ ')) text = text.substring(2);
      if (!text) return;

      navigator.clipboard.writeText(text).then(function () {
        ln.classList.add('just-copied');
        setTimeout(function () {
          ln.classList.remove('just-copied');
        }, 1500);
      });
    });

    // We still need to add the class and title to existing lines for styling
    // Since terminal-animation captures originalHTML via IntersectionObserver (async),
    // it will capture these modifications.
    var body = term.querySelector('.term-body');
    body.querySelectorAll('.ln').forEach(function(ln) {
      if(ln.querySelector('.pr')) {
        ln.classList.add('cmd-clickable');
        ln.title = "Click to copy this command";
      }
    });
  });
});
