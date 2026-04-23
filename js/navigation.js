/**
 * Side navigation: dynamically builds nav dots and
 * highlights the active section on scroll.
 */
document.addEventListener('DOMContentLoaded', function () {
  var titles = [
    'Passwords','DNS Chain','Routing','Process /proc','systemd Units',
    'Auth Log','Memory','Dev Nodes','Mount /fstab','PID 1','Kernel Tuning'
  ];

  var nav = document.createElement('nav');
  nav.className = 'side-nav';
  nav.id = 'sideNav';

  for (var i = 1; i <= 11; i++) {
    var a = document.createElement('a');
    a.href = '#f' + i;
    a.textContent = i < 10 ? '0' + i : '' + i;
    var tip = document.createElement('span');
    tip.className = 'tip';
    tip.textContent = titles[i - 1];
    a.appendChild(tip);
    a.dataset.idx = i;
    nav.appendChild(a);
  }
  document.body.appendChild(nav);

  var sections = [];
  for (var j = 1; j <= 11; j++) {
    var el = document.getElementById('f' + j);
    if (el) sections.push({ id: j, el: el });
  }
  var links = nav.querySelectorAll('a');

  function onScroll() {
    var scrollY = window.scrollY;
    var headerH = document.querySelector('header').offsetHeight;
    if (scrollY > headerH * 0.6) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }
    var current = 0;
    for (var k = 0; k < sections.length; k++) {
      var rect = sections[k].el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4) current = k;
    }
    links.forEach(function (l) { l.classList.remove('active'); });
    if (links[current]) links[current].classList.add('active');
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
