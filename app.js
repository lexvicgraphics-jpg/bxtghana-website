(function() {
  if (!window.BXT || !window.BXT.refs) return;
  var el = window.BXT.el, r = window.BXT.refs;

  var DEFAULT_DATA = {
    aboutHeading: "Certified IT & Cybersecurity Engineers in Ghana",
    aboutText: "Bit-Expert Technology is a premier Ghanaian IT infrastructure and cybersecurity company specializing in enterprise network engineering, data center deployment, business support, and hardware logistics. Managed and run by certified professionals with deep field experience, we guarantee complete client satisfaction on every contract.",
    objectivesText: "Bit-Expert Technology is dedicated to supplying and deploying enterprise-grade network hardware and security systems. We consider our reputation to be our foremost asset—maintained by ensuring continuous uptime and client satisfaction.",
    aimText: "Bit-Expert focuses on designing, implementing, securing, and maintaining mission-critical IT and network infrastructures across Cisco, IronPort, Bluecoat, Extreme, Cyberoam, VMware, HP, Dell, Fluke, and Symantec.",
    supportText: "Bit-Expert provides a twenty-four (24) hour, seven (7) days a week customer care and rapid field engineering response desk to resolve technical incidents immediately and keep your business operations uninterrupted.",
    address: "Accra, Ghana",
    phone: "+233 XX XXX XXXX",
    email: "info@bxtghana.com",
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

  // 1. ABOUT US PAGE
  var ab = el('div', 'py-16 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center');
  var aL = el('div');
  aL.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-widest', 'Company History'));
  var aHead = el('h2', 'text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4', DEFAULT_DATA.aboutHeading);
  var aTxt = el('p', 'text-slate-600 leading-relaxed mb-6', DEFAULT_DATA.aboutText);
  var objBox = el('div', 'bg-white border-l-4 border-blue-700 p-6 rounded-r-xl shadow-sm mb-6');
  objBox.appendChild(el('h3', 'font-bold text-slate-900 mb-1', 'Our Objectives'));
  var objTxt = el('p', 'text-sm text-slate-600 leading-relaxed', DEFAULT_DATA.objectivesText);
  objBox.appendChild(objTxt);

  var vBox = el('div', 'bg-white p-6 rounded-2xl border border-slate-200 shadow-sm');
  vBox.appendChild(el('h3', 'text-xs font-bold text-blue-700 uppercase tracking-wider mb-2', 'Our Aim & Multi-Vendor Partners'));
  var aimTxt = el('p', 'text-xs text-slate-600 leading-relaxed mb-4', DEFAULT_DATA.aimText);
  vBox.appendChild(aimTxt);
  var vList = el('div', 'flex flex-wrap gap-2');
  ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].forEach(function(v) {
    vList.appendChild(el('span', 'bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-800', v));
  });
  vBox.appendChild(vList);
  aL.appendChild(aHead); aL.appendChild(aTxt); aL.appendChild(objBox); aL.appendChild(vBox);

  var aImg = el('img', 'rounded-2xl shadow-xl border border-slate-200 object-cover w-full h-[460px]');
  aImg.src = window.BXT.photo('1558494949-ef010cbdcc31');
  ab.appendChild(aL); ab.appendChild(aImg);
  r.aboutSec.appendChild(ab);

  // 2. SOLUTIONS PAGE
  var sWrap = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var sTop = el('div', 'text-center max-w-3xl mx-auto mb-10');
  sTop.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-widest', 'Core Capabilities'));
  sTop.appendChild(el('h2', 'text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-3', 'IT Infrastructure, Cybersecurity & Digital Forensics'));
  sTop.appendChild(el('p', 'text-slate-600 text-sm', 'Filter by category or click any card to request service.'));
  sWrap.appendChild(sTop);

  var fBar = el('div', 'flex flex-wrap justify-center gap-3 mb-10');
  var grid = el('div', 'grid md:grid-cols-2 lg:grid-cols-4 gap-6');
  var all = DEFAULT_DATA.services;

  function draw(cat) {
    grid.innerHTML = '';
    var list = cat === 'all' ? all : all.filter(function(s) { return s.category === cat; });
    list.forEach(function(s) {
      var c = el('div', 'group cursor-pointer bg-white border border-slate-200 hover:border-blue-600 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition flex flex-col');
      var im = el('img', 'w-full h-44 object-cover group-hover:scale-105 transition duration-500');
      im.src = window.BXT.photo(s.photoId || '1558494949-ef010cbdcc31');
      var b = el('div', 'p-5 flex-1 flex flex-col justify-between');
      var t = el('div');
      t.appendChild(el('h4', 'text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition', s.title));
      t.appendChild(el('p', 'text-slate-600 text-xs leading-relaxed mb-4', s.description));
      b.appendChild(t);
      b.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-wider', 'Request Service ->'));
      c.appendChild(im); c.appendChild(b);
      c.onclick = function() {
        iMsg.value = 'Service request regarding: ' + s.title;
        window.BXT.showPage('contact');
      };
      grid.appendChild(c);
    });
  }

  [{c:'all',l:'All IT Solutions'},{c:'network',l:'Data Center, Fiber & VoIP'},{c:'security',l:'Cybersecurity & CCTV'},{c:'forensics',l:'Data Recovery & Forensics'}].forEach(function(f, i) {
    var btn = el('button', i === 0 ? 'bg-slate-950 text-white font-bold px-5 py-2 rounded-lg text-sm' : 'bg-white text-slate-700 border border-slate-300 px-5 py-2 rounded-lg text-sm', f.l);
    btn.onclick = function() {
      Array.from(fBar.children).forEach(function(x) { x.className = 'bg-white text-slate-700 border border-slate-300 px-5 py-2 rounded-lg text-sm'; });
      btn.className = 'bg-slate-950 text-white font-bold px-5 py-2 rounded-lg text-sm';
      draw(f.c);
    };
    fBar.appendChild(btn);
  });
  sWrap.appendChild(fBar); sWrap.appendChild(grid);
  r.srvSec.appendChild(sWrap);
  draw('all');

  // 3. CONTACT & 24/7 CARE PAGE
  var cWrap = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var ban = el('div', 'bg-slate-950 rounded-2xl p-8 md:p-12 text-center text-white mb-12 shadow-xl');
  ban.appendChild(el('h2', 'text-2xl md:text-4xl font-extrabold mb-3', '24/7 Customer Care & Rapid Field Engineering'));
  var supTxt = el('p', 'text-slate-300 max-w-3xl mx-auto text-sm md:text-base', DEFAULT_DATA.supportText);
  ban.appendChild(supTxt);
  cWrap.appendChild(ban);

  var cGrid = el('div', 'grid md:grid-cols-2 gap-10');
  var cLeft = el('div', 'bg-white p-8 rounded-2xl border border-slate-200 shadow-sm');
  cLeft.appendChild(el('h3', 'text-2xl font-bold text-slate-900 mb-4', 'Contact Our Accra Engineering Desk'));
  var addrP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Location: ' + DEFAULT_DATA.address);
  var phP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Phone / WhatsApp: ' + DEFAULT_DATA.phone);
  var emP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Email: ' + DEFAULT_DATA.email);
  cLeft.appendChild(addrP); cLeft.appendChild(phP); cLeft.appendChild(emP);

  var form = document.createElement('form');
  form.name = 'contact'; form.method = 'POST'; form.setAttribute('data-netlify', 'true');
  form.className = 'bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4';
  form.appendChild(el('h3', 'text-2xl font-bold text-slate-900 mb-2', 'Submit Technical Request'));
  var iName = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm');
  iName.name = 'name'; iName.placeholder = 'Your Name / Organization'; iName.required = true;
  var iEmail = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm');
  iEmail.type = 'email'; iEmail.name = 'email'; iEmail.placeholder = 'Your Email Address'; iEmail.required = true;
