(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1100&q=85'; }
  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  var pImgs = document.querySelectorAll('img[data-photo]');
  for (var i = 0; i < pImgs.length; i++) {
    pImgs[i].src = photo(pImgs[i].getAttribute('data-photo'));
  }

  var slides = [
    { id: '1573164713988-8665fc963095', tag: 'Certified Engineers', title: 'Certified Ghanaian IT, Network & Security Specialists', desc: 'Design, configuration, troubleshooting, and 24/7 maintenance across Cisco, VMware, Dell, HP, Fluke, and Symantec.' },
    { id: '1558494949-ef010cbdcc31', tag: 'Network & Fiber', title: 'High-Speed Fiber Optics & Structured Data Centers', desc: 'Zero-attenuation glass-core fiber optic cabling and enterprise server infrastructure built for maximum bandwidth.' },
    { id: '1550751827-4bd374c3f58b', tag: 'Cyber & Physical Security', title: 'Penetration Testing, Surveillance & Access Control', desc: 'Protecting sensitive business information from unauthorized disclosure with proactive security testing and CCTV.' }
  ];
  var sIdx = 0;
  setInterval(function() {
    var imgEl = document.getElementById('hero-slide-img');
    if (!imgEl) return;
    sIdx = (sIdx + 1) % slides.length;
    imgEl.style.opacity = '0.2';
    setTimeout(function() {
      imgEl.src = photo(slides[sIdx].id);
      document.getElementById('hero-slide-tag').textContent = slides[sIdx].tag;
      document.getElementById('hero-slide-title').textContent = slides[sIdx].title;
      document.getElementById('hero-slide-desc').textContent = slides[sIdx].desc;
      imgEl.style.opacity = '1';
    }, 350);
  }, 5000);

  var vendors = [
    { name: 'CISCO', color: '#049fd9', mark: '|||||', cat: 'net' },
    { name: 'IronPort', color: '#0f172a', mark: 'IP', cat: 'sec' },
    { name: 'BlueCoat', color: '#0284c7', mark: 'BC', cat: 'sec' },
    { name: 'Extreme', color: '#4f46e5', mark: 'EX', cat: 'net' },
    { name: 'Cyberoam', color: '#dc2626', mark: 'CR', cat: 'sec' },
    { name: 'vmware', color: '#1e293b', mark: 'VM', cat: 'srv' },
    { name: 'HP', color: '#0096d6', mark: 'hp', cat: 'srv' },
    { name: 'DELL', color: '#007db8', mark: 'DL', cat: 'srv' },
    { name: 'FLUKE networks', color: '#eab308', mark: 'FN', cat: 'net' },
    { name: 'Symantec.', color: '#ca8a04', mark: 'SY', cat: 'sec' }
  ];

  function buildVendorBadge(v) {
    var box = mk('div', 'logo-badge');
    var icon = mk('span', '', v.mark);
    icon.style.cssText = 'background:' + v.color + ';color:#fff;font-weight:900;font-size:11px;padding:4px 7px;border-radius:6px;letter-spacing:0.5px;';
    var lbl = mk('span', '', v.name);
    lbl.style.cssText = 'font-weight:900;font-size:14px;color:#0f172a;letter-spacing:-0.3px;';
    box.appendChild(icon);
    box.appendChild(lbl);
    return box;
  }

  var mq = document.getElementById('vendor-marquee');
  if (mq) {
    vendors.concat(vendors).forEach(function(v) { mq.appendChild(buildVendorBadge(v)); });
  }

  var av = document.getElementById('about-vendor-logos');
  var vTabs = document.getElementById('about-v-tabs');
  function renderAboutVendors(cat) {
    if (!av) return;
    av.innerHTML = '';
    vendors.filter(function(v) { return cat === 'all' || v.cat === cat; }).forEach(function(v) {
      av.appendChild(buildVendorBadge(v));
    });
  }
  if (vTabs) {
    [{c:'all',l:'All Platforms'},{c:'net',l:'Networking & Testing'},{c:'sec',l:'Cybersecurity'},{c:'srv',l:'Servers & Cloud'}].forEach(function(t, idx) {
      var b = mk('button', idx === 0 ? 'v-tab active' : 'v-tab', t.l);
      b.onclick = function() {
        vTabs.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderAboutVendors(t.c);
      };
      vTabs.appendChild(b);
    });
  }
  renderAboutVendors('all');

  window.highlightStep = function(card) {
    document.querySelectorAll('.step-card').forEach(function(c) { c.classList.remove('active'); });
    card.classList.add('active');
  };

  function openTab(id) {
    var pages = document.querySelectorAll('.tab-page');
    for (var i = 0; i < pages.length; i++) { pages[i].style.display = 'none'; }
    var btns = document.querySelectorAll('.nav-btn');
    for (var j = 0; j < btns.length; j++) { btns[j].classList.remove('active'); }
    var tp = document.getElementById('page-' + id);
    var tb = document.getElementById('btn-' + id);
    if (tp) tp.style.display = 'block';
    if (tb) tb.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  var tabBtns = document.querySelectorAll('[data-tab]');
  for (var t = 0; t < tabBtns.length; t++) {
    (function(b) {
      b.addEventListener('click', function() { openTab(b.getAttribute('data-tab')); });
    })(tabBtns[t]);
  }

  var services = [
    { title: 'Network & Security Infrastructure', cat: 'network', id: '1558494949-ef010cbdcc31', desc: 'Design reviews, network & security architecture, configurations, troubleshooting, and maintenance across Cisco, IronPort, Bluecoat, Extreme, Cyberoam, VMware, HP, Dell, Fluke, and Symantec.' },
    { title: 'Security, Surveillance & Access Control', cat: 'security', id: '1557597774-9d273605dfa9', desc: 'Protecting information from unauthorized disclosure through professional design, installation, and maintenance of integrated video surveillance, access control, and intruder alarms.' },
    { title: 'Penetration Testing', cat: 'security', id: '1550751827-4bd374c3f58b', desc: 'Automated and manual dynamic and static code analysis to uncover security vulnerabilities, weak encryption, malicious code, and hard-coded application backdoors.' },
    { title: 'Network Cabling', cat: 'network', id: '1544197150-b99a580bb7a8', desc: 'Modern structured network cabling tailored to your exact bandwidth requirements—preventing network faults and keeping your business ahead of the digital curve.' },
    { title: 'Fiber Optics Solutions', cat: 'network', id: '1563986768609-322da13575f3', desc: 'Expert guidance and installation of copper twisted-pair wiring and high-speed glass-core fiber optic cables transmitting pulses of light with minimal signal loss.' },
    { title: 'Cloud Services', cat: 'cloud', id: '1451187580459-43490279c0fa', desc: 'Secure on- and off-premises collaboration without heavy hardware costs—delivering data security, scalability, mobility, disaster recovery, full control, and competitive edge.' },
    { title: 'IP Phone System (VoIP)', cat: 'cloud', id: '1520333789090-1afc82db536a', desc: 'Hosted PBX and VoIP telephony with SIP trunking to replace traditional phone closets and dramatically reduce local, long-distance, and international call bills.' },
    { title: 'Time & Attendance Management', cat: 'security', id: '1573164713988-8665fc963095', desc: 'Real-time employee time and attendance tracking systems that improve workplace efficiency and productivity while enabling instant management decisions.' }
  ];

  var grid = document.getElementById('srv-grid');
  var fBar = document.getElementById('filter-bar');
  function drawServices(cat) {
    if (!grid) return;
    grid.innerHTML = '';
    services.filter(function(s) { return cat === 'all' || s.cat === cat; }).forEach(function(s) {
      var card = mk('div', 'srv-card');
      var img = mk('img');
      img.src = photo(s.id);
      img.alt = s.title;
      var body = mk('div', 'srv-body');
      var top = mk('div');
      top.appendChild(mk('h4', '', s.title));
      top.appendChild(mk('p', '', s.desc));
      body.appendChild(top);
      body.appendChild(mk('span', 'srv-link', 'Request Service ->'));
      card.appendChild(img);
      card.appendChild(body);
      card.onclick = function() {
        var box = document.getElementById('q-msg');
        if (box) box.value = 'Inquiry regarding: ' + s.title;
        openTab('contact');
      };
      grid.appendChild(card);
    });
  }

  if (fBar) {
    [{c:'all',l:'All Services'},{c:'network',l:'Network & Fiber Optics'},{c:'security',l:'Security, CCTV & Pen-Testing'},{c:'cloud',l:'Cloud & IP Phone Systems'}].forEach(function(f, idx) {
      var b = mk('button', idx === 0 ? 'f-btn active' : 'f-btn', f.l);
      b.onclick = function() {
        fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); });
        b.classList.add('active');
        drawServices(f.c);
      };
      fBar.appendChild(b);
    });
  }
  drawServices('all');

  var slot = document.getElementById('contact-form-slot');
  if (slot) {
    var fh = mk('h3', '', 'Lodge a Request / Send Inquiry');
    fh.style.marginBottom = '14px';
    var iName = mk('input', 'input'); iName.id = 'q-name'; iName.placeholder = 'Your Name / Organization';
    var iEmail = mk('input', 'input'); iEmail.id = 'q-email'; iEmail.placeholder = 'Your Email Address';
    var iMsg = mk('textarea', 'input'); iMsg.id = 'q-msg'; iMsg.rows = 4; iMsg.placeholder = 'How can Bit-Expert Technology assist you?';
    var sBtn = mk('button', 'btn-primary', 'Send Message'); sBtn.style.width = '100%';
    sBtn.onclick = function() {
      if (!iName.value || !iMsg.value) { alert('Please enter your name and message.'); return; }
      alert('Thank you, ' + iName.value + '! Our 24/7 customer care and field team will respond shortly.');
      iName.value = ''; iEmail.value = ''; iMsg.value = '';
    };
    slot.appendChild(fh); slot.appendChild(iName); slot.appendChild(iEmail); slot.appendChild(iMsg); slot.appendChild(sBtn);
  }
})();
