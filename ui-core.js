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
  [['home','Home'],['services','Our Services'],['about','About Us'],['contact','Contact & Support']].forEach(function(p, i) {
    var b = mk('button', i === 0 ? 'nav-btn active' : 'nav-btn', p[1]);
    b.onclick = function() { window.SITE.go(p[0]); };
    menu.appendChild(b); btns[p[0]] = b;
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

  // 6 Full-Width Widescreen Flashing Enterprise Slides
  var slides = [
    { id: '1558494949-ef010cbdcc31', tag: '● ENTERPRISE DATA CENTER', title: 'High-Availability Server Racks & Hybrid Cloud', sub: 'Mission-critical Cisco, VMware, Dell, HP, and Microsoft Azure server deployments.' },
    { id: '1551288049-bebda4e38f71', tag: '● 24/7 NOC COMMAND CENTER', title: 'Live Network Operations & Real-Time Telemetry', sub: 'Continuous infrastructure monitoring, fault isolation, and rapid field engineer dispatch.' },
    { id: '1550751827-4bd374c3f58b', tag: '● OFFENSIVE CYBERSECURITY', title: 'Penetration Testing & Red-Team Cyber Defense', sub: 'Proactive vulnerability exploitation audits, firewall hardening, and threat containment.' },
    { id: '1544197150-b99a580bb7a8', tag: '● FIBER OPTICS & CABLING', title: 'High-Speed Glass-Core Fiber & Structured Switching', sub: 'Fluke-certified Cat6A and optical fiber backbones engineered for zero packet loss.' },
    { id: '1563986768609-322da13575f3', tag: '● MICROSOFT CLOUD INFRASTRUCTURE', title: 'Microsoft Azure, Microsoft 365 & Disaster Recovery', sub: 'Seamless enterprise cloud migration, encrypted storage, and hybrid business continuity.' },
    { id: '1516321318423-f06f85e504b3', tag: '● UNIFIED COMMUNICATIONS', title: 'Enterprise VoIP Telephony & Hosted PBX Systems', sub: 'SIP-trunked corporate voice networks reducing local and international call costs.' }
  ];
  var frame = mk('div', 'hero-frame'), fBadge = mk('span', 'hero-flash-badge', slides[0].tag), fCount = mk('span', 'hero-counter', '01 / 06'), himg = mk('img'), hcap = mk('div', 'hero-caption'), capLeft = mk('div');
  himg.src = window.SITE.photo(slides[0].id);
  var hTitle = mk('strong', 'editable', slides[0].title), hSub = mk('span', 'editable', slides[0].sub);
  capLeft.appendChild(hTitle); capLeft.appendChild(hSub);
  hcap.appendChild(capLeft);
  frame.appendChild(fBadge); frame.appendChild(fCount); frame.appendChild(himg); frame.appendChild(hcap);
  hg.appendChild(hl); hg.appendChild(frame); hero.appendChild(hg); pages.home.appendChild(hero);

  var sIdx = 0;
  setInterval(function() {
    sIdx = (sIdx + 1) % slides.length;
    himg.style.opacity = '0.25';
    setTimeout(function() {
      himg.src = window.SITE.photo(slides[sIdx].id);
      fBadge.textContent = slides[sIdx].tag;
      fCount.textContent = '0' + (sIdx + 1) + ' / 06';
      hTitle.textContent = slides[sIdx].title;
      hSub.textContent = slides[sIdx].sub;
      himg.style.opacity = '1';
    }, 300);
  }, 3800);

  var vBar = mk('div', 'vendor-bar'), vTrack = mk('div', 'vendor-track');
  vBar.appendChild(mk('div', 'vendor-label editable', 'CERTIFIED MULTI-VENDOR TECHNOLOGIES WE DEPLOY & MAINTAIN'));
  var vendors = [
    ['CISCO','#049fd9','|||||'],['Microsoft Cloud','#0078d4','MS'],['VMware','#1e293b','VM'],['DELL','#007db8','DL'],
    ['HP Enterprise','#0096d6','HP'],['FLUKE Networks','#eab308','FN'],['Symantec','#ca8a04','SY'],['Extreme','#4f46e5','EX'],
    ['IronPort','#0f172a','IP'],['BlueCoat','#0284c7','BC'],['Cyberoam','#dc2626','CR']
  ];
  vendors.concat(vendors).forEach(function(v) {
    var c = mk('div', 'v-card'), ic = mk('span', '', v[2]), nm = mk('strong', '', v[0]);
    ic.style.cssText = 'background:' + v[1] + ';color:#fff;font-size:10px;font-weight:900;padding:3px 7px;border-radius:5px;';
    nm.style.cssText = 'color:#0f172a;font-size:14px;font-weight:800;';
    c.appendChild(ic); c.appendChild(nm); vTrack.appendChild(c);
  });
  vBar.appendChild(vTrack); pages.home.appendChild(vBar);

  var sWhite = mk('section', 'sec-white'), wrap = mk('div', 'wrap'), sRow = mk('div', 'stats-row');
  [['24/7','NOC & Rapid Field Support'],['99.99%','Infrastructure Availability'],['100%','Certified Engineers'],['<15 Min','Incident Response SLA']].forEach(function(st) {
    var c = mk('div', 'stat-card');
    c.appendChild(mk('div', 'stat-num editable', st[0]));
    c.appendChild(mk('div', 'stat-lbl editable', st[1]));
    sRow.appendChild(c);
  });
  wrap.appendChild(sRow);

  var featHead = mk('div', ''); featHead.style.textAlign = 'center';
  featHead.appendChild(mk('span', 'eyebrow editable', 'CORE ENTERPRISE CAPABILITIES'));
  var fh2 = mk('h2', 'editable', 'Solutions Engineered to Keep Your Business Ahead'); fh2.style.cssText = 'font-size:34px;font-weight:900;color:#0f172a;margin-bottom:10px;';
  featHead.appendChild(fh2); wrap.appendChild(featHead);

  var featGrid = mk('div', 'srv-grid');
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

  var eBar = mk('div', 'edit-bar');
  eBar.appendChild(mk('span', '', 'Visual Edit Mode: Click any text to edit'));
  var saveEdits = mk('button', 'btn-outline', 'Save Edits'); saveEdits.style.padding = '7px 14px';
  var resetEdits = mk('button', 'btn-outline', 'Reset'); resetEdits.style.padding = '7px 14px';
  eBar.appendChild(saveEdits); eBar.appendChild(resetEdits); app.appendChild(eBar);

  var isEditing = false;
  editBtn.onclick = function() {
    isEditing = !isEditing;
    editBtn.textContent = isEditing ? '✓ Done Editing' : '✎ Edit Page';
    editBtn.classList.toggle('editing', isEditing);
    eBar.classList.toggle('show', isEditing);
    document.querySelectorAll('.editable').forEach(function(el, idx) {
      el.setAttribute('contenteditable', isEditing ? 'true' : 'false');
      el.setAttribute('data-ed-id', 'ed-' + idx);
    });
  };
  saveEdits.onclick = function() {
    var saved = {};
    document.querySelectorAll('.editable').forEach(function(el, idx) { saved['ed-' + idx] = el.innerHTML; });
    localStorage.setItem('bxt_custom_edits', JSON.stringify(saved));
    alert('Front-end edits saved!');
  };
