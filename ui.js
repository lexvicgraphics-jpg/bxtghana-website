(function() {
  if (!window.BXT || !window.BXT.refs) return;
  var el = window.BXT.el, r = window.BXT.refs;

  var DATA = {
    aboutHeading: "Certified IT & Cybersecurity Engineers in Ghana",
    aboutText: "Bit-Expert Technology is a premier Ghanaian IT infrastructure and cybersecurity company specializing in enterprise network engineering, data center deployment, business support, and hardware logistics. Managed and run by certified professionals with deep field experience, we guarantee complete client satisfaction on every contract.",
    objectivesText: "Bit-Expert Technology is dedicated to supplying and deploying enterprise-grade network hardware and security systems. We consider our reputation to be our foremost asset—maintained by ensuring continuous uptime and client satisfaction.",
    aimText: "Bit-Expert focuses on designing, implementing, securing, and maintaining mission-critical IT and network infrastructures across Cisco, IronPort, Bluecoat, Extreme, Cyberoam, VMware, HP, Dell, Fluke, and Symantec.",
    supportText: "Bit-Expert provides a twenty-four (24) hour, seven (7) days a week customer care and rapid field engineering response desk to resolve technical incidents immediately and keep your business operations uninterrupted.",
    address: "Accra, Ghana", phone: "+233 XX XXX XXXX", email: "info@bxtghana.com",
    services: [
      { title: "Enterprise Data Center & Server Infrastructure", category: "network", photoId: "1558494949-ef010cbdcc31", description: "End-to-end design, rack mounting, server virtualization (VMware/Dell/HP), power redundancy, and structured cooling built for zero-downtime operations." },
      { title: "Cybersecurity & Penetration Testing", category: "security", photoId: "1550751827-4bd374c3f58b", description: "Dynamic and static vulnerability assessments, firewall hardening, intrusion prevention, and ethical penetration testing to uncover backdoors before attackers strike." },
      { title: "Data Recovery & Disaster Resilience", category: "forensics", photoId: "1597852074816-d933c2d293f3", description: "Rapid recovery of critical business data from failed RAID arrays, damaged servers, corrupted databases, and ransomware incidents." },
      { title: "Digital Forensics & Incident Response", category: "forensics", photoId: "1563986768609-322da13575f3", description: "Forensic acquisition, log analysis, malware investigation, and chain-of-custody digital evidence reporting to trace security breaches." },
      { title: "Structured Network Cabling & Fiber Optics", category: "network", photoId: "1544197150-b99a580bb7a8", description: "High-speed glass-core fiber optic backbones and certified Cat6/Cat6A copper cabling tested with Fluke analyzers to maximize bandwidth." },
      { title: "CCTV Surveillance & Biometric Access Control", category: "security", photoId: "1557597774-9d273605dfa9", description: "Design, installation, and maintenance of IP video surveillance, biometric door access control, intruder alarms, and time & attendance systems." },
      { title: "Cloud Infrastructure & Hybrid Collaboration", category: "network", photoId: "1451187580459-43490279c0fa", description: "Secure on- and off-premises cloud architecture delivering encrypted data security, scalability, mobility, and full administrative control." },
      { title: "IP Phone Systems (VoIP & Hosted PBX)", category: "network", photoId: "1520333789090-1afc82db536a", description: "Modern enterprise VoIP telephony and SIP trunking that replaces legacy PBX closets and dramatically lowers local and international call costs." }
    ]
  };

  // About Page
  var ab = el('div', 'section two-col');
  var aL = el('div');
  aL.appendChild(el('span', 'eyebrow', 'Company History'));
  var aHead = el('h2', 'sec-title', DATA.aboutHeading);
  var aTxt = el('p', '', DATA.aboutText);
  var objCard = el('div', 'card-white');
  objCard.appendChild(el('h3', '', 'Our Objectives'));
  var objTxt = el('p', '', DATA.objectivesText);
  objCard.appendChild(objTxt);

  var vCard = el('div', 'card-white');
  vCard.appendChild(el('span', 'eyebrow', 'Our Aim & Multi-Vendor Partners'));
  var aimTxt = el('p', '', DATA.aimText);
  vCard.appendChild(aimTxt);
  var tags = el('div', 'tags');
  ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].forEach(function(v) {
    tags.appendChild(el('span', 'tag', v));
  });
  vCard.appendChild(tags);
  aL.appendChild(aHead); aL.appendChild(aTxt); aL.appendChild(objCard); aL.appendChild(vCard);

  var aImg = el('img', 'about-img');
  aImg.src = window.BXT.photo('1558494949-ef010cbdcc31');
  ab.appendChild(aL); ab.appendChild(aImg);
  r.aboutSec.appendChild(ab);

  // Solutions Page
  var sWrap = el('div', 'section');
  var sTop = el('div');
  sTop.style.textAlign = 'center';
  sTop.appendChild(el('span', 'eyebrow', 'Core Capabilities'));
  sTop.appendChild(el('h2', 'sec-title', 'IT Infrastructure, Cybersecurity & Digital Forensics'));
  sWrap.appendChild(sTop);

  var fBar = el('div', 'filter-row');
  var grid = el('div', 'srv-grid');
  var all = DATA.services;

  function draw(cat) {
    grid.innerHTML = '';
    var list = cat === 'all' ? all : all.filter(function(s) { return s.category === cat; });
    list.forEach(function(s) {
      var c = el('div', 'srv-card');
      var im = el('img');
      im.src = window.BXT.photo(s.photoId || '1558494949-ef010cbdcc31');
      var b = el('div', 'srv-body');
      var t = el('div');
      t.appendChild(el('h4', '', s.title));
      t.appendChild(el('p', '', s.description));
      b.appendChild(t);
      b.appendChild(el('span', 'srv-link', 'Request Service ->'));
      c.appendChild(im); c.appendChild(b);
      c.onclick = function() {
        iMsg.value = 'Service request regarding: ' + s.title;
        window.BXT.showPage('contact');
      };
      grid.appendChild(c);
    });
  }

  [{c:'all',l:'All IT Solutions'},{c:'network',l:'Data Center, Fiber & VoIP'},{c:'security',l:'Cybersecurity & CCTV'},{c:'forensics',l:'Data Recovery & Forensics'}].forEach(function(f, i) {
    var btn = el('button', i === 0 ? 'f-btn active' : 'f-btn', f.l);
    btn.onclick = function() {
      Array.from(fBar.children).forEach(function(x) { x.className = 'f-btn'; });
      btn.className = 'f-btn active';
      draw(f.c);
    };
    fBar.appendChild(btn);
  });
  sWrap.appendChild(fBar); sWrap.appendChild(grid);
  r.srvSec.appendChild(sWrap);
  draw('all');

  // Contact & 24/7 Care Page
  var cWrap = el('div', 'section');
  var ban = el('div', 'banner-dark');
  ban.appendChild(el('span', 'gold', '24/7 INCIDENT & FIELD RESPONSE'));
  ban.appendChild(el('h2', '', '24/7 Customer Care & Rapid Field Engineering'));
  var supTxt = el('p', '', DATA.supportText);
  ban.appendChild(supTxt);
  cWrap.appendChild(ban);

  var cGrid = el('div', 'two-col');
  var cLeft = el('div', 'card-white');
  cLeft.appendChild(el('h3', '', 'Contact Our Accra Engineering Desk'));
  var addrP = el('p', '', 'Location: ' + DATA.address);
  var phP = el('p', '', 'Phone / WhatsApp: ' + DATA.phone);
  var emP = el('p', '', 'Email: ' + DATA.email);
  cLeft.appendChild(addrP); cLeft.appendChild(phP); cLeft.appendChild(emP);

  var form = document.createElement('form');
  form.className = 'card-white';
  form.onsubmit = function(e) { e.preventDefault(); alert('Thank you! Our 24/7 Bit-Expert engineering team will contact you shortly.'); form.reset(); };
  form.appendChild(el('h3', '', 'Submit Technical Request'));
  var iName = el('input', 'input'); iName.placeholder = 'Your Name / Organization'; iName.required = true;
  var iEmail = el('input', 'input'); iEmail.type = 'email'; iEmail.placeholder = 'Your Email Address'; iEmail.required = true;
  var iMsg = el('textarea', 'input'); iMsg.rows = 4; iMsg.placeholder = 'Describe your data center, security, recovery, or forensics need...'; iMsg.required = true;
  var sBtn = el('button', 'btn-primary', 'Send Technical Request'); sBtn.type = 'submit'; sBtn.style.width = '100%';
  form.appendChild(iName); form.appendChild(iEmail); form.appendChild(iMsg); form.appendChild(sBtn);

  cGrid.appendChild(cLeft); cGrid.appendChild(form);
  cWrap.appendChild(cGrid);
  r.contactSec.appendChild(cWrap);

  r.root.appendChild(el('footer', 'footer', '© ' + new Date().getFullYear() + ' Bit-Expert Technology (bxtghana.com). Together We Make It Perfect.'));
  window.BXT.showPage('home');

  fetch('content.json').then(function(res) { return res.json(); }).then(function(d) {
    if (d.heroBadge) r.badgeTxt.textContent = d.heroBadge;
    if (d.heroTitle) r.h1.textContent = d.heroTitle;
    if (d.heroSubtitle) r.sub.textContent = d.heroSubtitle;
    if (d.aboutHeading) aHead.textContent = d.aboutHeading;
    if (d.aboutText) aTxt.textContent = d.aboutText;
    if (d.objectivesText) objTxt.textContent = d.objectivesText;
    if (d.aimText) aimTxt.textContent = d.aimText;
    if (d.supportText) supTxt.textContent = d.supportText;
    if (d.address) addrP.textContent = 'Location: ' + d.address;
    if (d.phone) phP.textContent = 'Phone / WhatsApp: ' + d.phone;
    if (d.email) emP.textContent = 'Email: ' + d.email;
    if (d.services) { all = d.services; draw('all'); }
  }).catch(function() {});
})();
