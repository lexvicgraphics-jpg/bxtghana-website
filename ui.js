window.BXT = {};
(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  window.BXT.photo = function(id) { return base + id + '?auto=format&fit=crop&w=1100&q=85'; };
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.BXT.mk = mk;

  var root = document.getElementById('app-root');

  // Top Bar
  var tb = mk('div', 'topbar'), tbi = mk('div', 'topbar-in');
  var gld = mk('span', 'gold'); gld.appendChild(mk('span', 'live-dot')); gld.appendChild(document.createTextNode('TOGETHER WE MAKE IT PERFECT'));
  tbi.appendChild(gld); tbi.appendChild(mk('span', '', '24/7 Customer Care & Rapid Field Engineering Desk  |  Accra, Ghana'));
  tb.appendChild(tbi); root.appendChild(tb);

  // Navbar
  var nav = mk('nav', 'nav'), ni = mk('div', 'nav-in');
  var logo = mk('button', 'logo'); logo.appendChild(mk('span', 'logo-mark')); logo.appendChild(document.createTextNode('BIT-EXPERT ')); logo.appendChild(mk('span', '', 'TECHNOLOGY'));
  var links = mk('div', 'nav-links'), btns = {};
  [['home','Home'],['about','About Us'],['services','Our Services'],['contact','24/7 Support & Contact']].forEach(function(p, i) {
    var b = mk('button', i === 0 ? 'nav-btn active' : 'nav-btn', p[1]);
    b.onclick = function() { window.BXT.go(p[0]); };
    links.appendChild(b); btns[p[0]] = b;
  });
  logo.onclick = function() { window.BXT.go('home'); };
  ni.appendChild(logo); ni.appendChild(links); nav.appendChild(ni); root.appendChild(nav);

  // 4 Page Containers
  var pages = { home: mk('div'), about: mk('div'), services: mk('div'), contact: mk('div') };
  pages.about.style.display = 'none'; pages.services.style.display = 'none'; pages.contact.style.display = 'none';
  root.appendChild(pages.home); root.appendChild(pages.about); root.appendChild(pages.services); root.appendChild(pages.contact);

  window.BXT.go = function(id) {
    Object.keys(pages).forEach(function(k) { pages[k].style.display = (k === id) ? 'block' : 'none'; });
    Object.keys(btns).forEach(function(k) { btns[k].className = (k === id) ? 'nav-btn active' : 'nav-btn'; });
    window.scrollTo(0, 0);
  };

  // HOME HERO
  var hero = mk('section', 'hero'), hbg = mk('img', 'hero-bg'), hg = mk('div', 'hero-grid'), hl = mk('div');
  hbg.src = window.BXT.photo('1558494949-ef010cbdcc31'); hero.appendChild(hbg);
  hl.appendChild(mk('div', 'badge', 'Together We Make It Perfect'));
  hl.appendChild(mk('h1', '', 'Bit-Expert is the Best Choice for All Network & IT Services'));
  hl.appendChild(mk('p', '', 'Enterprise network infrastructure, data centers, Microsoft Cloud, cybersecurity & penetration testing, fiber optics, surveillance, IP telephony, and 24/7 field support across Ghana.'));
  var br = mk('div', 'btn-row');
  var b1 = mk('button', 'btn-primary', 'Explore Our Services'); b1.onclick = function() { window.BXT.go('services'); };
  var b2 = mk('button', 'btn-light', 'Contact 24/7 Support Desk'); b2.onclick = function() { window.BXT.go('contact'); };
  br.appendChild(b1); br.appendChild(b2); hl.appendChild(br);

  var hc = mk('div', 'hero-card'), hiw = mk('div', 'hero-card-img-wrap'), himg = mk('img'), hcb = mk('div', 'hero-card-body');
  himg.src = window.BXT.photo('1558494949-ef010cbdcc31');
  hiw.appendChild(mk('span', 'hero-flash-pill', 'Enterprise Infrastructure')); hiw.appendChild(himg);
  hcb.appendChild(mk('small', '', 'Multi-Vendor Certified Engineering'));
  hcb.appendChild(mk('h3', '', 'High-Availability Data Centers & Multi-Vendor Networks'));
  hcb.appendChild(mk('p', '', 'Design, configuration, troubleshooting, and 24/7 maintenance across Cisco, Microsoft Cloud, VMware, Dell, HP, Fluke, and Symantec.'));
  hc.appendChild(hiw); hc.appendChild(hcb);
  hg.appendChild(hl); hg.appendChild(hc); hero.appendChild(hg); pages.home.appendChild(hero);

  // Flashing Vendor Logo Marquee
  var vs = mk('div', 'vendor-strip'), mq = mk('div', 'marquee-track');
  vs.appendChild(mk('div', 'vendor-strip-title', 'Multi-Vendor Infrastructure & Security Technologies We Deploy & Maintain'));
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
    var b = mk('div', 'logo-badge'), ic = mk('span', '', v.m), lb = mk('span', '', v.n);
    ic.style.cssText = 'background:' + v.c + ';color:#fff;font-weight:900;font-size:11px;padding:4px 7px;border-radius:6px;';
    lb.style.cssText = 'font-weight:900;font-size:14px;color:#0f172a;';
    b.appendChild(ic); b.appendChild(lb); return b;
  };
  vendors.concat(vendors).forEach(function(v) { mq.appendChild(window.BXT.badge(v)); });
  vs.appendChild(mq); pages.home.appendChild(vs);

  // Home Stats & 3 Pillars
  var hSec = mk('section', 'section'), sg = mk('div', 'stats-grid'), pg = mk('div', 'pillar-grid');
  [['24/7','Customer Care & Field Team'],['11+','Global Tech Partners'],['100%','Certified Professionals'],['99.9%','Network Uptime Focus']].forEach(function(s) {
    var d = mk('div'); d.appendChild(mk('div', 'stat-num', s[0])); d.appendChild(mk('div', 'stat-lbl', s[1])); sg.appendChild(d);
  });
  [
    ['01 • Infrastructure','Network Cabling, Fiber Optics & Data Centers','High-bandwidth copper and glass-core fiber optic installations engineered to eliminate attenuation and maximize enterprise network speed.'],
    ['02 • Cyber & Physical Security','Penetration Testing, CCTV & Access Control','Static/dynamic vulnerability testing alongside integrated video surveillance, intruder alarms, and real-time biometric time & attendance.'],
    ['03 • Microsoft Cloud & Voice','Microsoft Cloud & IP Phone Systems (VoIP)','Microsoft 365 & Azure cloud collaboration, disaster recovery, and SIP-trunked hosted PBX systems that cut business call costs.']
  ].forEach(function(p) {
    var c = mk('div', 'pillar-card'); c.appendChild(mk('span', 'eyebrow', p[0])); c.appendChild(mk('h3', '', p[1])); c.appendChild(mk('p', '', p[2])); pg.appendChild(c);
  });
  hSec.appendChild(sg); hSec.appendChild(pg); pages.home.appendChild(hSec);

  root.appendChild(mk('footer', 'footer', '© 2026 Bit-Expert Technology (bxtghana.com). Together We Make It Perfect.'));
  window.BXT.pages = pages;
})();
