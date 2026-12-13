(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1100&q=85'; }
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  document.querySelectorAll('img[data-photo]').forEach(function(img) { img.src = photo(img.getAttribute('data-photo')); });

  var slides = [
    { id: '1558494949-ef010cbdcc31', tag: 'Enterprise Infrastructure', title: 'High-Availability Data Centers & Multi-Vendor Networks', desc: 'Design, configuration, troubleshooting, and 24/7 maintenance across Cisco, VMware, Dell, HP, Fluke, and Symantec.' },
    { id: '1544197150-b99a580bb7a8', tag: 'Fiber & Structured Cabling', title: 'High-Speed Glass-Core Fiber Optics & Backbone Switching', desc: 'Zero-attenuation fiber optic cabling and Fluke-certified structured networks engineered for maximum throughput.' },
    { id: '1550751827-4bd374c3f58b', tag: 'Cyber & Physical Security', title: 'Penetration Testing, IP Surveillance & Biometric Access', desc: 'Protecting enterprise information from unauthorized disclosure with proactive security testing and CCTV.' }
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
    { n: 'CISCO', c: '#049fd9', m: '|||||', k: 'net' }, { n: 'Microsoft Cloud', c: '#0078d4', m: 'MS', k: 'srv' },
    { n: 'IronPort', c: '#0f172a', m: 'IP', k: 'sec' }, { n: 'BlueCoat', c: '#0284c7', m: 'BC', k: 'sec' },
    { n: 'Extreme', c: '#4f46e5', m: 'EX', k: 'net' }, { n: 'Cyberoam', c: '#dc2626', m: 'CR', k: 'sec' },
    { n: 'vmware', c: '#1e293b', m: 'VM', k: 'srv' }, { n: 'HP', c: '#0096d6', m: 'hp', k: 'srv' },
    { n: 'DELL', c: '#007db8', m: 'DL', k: 'srv' }, { n: 'FLUKE networks', c: '#eab308', m: 'FN', k: 'net' },
    { n: 'Symantec.', c: '#ca8a04', m: 'SY', k: 'sec' }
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
    [{c:'all',l:'All Platforms'},{c:'net',l:'Networking & Testing'},{c:'sec',l:'Cybersecurity'},{c:'srv',l:'Microsoft Cloud & Servers'}].forEach(function(t, i) {
      var b = mk('button', i === 0 ? 'v-tab active' : 'v-tab', t.l);
      b.onclick = function() { vt.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawV(t.c); };
      vt.appendChild(b);
    });
  }
  drawV('all');
  window.highlightStep = function(card) { document.querySelectorAll('.step-card').forEach(function(c) { c.classList.remove('active'); }); card.classList.add('active'); };

  // Pure Hardware & Technology Images (Zero Humans) + Catchy Enterprise Copy
  var services = [
    {
      t: 'Enterprise Network & Security Architecture', c: 'network', tag: 'Core Infrastructure', id: '1558494949-ef010cbdcc31',
      d: 'Future-proof your enterprise backbone with end-to-end network design, security reviews, configuration, and 24/7 maintenance across Cisco, Extreme, VMware, Dell, HP, and Symantec.',
      b: ['Multi-vendor routing, switching & firewall hardening', 'Architecture design reviews & performance optimization', '24/7 proactive troubleshooting & preventive maintenance']
    },
    {
      t: 'Microsoft Cloud Solutions (Azure & Microsoft 365)', c: 'cloud', tag: 'Microsoft Cloud', id: '1451187580459-43490279c0fa',
      d: 'Empower seamless on- and off-premises collaboration without heavy hardware overhead using Microsoft 365, Microsoft Azure, and hybrid cloud infrastructure built for strict data privacy.',
      b: ['Microsoft 365 & Teams enterprise deployment & migration', 'Microsoft Azure cloud hosting, scalability & disaster recovery', 'Zero-trust data encryption, governance & cost reduction']
    },
    {
      t: 'Cybersecurity & Penetration Testing', c: 'security', tag: 'Offensive Security', id: '1550751827-4bd374c3f58b',
      d: 'Expose critical vulnerabilities before attackers do. We combine automated scanning with deep static and dynamic code analysis to uncover weak encryption, malicious code, and hidden backdoors.',
      b: ['Dynamic & static application security testing', 'Encryption strength & hard-coded backdoor audits', 'Actionable executive remediation & hardening roadmap']
    },
    {
      t: 'Integrated Surveillance & Access Control', c: 'security', tag: 'Physical Security', id: '1557597774-9d273605dfa9',
      d: 'Safeguard sensitive facilities and information assets with precision-engineered IP video surveillance, smart access control, and intelligent intruder alarm ecosystems.',
      b: ['High-definition IP CCTV design & remote monitoring', 'Biometric & smart-card door access control systems', '24/7 perimeter intruder detection & rapid response']
    },
    {
      t: 'Fiber Optics & High-Speed Backbone', c: 'network', tag: 'Optical Connectivity', id: '1563986768609-322da13575f3',
      d: 'Eliminate signal attenuation across campuses and high-rise buildings with ultra-fast glass-core fiber optic cabling delivering maximum bandwidth and minimal signal loss.',
      b: ['Single-mode & multi-mode glass-core fiber installation', 'Precision splicing, termination & optical loss testing', 'Expert copper-to-fiber upgrade advisory']
    },
    {
      t: 'Structured Network Cabling', c: 'network', tag: 'Physical Layer', id: '1544197150-b99a580bb7a8',
      d: 'Don’t let faulty cabling bottleneck your business. We deploy neat, standards-compliant Cat6/Cat6A structured cabling engineered for peak speed and long-term reliability.',
      b: ['Rack dressing, patch panel termination & labeling', 'Fluke-certified bandwidth & signal integrity verification', 'Scalable cabling layouts tailored to your floor plan']
    },
    {
      t: 'IP Phone Systems (Hosted PBX & VoIP)', c: 'cloud', tag: 'Unified Voice', id: '1520333789090-1afc82db536a',
      d: 'Replace costly legacy phone closets with modern Hosted PBX, VoIP telephony, and SIP trunking—slashing local, long-distance, and international call bills for offices of any size.',
      b: ['In-house IP-PBX & cloud-hosted VoIP deployment', 'Low-cost SIP trunking for heavy outbound call volume', 'Crystal-clear desk phones, softphones & auto-attendants']
    },
    {
      t: 'Real-Time Time & Attendance Systems', c: 'security', tag: 'Workforce Automation', id: '1518770660439-4636190af475',
      d: 'Drive workplace accountability and operational efficiency with automated biometric and smart-terminal attendance software delivering live dashboards for instant management decisions.',
      b: ['Real-time clock-in/out tracking & shift analytics', 'Instant payroll-ready attendance reporting', 'Seamless integration with facility access control']
    }
  ];

  var grid = document.getElementById('srv-grid'), fBar = document.getElementById('filter-bar');
  function drawSrv(cat) {
    if (!grid) return;
    grid.innerHTML = '';
    services.filter(function(s) { return cat === 'all' || s.c === cat; }).forEach(function(s) {
      var card = mk('div', 'srv-card'), imgBox = mk('div', 'srv-img-box'), img = mk('img'), body = mk('div', 'srv-body'), top = mk('div'), ul = mk('ul', 'srv-bullets');
      img.src = photo(s.id); img.alt = s.t;
      imgBox.appendChild(img); imgBox.appendChild(mk('span', 'srv-badge', s.tag));
      top.appendChild(mk('h4', '', s.t)); top.appendChild(mk('p', '', s.d));
      s.b.forEach(function(pt) { ul.appendChild(mk('li', '', pt)); });
      top.appendChild(ul);
      var cta = mk('div', 'srv-cta'); cta.appendChild(mk('span', '', 'Request Technical Proposal')); cta.appendChild(mk('span', '', '→'));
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
