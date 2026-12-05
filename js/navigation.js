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

  // 4. Hand-Drawn Pencil Circle (one-shot on scroll, never loops)
  var hlTargets = document.querySelectorAll('header.hero-band h1 .hl, .hand-hl');
  if (hlTargets.length) {
    var svgNS = 'http://www.w3.org/2000/svg';
    var circlePaths = [
      'M36,10 C88,2 178,4 192,26 C204,48 158,57 96,55 C34,53 4,46 8,24 C11,10 56,5 112,8',
      'M42,9 C98,3 182,6 193,28 C202,49 152,56 92,54 C32,52 5,44 9,23 C12,9 60,4 118,9'
    ];
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    hlTargets.forEach(function(el, idx) {
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'pencil-circle-svg');
      svg.setAttribute('viewBox', '0 0 200 60');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');

      var path = document.createElementNS(svgNS, 'path');
      path.setAttribute('class', 'pencil-circle-path');
      path.setAttribute('pathLength', '1');
      path.setAttribute('vector-effect', 'non-scaling-stroke');
      path.setAttribute('d', circlePaths[idx % circlePaths.length]);

      svg.appendChild(path);
      el.appendChild(svg);
    });

    if (reducedMotion || !('IntersectionObserver' in window)) {
      hlTargets.forEach(function(el) {
        el.classList.add('is-drawn');
      });
    } else {
      var remaining = hlTargets.length;
      var hlObs = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            hlObs.unobserve(entry.target);
            remaining--;
            if (remaining <= 0) hlObs.disconnect();
          }
        });
      }, { threshold: 0.6, rootMargin: '0px 0px -15% 0px' });

      hlTargets.forEach(function(el) {
        hlObs.observe(el);
      });
    }
  }
});
