(function() {
  var mk = window.SITE.mk, pages = window.SITE.pages;

  var icons = {
    cloud: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    net: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="15" width="20" height="6" rx="1"/><path d="M6 6h.01M6 18h.01M12 9v6"/></svg>',
    sec: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    fiber: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
  };

  // SOLUTIONS PAGE (International Enterprise Copy)
  var sSec = mk('section', 'light-sec'), sWrap = mk('div', 'wrap');
  var sHead = mk('div', ''); sHead.style.textAlign = 'center';
  sHead.appendChild(mk('span', 'stat-lbl editable', 'ENTERPRISE TECHNOLOGY PORTFOLIO'));
  var sh2 = mk('h2', 'editable', 'Cloud, Network & Cyber Resilience Solutions'); sh2.style.cssText = 'font-size:36px;font-weight:900;margin:8px 0 12px;';
  sHead.appendChild(sh2);
  var sp = mk('p', 'editable', 'Architected for mission-critical reliability, regulatory compliance, and seamless enterprise scale.');
  sp.style.cssText = 'color:#52525b;max-width:640px;margin:0 auto 12px;';
  sHead.appendChild(sp);
  sWrap.appendChild(sHead);

  var grid = mk('div', 'srv-grid'), qMsg = mk('textarea', 'inp');
  [
    { num: '01 // CLOUD ENGINEERING', ic: 'cloud', t: 'Microsoft Cloud & Hybrid Infrastructure', d: 'End-to-end cloud modernization across Microsoft Azure and Microsoft 365—featuring automated geo-redundant backup, zero-trust identity, and hybrid workload orchestration.', tags: ['Microsoft Azure', 'Microsoft 365', 'Disaster Recovery'] },
    { num: '02 // CORE NETWORKING', ic: 'net', t: 'Software-Defined Enterprise Networks (SD-WAN)', d: 'High-availability campus switching, multi-site SD-WAN routing, and virtualized compute clusters engineered for sub-millisecond latency and 99.99% uptime.', tags: ['Cisco Enterprise', 'SD-WAN', 'VMware Virtualization'] },
    { num: '03 // CYBER DEFENSE', ic: 'sec', t: 'Zero-Trust Security & Penetration Testing', d: 'Continuous vulnerability discovery, red-team penetration testing, next-gen firewall hardening, and endpoint threat containment to neutralize cyber risks.', tags: ['Pen-Testing', 'Zero-Trust Fabric', 'Threat Defense'] },
    { num: '04 // DATA CENTER & OPTICAL', ic: 'fiber', t: 'High-Density Fiber & Data Center Infrastructure', d: 'Precision fusion-spliced optical backbones, structured Cat6A containment, and Fluke-certified physical layer engineering for modern server rooms.', tags: ['Single-Mode Fiber', 'Data Center Racks', 'Fluke Certified'] },
    { num: '05 // SMART FACILITIES', ic: 'sec', t: 'Intelligent Surveillance & Biometric Access', d: 'AI-ready IP video analytics, multi-factor biometric door access control, and automated workforce time-intelligence systems.', tags: ['IP Video Analytics', 'Biometric Access', 'Smart Facilities'] },
    { num: '06 // UNIFIED COMMUNICATIONS', ic: 'net', t: 'Cloud Telephony, Hosted PBX & SIP Trunking', d: 'Global enterprise voice platforms, cloud-hosted PBX, and encrypted SIP trunking uniting distributed teams across every device.', tags: ['Cloud PBX', 'SIP Trunking', 'Unified Voice'] }
  ].forEach(function(s) {
    var card = mk('div', 'srv-card'), hd = mk('div', 'srv-head'), hl = mk('div'), ic = mk('div', 'srv-icon'), bd = mk('div', 'srv-body'), tp = mk('div'), tr = mk('div', 'tag-row');
    hl.appendChild(mk('small', 'editable', s.num)); hl.appendChild(mk('h3', 'editable', s.t));
    ic.innerHTML = icons[s.ic]; hd.appendChild(hl); hd.appendChild(ic);
    tp.appendChild(mk('p', 'editable', s.d));
    s.tags.forEach(function(tg) { tr.appendChild(mk('span', 'tag editable', tg)); }); tp.appendChild(tr);
    var btn = mk('button', 'srv-btn', 'Request Architecture Brief ->');
    btn.onclick = function() { qMsg.value = 'Architecture briefing request: ' + s.t; window.SITE.go('contact'); };
    bd.appendChild(tp); bd.appendChild(btn); card.appendChild(hd); card.appendChild(bd); grid.appendChild(card);
  });
  sWrap.appendChild(grid); sSec.appendChild(sWrap); pages.services.appendChild(sSec);

  // ABOUT PAGE
  var aSec = mk('section', 'light-sec'), aWrap = mk('div', 'wrap two-col');
  var ac1 = mk('div', 'card-w'), ac2 = mk('div', 'card-w');
  ac1.appendChild(mk('span', 'stat-lbl editable', 'CORPORATE PROFILE'));
  var ah = mk('h2', 'editable', 'Global-Standard Systems Engineering'); ah.style.cssText = 'font-size:30px;font-weight:900;margin:10px 0 14px;';
  ac1.appendChild(ah);
  var ap1 = mk('p', 'editable', 'We are a specialized technology engineering and cybersecurity consultancy focused on building resilient digital infrastructure for data-driven organizations.');
  ap1.style.marginBottom = '14px';
  var ap2 = mk('p', 'editable', 'Combining certified cloud architects, offensive security engineers, and 24/7 network operations specialists, we turn complex infrastructure challenges into dependable competitive advantages.');
  ac1.appendChild(ap1); ac1.appendChild(ap2);

  ac2.appendChild(mk('span', 'stat-lbl editable', 'DELIVERY METHODOLOGY'));
  var ah2 = mk('h3', 'editable', 'Enterprise Execution Lifecycle'); ah2.style.cssText = 'font-size:24px;font-weight:800;margin:10px 0 14px;';
  ac2.appendChild(ah2);
  [
    ['01. Discovery & Threat Modeling', 'Deep-dive infrastructure diagnostics, capacity forecasting, and risk assessments.'],
    ['02. Reference Architecture Design', 'Blueprint engineering aligned with international ISO and zero-trust standards.'],
    ['03. Agile Deployment & Hardening', 'Zero-disruption rollout of cloud, optical, and network security controls.'],
    ['04. Continuous 24/7 NOC Governance', 'Proactive telemetry monitoring and sub-15 minute engineering escalation.']
  ].forEach(function(step) {
    var box = mk('div', ''); box.style.cssText = 'padding:12px 14px;background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;margin-bottom:10px;';
    var st = mk('div', 'editable', step[0]); st.style.cssText = 'font-weight:800;color:#09090b;font-size:14px;';
    var sd = mk('div', 'editable', step[1]); sd.style.cssText = 'color:#52525b;font-size:13px;margin-top:2px;';
    box.appendChild(st); box.appendChild(sd); ac2.appendChild(box);
  });
  aWrap.appendChild(ac1); aWrap.appendChild(ac2); aSec.appendChild(aWrap); pages.about.appendChild(aSec);

  // CONTACT PAGE
  var cSec = mk('section', 'light-sec'), cWrap = mk('div', 'wrap two-col');
  var cc1 = mk('div', 'card-w'), cc2 = mk('div', 'card-w');
  cc1.appendChild(mk('span', 'stat-lbl editable', '24/7 GLOBAL OPERATIONS DESK'));
  var ch = mk('h2', 'editable', 'Initiate an Architecture Briefing'); ch.style.cssText = 'font-size:30px;font-weight:900;margin:10px 0 14px;';
  cc1.appendChild(ch);
  cc1.appendChild(mk('p', 'editable', 'Connect directly with our principal solutions architects to scope your cloud migration, network overhaul, or security audit.')).style.marginBottom = '18px';
  cc1.appendChild(mk('p', 'editable', 'Headquarters: Accra, Ghana')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Direct Line: +233 XX XXX XXXX')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Enterprise Desk: info@bxtghana.com')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'SLA Coverage: 24/7/365 Active Response')).style.cssText = 'font-weight:800;color:#059669;';

  var fh = mk('h3', 'editable', 'Submit Technical Brief'); fh.style.cssText = 'font-size:22px;font-weight:800;margin-bottom:14px;';
  var qName = mk('input', 'inp'); qName.placeholder = 'Full Name / Organization';
  var qEmail = mk('input', 'inp'); qEmail.placeholder = 'Corporate Email';
  qMsg.rows = 4; qMsg.placeholder = 'Outline your cloud, network, or cybersecurity objectives...';
  var sb = mk('button', 'btn-emerald', 'Dispatch Brief'); sb.style.width = '100%';
  sb.onclick = function() {
    if (!qName.value || !qMsg.value) { alert('Please enter your name and project details.'); return; }
    alert('Thank you, ' + qName.value + '! A principal solutions architect will respond shortly.');
    qName.value = ''; qEmail.value = ''; qMsg.value = '';
  };
  cc2.appendChild(fh); cc2.appendChild(qName); cc2.appendChild(qEmail); cc2.appendChild(qMsg); cc2.appendChild(sb);
  cWrap.appendChild(cc1); cWrap.appendChild(cc2); cSec.appendChild(cWrap); pages.contact.appendChild(cSec);

  var saved = JSON.parse(localStorage.getItem('bxt_custom_edits') || '{}');
  document.querySelectorAll('.editable').forEach(function(el, idx) {
    if (saved['ed-' + idx]) el.innerHTML = saved['ed-' + idx];
  });
})();
