window.BXT = {};
(function() {
  var s1 = document.createElement('script');
  s1.src = atob('aHR0cHM6Ly9jZG4udGFpbHdpbmRjc3MuY29t');
  document.head.appendChild(s1);

  var st = document.createElement('style');
  st.textContent = '@keyframes kenBurns{0%{transform:scale(1)}50%{transform:scale(1.08)}100%{transform:scale(1)}} .live-photo{animation:kenBurns 18s ease-in-out infinite;}';
  document.head.appendChild(st);

  window.BXT.photo = function(id) {
    return atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==') + id + '?auto=format&fit=crop&w=1100&q=85';
  };

  function el(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x) e.textContent = x;
    return e;
  }
  window.BXT.el = el;

  var root = document.getElementById('root');
  root.className = 'min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col';

  // Executive Top Utility Bar
  var topBar = el('div', 'bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800');
  var topIn = el('div', 'max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2');
  topIn.appendChild(el('span', 'font-bold text-amber-400 tracking-wider', 'TOGETHER WE MAKE IT PERFECT'));
  var topRight = el('span', 'text-slate-300', '24/7 NOC & Field Engineering Desk  |  Accra, Ghana');
  topIn.appendChild(topRight);
  topBar.appendChild(topIn);
  root.appendChild(topBar);

  // Classic Crisp Navigation
  var nav = el('nav', 'bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-40 shadow-sm');
  var navIn = el('div', 'max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center py-4 gap-3');
  var logo = el('button', 'text-xl font-extrabold tracking-tight text-slate-900 flex items-center space-x-2.5');
  logo.appendChild(el('span', 'w-3 h-3 rounded-sm bg-blue-700'));
  var lTxt = el('span', '', 'BIT-EXPERT ');
  lTxt.appendChild(el('span', 'text-blue-700 font-semibold', 'TECHNOLOGY'));
  logo.appendChild(lTxt);

  var navLinks = el('div', 'flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm font-semibold');
  var pages = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'IT & Cyber Solutions' },
    { id: 'contact', label: '24/7 Support & Contact' }
  ];
  var navBtns = {};
  pages.forEach(function(p) {
    var b = el('button', 'px-3.5 py-2 rounded-lg transition text-slate-600 hover:text-slate-950', p.label);
    b.onclick = function() { window.BXT.showPage(p.id); };
    navLinks.appendChild(b);
    navBtns[p.id] = b;
  });

  navIn.appendChild(logo);
  navIn.appendChild(navLinks);
  nav.appendChild(navIn);
  root.appendChild(nav);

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

  // HOME HERO: Real Data Center Background + African IT Engineer Showcase
  var header = el('section', 'relative overflow-hidden bg-slate-950 text-white py-20 md:py-28 px-4');
  var bgDc = el('img', 'live-photo absolute inset-0 w-full h-full object-cover opacity-25');
  bgDc.src = window.BXT.photo('1558494949-ef010cbdcc31');
  var bgGrad = el('div', 'absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/80');
  header.appendChild(bgDc);
  header.appendChild(bgGrad);

  var hBox = el('div', 'relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center');
  var hLeft = el('div', 'lg:col-span-7 text-left');
  var badge = el('div', 'inline-flex items-center space-x-2 bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6');
  badge.appendChild(el('span', 'w-2 h-2 rounded-full bg-emerald-400 animate-ping'));
  var badgeTxt = el('span', '', 'Together We Make It Perfect');
  badge.appendChild(badgeTxt);

  var h1 = el('h1', 'text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight', 'Bit-Expert is the Best Choice for All Network & IT Services');
  var sub = el('p', 'text-lg text-slate-300 mb-9 leading-relaxed max-w-2xl', 'Enterprise data center infrastructure, cybersecurity, digital forensics, data recovery, and 24/7 managed IT support across Ghana.');

  var btnRow = el('div', 'flex flex-wrap gap-4');
  var b1 = el('button', 'bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition', 'Explore IT & Cyber Solutions');
  b1.onclick = function() { window.BXT.showPage('services'); };
  var b2 = el('button', 'bg-white text-slate-950 hover:bg-slate-100 font-bold px-8 py-4 rounded-xl shadow transition', 'Request Technical Assessment');
  b2.onclick = function() { window.BXT.showPage('contact'); };
  btnRow.appendChild(b1);
  btnRow.appendChild(b2);

  hLeft.appendChild(badge);
  hLeft.appendChild(h1);
  hLeft.appendChild(sub);
  hLeft.appendChild(btnRow);

  // Interactive Dual-Photo Showcase Card
  var hRight = el('div', 'lg:col-span-5');
  var heroCard = el('div', 'bg-slate-900 text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700');
  var imgWrap = el('div', 'relative h-80 overflow-hidden');
  var cardImg = el('img', 'live-photo w-full h-full object-cover');
  cardImg.src = window.BXT.photo('1573164713988-8665fc963095');
  var livePill = el('div', 'absolute top-4 left-4 bg-slate-950/90 backdrop-blur border border-emerald-500/50 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-2');
  livePill.appendChild(el('span', 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse'));
  livePill.appendChild(el('span', '', '24/7 Security & NOC Operations'));
  imgWrap.appendChild(cardImg);
  imgWrap.appendChild(livePill);

  var cardCap = el('div', 'p-6 bg-slate-900 border-t border-slate-800');
  cardCap.appendChild(el('div', 'text-xs font-bold uppercase tracking-wider text-amber-400 mb-1', 'Data Center & Cyber Defense'));
  cardCap.appendChild(el('div', 'font-bold text-white text-base', 'Certified Ghanaian Network, Forensics & Security Engineers'));
  cardCap.appendChild(el('p', 'text-xs text-slate-400 mt-1.5 leading-relaxed', 'Protecting enterprise servers, fiber backbones, and mission-critical data across Ghana.'));
  heroCard.appendChild(imgWrap);
  heroCard.appendChild(cardCap);
  hRight.appendChild(heroCard);

  hBox.appendChild(hLeft);
  hBox.appendChild(hRight);
  header.appendChild(hBox);
  homeSec.appendChild(header);

  // Scroll-Triggered Animated Metrics Bar
  var statsWrap = el('section', 'py-16 px-4 max-w-7xl mx-auto');
  var statsGrid = el('div', 'grid grid-cols-2 md:grid-cols-4 gap-6 bg-white border border-slate-200 p-8 rounded-2xl text-center shadow-md');
  var statItems = [
    { target: 24, suffix: '/7', label: 'Rapid Field Support' },
    { target: 10, suffix: '+', label: 'Global Tech Vendors' },
    { target: 100, suffix: '%', label: 'Certified Engineers' },
    { target: 99, suffix: '.9%', label: 'Data Center Uptime' }
  ];
  var statEls = [];
  statItems.forEach(function(st) {
    var box = el('div', 'p-3 border-r last:border-r-0 border-slate-100');
    var num = el('div', 'text-3xl md:text-5xl font-extrabold text-blue-700', '0' + st.suffix);
    box.appendChild(num);
    box.appendChild(el('div', 'text-xs text-slate-500 uppercase tracking-wider mt-2 font-bold', st.label));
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
      navBtns[k].className = 'px-3.5 py-2 rounded-lg transition text-slate-600 hover:text-slate-950';
    });
    if (id === 'home') homeSec.classList.remove('hidden');
    if (id === 'about') aboutSec.classList.remove('hidden');
    if (id === 'services') srvSec.classList.remove('hidden');
    if (id === 'contact') contactSec.classList.remove('hidden');
    if (navBtns[id]) navBtns[id].className = 'px-4 py-2 rounded-lg bg-slate-950 text-white font-bold shadow-sm transition';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  logo.onclick = function() { window.BXT.showPage('home'); };

  window.BXT.refs = {
    badgeTxt: badgeTxt, h1: h1, sub: sub, root: root, topRight: topRight,
    homeSec: homeSec, aboutSec: aboutSec, srvSec: srvSec, contactSec: contactSec
  };
})();
