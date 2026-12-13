(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1000&q=85'; }
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  document.querySelectorAll('img[data-photo]').forEach(function(img) { img.src = photo(img.getAttribute('data-photo')); });

  var slides = [
    { id: '1573164713988-8665fc963095', tag: 'Certified Engineers', title: 'Certified Ghanaian IT, Network & Security Specialists', desc: 'Design, configuration, troubleshooting, and 24/7 maintenance across Cisco, VMware, Dell, HP, Fluke, and Symantec.' },
    { id: '1558494949-ef010cbdcc31', tag: 'Network & Fiber', title: 'High-Speed Fiber Optics & Structured Data Centers', desc: 'Zero-attenuation glass-core fiber optic cabling and enterprise server infrastructure built for maximum bandwidth.' },
    { id: '1550751827-4bd374c3f58b', tag: 'Cyber & Physical Security', title: 'Penetration Testing, Surveillance & Access Control', desc: 'Protecting sensitive business information from unauthorized disclosure with proactive security testing and CCTV.' }
  ];
  var sIdx = 0;
  setInterval(function() {
    var im = document.getElementById('hero-slide-img');
    if (!im) return;
    sIdx = (sIdx + 1) % slides.length;
    im.src = photo(slides[sIdx].id);
    document.getElementById('hero-slide-tag').textContent = slides[sIdx].tag;
    document.getElementById('hero-slide-title').textContent = slides[sIdx].title;
    document.getElementById('hero-slide-desc').textContent = slides[sIdx].desc;
  }, 5000);

  var vendors = [
    { n: 'CISCO', c: '#049fd9', m: '|||||', k: 'net' }, { n: 'IronPort', c: '#0f172a', m: 'IP', k: 'sec' },
    { n: 'BlueCoat', c: '#0284c7', m: 'BC', k: 'sec' }, { n: 'Extreme', c: '#4f46e5', m: 'EX', k: 'net' },
    { n: 'Cyberoam', c: '#dc2626', m: 'CR', k: 'sec' }, { n: 'vmware', c: '#1e293b', m: 'VM', k: 'srv' },
    { n: 'HP', c: '#0096d6', m: 'hp', k: 'srv' }, { n: 'DELL', c: '#007db8', m: 'DL', k: 'srv' },
    { n: 'FLUKE networks', c: '#eab308', m: 'FN', k: 'net' }, { n: 'Symantec.', c: '#ca8a04', m: 'SY', k: 'sec' }
  ];
  function badge(v) {
    var b = mk('div', 'logo-badge'), ic = mk('span', '', v.m), lb = mk('span', '', v.n);
    ic.style.cssText = 'background:' + v.c + ';color:#fff;font-weight:900;font-size:11px;padding:4px 7px;border-radius:6px;';
    lb.style.cssText = 'font-weight:900;font-size:14px;color:#0f172a;';
    b.appendChild(ic); b.appendChild(lb); return b;
  }
  var mq = document.getElementById('vendor-marquee');
  if (mq) vendors.concat(vendors).forEach(function(v) { mq.appendChild(badge(v)); });

  var av = document.getElementById('about-vendor-logos'), vt = document.getElementById('about-v-tabs');
  function drawV(cat) {
    if (!av) return;
    av.innerHTML = '';
    vendors.filter(function(v) { return cat === 'all' || v.k === cat; }).forEach(function(v) { av.appendChild(badge(v)); });
  }
  if (vt) {
    [{c:'all',l:'All Platforms'},{c:'net',l:'Networking & Testing'},{c:'sec',l:'Cybersecurity'},{c:'srv',l:'Servers & Cloud'}].forEach(function(t, i) {
      var b = mk('button', i === 0 ? 'v-tab active' : 'v-tab', t.l);
      b.onclick = function() { vt.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawV(t.c); };
      vt.appendChild(b);
    });
  }
  drawV('all');

  window.highlightStep = function(card) { document.querySelectorAll('.step-card').forEach(function(c) { c.classList.remove('active'); }); card.classList.add('active'); };

  function openTab(id) {
    document.querySelectorAll('.tab-page').forEach(function(p) { p.style.display = 'none'; });
    document.querySelectorAll('.nav-btn').forEach(function(b) { b.classList.remove('active'); });
    var tp = document.getElementById('page-' + id), tb = document.getElementById('btn-' + id);
    if (tp) tp.style.display = 'block';
    if (tb) tb.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-tab]').forEach(function(b) { b.onclick = function() { openTab(b.getAttribute('data-tab')); }; });

  var services = [
    { t: 'Network & Security Infrastructure', c: 'network', id: '1558494949-ef010cbdcc31', d: 'Design reviews, network & security architecture, configurations, troubleshooting, and maintenance across Cisco, IronPort, Bluecoat, Extreme, Cyberoam, VMware, HP, Dell, Fluke, and Symantec.' },
    { t: 'Security, Surveillance & Access Control', c: 'security', id: '1557597774-9d273605dfa9', d: 'Protecting information from unauthorized disclosure through professional design, installation, and maintenance of integrated video surveillance, access control, and intruder alarms.' },
    { t: 'Penetration Testing', c: 'security', id: '1550751827-4bd374c3f58b', d: 'Automated and manual dynamic and static code analysis to uncover security vulnerabilities, weak encryption, malicious code, and hard-coded application backdoors.' },
    { t: 'Network Cabling', c: 'network', id: '1544197150-b99a580bb7a8', d: 'Modern structured network cabling tailored to your exact bandwidth requirements—preventing network faults and keeping your business ahead of the digital curve.' },
    { t: 'Fiber Optics Solutions', c: 'network', id: '1563986768609-322da13575f3', d: 'Expert guidance and installation of copper twisted-pair wiring and high-speed glass-core fiber optic cables transmitting pulses of light with minimal signal loss.' },
    { t: 'Cloud Services', c: 'cloud', id: '1451187580459-43490279c0fa', d: 'Secure on- and off-premises collaboration without heavy hardware costs—delivering data security, scalability, mobility, disaster recovery, full control, and competitive edge.' },
    { t: 'IP Phone System (VoIP)', c: 'cloud', id: '1520333789090-1afc82db536a', d: 'Hosted PBX and VoIP telephony with SIP trunking to replace traditional phone closets and dramatically reduce local, long-distance, and international call bills.' },
    { t: 'Time & Attendance Management', c: 'security', id: '1573164713988-8665fc963095', d: 'Real-time employee time and attendance tracking systems that improve workplace efficiency and productivity while enabling instant management decisions.' }
  ];

  var grid = document.getElementById('srv-grid'), fBar = document.getElementById('filter-bar');
  function drawSrv(cat) {
    if (!grid) return;
    grid.innerHTML = '';
    services.filter(function(s) { return cat === 'all' || s.c === cat; }).forEach(function(s) {
      var card = mk('div', 'srv-card'), img = mk('img'), body = mk('div', 'srv-body'), top = mk('div');
      img.src = photo(s.id); img.alt = s.t;
      top.appendChild(mk('h4', '', s.t)); top.appendChild(mk('p', '', s.d));
      body.appendChild(top); body.appendChild(mk('span', 'srv-link', 'Request Service ->'));
      card.appendChild(img); card.appendChild(body);
      card.onclick = function() { var bx = document.getElementById('q-msg'); if (bx) bx.value = 'Inquiry regarding: ' + s.t; openTab('contact'); };
      grid.appendChild(card);
    });
  }
  if (fBar) {
    [{c:'all',l:'All Services'},{c:'network',l:'Network & Fiber Optics'},{c:'security',l:'Security, CCTV & Pen-Testing'},{c:'cloud',l:'Cloud & IP Phone Systems'}].forEach(function(f, i) {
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
    sB.onclick = function() {
      if (!iN.value || !iM.value) { alert('Please enter your name and message.'); return; }
      alert('Thank you, ' + iN.value + '! Our 24/7 customer care and field team will respond shortly.');
      iN.value = ''; iE.value = ''; iM.value = '';
    };
    slot.appendChild(fh); slot.appendChild(iN); slot.appendChild(iE); slot.appendChild(iM); slot.appendChild(sB);
  }
})();
