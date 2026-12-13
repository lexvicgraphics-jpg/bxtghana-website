window.BXT = {};
(function() {
  var s1 = document.createElement('script');
  s1.src = atob('aHR0cHM6Ly9jZG4udGFpbHdpbmRjc3MuY29t');
  document.head.appendChild(s1);

  window.BXT.photo = function(id) {
    return atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==') + id + '?auto=format&fit=crop&w=1000&q=80';
  };

  function el(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x) e.textContent = x;
    return e;
  }
  window.BXT.el = el;

  var root = document.getElementById('root');
  root.className = 'min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col';

  // Top Navigation with Page Switcher
  var nav = el('nav', 'bg-slate-950/95 backdrop-blur border-b border-slate-800 sticky top-0 z-40');
  var navIn = el('div', 'max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center py-3.5 gap-3');
  var logo = el('button', 'text-xl font-extrabold tracking-wider text-white flex items-center space-x-2');
  logo.appendChild(el('span', 'w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping'));
  var lTxt = el('span', '', 'BIT-EXPERT ');
  lTxt.appendChild(el('span', 'text-sky-400 font-light', 'TECHNOLOGY'));
  logo.appendChild(lTxt);

  var navLinks = el('div', 'flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm font-semibold');
  var pages = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Solutions' },
    { id: 'contact', label: 'Contact & 24/7 Care' }
  ];
  var navBtns = {};
  pages.forEach(function(p) {
    var b = el('button', 'px-3.5 py-2 rounded-full transition text-slate-300 hover:text-white', p.label);
    b.onclick = function() { window.BXT.showPage(p.id); };
    navLinks.appendChild(b);
    navBtns[p.id] = b;
  });

  navIn.appendChild(logo);
  navIn.appendChild(navLinks);
  nav.appendChild(navIn);
  root.appendChild(nav);

  // Page Containers
  var main = el('main', 'flex-1');
  var homeSec = el('div');
  var aboutSec = el('div', 'hidden');
  var srvSec = el('div', 'hidden');
  var contactSec = el('div', 'hidden');
  main.appendChild(homeSec);
  main.appendChild(aboutSec);
  main.appendChild(srvSec);
  main.appendChild(contactSec);
  root.appendChild(main);

  // HOME PAGE: Hero + Scroll-Animated Stats + Highlights
  var header = el('section', 'relative overflow-hidden py-24 md:py-32 px-4 border-b border-slate-800');
  var hBg = el('img', 'absolute inset-0 w-full h-full object-cover opacity-30');
  hBg.src = window.BXT.photo('1573164713988-8665fc963095');
  var overlay = el('div', 'absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/70');
  header.appendChild(hBg);
  header.appendChild(overlay);

  var hBox = el('div', 'relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center');
  var hLeft = el('div', 'lg:col-span-7 text-left');
  var badge = el('div', 'inline-flex items-center space-x-2 bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6');
  badge.appendChild(el('span', 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse'));
  var badgeTxt = el('span', '', 'Together We Make It Perfect');
  badge.appendChild(badgeTxt);

  var h1 = el('h1', 'text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight', 'Bit-Expert is the Best Choice for All Network Services');
  var sub = el('p', 'text-lg text-slate-300 mb-8 leading-relaxed', 'Certified IT infrastructure, cybersecurity, fiber optics, surveillance, and enterprise consulting solutions across Ghana.');

  var btnRow = el('div', 'flex flex-wrap gap-4');
  var b1 = el('button', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-sky-500/20 transition', 'Explore Our Solutions');
  b1.onclick = function() { window.BXT.showPage('services'); };
  var b2 = el('button', 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-8 py-4 rounded-xl transition', 'Book Free Consultation');
  b2.onclick = function() { window.BXT.showPage('contact'); };
  btnRow.appendChild(b1);
  btnRow.appendChild(b2);

  hLeft.appendChild(badge);
  hLeft.appendChild(h1);
  hLeft.appendChild(sub);
  hLeft.appendChild(btnRow);

  var hRight = el('div', 'lg:col-span-5');
  var heroCard = el('div', 'relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl');
  var cardImg = el('img', 'w-full h-80 object-cover');
  cardImg.src = window.BXT.photo('1531482615713-2afd69097998');
  var cardCap = el('div', 'bg-slate-900/95 p-5 border-t border-slate-800');
  cardCap.appendChild(el('div', 'text-sky-400 font-bold text-sm', 'Certified Ghanaian IT & Security Engineers'));
  cardCap.appendChild(el('div', 'text-xs text-slate-400 mt-1', 'Rapid deployment, multi-vendor support, and 24/7 field response.'));
  heroCard.appendChild(cardImg);
  heroCard.appendChild(cardCap);
  hRight.appendChild(heroCard);

  hBox.appendChild(hLeft);
  hBox.appendChild(hRight);
  header.appendChild(hBox);
  homeSec.appendChild(header);

  // Scroll-Triggered Animated Stats Bar
  var statsWrap = el('section', 'py-16 px-4 max-w-6xl mx-auto');
  var statsGrid = el('div', 'grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900 border border-slate-800 p-8 rounded-3xl text-center shadow-xl');
  var statItems = [
    { target: 24, suffix: '/7', label: 'Rapid Field Support' },
    { target: 10, suffix: '+', label: 'Global Tech Vendors' },
    { target: 100, suffix: '%', label: 'Certified Engineers' },
    { target: 8, suffix: '+', label: 'Core Enterprise Solutions' }
  ];
  var statEls = [];
  statItems.forEach(function(st) {
    var box = el('div', 'p-3');
    var num = el('div', 'text-3xl md:text-5xl font-extrabold text-sky-400', '0' + st.suffix);
    box.appendChild(num);
    box.appendChild(el('div', 'text-xs text-slate-400 uppercase tracking-wider mt-2 font-semibold', st.label));
    statsGrid.appendChild(box);
    statEls.push({ el: num, target: st.target, suffix: st.suffix, done: false });
  });
  statsWrap.appendChild(statsGrid);
  homeSec.appendChild(statsWrap);

  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        statEls.forEach(function(item) {
          if (item.done) return;
          item.done = true;
          var cur = 0;
          var step = Math.max(1, Math.ceil(item.target / 35));
          var timer = setInterval(function() {
            cur += step;
            if (cur >= item.target) { cur = item.target; clearInterval(timer); }
            item.el.textContent = cur + item.suffix;
          }, 35);
        });
      }
    });
  }, { threshold: 0.35 });
  obs.observe(statsGrid);

  window.BXT.showPage = function(id) {
    [homeSec, aboutSec, srvSec, contactSec].forEach(function(s) { s.classList.add('hidden'); });
    Object.keys(navBtns).forEach(function(k) {
      navBtns[k].className = 'px-3.5 py-2 rounded-full transition text-slate-300 hover:text-white';
    });
    if (id === 'home') homeSec.classList.remove('hidden');
    if (id === 'about') aboutSec.classList.remove('hidden');
    if (id === 'services') srvSec.classList.remove('hidden');
    if (id === 'contact') contactSec.classList.remove('hidden');
    if (navBtns[id]) navBtns[id].className = 'px-4 py-2 rounded-full bg-sky-500 text-slate-950 font-bold shadow transition';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  logo.onclick = function() { window.BXT.showPage('home'); };

  window.BXT.refs = {
    badgeTxt: badgeTxt, h1: h1, sub: sub, root: root,
    homeSec: homeSec, aboutSec: aboutSec, srvSec: srvSec, contactSec: contactSec
  };
})();
