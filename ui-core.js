window.SITE = {};
(function() {
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.SITE.mk = mk;

  var app = document.getElementById('app');
  var nav = mk('nav', 'nav'), ni = mk('div', 'nav-in');
  var brand = mk('button', 'brand');
  brand.appendChild(mk('span', 'brand-mark', 'BX'));
  var bTxt = mk('span', 'editable', 'BIT-EXPERT '); bTxt.appendChild(mk('span', '', 'GLOBAL'));
  brand.appendChild(bTxt);

  var menu = mk('div', 'nav-menu'), btns = {};
  [['home','Home'],['services','Solutions'],['about','About'],['contact','Contact']].forEach(function(p, i) {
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

  // HERO (International Enterprise Copy)
  var hero = mk('section', 'hero'), hg = mk('div', 'hero-grid'), hl = mk('div');
  var pill = mk('div', 'pill'); pill.appendChild(mk('span', 'dot'));
  pill.appendChild(mk('span', 'editable', 'GLOBAL CLOUD, ZERO-TRUST & INFRASTRUCTURE'));
  var h1 = mk('h1', 'editable', 'Resilient Infrastructure & Autonomous Cyber Defense.');
  var sub = mk('p', 'editable', 'We engineer fault-tolerant hybrid cloud architectures, zero-trust enterprise networks, and 24/7 security operations centers built for modern global enterprises.');
  var cRow = mk('div', 'cta-row');
  var c1 = mk('button', 'btn-emerald', 'Explore Capabilities ->'); c1.onclick = function() { window.SITE.go('services'); };
  var c2 = mk('button', 'btn-ghost', 'Schedule Briefing'); c2.onclick = function() { window.SITE.go('contact'); };
  cRow.appendChild(c1); cRow.appendChild(c2);
  hl.appendChild(pill); hl.appendChild(h1); hl.appendChild(sub); hl.appendChild(cRow);

  // Floating Live Operations Matrix
  var tele = mk('div', 'tele-card'), th = mk('div', '');
  th.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;';
  th.appendChild(mk('strong', 'editable', 'GLOBAL OPERATIONS TELEMETRY'));
  th.appendChild(mk('span', 'tele-badge', '● 99.99% SLA'));
  tele.appendChild(th);
  [['Multi-Cloud & Hybrid Core','Microsoft Azure • AWS • VMware'],['Zero-Trust Security Fabric','SOC Monitoring & Threat Hunting'],['Software-Defined Networking','SD-WAN • Core Routing • Optical'],['Autonomous Incident Response','Sub-15 Min Engineering Escalation']].forEach(function(item) {
    var r = mk('div', 'tele-row'), l = mk('div');
    l.appendChild(mk('div', 'editable', item[0])).style.fontWeight = '700';
    l.appendChild(mk('div', 'editable', item[1])).style.cssText = 'font-size:12px;color:#a1a1aa;';
    r.appendChild(l); r.appendChild(mk('span', 'tele-badge', 'VERIFIED')); tele.appendChild(r);
  });
  hg.appendChild(hl); hg.appendChild(tele); hero.appendChild(hg); pages.home.appendChild(hero);

  // Live Scrolling Kinetic Ticker
  var tick = mk('div', 'ticker'), track = mk('div', 'ticker-track');
  var items = ['ZERO-TRUST ARCHITECTURE','MICROSOFT CLOUD MODERNIZATION','24/7 AUTONOMOUS SOC','HIGH-DENSITY DATA CENTERS','OFFENSIVE PENETRATION TESTING','SD-WAN & OPTICAL BACKBONES'];
  items.concat(items).forEach(function(txt) {
    var sp = mk('span', ''); sp.innerHTML = '<b>◆</b>' + txt; track.appendChild(sp);
  });
  tick.appendChild(track); pages.home.appendChild(tick);

  // Home Section 2: Animated Metrics + Bento Capabilities (Right After Hero!)
  var lSec = mk('section', 'light-sec'), wrap = mk('div', 'wrap'), sBar = mk('div', 'stats-bar');
  [['99.99%','Core Uptime SLA'],['<15m','Threat Containment'],['24/7','Global NOC Coverage'],['100%','ISO-Aligned Delivery']].forEach(function(st) {
    var b = mk('div', 'stat-box');
    b.appendChild(mk('div', 'stat-val editable', st[0]));
    b.appendChild(mk('div', 'stat-lbl editable', st[1]));
    sBar.appendChild(b);
  });
  wrap.appendChild(sBar);

  var bHead = mk('div', ''); bHead.style.textAlign = 'center';
  bHead.appendChild(mk('span', 'stat-lbl editable', 'CORE ARCHITECTURAL PILLARS'));
  var bh2 = mk('h2', 'editable', 'Built for High-Stakes Enterprise Environments'); bh2.style.cssText = 'font-size:36px;font-weight:900;margin:8px 0 10px;';
  bHead.appendChild(bh2);
  wrap.appendChild(bHead);

  var bGrid = mk('div', 'bento-grid');
  [
    ['01 // CLOUD & WORKPLACE','Hybrid Cloud Transformation','Seamless migration to Microsoft Azure and Microsoft 365 with automated disaster recovery, identity governance, and cost optimization.'],
    ['02 // CYBER RESILIENCE','Zero-Trust & Offensive Security','Continuous vulnerability engineering, red-team penetration testing, and hardened perimeter architectures that neutralize breaches early.'],
    ['03 // INFRASTRUCTURE','Next-Gen Network & Data Centers','High-throughput SD-WAN switching, structured optical backbones, and virtualized compute clusters engineered for zero bottlenecks.']
  ].forEach(function(p) {
    var c = mk('div', 'bento-card');
    c.appendChild(mk('small', 'editable', p[0]));
    c.appendChild(mk('h3', 'editable', p[1]));
    c.appendChild(mk('p', 'editable', p[2]));
    bGrid.appendChild(c);
  });
  wrap.appendChild(bGrid);
  lSec.appendChild(wrap); pages.home.appendChild(lSec);

  // Front-End Visual Editor
  var eBar = mk('div', 'edit-bar');
  eBar.appendChild(mk('span', '', 'Visual Edit Mode: Click any text to edit'));
  var saveEdits = mk('button', 'btn-emerald', 'Save Edits'); saveEdits.style.padding = '8px 16px';
  var resetEdits = mk('button', 'btn-ghost', 'Reset'); resetEdits.style.padding = '8px 14px';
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

  app.appendChild(mk('footer', 'footer editable', '© 2026 Bit-Expert Technology. Enterprise Cloud, Networking & Cyber Defense.'));
  window.SITE.pages = pages;
})();
