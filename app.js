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
  var sh2 = mk('h2', 'editable', 'Scalable IT, Cloud & Security Architecture'); sh2.style.cssText = 'font-size:36px;font-weight:900;margin:8px 0 12px;';
  sHead.appendChild(sh2);
  sWrap.appendChild(sHead);

  var grid = mk('div', 'srv-grid'), qMsg = mk('textarea', 'inp');
  [
    { num: '01 / CLOUD', ic: 'cloud', t: 'Microsoft Cloud & Hybrid Infrastructure', d: 'Enterprise migration, Microsoft 365 deployment, Azure virtual infrastructure, and automated disaster recovery built for seamless hybrid work.', tags: ['Microsoft Azure', 'Microsoft 365', 'Hybrid Backup'] },
    { num: '02 / NETWORKING', ic: 'net', t: 'Enterprise LAN/WAN & Core Switching', d: 'High-throughput campus networks, core routing, SD-WAN connectivity, and redundant server architectures engineered for zero downtime.', tags: ['Cisco', 'Extreme Networks', 'VMware'] },
    { num: '03 / CYBERSECURITY', ic: 'sec', t: 'Offensive Security & Penetration Testing', d: 'Proactive vulnerability assessments, static/dynamic security audits, firewall hardening, and zero-trust perimeter defense.', tags: ['Pen-Testing', 'Zero-Trust', 'Firewall Hardening'] },
    { num: '04 / FIBER & CABLING', ic: 'fiber', t: 'Glass-Core Fiber Optics & Structured Cabling', d: 'High-density Cat6A cabling, fusion-spliced optical backbones, and Fluke-certified testing for maximum data center speed.', tags: ['Single-Mode Fiber', 'Cat6A', 'Fluke Certified'] },
    { num: '05 / PHYSICAL SECURITY', ic: 'sec', t: 'IP Surveillance & Biometric Access Control', d: 'Smart HD CCTV monitoring, biometric door access systems, and real-time workforce attendance terminals.', tags: ['IP CCTV', 'Biometrics', 'Access Control'] },
    { num: '06 / COMMUNICATIONS', ic: 'net', t: 'Enterprise VoIP & Hosted PBX Telephony', d: 'Cloud-hosted IP phone systems and SIP trunking that unify branch communications and slash call expenses.', tags: ['Hosted PBX', 'SIP Trunking', 'Unified Voice'] }
  ].forEach(function(s) {
    var card = mk('div', 'srv-card'), hd = mk('div', 'srv-head'), hl = mk('div'), ic = mk('div', 'srv-icon'), bd = mk('div', 'srv-body'), tp = mk('div'), tr = mk('div', 'tag-row');
    hl.appendChild(mk('small', 'editable', s.num)); hl.appendChild(mk('h3', 'editable', s.t));
    ic.innerHTML = icons[s.ic]; hd.appendChild(hl); hd.appendChild(ic);
    tp.appendChild(mk('p', 'editable', s.d));
    s.tags.forEach(function(tg) { tr.appendChild(mk('span', 'tag editable', tg)); }); tp.appendChild(tr);
    var btn = mk('button', 'srv-btn', 'Request Technical Scope →');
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
  ac1.appendChild(mk('p', 'editable', 'We are a dedicated team of certified network architects, cloud specialists, and security engineers delivering end-to-end IT infrastructure, rapid incident response, and long-term operational reliability.'));

  ac2.appendChild(mk('span', 'stat-lbl editable', 'OUR EXECUTION FRAMEWORK'));
  var ah2 = mk('h3', 'editable', '4-Stage Delivery Standard'); ah2.style.cssText = 'font-size:24px;font-weight:800;margin:10px 0 14px;';
  ac2.appendChild(ah2);
  ['01. Architecture & Site Audit', '02. Precision Hardware & Cloud Deployment', '03. Security Hardening & Compliance', '04. 24/7 Proactive NOC Support'].forEach(function(step) {
    var p = mk('p', 'editable', step); p.style.cssText = 'padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;font-weight:700;';
    ac2.appendChild(p);
  });
  aWrap.appendChild(ac1); aWrap.appendChild(ac2); aSec.appendChild(aWrap); pages.about.appendChild(aSec);

  // PAGE 4: CONTACT
  var cSec = mk('section', 'light-sec'), cWrap = mk('div', 'wrap two-col');
  var cc1 = mk('div', 'card-w'), cc2 = mk('div', 'card-w');
  cc1.appendChild(mk('span', 'stat-lbl editable', '24/7 ENGINEERING DESK'));
  var ch = mk('h2', 'editable', 'Start a Technical Conversation'); ch.style.cssText = 'font-size:30px;font-weight:900;margin:10px 0 14px;';
  cc1.appendChild(ch);
  cc1.appendChild(mk('p', 'editable', 'Location: Accra, Ghana')).style.marginBottom = '10px';
  cc1.appendChild(mk('p', 'editable', 'Phone / WhatsApp: +233 XX XXX XXXX')).style.marginBottom = '10px';
  cc1.appendChild(mk('p', 'editable', 'Email: info@bxtghana.com')).style.marginBottom = '10px';

  var fh = mk('h3', 'editable', 'Send Project Brief'); fh.style.cssText = 'font-size:22px;font-weight:800;margin-bottom:14px;';
  var qName = mk('input', 'inp'); qName.placeholder = 'Your Name / Company';
  var qEmail = mk('input', 'inp'); qEmail.placeholder = 'Work Email';
  qMsg.rows = 4; qMsg.placeholder = 'Tell us about your network, cloud, or security project...';
  var sb = mk('button', 'btn-glow', 'Submit Brief'); sb.style.width = '100%';
  sb.onclick = function() { if (!qName.value || !qMsg.value) { alert('Please enter your name and project details.'); return; } alert('Thank you, ' + qName.value + '! Our engineering team will reach out shortly.'); qName.value = ''; qEmail.value = ''; qMsg.value = ''; };
  cc2.appendChild(fh); cc2.appendChild(qName); cc2.appendChild(qEmail); cc2.appendChild(qMsg); cc2.appendChild(sb);
  cWrap.appendChild(cc1); cWrap.appendChild(cc2); cSec.appendChild(cWrap); pages.contact.appendChild(cSec);

  // Restore any saved front-end visual edits
  var saved = JSON.parse(localStorage.getItem('bxt_custom_edits') || '{}');
  document.querySelectorAll('.editable').forEach(function(el, idx) {
    if (saved['ed-' + idx]) el.innerHTML = saved['ed-' + idx];
  });
})();
