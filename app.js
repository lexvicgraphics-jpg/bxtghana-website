(function() {
  var mk = window.SITE.mk, pages = window.SITE.pages;

  var icons = {
    cloud: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    net: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="15" width="20" height="6" rx="1"/><path d="M6 6h.01M6 18h.01M12 9v6"/></svg>',
    sec: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    fiber: '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
  };

  // PAGE 2: IT SOLUTIONS
  var sSec = mk('section', 'light-sec'), sWrap = mk('div', 'wrap');
  var sHead = mk('div', ''); sHead.style.textAlign = 'center';
  sHead.appendChild(mk('span', 'stat-lbl editable', 'ENTERPRISE CAPABILITIES'));
  var sh2 = mk('h2', 'editable', 'Scalable IT, Microsoft Cloud & Cyber Architecture'); sh2.style.cssText = 'font-size:36px;font-weight:900;margin:8px 0 12px;';
  sHead.appendChild(sh2);
  var sp = mk('p', 'editable', 'End-to-end engineering, cloud modernization, and zero-trust security built for high-growth organizations across Ghana.');
  sp.style.cssText = 'color:#64748b;max-width:640px;margin:0 auto 12px;';
  sHead.appendChild(sp);
  sWrap.appendChild(sHead);

  var grid = mk('div', 'srv-grid'), qMsg = mk('textarea', 'inp');
  [
    { num: '01 / MICROSOFT CLOUD', ic: 'cloud', t: 'Microsoft Cloud & Hybrid Infrastructure', d: 'Seamless enterprise migration, Microsoft 365 tenant deployment, Azure virtual servers, and automated disaster recovery for resilient hybrid work.', tags: ['Microsoft Azure', 'Microsoft 365', 'Disaster Recovery'] },
    { num: '02 / CORE NETWORKING', ic: 'net', t: 'Enterprise LAN/WAN & Core Switching', d: 'High-throughput campus networks, core routing, SD-WAN branch connectivity, and virtualized server racks engineered for 99.99% uptime.', tags: ['Cisco', 'Extreme Networks', 'VMware'] },
    { num: '03 / CYBERSECURITY', ic: 'sec', t: 'Offensive Security & Penetration Testing', d: 'Proactive vulnerability assessments, static/dynamic code audits, firewall hardening, and zero-trust defense to stop threats before impact.', tags: ['Pen-Testing', 'Zero-Trust', 'Firewall Hardening'] },
    { num: '04 / OPTICAL BACKBONE', ic: 'fiber', t: 'Glass-Core Fiber Optics & Structured Cabling', d: 'High-density Cat6A cabling, precision fusion-spliced fiber backbones, and Fluke-certified testing for maximum data center speed.', tags: ['Single-Mode Fiber', 'Cat6A Cabling', 'Fluke Certified'] },
    { num: '05 / PHYSICAL SECURITY', ic: 'sec', t: 'IP Surveillance & Biometric Access Control', d: 'Enterprise HD CCTV monitoring, smart biometric door access systems, and real-time workforce attendance terminals.', tags: ['IP CCTV', 'Biometrics', 'Access Control'] },
    { num: '06 / UNIFIED VOICE', ic: 'net', t: 'Enterprise VoIP & Hosted PBX Telephony', d: 'Modern cloud-hosted IP phone systems and SIP trunking that unify branch communications and cut local and international call bills.', tags: ['Hosted PBX', 'SIP Trunking', 'Unified Voice'] }
  ].forEach(function(s) {
    var card = mk('div', 'srv-card'), hd = mk('div', 'srv-head'), hl = mk('div'), ic = mk('div', 'srv-icon'), bd = mk('div', 'srv-body'), tp = mk('div'), tr = mk('div', 'tag-row');
    hl.appendChild(mk('small', 'editable', s.num)); hl.appendChild(mk('h3', 'editable', s.t));
    ic.innerHTML = icons[s.ic]; hd.appendChild(hl); hd.appendChild(ic);
    tp.appendChild(mk('p', 'editable', s.d));
    s.tags.forEach(function(tg) { tr.appendChild(mk('span', 'tag editable', tg)); }); tp.appendChild(tr);
    var btn = mk('button', 'srv-btn', 'Request Technical Scope ->');
    btn.onclick = function() { qMsg.value = 'Inquiry about: ' + s.t; window.SITE.go('contact'); };
    bd.appendChild(tp); bd.appendChild(btn); card.appendChild(hd); card.appendChild(bd); grid.appendChild(card);
  });
  sWrap.appendChild(grid); sSec.appendChild(sWrap); pages.services.appendChild(sSec);

  // PAGE 3: ABOUT
  var aSec = mk('section', 'light-sec'), aWrap = mk('div', 'wrap two-col');
  var ac1 = mk('div', 'card-w'), ac2 = mk('div', 'card-w');
  ac1.appendChild(mk('span', 'stat-lbl editable', 'WHO WE ARE'));
  var ah = mk('h2', 'editable', 'Engineering Excellence for Modern Enterprises'); ah.style.cssText = 'font-size:30px;font-weight:900;margin:10px 0 14px;';
  ac1.appendChild(ah);
  var ap1 = mk('p', 'editable', 'Bit-Expert Technology is a premier systems integration, cloud engineering, and cybersecurity firm based in Accra, Ghana. Our certified network architects and security specialists partner with forward-thinking organizations to build resilient digital foundations.');
  ap1.style.marginBottom = '14px';
  var ap2 = mk('p', 'editable', 'From high-speed fiber optic backbones and Microsoft Cloud deployments to 24/7 NOC monitoring and rapid field response, we deliver precision engineering that keeps your business moving without interruption.');
  ac1.appendChild(ap1); ac1.appendChild(ap2);

  ac2.appendChild(mk('span', 'stat-lbl editable', 'OUR EXECUTION FRAMEWORK'));
  var ah2 = mk('h3', 'editable', '4-Stage Delivery Standard'); ah2.style.cssText = 'font-size:24px;font-weight:800;margin:10px 0 14px;';
  ac2.appendChild(ah2);
  [
    ['01. Architecture & Site Audit', 'Comprehensive network topology reviews, capacity planning, and security assessments.'],
    ['02. Precision Deployment', 'Clean structured cabling, server virtualization, VoIP PBX, and Microsoft Cloud rollout.'],
    ['03. Security Hardening', 'Penetration testing, firewall enforcement, and physical access compliance.'],
    ['04. 24/7 Proactive NOC Support', 'Round-the-clock monitoring and rapid on-site field engineering across Accra and beyond.']
  ].forEach(function(step) {
    var box = mk('div', ''); box.style.cssText = 'padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:10px;';
    var st = mk('div', 'editable', step[0]); st.style.cssText = 'font-weight:800;color:#0f172a;font-size:14px;';
    var sd = mk('div', 'editable', step[1]); sd.style.cssText = 'color:#475569;font-size:13px;margin-top:2px;';
    box.appendChild(st); box.appendChild(sd); ac2.appendChild(box);
  });
  aWrap.appendChild(ac1); aWrap.appendChild(ac2); aSec.appendChild(aWrap); pages.about.appendChild(aSec);

  // PAGE 4: CONTACT
  var cSec = mk('section', 'light-sec'), cWrap = mk('div', 'wrap two-col');
  var cc1 = mk('div', 'card-w'), cc2 = mk('div', 'card-w');
  cc1.appendChild(mk('span', 'stat-lbl editable', '24/7 ENGINEERING DESK'));
  var ch = mk('h2', 'editable', 'Start a Technical Conversation'); ch.style.cssText = 'font-size:30px;font-weight:900;margin:10px 0 14px;';
  cc1.appendChild(ch);
  cc1.appendChild(mk('p', 'editable', 'Need a network upgrade, Microsoft Cloud migration, security audit, or rapid field support? Our engineering desk is standing by 24/7.')).style.marginBottom = '18px';
  cc1.appendChild(mk('p', 'editable', 'Location: Accra, Ghana')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Phone / WhatsApp: +233 XX XXX XXXX')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Email: info@bxtghana.com')).style.cssText = 'font-weight:700;margin-bottom:10px;';
  cc1.appendChild(mk('p', 'editable', 'Support Hours: 24 Hours / 7 Days a Week')).style.cssText = 'font-weight:700;color:#1d4ed8;';

  var fh = mk('h3', 'editable', 'Send Project Brief'); fh.style.cssText = 'font-size:22px;font-weight:800;margin-bottom:14px;';
  var qName = mk('input', 'inp'); qName.placeholder = 'Your Name / Company';
  var qEmail = mk('input', 'inp'); qEmail.placeholder = 'Work Email';
  qMsg.rows = 4; qMsg.placeholder = 'Tell us about your network, cloud, or security project...';
  var sb = mk('button', 'btn-glow', 'Submit Brief'); sb.style.width = '100%';
  sb.onclick = function() {
    if (!qName.value || !qMsg.value) { alert('Please enter your name and project details.'); return; }
    alert('Thank you, ' + qName.value + '! Our engineering team will reach out shortly.');
    qName.value = ''; qEmail.value = ''; qMsg.value = '';
  };
  cc2.appendChild(fh); cc2.appendChild(qName); cc2.appendChild(qEmail); cc2.appendChild(qMsg); cc2.appendChild(sb);
  cWrap.appendChild(cc1); cWrap.appendChild(cc2); cSec.appendChild(cWrap); pages.contact.appendChild(cSec);

  var saved = JSON.parse(localStorage.getItem('bxt_custom_edits') || '{}');
  document.querySelectorAll('.editable').forEach(function(el, idx) {
    if (saved['ed-' + idx]) el.innerHTML = saved['ed-' + idx];
  });
})();
