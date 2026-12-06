// ── Side nav (File Tree) + Scroll-spy + Progress Bar + Fade-up ──
document.addEventListener('DOMContentLoaded', function(){
  
  // 1. Progress Bar
  var progContainer = document.createElement('div');
  progContainer.className = 'progress-container';
  var progBar = document.createElement('div');
  progBar.className = 'progress-bar';
  progBar.id = 'progressBar';
  progContainer.appendChild(progBar);
  document.body.appendChild(progContainer);

  // 2. File Tree Navigation
  var treeData = [
    { dir: '/etc', files: [
      { id: 1, name: 'passwd & shadow' },
      { id: 2, name: 'nsswitch.conf' },
      { id: 9, name: 'fstab' }
    ]},
    { dir: '/proc', files: [
      { id: 3, name: 'net/route' },
      { id: 4, name: '[pid]/' },
      { id: 7, name: 'meminfo' },
      { id: 11, name: 'sys/' }
    ]},
    { dir: '/lib', files: [ { id: 5, name: 'systemd/' } ]},
    { dir: '/var', files: [ { id: 6, name: 'log/auth.log' } ]},
    { dir: '/dev', files: [ { id: 8, name: 'null' } ]},
    { dir: '/sbin', files: [ { id: 10, name: 'init' } ]}
  ];

  var nav = document.createElement('nav');
  nav.className = 'side-nav';
  nav.id = 'sideNav';
  nav.setAttribute('aria-label', 'File system explorer');
  
  var title = document.createElement('div');
  title.className = 'side-nav-title';
  title.textContent = 'EXPLORER';
  nav.appendChild(title);

  var treeWrap = document.createElement('div');
  treeWrap.className = 'side-nav-tree';

  treeData.forEach(function(folder) {
    var groupEl = document.createElement('div');
    groupEl.className = 'nav-group';

    var dirEl = document.createElement('div');
    dirEl.className = 'nav-dir';
    dirEl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>' + folder.dir;
    groupEl.appendChild(dirEl);

    folder.files.forEach(function(f) {
      var a = document.createElement('a');
      a.className = 'focus-ring';
      a.href = '#f' + f.id;
      a.textContent = f.name;
      a.dataset.idx = f.id;
      groupEl.appendChild(a);
    });

    treeWrap.appendChild(groupEl);
  });
  nav.appendChild(treeWrap);

  // Theme, Accent & Terminal Word-Wrap Controls inside Drawer / Sidebar
  var controls = document.createElement('div');
  controls.className = 'side-nav-controls';
  controls.innerHTML =
    '<div class="side-nav-btn-row">' +
      '<button type="button" class="mode-toggle js-mode-toggle focus-ring" aria-label="Toggle light or dark mode" aria-pressed="false">' +
        '<span class="mode-icon" aria-hidden="true">☀</span>' +
        '<span class="mode-label">Light</span>' +
      '</button>' +
      '<button type="button" class="wrap-toggle js-wrap-toggle focus-ring" aria-label="Toggle terminal word wrap" aria-pressed="false">' +
        '<span class="wrap-label">Wrap: Off</span>' +
      '</button>' +
      '<button type="button" class="wrap-toggle js-sound-toggle focus-ring" aria-label="Toggle pencil drawing sound" aria-pressed="true">' +
        '<span class="sound-label">Pencil Sound: On</span>' +
      '</button>' +
    '</div>' +
    '<div class="side-nav-swatches" role="group" aria-label="Pastel accent colors">' +
      '<button type="button" class="theme-btn focus-ring" data-accent="violet" title="Pastel Violet" aria-label="Pastel Violet accent"></button>' +
      '<button type="button" class="theme-btn focus-ring" data-accent="mint" title="Pastel Mint" aria-label="Pastel Mint accent"></button>' +
      '<button type="button" class="theme-btn focus-ring" data-accent="peach" title="Pastel Peach" aria-label="Pastel Peach accent"></button>' +
      '<button type="button" class="theme-btn focus-ring" data-accent="amber" title="Pastel Amber" aria-label="Pastel Amber accent"></button>' +
    '</div>' +
    '<div class="side-nav-fonts" role="group" aria-label="Font pairing bundles">' +
      '<button type="button" class="font-btn js-font-btn focus-ring" data-font="poppins" title="Poppins + Inter">Poppins</button>' +
      '<button type="button" class="font-btn js-font-btn focus-ring" data-font="space" title="Space Grotesk + DM Sans">Space</button>' +
      '<button type="button" class="font-btn js-font-btn focus-ring" data-font="brutalist" title="Bricolage Grotesque + Jakarta">Creamy</button>' +
    '</div>';
  nav.appendChild(controls);

  document.body.appendChild(nav);
  if (window.linuxExploreTheme) {
    window.linuxExploreTheme.syncControls();
  }

  // Hero Text Animation (PixelPoint-style per-word mask reveal + soft blur-in)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroH1 = document.querySelector('header.hero-band h1');
    if (heroH1) {
      var wordIndex = 0;
      function wrapWords(node) {
        if (node.nodeType === 3) {
          var parts = node.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function(part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              var mask = document.createElement('span');
              mask.className = 'hero-word-mask';
              var inner = document.createElement('span');
              inner.className = 'hero-word';
              inner.style.animationDelay = (wordIndex * 45) + 'ms';
              inner.textContent = part;
              wordIndex++;
              mask.appendChild(inner);
              frag.appendChild(mask);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1 && node.tagName !== 'BR') {
          Array.prototype.slice.call(node.childNodes).forEach(wrapWords);
        }
      }
      wrapWords(heroH1);
    }

    var heroSub = document.querySelector('header.hero-band .subtitle');
    if (heroSub) {
      heroSub.classList.add('hero-blur-in');
    }
  }

  // Hamburger Button for Mobile
  var hamburger = document.createElement('button');
  hamburger.type = 'button';
  hamburger.className = 'nav-hamburger focus-ring';
  hamburger.setAttribute('aria-label', 'Toggle file explorer');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'sideNav');
  hamburger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>';
  document.body.appendChild(hamburger);

  function setMobileOpen(open) {
    nav.classList.toggle('mobile-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  }

  hamburger.addEventListener('click', function() {
    setMobileOpen(!nav.classList.contains('mobile-open'));
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('mobile-open')) {
      setMobileOpen(false);
      hamburger.focus();
    }
  });

  document.addEventListener('click', function(e) {
    if (nav.classList.contains('mobile-open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      setMobileOpen(false);
    }
  });

  // Scroll Spy Logic
  var sections = [];
  for(var j = 1; j <= 11; j++){
    var el = document.getElementById('f'+j);
    if(el) sections.push({id:j, el:el});
  }
  var links = nav.querySelectorAll('a');

  function onScroll(){
    var scrollY = window.scrollY;
    var headerH = document.querySelector('header').offsetHeight;
    
    // Show nav
    if(scrollY > headerH * 0.4){
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }

    // Progress bar
    var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = (scrollY / scrollHeight) * 100;
    progBar.style.width = progress + '%';

    // Active link
    var current = -1;
    for(var k = 0; k < sections.length; k++){
      var rect = sections[k].el.getBoundingClientRect();
      if(rect.top <= window.innerHeight * 0.4) current = k;
    }
    links.forEach(function(l){ l.classList.remove('active'); });
    if(current !== -1) {
      var activeLink = nav.querySelector('a[data-idx="'+sections[current].id+'"]');
      if (activeLink) activeLink.classList.add('active');
    }
  }

  // Close mobile nav when a link is clicked
  links.forEach(function(l) {
    l.addEventListener('click', function() {
      setMobileOpen(false);
    });
  });

  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // 3. Fade-up Animations
  var fadeElements = document.querySelectorAll('.finding');
  fadeElements.forEach(function(el) {
    el.classList.add('fade-up');
  });

  var fadeObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        fadeObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up').forEach(function(el) {
    fadeObs.observe(el);
  });

  // 4. Hand-Drawn Pencil Circle (responsive 1:1 SVG, upper-viewport trigger, never loops)
  var heroHl = document.querySelector('header.hero-band h1 .hl');
  var bodyHls = Array.prototype.slice.call(document.querySelectorAll('.hand-hl'));
  var allHls = (heroHl ? [heroHl] : []).concat(bodyHls);

  if (allHls.length) {
    var svgNS = 'http://www.w3.org/2000/svg';
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildCirclePath(W, H, px, py, variant) {
      if (variant % 2 === 0) {
        return [
          'M', (W * 0.24).toFixed(1), (py * 0.78).toFixed(1),
          'C', (W * 0.56).toFixed(1), (py * 0.14).toFixed(1),
               (W - px * 0.35).toFixed(1), (py * 0.32).toFixed(1),
               (W - px * 0.26).toFixed(1), (H * 0.48).toFixed(1),
          'C', (W - px * 0.18).toFixed(1), (H - py * 0.26).toFixed(1),
               (W * 0.62).toFixed(1), (H - py * 0.22).toFixed(1),
               (W * 0.44).toFixed(1), (H - py * 0.30).toFixed(1),
          'C', (W * 0.14).toFixed(1), (H - py * 0.36).toFixed(1),
               (px * 0.22).toFixed(1), (H - py * 0.52).toFixed(1),
               (px * 0.28).toFixed(1), (H * 0.46).toFixed(1),
          'C', (px * 0.34).toFixed(1), (py * 0.44).toFixed(1),
               (W * 0.26).toFixed(1), (py * 0.48).toFixed(1),
               (W * 0.54).toFixed(1), (py * 0.72).toFixed(1)
        ].join(' ');
      }
      return [
        'M', (W * 0.28).toFixed(1), (py * 0.62).toFixed(1),
        'C', (W * 0.60).toFixed(1), (py * 0.20).toFixed(1),
             (W - px * 0.30).toFixed(1), (py * 0.40).toFixed(1),
             (W - px * 0.24).toFixed(1), (H * 0.52).toFixed(1),
        'C', (W - px * 0.22).toFixed(1), (H - py * 0.24).toFixed(1),
             (W * 0.58).toFixed(1), (H - py * 0.26).toFixed(1),
             (W * 0.42).toFixed(1), (H - py * 0.22).toFixed(1),
        'C', (W * 0.12).toFixed(1), (H - py * 0.28).toFixed(1),
             (px * 0.26).toFixed(1), (H - py * 0.58).toFixed(1),
             (px * 0.24).toFixed(1), (H * 0.44).toFixed(1),
        'C', (px * 0.28).toFixed(1), (py * 0.38).toFixed(1),
             (W * 0.30).toFixed(1), (py * 0.56).toFixed(1),
             (W * 0.58).toFixed(1), (py * 0.68).toFixed(1)
      ].join(' ');
    }

    function updatePencilGeometry() {
      allHls.forEach(function(el, idx) {
        var w = el.offsetWidth;
        var h = el.offsetHeight;
        if (!w || !h) return;

        var isHero = el === heroHl;
        var px = isHero ? 10 : 7;
        var py = isHero ? 4 : 3;
        var W = w + px * 2;
        var H = h + py * 2;

        var svg = el.querySelector('.pencil-circle-svg');
        var path;
        if (!svg) {
          svg = document.createElementNS(svgNS, 'svg');
          svg.setAttribute('class', 'pencil-circle-svg');
          svg.setAttribute('aria-hidden', 'true');
          path = document.createElementNS(svgNS, 'path');
          path.setAttribute('class', 'pencil-circle-path');
          svg.appendChild(path);
          el.appendChild(svg);
        } else {
          path = svg.querySelector('.pencil-circle-path');
        }

        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        svg.style.left = -px + 'px';
        svg.style.top = -py + 'px';
        svg.style.width = W + 'px';
        svg.style.height = H + 'px';

        path.setAttribute('d', buildCirclePath(W, H, px, py, idx));
        var len = Math.ceil(path.getTotalLength());
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = (reducedMotion || el.classList.contains('is-drawn')) ? '0' : String(len);
      });
    }

    updatePencilGeometry();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePencilGeometry);
    }

    var resizeTimer = null;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updatePencilGeometry, 120);
    }, { passive: true });

    document.addEventListener('click', function(e) {
      if (e.target.closest('.js-font-btn')) {
        setTimeout(updatePencilGeometry, 50);
      }
    });

    // Pencil drawing audio (Burst 3, pre-decoded via Web Audio API, lockstep with draw)
    var audioCtx = null;
    var pencilBuffer = null;
    var decodingStarted = false;
    var nextAudioAt = 0;

    function isSoundOn() {
      return localStorage.getItem('linux_explore_sound') !== 'off';
    }

    function initAudio() {
      if (reducedMotion) return;
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) {
        try {
          audioCtx = new Ctx();
        } catch (_) {
          return;
        }
      }
      if (!decodingStarted) {
        decodingStarted = true;
        fetch('/audio/pencil.mp3')
          .then(function(res) { return res.ok ? res.arrayBuffer() : null; })
          .then(function(buf) {
            if (!buf || !audioCtx) return;
            audioCtx.decodeAudioData(buf, function(decoded) {
              pencilBuffer = decoded;
            }, function() {});
          })
          .catch(function() {});
      }
    }

    function unlockAudio() {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(function() {
          if (audioCtx && audioCtx.state === 'running') {
            ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function(evt) {
              document.removeEventListener(evt, unlockAudio, true);
            });
          }
        }).catch(function() {});
      } else if (audioCtx.state === 'running') {
        ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function(evt) {
          document.removeEventListener(evt, unlockAudio, true);
        });
      }
    }

    function playPencilSound(delaySec) {
      if (!isSoundOn() || reducedMotion || !audioCtx || !pencilBuffer) return;
      if (audioCtx.state !== 'running') return;

      try {
        var now = audioCtx.currentTime;
        var startAt = Math.max(now + (delaySec || 0), nextAudioAt);
        nextAudioAt = startAt + 0.24;

        var src = audioCtx.createBufferSource();
        src.buffer = pencilBuffer;
        src.playbackRate.value = 0.96 + Math.random() * 0.1;
        var gain = audioCtx.createGain();
        gain.gain.value = 0.4;
        src.connect(gain);
        gain.connect(audioCtx.destination);
        src.start(startAt, 0.03);
      } catch (_) {}
    }

    if (!reducedMotion) {
      initAudio();
      ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function(evt) {
        document.addEventListener(evt, unlockAudio, { capture: true, passive: true });
      });
      document.addEventListener('linuxexplore:soundon', function() {
        unlockAudio();
        setTimeout(function() { playPencilSound(0); }, 50);
      });
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      allHls.forEach(function(el) {
        el.classList.add('is-drawn');
      });
    } else {
      if (heroHl) {
        setTimeout(function() {
          heroHl.classList.add('is-drawn');
          playPencilSound(0);
        }, 520);
      }

      if (bodyHls.length) {
        var remaining = bodyHls.length;
        var queueEndMs = 0;

        function scheduleDraw(el) {
          if (el.classList.contains('is-drawn') || el.dataset.drawQueued) return;
          el.dataset.drawQueued = '1';
          remaining--;

          var nowMs = performance.now();
          var startMs = Math.max(nowMs + 160, queueEndMs + 260);
          queueEndMs = startMs;
          var waitMs = Math.max(0, startMs - nowMs);

          setTimeout(function() {
            el.classList.add('is-drawn');
            playPencilSound(0);
          }, waitMs);
        }

        var hlObs = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              scheduleDraw(entry.target);
              hlObs.unobserve(entry.target);
              if (remaining <= 0) {
                hlObs.disconnect();
                window.removeEventListener('scroll', onBottomCheck);
              }
            }
          });
        }, { threshold: 0.1, rootMargin: '-4% 0px -48% 0px' });

        bodyHls.forEach(function(el) {
          hlObs.observe(el);
        });

        function onBottomCheck() {
          if (remaining <= 0) return;
          if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
            bodyHls.forEach(function(el) {
              if (!el.classList.contains('is-drawn') && !el.dataset.drawQueued) {
                var rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                  scheduleDraw(el);
                  hlObs.unobserve(el);
                }
              }
            });
            if (remaining <= 0) {
              hlObs.disconnect();
              window.removeEventListener('scroll', onBottomCheck);
            }
          }
        }
        window.addEventListener('scroll', onBottomCheck, { passive: true });
      }
    }
  }
});
