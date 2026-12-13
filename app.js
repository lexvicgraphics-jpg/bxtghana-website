(function() {
  var mk = window.SITE.mk, pages = window.SITE.pages, photo = window.SITE.photo;

  // OUR SERVICES PAGE (6 Catchy Enterprise Cards with Updated Cloud & Cyber Visuals)
  var sSec = mk('section', 'sec-gray'), sWrap = mk('div', 'wrap');
  var sHead = mk('div', ''); sHead.style.textAlign = 'center';
  sHead.appendChild(mk('span', 'eyebrow editable', 'ENTERPRISE TECHNOLOGY PORTFOLIO'));
  var sh2 = mk('h2', 'editable', 'High-Impact IT, Cloud & Security Solutions'); sh2.style.cssText = 'font-size:36px;font-weight:900;color:#0f172a;margin-bottom:10px;';
  sHead.appendChild(sh2);
  var sp = mk('p', 'editable', 'Every solution is engineered for speed, bulletproof security, and zero-downtime business continuity.');
  sp.style.cssText = 'color:#475569;max-width:660px;margin:0 auto 12px;';
  sHead.appendChild(sp); sWrap.appendChild(sHead);

  var grid = mk('div', 'srv-grid'), qMsg = mk('textarea', 'inp');
  [
    {
      tag: 'Microsoft Cloud', id: '1451187580459-43490279c0fa',
      t: 'Microsoft Cloud & Hybrid Infrastructure',
      d: 'Work seamlessly from anywhere without heavy server overhead. We migrate and manage Microsoft 365, Azure virtual infrastructure, and automated cloud backups.',
      b: ['Zero-downtime Microsoft 365 & Teams migration', 'Microsoft Azure cloud servers & geo-redundant backup', 'Strict data encryption, compliance & cost control']
    },
    {
      tag: 'Core Networking', id: '1558494949-ef010cbdcc31',
      t: 'Enterprise LAN/WAN & Data Center Engineering',
      d: 'Eliminate slow networks and costly downtime. Our certified engineers architect high-speed campus routing, core switching, and virtualized data centers.',
      b: ['Multi-vendor routing & switching (Cisco / Extreme)', 'VMware server virtualization & storage consolidation', '24/7 proactive NOC monitoring & SLA maintenance']
    },
    {
      tag: 'Cybersecurity', id: '1526374965328-7f61d4dc18c5',
      t: 'Offensive Security & Penetration Testing',
      d: 'Stop breaches before they happen. We run deep static and dynamic vulnerability audits to uncover weak encryption, malware, and hidden backdoors.',
      b: ['Comprehensive penetration testing & vulnerability scans', 'Next-generation firewall & endpoint protection', 'Actionable security remediation & risk governance']
    },
    {
      tag: 'Fiber & Cabling', id: '1544197150-b99a580bb7a8',
      t: 'Glass-Core Fiber Optics & Structured Cabling',
      d: 'Unlock lightning-fast internal speeds across offices and multi-story buildings with fusion-spliced optical fiber and Fluke-certified Cat6A cabling.',
      b: ['Single-mode & multi-mode optical fiber installation', 'Clean server rack dressing, patch panels & labeling', 'Fluke-certified bandwidth & signal integrity testing']
    },
    {
      tag: 'Physical Security', id: '1563986768609-322da13575f3',
      t: 'IP Surveillance & Biometric Access Control',
      d: 'Protect sensitive server rooms and corporate facilities 24/7 with crystal-clear IP CCTV surveillance, biometric door access, and live attendance systems.',
      b: ['High-definition IP CCTV & remote mobile monitoring', 'Biometric & smart-card door access integration', 'Real-time employee time & attendance reporting']
    },
    {
      tag: 'Unified Voice', id: '1516321318423-f06f85e504b3',
      t: 'Enterprise IP Telephony & Hosted PBX (VoIP)',
      d: 'Slash your monthly local and international call bills while upgrading to crystal-clear cloud PBX telephony, SIP trunking, and smart auto-attendants.',
      b: ['Cloud-hosted PBX & in-house IP-PBX systems', 'Low-cost SIP trunking for high-volume call centers', 'Executive IP desk phones & mobile softphone apps']
    }
  ].forEach(function(s) {
    var card = mk('div', 'srv-card'), iw = mk('div', 'srv-img-wrap'), im = mk('img'), bd = mk('div', 'srv-body'), tp = mk('div'), ul = mk('ul', 'srv-list');
    im.src = photo(s.id); iw.appendChild(im); iw.appendChild(mk('span', 'srv-pill editable', s.tag));
    tp.appendChild(mk('h3', 'editable', s.t)); tp.appendChild(mk('p', 'editable', s.d));
    s.b.forEach(function(pt) { ul.appendChild(mk('li', 'editable', pt)); }); tp.appendChild(ul);
    var btn = mk('button', 'srv-link', 'Request Technical Proposal →');
    btn.onclick = function() { qMsg.value = 'Service inquiry regarding: ' + s.t; window.SITE.go('contact'); };
    bd.appendChild(tp); bd.appendChild(btn); card.appendChild(iw); card.appendChild(bd); grid.appendChild(card);
  });
  sWrap.appendChild(grid); sSec.appendChild(sWrap); pages.services.appendChild(sSec);

  // ABOUT US PAGE
  var aSec = mk('section', 'sec-white'), aWrap = mk('div', 'wrap two-col');
  var ac1 = mk('div', 'card-box'), ac2 = mk('div', 'card-box');
  ac1.appendChild(mk('span', 'eyebrow editable', 'ABOUT BIT-EXPERT TECHNOLOGY'));
  var ah = mk('h2', 'editable', 'Certified Engineering for High-Performance Enterprises'); ah.style.cssText = 'font-size:30px;font-weight:900;color:#0077b6;margin-bottom:14px;';
  ac1.appendChild(ah);
  var ap1 = mk('p', 'editable', 'Bit-Expert Technology delivers dependable systems integration, Microsoft Cloud modernization, and cybersecurity engineering for ambitious organizations across Ghana.');
  ap1.style.marginBottom = '14px';
  var ap2 = mk('p', 'editable', 'Our certified network architects and field engineers combine global best practices with rapid local support to keep your infrastructure secure, fast, and resilient.');
  ac1.appendChild(ap1); ac1.appendChild(ap2);

  ac2.appendChild(mk('span', 'eyebrow editable', 'HOW WE DELIVER'));
  var ah2 = mk('h3', 'editable', '4-Stage Enterprise Execution Standard'); ah2.style.cssText = 'font-size:24px;font-weight:800;color:#0f172a;margin-bottom:14px;';
  ac2.appendChild(ah2);
  [
    ['01. Architecture & Site Audit', 'Detailed infrastructure diagnostics, capacity planning, and security reviews.'],
    ['02. Precision Implementation', 'Clean structured cabling, server virtualization, VoIP, and Microsoft Cloud rollout.'],
    ['03. Security Hardening & Testing', 'Penetration testing, firewall enforcement, and Fluke-certified validation.'],
    ['04. 24/7 Operations & Field Care', 'Continuous monitoring and rapid on-site engineering support across Accra and Ghana.']
  ].forEach(function(step) {
    var box = mk('div', ''); box.style.cssText = 'padding:12px 14px;background:#f0f9ff;border-left:4px solid #0077b6;border-radius:6px;margin-bottom:10px;';
    var st = mk('div', 'editable', step[0]); st.style.cssText = 'font-weight:800;color:#0077b6;font-size:14px;';
    var sd = mk('div', 'editable', step[1]); sd.style.cssText = 'color:#475569;font-size:13px;margin-top:2px;';
    box.appendChild(st); box.appendChild(sd); ac2.appendChild(box);
  });
  aWrap.appendChild(ac1); aWrap.appendChild(ac2); aSec.appendChild(aWrap); pages.about.appendChild(aSec);

  // CONTACT PAGE
  var cSec = mk('section', 'sec-gray'), cWrap = mk('div', 'wrap two-col');
  var cc1 = mk('div', 'card-box'), cc2 = mk('div', 'card-box');
  cc1.appendChild(mk('span', 'eyebrow editable', '24/7 CLIENT SUPPORT & INQUIRIES'));
  var ch = mk('h2', 'editable', 'Connect With Our Engineering Team'); ch.style.cssText = 'font-size:30px;font-weight:900;color:#0077b6;margin-bottom:14px;';
  cc1.appendChild(ch);
  cc1.appendChild(mk('p', 'editable', 'Reach out to schedule a site assessment, request a technical proposal, or log an urgent 24/7 field support request.')).style.marginBottom = '18px';
  cc1.appendChild(mk('p', 'editable', 'Office Location: Accra, Ghana')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Phone / WhatsApp: +233 XX XXX XXXX')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Email: info@bxtghana.com')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Support Hours: 24 Hours / 7 Days a Week')).style.cssText = 'font-weight:800;color:#0077b6;';

  var fh = mk('h3', 'editable', 'Send a Technical Inquiry'); fh.style.cssText = 'font-size:22px;font-weight:800;color:#0f172a;margin-bottom:14px;';
  var qName = mk('input', 'inp'); qName.placeholder = 'Full Name / Organization';
  var qEmail = mk('input', 'inp'); qEmail.placeholder = 'Work Email Address';
  qMsg.rows = 4; qMsg.placeholder = 'Tell us about your network, Microsoft Cloud, or security requirements...';
  var sb = mk('button', 'btn-sea', 'Submit Inquiry'); sb.style.width = '100%';
  sb.onclick = function() {
    if (!qName.value || !qMsg.value) { alert('Please enter your name and project details.'); return; }
    alert('Thank you, ' + qName.value + '! Our engineering team will respond shortly.');
    qName.value = ''; qEmail.value = ''; qMsg.value = '';
  };
  cc2.appendChild(fh); cc2.appendChild(qName); cc2.appendChild(qEmail); cc2.appendChild(qMsg); cc2.appendChild(sb);
  cWrap.appendChild(cc1); cWrap.appendChild(cc2); cSec.appendChild(cWrap); pages.contact.appendChild(cSec);

  var saved = JSON.parse(localStorage.getItem('bxt_custom_edits') || '{}');
  document.querySelectorAll('.editable').forEach(function(el, idx) {
    if (saved['ed-' + idx]) el.innerHTML = saved['ed-' + idx];
  });
})();
