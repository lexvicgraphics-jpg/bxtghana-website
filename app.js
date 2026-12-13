(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  var D = window.BXT_DATA;
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1100&q=85'; }
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  document.querySelectorAll('img[data-photo]').forEach(function(img) { img.src = photo(img.getAttribute('data-photo')); });

  var sIdx = 0;
  setInterval(function() {
    var im = document.getElementById('hero-slide-img');
    if (!im || !D) return;
    sIdx = (sIdx + 1) % D.slides.length;
    im.src = photo(D.slides[sIdx].id);
    document.getElementById('hero-slide-tag').textContent = D.slides[sIdx].tag;
    document.getElementById('hero-slide-title').textContent = D.slides[sIdx].title;
    document.getElementById('hero-slide-desc').textContent = D.slides[sIdx].desc;
  }, 5000);

  function badge(v) {
    var b = mk('div', 'logo-badge'), ic = mk('span', '', v.m), lb = mk('span', '', v.n);
    ic.style.cssText = 'background:' + v.c + ';color:#fff;font-weight:900;font-size:11px;padding:4px 7px;border-radius:6px;';
    lb.style.cssText = 'font-weight:900;font-size:14px;color:#0f172a;';
    b.appendChild(ic); b.appendChild(lb); return b;
  }
  var mq = document.getElementById('vendor-marquee');
  if (mq && D) D.vendors.concat(D.vendors).forEach(function(v) { mq.appendChild(badge(v)); });

  var av = document.getElementById('about-vendor-logos'), vt = document.getElementById('about-v-tabs');
  function drawV(cat) {
    if (!av || !D) return;
    av.innerHTML = '';
    D.vendors.filter(function(v) { return cat === 'all' || v.k === cat; }).forEach(function(v) { av.appendChild(badge(v)); });
  }
  if (vt) {
    [{c:'all',l:'All Platforms'},{c:'net',l:'Networking & Testing'},{c:'sec',l:'Cybersecurity'},{c:'srv',l:'Microsoft Cloud & Servers'}].forEach(function(t, i) {
      var b = mk('button', i === 0 ? 'v-tab active' : 'v-tab', t.l);
      b.onclick = function() { vt.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawV(t.c); };
      vt.appendChild(b);
    });
  }
  drawV('all');
  window.highlightStep = function(card) { document.querySelectorAll('.step-card').forEach(function(c) { c.classList.remove('active'); }); card.classList.add('active'); };

  var grid = document.getElementById('srv-grid'), fBar = document.getElementById('filter-bar');
  function drawSrv(cat) {
    if (!grid || !D) return;
    grid.innerHTML = '';
    D.services.filter(function(s) { return cat === 'all' || s.c === cat; }).forEach(function(s) {
      var card = mk('div', 'srv-card'), imgBox = mk('div', 'srv-img-box'), img = mk('img'), body = mk('div', 'srv-body'), top = mk('div'), ul = mk('ul', 'srv-bullets');
      img.src = photo(s.id); img.alt = s.t;
      imgBox.appendChild(img); imgBox.appendChild(mk('span', 'srv-badge', s.tag));
      top.appendChild(mk('h4', '', s.t)); top.appendChild(mk('p', '', s.d));
      s.b.forEach(function(pt) { ul.appendChild(mk('li', '', pt)); });
      top.appendChild(ul);
      var cta = mk('div', 'srv-cta'); cta.appendChild(mk('span', '', 'Request Technical Proposal')); cta.appendChild(mk('span', '', '->'));
      body.appendChild(top); body.appendChild(cta);
      card.appendChild(imgBox); card.appendChild(body);
      card.onclick = function() { var bx = document.getElementById('q-msg'); if (bx) bx.value = 'Requesting technical proposal for: ' + s.t; window.showSection('contact'); };
      grid.appendChild(card);
    });
  }
  if (fBar) {
    [{c:'all',l:'All Enterprise Solutions'},{c:'network',l:'Network, Cabling & Fiber'},{c:'cloud',l:'Microsoft Cloud & VoIP'},{c:'security',l:'Cybersecurity, CCTV & Attendance'}].forEach(function(f, i) {
      var b = mk('button', i === 0 ? 'f-btn active' : 'f-btn', f.l);
      b.onclick = function() { fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawSrv(f.c); };
      fBar.appendChild(b);
    });
  }
  drawSrv('all');

  var slot = document.getElementById('contact-form-slot');
  if (slot) {
    var fh = mk('h3', '', 'Lodge a Request / Send Inquiry'); fh.style.marginBottom = '14px';
    var iN = mk('input', 'input'); iN.id = 'q-name'; iN.placeholder = 'Your Name / Organization';
    var iE = mk('input', 'input'); iE.id = 'q-email'; iE.placeholder = 'Your Email Address';
    var iM = mk('textarea', 'input'); iM.id = 'q-msg'; iM.rows = 4; iM.placeholder = 'How can Bit-Expert Technology assist you?';
    var sB = mk('button', 'btn-primary', 'Send Message'); sB.style.width = '100%';
    sB.onclick = function() { if (!iN.value || !iM.value) { alert('Please enter your name and message.'); return; } alert('Thank you, ' + iN.value + '! Our 24/7 customer care and field team will respond shortly.'); iN.value = ''; iE.value = ''; iM.value = ''; };
    slot.appendChild(fh); slot.appendChild(iN); slot.appendChild(iE); slot.appendChild(iM); slot.appendChild(sB);
  }
})();
