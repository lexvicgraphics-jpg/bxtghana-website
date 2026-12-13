(function() {
  var base = atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==');
  function photo(id) { return base + id + '?auto=format&fit=crop&w=1000&q=85'; }

  // Load Hero & About photos
  document.querySelectorAll('img[data-photo]').forEach(function(img) {
    img.src = photo(img.getAttribute('data-photo'));
  });

  // Tab switching
  function openTab(id) {
    document.querySelectorAll('.tab-page').forEach(function(p) { p.style.display = 'none'; });
    document.querySelectorAll('.nav-btn').forEach(function(b) { b.classList.remove('active'); });
    var tp = document.getElementById('page-' + id);
    var tb = document.getElementById('btn-' + id);
    if (tp) tp.style.display = 'block';
    if (tb) tb.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-tab]').forEach(function(btn) {
    btn.addEventListener('click', function() { openTab(btn.getAttribute('data-tab')); });
  });

  // 8 IT, Cybersecurity, Data Recovery & Digital Forensics Services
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
      var card = document.createElement('div');
      card.className = 'srv-card';
      card.innerHTML = '<img src="' + photo(s.id) + '" alt="' + s.title + '" />' +
        '<div class="srv-body"><div><h4>' + s.title + '</h4><p>' + s.desc + '</p></div><span class="srv-link">Request Service &rarr;</span></div>';
      card.onclick = function() {
        var box = document.getElementById('q-msg');
        if (box) box.value = 'Technical request regarding: ' + s.title;
        openTab('contact');
      };
      grid.appendChild(card);
    });
  }

  if (fBar) {
    [{c:'all',l:'All IT Solutions'},{c:'network',l:'Data Center, Fiber & VoIP'},{c:'security',l:'Cybersecurity & CCTV'},{c:'forensics',l:'Data Recovery & Forensics'}].forEach(function(f, i) {
      var b = document.createElement('button');
      b.className = i === 0 ? 'f-btn active' : 'f-btn';
      b.textContent = f.l;
      b.onclick = function() {
        fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); });
        b.classList.add('active');
        drawServices(f.c);
      };
      fBar.appendChild(b);
    });
  }
  drawServices('all');

  // Contact form
  var slot = document.getElementById('contact-form-slot');
  if (slot) {
    slot.innerHTML = '<h3 style="margin-bottom:14px;">Submit Technical Request</h3>' +
      '<input id="q-name" class="input" placeholder="Your Name / Organization" />' +
      '<input id="q-email" class="input" placeholder="Your Email Address" />' +
      '<textarea id="q-msg" class="input" rows="4" placeholder="Describe your data center, security, recovery, or forensics need..."></textarea>' +
      '<button id="q-send" class="btn-primary" style="width:100%;">Send Technical Request</button>';
    document.getElementById('q-send').onclick = function() {
      var n = document.getElementById('q-name').value;
      var m = document.getElementById('q-msg').value;
      if (!n || !m) { alert('Please enter your name and project details.'); return; }
      alert('Thank you, ' + n + '! Our 24/7 Bit-Expert engineering team will contact you shortly.');
      document.getElementById('q-name').value = '';
      document.getElementById('q-email').value = '';
      document.getElementById('q-msg').value = '';
    };
  }
})();
