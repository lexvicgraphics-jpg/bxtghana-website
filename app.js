(function() {
  var mk = window.SITE.mk, pages = window.SITE.pages, photo = window.SITE.photo;

  // OUR SERVICES PAGE (6 Detailed Illustrated Cards)
  var sSec = mk('section', 'sec-gray'), sWrap = mk('div', 'wrap');
  var sHead = mk('div', ''); sHead.style.textAlign = 'center';
  sHead.appendChild(mk('span', 'eyebrow editable', 'COMPREHENSIVE IT PORTFOLIO'));
  var sh2 = mk('h2', 'editable', 'Enterprise Technology & Managed Services'); sh2.style.cssText = 'font-size:36px;font-weight:800;color:#012169;margin-bottom:10px;';
  sHead.appendChild(sh2);
  var sp = mk('p', 'editable', 'Explore our end-to-end engineering, cloud modernization, and security capabilities designed for institutional performance.');
  sp.style.cssText = 'color:#4a5568;max-width:660px;margin:0 auto 12px;';
  sHead.appendChild(sp); sWrap.appendChild(sHead);

  var grid = mk('div', 'srv-grid'), qMsg = mk('textarea', 'inp');
  [
    {
      tag: 'Microsoft Cloud', id: '1451187580459-43490279c0fa',
      t: 'Microsoft Cloud & Hybrid Infrastructure',
      d: 'Modernize your workplace with secure Microsoft 365 productivity suites, Microsoft Azure cloud hosting, and automated off-site disaster recovery.',
      b: ['Enterprise Microsoft 365 & Teams migration', 'Azure virtual servers, storage & geo-backup', 'Zero-trust identity governance & cost optimization']
    },
    {
      tag: 'Core Networking', id: '1558494949-ef010cbdcc31',
      t: 'Enterprise LAN/WAN & Data Center Engineering',
      d: 'High-availability campus networks, core routing, SD-WAN branch connectivity, and virtualized server racks built for uninterrupted operations.',
      b: ['Multi-vendor routing & core switching (Cisco / Extreme)', 'VMware server virtualization & storage consolidation', '24/7 proactive monitoring & SLA maintenance']
    },
    {
      tag: 'Cybersecurity', id: '1550751827-4bd374c3f58b',
      t: 'Cybersecurity Audits & Penetration Testing',
      d: 'Identify and eliminate security gaps before they impact your business through comprehensive vulnerability testing, firewall hardening, and threat defense.',
      b: ['Static & dynamic application penetration testing', 'Next-generation firewall & endpoint protection', 'Executive risk remediation & security compliance']
    },
    {
      tag: 'Optical & Cabling', id: '1544197150-b99a580bb7a8',
      t: 'Fiber Optics & Certified Structured Cabling',
      d: 'Eliminate network bottlenecks with high-speed glass-core fiber optic backbones and neat, Fluke-certified Cat6A structured cabling installations.',
      b: ['Single-mode & multi-mode optical fiber splicing', 'Server rack dressing, patch panels & port labeling', 'Fluke-certified bandwidth & signal testing']
    },
    {
      tag: 'Physical Security', id: '1557597774-9d273605dfa9',
      t: 'IP Surveillance & Biometric Access Control',
      d: 'Protect critical server rooms, offices, and facilities with high-definition IP CCTV cameras, biometric door access, and real-time attendance terminals.',
      b: ['Enterprise IP video surveillance & central NVR', 'Biometric & smart-card access control systems', 'Automated workforce time & attendance dashboards']
    },
    {
      tag: 'Unified Voice', id: '1520333789090-1afc82db536a',
      t: 'Enterprise IP Telephony & Hosted PBX (VoIP)',
      d: 'Unify internal and external communications with modern IP phone systems and SIP trunking that dramatically reduce local and international call costs.',
      b: ['Cloud-hosted PBX & on-premise IP-PBX deployment', 'Low-cost SIP trunking for high-volume call centers', 'Executive desk phones, mobile apps & auto-attendants']
    }
  ].forEach(function(s) {
    var card = mk('div', 'srv-card'), iw = mk('div', 'srv-img-wrap'), im = mk('img'), bd = mk('div', 'srv-body'), tp = mk('div'), ul = mk('ul', 'srv-list');
    im.src = photo(s.id); iw.appendChild(im); iw.appendChild(mk('span', 'srv-pill editable', s.tag));
    tp.appendChild(mk('h3', 'editable', s.t)); tp.appendChild(mk('p', 'editable', s.d));
    s.b.forEach(function(pt) { ul.appendChild(mk('li', 'editable', pt)); }); tp.appendChild(ul);
    var btn = mk('button', 'srv-link', 'Request Service Proposal →');
    btn.onclick = function() { qMsg.value = 'Service inquiry regarding: ' + s.t; window.SITE.go('contact'); };
    bd.appendChild(tp); bd.appendChild(btn); card.appendChild(iw); card.appendChild(bd); grid.appendChild(card);
  });
  sWrap.appendChild(grid); sSec.appendChild(sWrap); pages.services.appendChild(sSec);

  // ABOUT US PAGE
  var aSec = mk('section', 'sec-white'), aWrap = mk('div', 'wrap two-col');
  var ac1 = mk('div', 'card-box'), ac2 = mk('div', 'card-box');
  ac1.appendChild(mk('span', 'eyebrow editable', 'ABOUT OUR COMPANY'));
  var ah = mk('h2', 'editable', 'Institutional-Grade IT Engineering'); ah.style.cssText = 'font-size:30px;font-weight:800;color:#012169;margin-bottom:14px;';
  ac1.appendChild(ah);
  var ap1 = mk('p', 'editable', 'Bit-Expert Technology delivers dependable systems integration, Microsoft Cloud modernization, and cybersecurity engineering for enterprises, financial institutions, and growing businesses.');
  ap1.style.marginBottom = '14px';
  var ap2 = mk('p', 'editable', 'Our certified network architects and field engineers combine global best practices with rapid local support to keep your infrastructure secure, fast, and resilient.');
  ac1.appendChild(ap1); ac1.appendChild(ap2);

  ac2.appendChild(mk('span', 'eyebrow editable', 'HOW WE WORK'));
  var ah2 = mk('h3', 'editable', '4-Stage Delivery Standard'); ah2.style.cssText = 'font-size:24px;font-weight:800;color:#012169;margin-bottom:14px;';
  ac2.appendChild(ah2);
  [
    ['01. Architecture & Site Assessment', 'Detailed infrastructure diagnostics, capacity planning, and security reviews.'],
    ['02. Precision Implementation', 'Clean structured cabling, server virtualization, VoIP, and Microsoft Cloud deployment.'],
    ['03. Security Hardening & Testing', 'Penetration testing, firewall policies, and Fluke-certified network validation.'],
    ['04. 24/7 Operations & Field Care', 'Continuous monitoring and rapid on-site engineering support across Accra and Ghana.']
  ].forEach(function(step) {
    var box = mk('div', ''); box.style.cssText = 'padding:12px 14px;background:#f5f6f8;border-left:4px solid #012169;border-radius:6px;margin-bottom:10px;';
    var st = mk('div', 'editable', step[0]); st.style.cssText = 'font-weight:800;color:#012169;font-size:14px;';
    var sd = mk('div', 'editable', step[1]); sd.style.cssText = 'color:#4a5568;font-size:13px;margin-top:2px;';
    box.appendChild(st); box.appendChild(sd); ac2.appendChild(box);
  });
  aWrap.appendChild(ac1); aWrap.appendChild(ac2); aSec.appendChild(aWrap); pages.about.appendChild(aSec);

  // CONTACT PAGE
  var cSec = mk('section', 'sec-gray'), cWrap = mk('div', 'wrap two-col');
  var cc1 = mk('div', 'card-box'), cc2 = mk('div', 'card-box');
  cc1.appendChild(mk('span', 'eyebrow editable', 'CLIENT SUPPORT & INQUIRIES'));
  var ch = mk('h2', 'editable', 'Connect With Our Engineering Team'); ch.style.cssText = 'font-size:30px;font-weight:800;color:#012169;margin-bottom:14px;';
  cc1.appendChild(ch);
  cc1.appendChild(mk('p', 'editable', 'Reach out to schedule a site assessment, request a technical proposal, or log an urgent 24/7 field support request.')).style.marginBottom = '18px';
  cc1.appendChild(mk('p', 'editable', 'Office Location: Accra, Ghana')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Phone / WhatsApp: +233 XX XXX XXXX')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Email: info@bxtghana.com')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Support Hours: 24 Hours / 7 Days a Week')).style.cssText = 'font-weight:800;color:#c41230;';

  var fh = mk('h3', 'editable', 'Send a Technical Inquiry'); fh.style.cssText = 'font-size:22px;font-weight:800;color:#012169;margin-bottom:14px;';
  var qName = mk('input', 'inp'); qName.placeholder = 'Full Name / Organization';
  var qEmail = mk('input', 'inp'); qEmail.placeholder = 'Work Email Address';
  qMsg.rows = 4; qMsg.placeholder = 'Tell us about your network, Microsoft Cloud, or security requirements...';
  var sb = mk('button', 'btn-navy', 'Submit Inquiry'); sb.style.width = '100%';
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
