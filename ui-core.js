window.SITE = {};
(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  window.SITE.photo = function(id) { return base + id + '?auto=format&fit=crop&w=1100&q=85'; };
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.SITE.mk = mk;

  var app = document.getElementById('app');

  // Top Institutional Utility Bar
  var top = mk('div', 'top-strip'), topIn = mk('div', 'top-in');
  topIn.appendChild(mk('span', 'crimson-tag editable', 'ENTERPRISE IT, CLOUD & CYBERSECURITY SOLUTIONS'));
  topIn.appendChild(mk('span', 'editable', '24/7 Operations & Client Support Desk • Accra, Ghana'));
  top.appendChild(topIn); app.appendChild(top);

  // Crisp White Corporate Navbar
  var nav = mk('nav', 'nav'), ni = mk('div', 'nav-in');
  var brand = mk('button', 'brand');
  brand.appendChild(mk('span', 'brand-flag'));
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

  // Bank of America Style Clean Split Hero
  var hero = mk('section', 'hero'), hg = mk('div', 'hero-grid'), hl = mk('div');
  hl.appendChild(mk('span', 'eyebrow editable', 'TRUSTED ENTERPRISE SYSTEMS INTEGRATION'));
  hl.appendChild(mk('h1', 'editable', 'Technology Infrastructure Built for Reliability, Security & Growth.'));
  hl.appendChild(mk('p', 'editable', 'We design, deploy, and manage mission-critical enterprise networks, Microsoft Cloud environments, cybersecurity defenses, and 24/7 IT support systems for organizations across Ghana.'));
  var cRow = mk('div', 'cta-row');
  var c1 = mk('button', 'btn-navy', 'Explore All Services →'); c1.onclick = function() { window.SITE.go('services'); };
  var c2 = mk('button', 'btn-outline', 'Schedule a Briefing'); c2.onclick = function() { window.SITE.go('contact'); };
  cRow.appendChild(c1); cRow.appendChild(c2);
  hl.appendChild(cRow);

  var frame = mk('div', 'hero-frame'), himg = mk('img'), hcap = mk('div', 'hero-caption');
  himg.src = window.SITE.photo('1558494949-ef010cbdcc31');
  hcap.appendChild(mk('strong', 'editable', 'Enterprise Data Center & Cloud Architecture'));
  hcap.appendChild(mk('span', 'editable', 'Certified engineering across Cisco, Microsoft Azure, VMware, Dell, HP, and Symantec.'));
  frame.appendChild(himg); frame.appendChild(hcap);
  hg.appendChild(hl); hg.appendChild(frame); hero.appendChild(hg); pages.home.appendChild(hero);

  // Home Section 2: Metrics + Featured Illustrated Services Preview
  var sWhite = mk('section', 'sec-white'), wrap = mk('div', 'wrap'), sRow = mk('div', 'stats-row');
  [['99.99%','Network Uptime Focus'],['24/7','Operations & Field Support'],['100%','Certified Engineers'],['<15 Min','Rapid Incident Escalation']].forEach(function(st) {
    var c = mk('div', 'stat-card');
    c.appendChild(mk('div', 'stat-num editable', st[0]));
    c.appendChild(mk('div', 'stat-lbl editable', st[1]));
    sRow.appendChild(c);
  });
  wrap.appendChild(sRow);

  var featHead = mk('div', ''); featHead.style.textAlign = 'center';
  featHead.appendChild(mk('span', 'eyebrow editable', 'CORE SERVICE AREAS'));
  var fh2 = mk('h2', 'editable', 'How We Power Modern Organizations'); fh2.style.cssText = 'font-size:34px;font-weight:800;color:#012169;margin-bottom:10px;';
  featHead.appendChild(fh2);
  wrap.appendChild(featHead);

  var featGrid = mk('div', 'srv-grid');
  [
    { tag: 'Cloud & Productivity', id: '1451187580459-43490279c0fa', t: 'Microsoft Cloud & Hybrid Infrastructure', d: 'Seamless Microsoft 365 deployment, Azure virtual servers, and automated disaster recovery for secure hybrid work.' },
    { tag: 'Cyber Defense', id: '1550751827-4bd374c3f58b', t: 'Cybersecurity & Penetration Testing', d: 'Proactive vulnerability audits, firewall hardening, and continuous threat protection for sensitive corporate data.' }
  ].forEach(function(item) {
    var card = mk('div', 'srv-card'), iw = mk('div', 'srv-img-wrap'), im = mk('img'), bd = mk('div', 'srv-body');
    im.src = window.SITE.photo(item.id); iw.appendChild(im); iw.appendChild(mk('span', 'srv-pill editable', item.tag));
    bd.appendChild(mk('h3', 'editable', item.t)); bd.appendChild(mk('p', 'editable', item.d));
    var btn = mk('button', 'srv-link', 'View Full Service Details →'); btn.onclick = function() { window.SITE.go('services'); };
    bd.appendChild(btn); card.appendChild(iw); card.appendChild(bd); featGrid.appendChild(card);
  });
  wrap.appendChild(featGrid); sWhite.appendChild(wrap); pages.home.appendChild(sWhite);

  // Front-End Visual Editor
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
  resetEdits.onclick = function() { localStorage.removeItem('bxt_custom_edits'); location.reload(); };

  app.appendChild(mk('footer', 'footer editable', '© 2026 Bit-Expert Technology. Enterprise IT, Cloud & Cybersecurity Solutions.'));
  window.SITE.pages = pages;
})();
