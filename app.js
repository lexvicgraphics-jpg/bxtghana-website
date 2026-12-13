(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1000&q=85'; }
  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  // 1. Load Hero & About Photos
  var pImgs = document.querySelectorAll('img[data-photo]');
  for (var i = 0; i < pImgs.length; i++) {
    pImgs[i].src = photo(pImgs[i].getAttribute('data-photo'));
  }

  // 2. Wire Up Navigation Buttons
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

  // 3. Build 8 IT, Cybersecurity, Data Recovery & Digital Forensics Cards
  var services = [
    { title: 'Enterprise Data Center & Server Infrastructure', cat: 'network', id: '1558494949-ef010cbdcc31', desc: 'End-to-end design, rack mounting, server virtualization (VMware/Dell/HP), power redundancy, and cooling for zero-downtime operations.' },
    { title: 'Cybersecurity & Penetration Testing', cat: 'security', id: '1550751827-4bd374c3f58b', desc: 'Dynamic and static vulnerability assessments, firewall hardening, intrusion prevention, and ethical penetration testing against backdoors.' },
    { title: 'Data Recovery & Disaster Resilience', cat: 'forensics', id: '1597852074816-d933c2d293f3', desc: 'Rapid recovery of critical business data from failed RAID arrays, damaged servers, corrupted databases, and ransomware incidents.' },
    { title: 'Digital Forensics & Incident Response', cat: 'forensics', id: '1563986768609-322da13575f3', desc: 'Forensic acquisition, log analysis, malware investigation, and chain-of-custody digital evidence reporting to trace security breaches.' },
    { title: 'Structured Network Cabling & Fiber Optics', cat: 'network', id: '1544197150-b99a580bb7a8', desc: 'High-speed glass-core fiber optic backbones and certified Cat6/Cat6A copper cabling tested with Fluke analyzers to maximize bandwidth.' },
    { title: 'CCTV Surveillance & Biometric Access Control', cat: 'security', id: '1557597774-9d273605dfa9', desc: 'Design, installation, and maintenance of IP video surveillance, biometric door access control, intruder alarms, and time & attendance.' },
    { title: 'Cloud Infrastructure & Hybrid Collaboration', cat: 'network', id: '1451187580459-43490279c0fa', desc: 'Secure on- and off-premises cloud architecture delivering encrypted data security, scalability, mobility, and full administrative control.' },
    { title: 'IP Phone Systems (VoIP & Hosted PBX)', cat: 'network', id: '1520333789090-1afc82db536a', desc: 'Modern enterprise VoIP telephony and SIP trunking that replaces legacy PBX closets and lowers local and international call costs.' }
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
        if (box) box.value = 'Technical request regarding: ' + s.title;
        openTab('contact');
      };
      grid.appendChild(card);
    });
  }

  if (fBar) {
    var cats = [
      { c: 'all', l: 'All IT Solutions' },
      { c: 'network', l: 'Data Center, Fiber & VoIP' },
      { c: 'security', l: 'Cybersecurity & CCTV' },
      { c: 'forensics', l: 'Data Recovery & Forensics' }
    ];
    cats.forEach(function(f, idx) {
      var b = mk('button', idx === 0 ? 'f-btn active' : 'f-btn', f.l);
      b.onclick = function() {
        var allB = fBar.querySelectorAll('.f-btn');
        for (var x = 0; x < allB.length; x++) { allB[x].classList.remove('active'); }
        b.classList.add('active');
        drawServices(f.c);
      };
      fBar.appendChild(b);
    });
  }
  drawServices('all');

  // 4. Build Contact Form Cleanly
  var slot = document.getElementById('contact-form-slot');
  if (slot) {
    var fh = mk('h3', '', 'Submit Technical Request');
    fh.style.marginBottom = '14px';
    var iName = mk('input', 'input');
    iName.id = 'q-name';
    iName.placeholder = 'Your Name / Organization';
    var iEmail = mk('input', 'input');
    iEmail.id = 'q-email';
    iEmail.placeholder = 'Your Email Address';
    var iMsg = mk('textarea', 'input');
    iMsg.id = 'q-msg';
    iMsg.rows = 4;
    iMsg.placeholder = 'Describe your data center, security, recovery, or forensics need...';
    var sBtn = mk('button', 'btn-primary', 'Send Technical Request');
    sBtn.style.width = '100%';
    sBtn.onclick = function() {
      if (!iName.value || !iMsg.value) { alert('Please enter your name and project details.'); return; }
      alert('Thank you, ' + iName.value + '! Our 24/7 Bit-Expert engineering team will contact you shortly.');
      iName.value = ''; iEmail.value = ''; iMsg.value = '';
    };
    slot.appendChild(fh);
    slot.appendChild(iName);
    slot.appendChild(iEmail);
    slot.appendChild(iMsg);
    slot.appendChild(sBtn);
  }
})();
