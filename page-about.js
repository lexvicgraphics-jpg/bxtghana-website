(function() {
  var mk = window.BXT.mk, pages = window.BXT.pages, photo = window.BXT.photo;

  // ABOUT US
  var aSec = mk('section', 'section'), ab = mk('div', 'about-hero-banner'), abl = mk('div'), abv = mk('div', 'about-visual-card'), abi = mk('img');
  abl.appendChild(mk('span', 'gold', 'ABOUT BIT-EXPERT TECHNOLOGY'));
  abl.appendChild(mk('h2', '', 'Engineering Resilient Networks & Secure Enterprise Infrastructure'));
  abl.appendChild(mk('p', '', 'Bit-Expert Technology is a premier systems integration, cybersecurity, and IT infrastructure engineering firm. Driven by certified specialists with deep multi-vendor field expertise, we partner with ambitious organizations across Ghana to design, secure, and maintain high-availability networks that power uninterrupted growth.'));
  abi.src = photo('1558494949-ef010cbdcc31');
  abv.appendChild(abi); abv.appendChild(mk('div', 'about-visual-badge', 'Together We Make It Perfect — Precision deployment, proactive security, and 24/7 field support.'));
  ab.appendChild(abl); ab.appendChild(abv); aSec.appendChild(ab);

  var proc = mk('div', 'process-grid');
  [['01 • ARCHITECT','Design & Site Audit','Network topology reviews, bandwidth planning, and security architecture tailored to your operations.'],
   ['02 • DEPLOY','Precision Installation','Structured copper & fiber optic cabling, server racks, VoIP PBX, and Microsoft Cloud integration.'],
   ['03 • HARDEN','Security & Pen-Testing','Static/dynamic vulnerability testing, firewall hardening, CCTV surveillance, and biometric access control.'],
   ['04 • SUSTAIN','24/7 NOC & Field Care','Round-the-clock monitoring and rapid on-site field engineering response for continuous uptime.']].forEach(function(st, i) {
    var c = mk('div', i === 0 ? 'step-card active' : 'step-card');
    c.appendChild(mk('span', 'step-num', st[0])); c.appendChild(mk('h4', '', st[1])); c.appendChild(mk('p', '', st[2]));
    c.onclick = function() { proc.querySelectorAll('.step-card').forEach(function(x) { x.classList.remove('active'); }); c.classList.add('active'); };
    proc.appendChild(c);
  });
  aSec.appendChild(proc);

  var aTwo = mk('div', 'two-col'), c1 = mk('div', 'card-white'), c2 = mk('div', 'card-white'), vt = mk('div', 'v-tabs'), vg = mk('div', 'vendor-grid');
  c1.style.marginTop = '0'; c2.style.marginTop = '0';
  c1.appendChild(mk('span', 'eyebrow', 'Our Core Commitment')); c1.appendChild(mk('h3', '', 'Reputation Built on Zero-Compromise Delivery'));
  c1.appendChild(mk('p', '', 'We supply and deploy enterprise-grade networking and security technologies backed by strict quality assurance. At Bit-Expert Technology, our reputation is our foremost asset—earned through dependable engineering and long-term client satisfaction.'));
  c2.appendChild(mk('span', 'eyebrow', 'Certified Technology Ecosystem')); c2.appendChild(mk('h3', '', 'Multi-Vendor Engineering Capabilities'));
  function drawV(cat) { vg.innerHTML = ''; window.BXT.vendors.filter(function(v) { return cat === 'all' || v.k === cat; }).forEach(function(v) { vg.appendChild(window.BXT.badge(v)); }); }
  [{c:'all',l:'All'},{c:'net',l:'Networking'},{c:'sec',l:'Security'},{c:'srv',l:'Microsoft Cloud & Servers'}].forEach(function(t, i) {
    var b = mk('button', i === 0 ? 'v-tab active' : 'v-tab', t.l);
    b.onclick = function() { vt.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawV(t.c); };
    vt.appendChild(b);
  });
  drawV('all'); c2.appendChild(vt); c2.appendChild(vg); aTwo.appendChild(c1); aTwo.appendChild(c2); aSec.appendChild(aTwo); pages.about.appendChild(aSec);

  // 24/7 CONTACT
  var cSec = mk('section', 'section'), ban = mk('div', 'banner-dark'), cTwo = mk('div', 'two-col'), cl = mk('div', 'card-white'), cr = mk('div', 'card-white');
  ban.appendChild(mk('span', 'gold', 'CUSTOMER SERVICES & CARE')); ban.appendChild(mk('h2', '', '24/7 Customer Care & Rapid Field Team Response'));
  ban.appendChild(mk('p', '', 'Bit-Expert provides a twenty-four (24) hour, seven (7) days a week customer care service where all complaints are lodged for quick response by the field team—putting everything in place to keep your business workflow running smoothly.'));
  cl.appendChild(mk('h3', '', 'Contact Bit-Expert Technology')); cl.appendChild(mk('p', '', 'Location: Accra, Ghana')); cl.appendChild(mk('p', '', 'Phone / WhatsApp: +233 XX XXX XXXX')); cl.appendChild(mk('p', '', 'Email: info@bxtghana.com')); cl.appendChild(mk('p', '', 'Customer Care Desk: Open 24 Hours / 7 Days a Week'));
  cr.appendChild(mk('h3', '', 'Lodge a Request / Send Inquiry'));
  var qName = mk('input', 'input'); qName.placeholder = 'Your Name / Organization';
  var qEmail = mk('input', 'input'); qEmail.placeholder = 'Your Email Address';
  var qMsg = mk('textarea', 'input'); qMsg.id = 'q-msg'; qMsg.rows = 4; qMsg.placeholder = 'How can Bit-Expert Technology assist you?';
  var sBtn = mk('button', 'btn-primary', 'Send Message'); sBtn.style.width = '100%';
  sBtn.onclick = function() { if (!qName.value || !qMsg.value) { alert('Please enter your name and message.'); return; } alert('Thank you, ' + qName.value + '! Our 24/7 customer care and field team will respond shortly.'); qName.value = ''; qEmail.value = ''; qMsg.value = ''; };
  cr.appendChild(qName); cr.appendChild(qEmail); cr.appendChild(qMsg); cr.appendChild(sBtn);
  cTwo.appendChild(cl); cTwo.appendChild(cr); cSec.appendChild(ban); cSec.appendChild(cTwo); pages.contact.appendChild(cSec);
})();
