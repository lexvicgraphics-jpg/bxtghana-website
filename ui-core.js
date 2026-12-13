window.SITE = {};
(function() {
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  window.SITE.mk = mk;

  var app = document.getElementById('app');

  // Sticky Glass Navbar + Front-End Edit Toggle
  var nav = mk('nav', 'nav'), ni = mk('div', 'nav-in');
  var brand = mk('button', 'brand');
  brand.appendChild(mk('span', 'brand-icon', 'BX'));
  var bTxt = mk('span', 'editable', 'BIT-EXPERT ');
  bTxt.appendChild(mk('span', '', 'TECH'));
  brand.appendChild(bTxt);

  var menu = mk('div', 'nav-menu'), btns = {};
  [['home','Home'],['services','IT Solutions'],['about','About'],['contact','Contact']].forEach(function(p, i) {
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

  // HERO SECTION (Fresh Clean IT Agency Copy)
  var hero = mk('section', 'hero'), hg = mk('div', 'hero-grid'), hl = mk('div');
  var pill = mk('div', 'pill'); pill.appendChild(mk('span', 'dot'));
  var pTxt = mk('span', 'editable', 'NEXT-GEN ENTERPRISE IT & CLOUD ENGINEERING'); pill.appendChild(pTxt);
  var h1 = mk('h1', 'editable', 'Modern Infrastructure, Cloud & Cyber Defense Built for Scale.');
  var sub = mk('p', 'editable', 'We architect resilient enterprise networks, deploy Microsoft Cloud ecosystems, and protect mission-critical data with 24/7 engineering support.');
  var cRow = mk('div', 'cta-row');
  var c1 = mk('button', 'btn-glow', 'Explore Solutions →'); c1.onclick = function() { window.SITE.go('services'); };
  var c2 = mk('button', 'btn-ghost', 'Start a Project'); c2.onclick = function() { window.SITE.go('contact'); };
  cRow.appendChild(c1); cRow.appendChild(c2);
  hl.appendChild(pill); hl.appendChild(h1); hl.appendChild(sub); hl.appendChild(cRow);

  // Floating Live Telemetry Panel
  var tele = mk('div', 'tele-card');
  var th = mk('div', ''); th.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;';
  th.appendChild(mk('strong', 'editable', 'LIVE INFRASTRUCTURE STATUS'));
  th.appendChild(mk('span', 'tele-badge', '● 99.99% SLA'));
  tele.appendChild(th);
  [
    ['Cloud & Hybrid Servers', 'Azure • Microsoft 365 • VMware'],
    ['Zero-Trust Cybersecurity', 'Threat Detection & Pen-Testing'],
    ['Core Fiber & Switching', 'Cisco • Extreme • Fluke Verified'],
    ['24/7 NOC Engineering', 'Rapid On-Site & Remote Desk']
  ].forEach(function(item) {
    var r = mk('div', 'tele-row'), l = mk('div');
    l.appendChild(mk('div', 'editable', item[0])).style.fontWeight = '700';
    l.appendChild(mk('div', 'editable', item[1])).style.cssText = 'font-size:12px;color:#94a3b8;';
    r.appendChild(l); r.appendChild(mk('span', 'tele-badge', 'ONLINE'));
    tele.appendChild(r);
  });
  hg.appendChild(hl); hg.appendChild(tele); hero.appendChild(hg); pages.home.appendChild(hero);

  // Scroll-Animated Stats Section
  var lSec = mk('section', 'light-sec'), wrap = mk('div', 'wrap'), sBar = mk('div', 'stats-bar'), statEls = [];
  [{t:24,s:'/7',l:'Active NOC Support'},{t:99,s:'.9%',l:'Infrastructure Uptime'},{t:15,s:'m',l:'Incident Response SLA'},{t:100,s:'%',l:'Certified Engineers'}].forEach(function(st) {
    var b = mk('div', 'stat-box'), v = mk('div', 'stat-val', '0' + st.s), lbl = mk('div', 'stat-lbl editable', st.l);
    b.appendChild(v); b.appendChild(lbl); sBar.appendChild(b);
    statEls.push({ el: v, t: st.t, s: st.s, done: false });
  });
  wrap.appendChild(sBar); lSec.appendChild(wrap); pages.home.appendChild(lSec);

  var obs = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      statEls.forEach(function(it) {
        if (it.done) return; it.done = true;
        var c = 0, step = Math.max(1, Math.ceil(it.t / 30));
        var tm = setInterval(function() { c += step; if (c >= it.t) { c = it.t; clearInterval(tm); } it.el.textContent = c + it.s; }, 35);
      });
    }
  }, { threshold: 0.25 });
  obs.observe(sBar);

  // Front-End Visual Editor Bar (Click "Edit Page" to edit any text live!)
  var eBar = mk('div', 'edit-bar');
  eBar.appendChild(mk('span', '', 'Visual Edit Mode Active: Click any text to edit'));
  var saveEdits = mk('button', 'btn-glow', 'Save Changes'); saveEdits.style.padding = '8px 16px';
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
    alert('Your front-end edits have been saved in this browser!');
  };
  resetEdits.onclick = function() { localStorage.removeItem('bxt_custom_edits'); location.reload(); };

  app.appendChild(mk('footer', 'footer editable', '© 2026 Bit-Expert Technology. Enterprise IT, Cloud & Cybersecurity.'));
  window.SITE.pages = pages;
})();
