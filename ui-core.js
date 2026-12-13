window.SITE = {};
(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  window.SITE.photo = function(id) { return base + id + '?auto=format&fit=crop&w=1400&q=85'; };
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.SITE.mk = mk;

  var app = document.getElementById('app');

  var top = mk('div', 'top-strip'), topIn = mk('div', 'top-in');
  var sTag = mk('span', 'sea-tag editable'); sTag.appendChild(mk('span', 'live-dot'));
  sTag.appendChild(document.createTextNode('ENTERPRISE IT, MICROSOFT CLOUD & CYBERSECURITY'));
  topIn.appendChild(sTag);
  topIn.appendChild(mk('span', 'editable', '24/7 NOC Operations & Field Support • Accra, Ghana'));
  top.appendChild(topIn); app.appendChild(top);

  var nav = mk('nav', 'nav'), ni = mk('div', 'nav-in');
  var brand = mk('button', 'brand');
  brand.appendChild(mk('span', 'brand-mark', 'BX'));
  var bTxt = mk('span', 'editable', 'BIT-EXPERT '); bTxt.appendChild(mk('span', '', 'TECHNOLOGY'));
  brand.appendChild(bTxt);

  var menu = mk('div', 'nav-menu'), btns = {};
  [{id:'home',lbl:'Home'},{id:'services',lbl:'Our Services'},{id:'about',lbl:'About Us'},{id:'contact',lbl:'Contact & Support'}].forEach(function(p, i) {
    var b = mk('button', i === 0 ? 'nav-btn active' : 'nav-btn', p.lbl);
    b.onclick = function() { window.SITE.go(p.id); };
    menu.appendChild(b); btns[p.id] = b;
  });
  var editBtn = mk('button', 'edit-toggle', '✎ Edit Page');
  menu.appendChild(editBtn);
  ni.appendChild(brand); ni.appendChild(menu); nav.appendChild(ni); app.appendChild(nav);

  var pages = { home: mk('div'), services: mk('div'), about: mk('div'), contact: mk('div') };
  pages.services.style.display = 'none'; pages.about.style.display = 'none'; pages.contact.style.display = 'none';
  app.appendChild(pages.home); app.appendChild(pages.services); app.appendChild(pages.about); app.appendChild(pages.contact);

  window.SITE.go = function(id) {
    Object.keys(pages).forEach(function(k) { pages[k].style.display = (k === id) ? 'block' : 'none'; });
    Object.keys(btns).forEach(function(k) { btns[k].className = (k === id) ? 'nav-btn active' : 'nav-btn'; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  brand.onclick = function() { window.SITE.go('home'); };

  var hero = mk('section', 'hero'), hg = mk('div', 'hero-grid'), hl = mk('div');
  hl.appendChild(mk('span', 'eyebrow editable', 'TRUSTED ENTERPRISE SYSTEMS INTEGRATION'));
  hl.appendChild(mk('h1', 'editable', 'Enterprise Infrastructure Built for Reliability, Security & Scale.'));
  hl.appendChild(mk('p', 'editable', 'We architect resilient corporate networks, Microsoft Cloud ecosystems, offensive cybersecurity defenses, and 24/7 NOC support operations across Ghana.'));
  var cRow = mk('div', 'cta-row');
  var c1 = mk('button', 'btn-sea', 'Explore All Services →'); c1.onclick = function() { window.SITE.go('services'); };
  var c2 = mk('button', 'btn-outline', 'Schedule a Briefing'); c2.onclick = function() { window.SITE.go('contact'); };
  cRow.appendChild(c1); cRow.appendChild(c2);
  hl.appendChild(cRow);

  var slides = [
    { short: '01 Data Center', id: '1558494949-ef010cbdcc31', tag: '● ENTERPRISE DATA CENTER', title: 'High-Availability Server Racks & Hybrid Cloud', sub: 'Mission-critical Cisco, VMware, Dell, HP, and Microsoft Azure server deployments.' },
    { short: '02 24/7 NOC', id: '1551288049-bebda4e38f71', tag: '● 24/7 NOC COMMAND CENTER', title: 'Live Network Operations & Real-Time Telemetry', sub: 'Continuous infrastructure monitoring, fault isolation, and rapid field engineer dispatch.' },
    { short: '03 Cyber Defense', id: '1550751827-4bd374c3f58b', tag: '● OFFENSIVE CYBERSECURITY', title: 'Penetration Testing & Red-Team Cyber Defense', sub: 'Proactive vulnerability exploitation audits, firewall hardening, and threat containment.' },
    { short: '04 Fiber Core', id: '1544197150-b99a580bb7a8', tag: '● FIBER OPTICS & CABLING', title: 'High-Speed Glass-Core Fiber & Structured Switching', sub: 'Fluke-certified Cat6A and optical fiber backbones engineered for zero packet loss.' },
    { short: '05 MS Cloud', id: '1563986768609-322da13575f3', tag: '● MICROSOFT CLOUD INFRASTRUCTURE', title: 'Microsoft Azure, Microsoft 365 & Disaster Recovery', sub: 'Seamless enterprise cloud migration, encrypted storage, and hybrid business continuity.' },
    { short: '06 Unified Voice', id: '1516321318423-f06f85e504b3', tag: '● UNIFIED COMMUNICATIONS', title: 'Enterprise VoIP Telephony & Hosted PBX Systems', sub: 'SIP-trunked corporate voice networks reducing local and international call costs.' }
  ];

  var first = slides.slice(0, 1).pop();
  var frame = mk('div', 'hero-frame'), stage = mk('div', 'hero-img-stage'), fBadge = mk('span', 'hero-flash-badge', first.tag), fCount = mk('span', 'hero-counter', '01 / 06'), himg = mk('img');
  himg.src = window.SITE.photo(first.id);
  stage.appendChild(fBadge); stage.appendChild(fCount); stage.appendChild(himg);

  var pBar = mk('div', 'slide-progress'), pFill = mk('div', 'slide-progress-fill');
  pBar.appendChild(pFill);

  var hcap = mk('div', 'hero-caption'), capLeft = mk('div'), pillsBox = mk('div', 'slide-pills'), pillBtns = new Array();
  var hTitle = mk('strong', 'editable', first.title), hSub = mk('span', 'editable', first.sub);
  capLeft.appendChild(hTitle); capLeft.appendChild(hSub);

  var sIdx = 0, pct = 0;
  function setSlide(idx) {
    var item = slides.slice(idx, idx + 1).pop();
    if (!item) return;
    sIdx = idx; pct = 0;
    himg.style.opacity = '0.2';
    pillBtns.forEach(function(b, bi) { b.className = (bi === idx) ? 's-pill active' : 's-pill'; });
    setTimeout(function() {
      himg.src = window.SITE.photo(item.id);
      fBadge.textContent = item.tag;
      fCount.textContent = '0' + (idx + 1) + ' / 06';
      hTitle.textContent = item.title;
      hSub.textContent = item.sub;
      himg.style.opacity = '1';
    }, 220);
  }

  slides.forEach(function(sl, i) {
    var pb = mk('button', i === 0 ? 's-pill active' : 's-pill', sl.short);
    pb.onclick = function() { setSlide(i); };
    pillsBox.appendChild(pb); pillBtns.push(pb);
  });

  hcap.appendChild(capLeft); hcap.appendChild(pillsBox);
  frame.appendChild(stage); frame.appendChild(pBar); frame.appendChild(hcap);
  hg.appendChild(hl); hg.appendChild(frame); hero.appendChild(hg); pages.home.appendChild(hero);

  setInterval(function() {
    pct += 2.5;
    if (pct >= 100) { setSlide((sIdx + 1) % slides.length); }
    pFill.style.width = pct + '%';
  }, 100);

  var vBar = mk('div', 'vendor-bar'), vTrack = mk('div', 'vendor-track');
  vBar.appendChild(mk('div', 'vendor-label editable', 'CERTIFIED MULTI-VENDOR TECHNOLOGIES WE DEPLOY & MAINTAIN'));
  var vendors = [
    {n:'CISCO',c:'#049fd9',m:'|||||'},{n:'Microsoft Cloud',c:'#0078d4',m:'MS'},{n:'VMware',c:'#1e293b',m:'VM'},{n:'DELL',c:'#007db8',m:'DL'},
    {n:'HP Enterprise',c:'#0096d6',m:'HP'},{n:'FLUKE Networks',c:'#eab308',m:'FN'},{n:'Symantec',c:'#ca8a04',m:'SY'},{n:'Extreme',c:'#4f46e5',m:'EX'},
    {n:'IronPort',c:'#0f172a',m:'IP'},{n:'BlueCoat',c:'#0284c7',m:'BC'},{n:'Cyberoam',c:'#dc2626',m:'CR'}
  ];
  vendors.concat(vendors).forEach(function(v) {
    var c = mk('div', 'v-card'), ic = mk('span', '', v.m), nm = mk('strong', '', v.n);
    ic.style.cssText = 'background:' + v.c + ';color:#fff;font-size:10px;font-weight:900;padding:3px 7px;border-radius:5px;';
    nm.style.cssText = 'color:#0f172a;font-size:14px;font-weight:800;';
    c.appendChild(ic); c.appendChild(nm); vTrack.appendChild(c);
  });
  vBar.appendChild(vTrack); pages.home.appendChild(vBar);

  var sWhite = mk('section', 'sec-white'), wrap = mk('div', 'wrap'), sRow = mk('div', 'stats-row reveal');
  [{n:'24/7',l:'NOC & Rapid Field Support'},{n:'99.99%',l:'Infrastructure Availability'},{n:'100%',l:'Certified Engineers'},{n:'<15 Min',l:'Incident Response SLA'}].forEach(function(st) {
    var c = mk('div', 'stat-card');
    c.appendChild(mk('div', 'stat-num editable', st.n));
    c.appendChild(mk('div', 'stat-lbl editable', st.l));
    sRow.appendChild(c);
  });
  wrap.appendChild(sRow);

  var featHead = mk('div', 'reveal'); featHead.style.textAlign = 'center';
  featHead.appendChild(mk('span', 'eyebrow editable', 'CORE ENTERPRISE CAPABILITIES'));
  var fh2 = mk('h2', 'editable', 'Solutions Engineered to Keep Your Business Ahead'); fh2.style.cssText = 'font-size:34px;font-weight:900;color:#0f172a;margin-bottom:10px;';
  featHead.appendChild(fh2); wrap.appendChild(featHead);

  var featGrid = mk('div', 'srv-grid reveal');
  [
    { tag: 'Microsoft Cloud', id: '1563986768609-322da13575f3', t: 'Microsoft Cloud & Hybrid Infrastructure', d: 'Accelerate enterprise agility with secure Microsoft 365 migrations, Azure cloud hosting, and geo-redundant disaster recovery.' },
    { tag: 'Offensive Cybersecurity', id: '1550751827-4bd374c3f58b', t: 'Offensive Cybersecurity & Penetration Testing', d: 'Uncover and eliminate security vulnerabilities before attackers strike with red-team penetration audits and zero-trust firewalls.' }
  ].forEach(function(item) {
    var card = mk('div', 'srv-card'), iw = mk('div', 'srv-img-wrap'), im = mk('img'), bd = mk('div', 'srv-body');
    im.src = window.SITE.photo(item.id); iw.appendChild(im); iw.appendChild(mk('span', 'srv-pill editable', item.tag));
    bd.appendChild(mk('h3', 'editable', item.t)); bd.appendChild(mk('p', 'editable', item.d));
    var btn = mk('button', 'srv-link', 'Explore All 6 Enterprise Services →'); btn.onclick = function() { window.SITE.go('services'); };
    bd.appendChild(btn); card.appendChild(iw); card.appendChild(bd); featGrid.appendChild(card);
  });
  wrap.appendChild(featGrid); sWhite.appendChild(wrap); pages.home.appendChild(sWhite);

  var revObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(en) { if (en.isIntersecting) en.target.classList.add('visible'); });
