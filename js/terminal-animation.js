/**
 * Terminal typing animation system.
 * Simulates human-like typing with variable speeds,
 * burst rhythms, realistic typo-correction, and sudo password prompts.
 */
(function () {
  'use strict';

  // Respect reduced-motion preference
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    document.querySelectorAll('.term-body .ln, .term-body .ou').forEach(function (l) {
      l.classList.add('line-show');
    });
    return;
  }

  // Observe each .term block individually
  var termObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        animateTerminal(e.target);
        termObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.term').forEach(function (t) {
    termObs.observe(t);
  });

  /* ── Animate a single terminal block ── */
  function animateTerminal(termEl) {
    var body = termEl.querySelector('.term-body');
    if (!body) return;

    // Store original state if we haven't already
    if (!termEl.dataset.originalHTML) {
      termEl.dataset.originalHTML = body.innerHTML;
    }
    
    // Assign a unique animation ID to track current running animation and abort old ones
    var animId = Date.now() + Math.random().toString();
    termEl.dataset.animId = animId;

    function isCurrentAnim() {
      return termEl.dataset.animId === animId;
    }

    // Add buttons to term-bar if not already there
    var bar = termEl.querySelector('.term-bar');
    if (bar && !bar.dataset.buttonsAdded) {
      bar.dataset.buttonsAdded = 'true';
      
      var replayBtn = document.createElement('button');
      replayBtn.className = 'replay-btn';
      replayBtn.title = 'Replay Animation';
      replayBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>';
      replayBtn.addEventListener('click', function () {
        animateTerminal(termEl);
      });

      var skipBtn = document.createElement('button');
      skipBtn.className = 'skip-btn';
      skipBtn.title = 'Show Instantly';
      skipBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/></svg>';
      skipBtn.addEventListener('click', function () {
        termEl.dataset.animId = 'skipped'; // Abort running animations
        body.innerHTML = termEl.dataset.originalHTML;
        body.querySelectorAll('.ln, .ou').forEach(function(el) {
          el.classList.add('line-show');
        });
      });

      // Insert before copy button if exists
      var copyBtn = bar.querySelector('.copy-btn');
      if (copyBtn) {
        bar.insertBefore(replayBtn, copyBtn);
        bar.insertBefore(skipBtn, copyBtn);
      } else {
        bar.appendChild(replayBtn);
        bar.appendChild(skipBtn);
      }
    }

    // Reset terminal body to start fresh
    body.innerHTML = termEl.dataset.originalHTML;

    var items = [];
    for (var i = 0; i < body.children.length; i++) {
      var c = body.children[i];
      if (c.tagName === 'BR') {
        items.push({ type: 'br' });
      } else if (c.classList.contains('ln') && c.querySelector('.pr')) {
        items.push({ type: 'cmd', el: c });
      } else if (c.classList.contains('ln') || c.classList.contains('ou')) {
        items.push({ type: 'out', el: c });
      }
    }

    var idx = 0;
    function next() {
      if (!isCurrentAnim() || idx >= items.length) return;
      var item = items[idx];
      idx++;

      if (item.type === 'br') {
        setTimeout(next, 80);
      } else if (item.type === 'cmd') {
        var pr = item.el.querySelector('.pr');
        var cmdText = '';
        var nodes = item.el.childNodes;
        for (var n = 0; n < nodes.length; n++) {
          if (nodes[n] !== pr && nodes[n].nodeType === 3) {
            cmdText += nodes[n].textContent;
          }
        }
        var isSudo = cmdText.trim().indexOf('sudo') === 0 ||
                     cmdText.trim().indexOf('sudo ') >= 0;

        typeCommand(item.el, pr, cmdText, isCurrentAnim, function () {
          if (!isCurrentAnim()) return;
          if (isSudo) {
            var pwLine = document.createElement('span');
            pwLine.className = 'ou line-show';
            pwLine.style.color = 'var(--color-charcoal-100)';
            pwLine.textContent = '[sudo] password for snorlax: ';
            var pwSpan = document.createElement('span');
            pwSpan.className = 'type-cursor';
            pwLine.appendChild(pwSpan);
            item.el.parentNode.insertBefore(pwLine, item.el.nextSibling);

            var stars = '********';
            var sIdx = 0;
            function typeStar() {
              if (!isCurrentAnim()) return;
              if (sIdx < stars.length) {
                pwSpan.textContent += stars.charAt(sIdx++);
                setTimeout(typeStar, 65 + Math.random() * 55);
              } else {
                setTimeout(function () {
                  if (!isCurrentAnim()) return;
                  pwSpan.classList.remove('type-cursor');
                  setTimeout(next, 90);
                }, 220);
              }
            }
            setTimeout(typeStar, 260);
          } else {
            setTimeout(next, 60);
          }
        });
      } else {
        item.el.classList.add('line-show');
        item.el.querySelectorAll('.hi, .gr, .re').forEach(function (v) {
          v.classList.add('val-glow');
        });
        setTimeout(next, 50);
      }
    }
    next();
  }

  /* ── Type a command character by character ── */
  function typeCommand(el, pr, text, abortCheck, onDone) {
    var nodes = el.childNodes;
    for (var i = nodes.length - 1; i >= 0; i--) {
      if (nodes[i] !== pr && nodes[i].nodeType === 3) {
        el.removeChild(nodes[i]);
      }
    }

    el.classList.add('line-show');

    var span = document.createElement('span');
    span.className = 'type-cursor';
    el.appendChild(span);

    // Adjacent keyboard keys for realistic typos
    var adjacent = {
      a:'sqwz',b:'vngh',c:'xvdf',d:'sfce',e:'rdws',f:'dgcv',g:'fhtb',
      h:'gjyn',i:'uokj',j:'hkui',k:'jlio',l:'kop',m:'njk',n:'bmhj',
      o:'iplk',p:'ol',q:'wa',r:'etdf',s:'adwx',t:'ryfg',u:'yijh',
      v:'cfgb',w:'qeas',x:'zsdc',y:'tugh',z:'xas'
    };

    var idx = 0;
    var burstCount = 0;
    var burstLen = 3 + Math.floor(Math.random() * 4);

    function getTypo(ch) {
      var lower = ch.toLowerCase();
      var pool = adjacent[lower] || 'abcdefghij';
      var wrong = pool.charAt(Math.floor(Math.random() * pool.length));
      return ch === ch.toUpperCase() ? wrong.toUpperCase() : wrong;
    }

    function tick() {
      if (abortCheck && !abortCheck()) return; // Abort if skipped or restarted
      
      if (idx >= text.length) {
        span.classList.remove('type-cursor');
        if (onDone) setTimeout(onDone, 30);
        return;
      }

      var ch = text.charAt(idx);

      // Thinking pause before special sequences
      if ((ch === '/' && idx > 0 && text.charAt(idx - 1) === ' ') ||
          (ch === '|') ||
          (ch === '-' && idx > 0 && text.charAt(idx - 1) === ' ') ||
          (ch === '>' || ch === '<')) {
        span.textContent += ch;
        idx++;
        burstCount = 0;
        burstLen = 3 + Math.floor(Math.random() * 3);
        setTimeout(tick, 90 + Math.random() * 120);
        return;
      }

      // Typo system (15% chance on letters)
      if (ch.match(/[a-zA-Z]/) && Math.random() < 0.15 && idx > 2) {
        var wrong = getTypo(ch);
        span.textContent += wrong;

        if (Math.random() < 0.25 && idx + 1 < text.length) {
          setTimeout(function () {
            var extraWrong = getTypo(text.charAt(idx + 1));
            span.textContent += extraWrong;
            setTimeout(function () {
              span.textContent = span.textContent.slice(0, -2);
              setTimeout(function () {
                span.textContent += ch;
                idx++;
                setTimeout(tick, 18 + Math.random() * 20);
              }, 50 + Math.random() * 30);
            }, 100 + Math.random() * 80);
          }, 20 + Math.random() * 15);
        } else {
          setTimeout(function () {
            span.textContent = span.textContent.slice(0, -1);
            setTimeout(function () {
              span.textContent += ch;
              idx++;
              setTimeout(tick, 22 + Math.random() * 20);
            }, 45 + Math.random() * 25);
          }, 70 + Math.random() * 60);
        }
        return;
      }

      // Normal typing with burst rhythm
      span.textContent += ch;
      idx++;
      burstCount++;

      var delay;
      if (burstCount >= burstLen) {
        burstCount = 0;
        burstLen = 3 + Math.floor(Math.random() * 5);
        delay = 55 + Math.random() * 50;
      } else if (ch === ' ') {
        delay = 35 + Math.random() * 35;
      } else if (idx >= 2 && text.charAt(idx - 2) === ' ') {
        delay = 30 + Math.random() * 25;
      } else if (ch === '/' || ch === '.') {
        delay = 20 + Math.random() * 20;
      } else {
        delay = 14 + Math.random() * 18;
      }

      setTimeout(tick, delay);
    }

    // Initial pause
    setTimeout(tick, 80 + Math.random() * 100);
  }

})();
