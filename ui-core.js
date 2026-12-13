window.BXT = {};
(function() {
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.BXT.mk = mk;

  var root = document.getElementById('app-root');
  root.className = 'min-h-screen flex flex-col bg-slate-50 text-slate-900';

  // Executive Status Bar
  var topBar = mk('div', 'bg-slate-950 text-slate-300 text-xs py-2.5 px-4 sm:px-8 border-b border-slate-800/80');
  var topIn = mk('div', 'max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2');
  var motto = mk('span', 'font-display font-bold tracking-widest text-amber-400 flex items-center gap-2');
  motto.appendChild(mk('span', 'w-2 h-2 rounded-full bg-emerald-400 animate-ping'));
  motto.appendChild(document.createTextNode('TOGETHER WE MAKE IT PERFECT'));
  topIn.appendChild(motto);
  topIn.appendChild(mk('span', 'text-slate-400 font-medium', '24/7 NOC & Field Engineering Desk • Accra, Ghana'));
  topBar.appendChild(topIn);
  root.appendChild(topBar);

  // Sticky Glassmorphism Navbar
  var nav = mk('nav', 'sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-sm');
  var navIn = mk('div', 'max-w-7xl mx-auto px-4 sm:px-8 h-20 flex justify-between items-center gap-4');
  var logo = mk('button', 'font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 flex items-center gap-3 group');
  logo.appendChild(mk('span', 'w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-cyan-500 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-600/30 group-hover:scale-105 transition', 'BX'));
  var lTxt = mk('span', '', 'BIT-EXPERT ');
  lTxt.appendChild(mk('span', 'text-blue-700 font-bold', 'TECHNOLOGY'));
  logo.appendChild(lTxt);

  var links = mk('div', 'flex items-center gap-1 sm:gap-2');
  var btns = {};
  [['home','Home'],['about','About Us'],['services','Enterprise Services'],['contact','24/7 Support']].forEach(function(p, i) {
    var b = mk('button', i === 0 ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-950 text-white shadow-md transition' : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition', p[1]);
    b.onclick = function() { window.BXT.go(p[0]); };
    links.appendChild(b); btns[p[0]] = b;
  });
  logo.onclick = function() { window.BXT.go('home'); };
  navIn.appendChild(logo); navIn.appendChild(links); nav.appendChild(navIn); root.appendChild(nav);

  var pages = { home: mk('div'), about: mk('div', 'hidden'), services: mk('div', 'hidden'), contact: mk('div', 'hidden') };
  root.appendChild(pages.home); root.appendChild(pages.about); root.appendChild(pages.services); root.appendChild(pages.contact);

  window.BXT.go = function(id) {
    Object.keys(pages).forEach(function(k) { pages[k].className = (k === id) ? 'block' : 'hidden'; });
    Object.keys(btns).forEach(function(k) {
      btns[k].className = (k === id)
        ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-950 text-white shadow-md transition'
        : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition';
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // HOME HERO: Modern Mesh Gradient + Interactive Vector Architecture Card
  var hero = mk('section', 'relative overflow-hidden bg-slate-950 text-white py-20 sm:py-28 px-4 sm:px-8');
  hero.appendChild(mk('div', 'absolute -top-24 -right-24 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none'));
  hero.appendChild(mk('div', 'absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none'));

  var hGrid = mk('div', 'relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center');
  var hLeft = mk('div', 'lg:col-span-7');
  var pill = mk('div', 'inline-flex items-center gap-2.5 bg-white/10 border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest mb-7');
  pill.appendChild(mk('span', 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse'));
  pill.appendChild(document.createTextNode('Together We Make It Perfect'));
  hLeft.appendChild(pill);

  hLeft.appendChild(mk('h1', 'font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6', 'Bit-Expert is the Best Choice for All Network & IT Services'));
  hLeft.appendChild(mk('p', 'text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl', 'Mission-critical enterprise networks, Microsoft Cloud solutions, offensive cybersecurity, glass-core fiber optics, IP surveillance, and 24/7 field engineering across Ghana.'));

  var ctaRow = mk('div', 'flex flex-wrap gap-4');
  var b1 = mk('button', 'bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-blue-600/30 hover:-translate-y-0.5 transition-all text-sm sm:text-base', 'Explore Enterprise Services →');
  b1.onclick = function() { window.BXT.go('services'); };
  var b2 = mk('button', 'bg-white hover:bg-slate-100 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all text-sm sm:text-base', 'Contact 24/7 Support Desk');
  b2.onclick = function() { window.BXT.go('contact'); };
  ctaRow.appendChild(b1); ctaRow.appendChild(b2);
  hLeft.appendChild(ctaRow);

  // Right Floating Interactive Telemetry Panel
  var hRight = mk('div', 'lg:col-span-5');
  var tele = mk('div', 'float-card bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-7 shadow-2xl');
  var teleTop = mk('div', 'flex items-center justify-between pb-5 mb-5 border-b border-slate-800');
  teleTop.appendChild(mk('span', 'text-xs font-bold uppercase tracking-widest text-cyan-400', 'Enterprise Systems Stack'));
  teleTop.appendChild(mk('span', 'text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full', '● 24/7 SLA Active'));
  tele.appendChild(teleTop);

  [
    ['Core Network & Fiber', 'Cisco • Extreme • Fluke Certified', 'bg-blue-500/15 text-blue-400 border-blue-500/30'],
    ['Microsoft Cloud & Virtualization', 'Azure • Microsoft 365 • VMware', 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'],
    ['Cyber Defense & Surveillance', 'Pen-Testing • IronPort • IP CCTV', 'bg-amber-500/15 text-amber-400 border-amber-500/30'],
    ['Unified Voice & Access', 'Hosted PBX VoIP • Biometrics', 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30']
  ].forEach(function(row) {
    var r = mk('div', 'flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 mb-3 last:mb-0 hover:border-blue-500/50 transition');
    var left = mk('div');
    left.appendChild(mk('div', 'font-display font-bold text-sm text-white', row[0]));
    left.appendChild(mk('div', 'text-xs text-slate-400 mt-0.5', row[1]));
    r.appendChild(left);
    r.appendChild(mk('span', 'text-[11px] font-bold px-2.5 py-1 rounded-lg border ' + row[2], 'Active'));
    tele.appendChild(r);
  });
  hRight.appendChild(tele);
  hGrid.appendChild(hLeft); hGrid.appendChild(hRight);
  hero.appendChild(hGrid);
  pages.home.appendChild(hero);

  // Partner Marquee
  var vendors = [
    { n: 'CISCO', c: '#049fd9', m: '|||||', k: 'net' }, { n: 'Microsoft Cloud', c: '#0078d4', m: 'MS', k: 'srv' },
    { n: 'IronPort', c: '#0f172a', m: 'IP', k: 'sec' }, { n: 'BlueCoat', c: '#0284c7', m: 'BC', k: 'sec' },
    { n: 'Extreme', c: '#4f46e5', m: 'EX', k: 'net' }, { n: 'Cyberoam', c: '#dc2626', m: 'CR', k: 'sec' },
    { n: 'vmware', c: '#1e293b', m: 'VM', k: 'srv' }, { n: 'HP', c: '#0096d6', m: 'hp', k: 'srv' },
    { n: 'DELL', c: '#007db8', m: 'DL', k: 'srv' }, { n: 'FLUKE networks', c: '#eab308', m: 'FN', k: 'net' },
    { n: 'Symantec.', c: '#ca8a04', m: 'SY', k: 'sec' }
  ];
  window.BXT.vendors = vendors;
  window.BXT.badge = function(v) {
    var b = mk('div', 'bg-white border border-slate-200 hover:border-blue-500 rounded-xl px-5 py-3 flex items-center gap-3 shadow-sm transition');
    var ic = mk('span', 'text-white font-black text-[11px] px-2 py-1 rounded-md', v.m); ic.style.backgroundColor = v.c;
    b.appendChild(ic); b.appendChild(mk('span', 'font-display font-extrabold text-sm text-slate-900', v.n));
    return b;
  };
  var strip = mk('div', 'bg-slate-900 border-y border-slate-800 py-7 overflow-hidden');
  strip.appendChild(mk('div', 'text-center text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-5 px-4', 'Certified Multi-Vendor Ecosystem We Deploy & Maintain'));
  var mq = mk('div', 'animate-marquee gap-4 px-4');
  vendors.concat(vendors).forEach(function(v) { mq.appendChild(window.BXT.badge(v)); });
  strip.appendChild(mq); pages.home.appendChild(strip);

  // Generous Whitespace Stats & Value Pillars
  var hSec = mk('section', 'max-w-7xl mx-auto py-20 sm:py-24 px-4 sm:px-8');
  var sGrid = mk('div', 'grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20');
  [['24/7','Customer Care & Field Desk'],['11+','Global Tech Partners'],['100%','Certified Engineers'],['99.9%','Uptime Architecture']].forEach(function(st) {
    var card = mk('div', 'bg-white border border-slate-200/90 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all');
    card.appendChild(mk('div', 'font-display text-4xl sm:text-5xl font-extrabold text-blue-700', st[0]));
    card.appendChild(mk('div', 'text-xs font-bold uppercase tracking-wider text-slate-500 mt-3', st[1]));
    sGrid.appendChild(card);
  });
  hSec.appendChild(sGrid);

  var pGrid = mk('div', 'grid md:grid-cols-3 gap-8');
  [
    ['01 • INFRASTRUCTURE','Network Cabling, Fiber & Data Centers','High-bandwidth Cat6A copper and glass-core fiber optic backbones engineered for maximum speed and zero signal loss.'],
