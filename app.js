(function() {
  var mk = window.BXT.mk, pages = window.BXT.pages;
  var sSec = mk('section', 'section'), sTop = mk('div'), fBar = mk('div', 'filter-row'), grid = mk('div', 'stl-grid');
  sTop.style.textAlign = 'center';
  sTop.appendChild(mk('span', 'eyebrow', 'STL & ENTERPRISE SYSTEMS ARCHITECTURE'));
  sTop.appendChild(mk('h2', 'sec-title', 'End-to-End Enterprise IT, Security & Microsoft Cloud'));
  sSec.appendChild(sTop); sSec.appendChild(fBar); sSec.appendChild(grid);

  var icons = {
    net: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="15" width="20" height="6" rx="1"/><path d="M6 6h.01M6 18h.01M12 9v6"/></svg>',
    cloud: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    sec: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    cctv: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/></svg>',
    fiber: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    voip: '<svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  var services = [
    { num: '01 / INFRASTRUCTURE', c: 'network', ic: 'net', t: 'Enterprise Network & Security Architecture', d: 'Mission-critical LAN/WAN routing, core switching, and data center architecture designed, deployed, and maintained for uninterrupted enterprise operations.', b: ['Multi-vendor design reviews & firewall hardening', 'Core switching, routing & server virtualization', '24/7 NOC troubleshooting & SLA maintenance'], tags: ['Cisco', 'Extreme', 'VMware', 'Dell / HP', 'Symantec'] },
    { num: '02 / MICROSOFT CLOUD', c: 'cloud', ic: 'cloud', t: 'Microsoft Cloud Solutions (Azure & Microsoft 365)', d: 'Seamless on- and off-premises enterprise collaboration powered by Microsoft 365 and Microsoft Azure—eliminating heavy hardware overhead with strict data governance.', b: ['Microsoft 365 & Teams tenant deployment & migration', 'Microsoft Azure virtual hosting & disaster recovery', 'Zero-trust encryption, identity & cost control'], tags: ['Microsoft Azure', 'Microsoft 365', 'Teams', 'Defender'] },
    { num: '03 / CYBER DEFENSE', c: 'security', ic: 'sec', t: 'Cybersecurity & Penetration Testing', d: 'Proactive offensive security combining automated scanning with static and dynamic code analysis to expose weak encryption, malicious code, and hidden backdoors.', b: ['Dynamic & static application security testing', 'Encryption strength & backdoor vulnerability audits', 'Executive remediation & perimeter hardening'], tags: ['IronPort', 'BlueCoat', 'Cyberoam', 'Pen-Testing'] },
    { num: '04 / PHYSICAL SECURITY', c: 'security', ic: 'cctv', t: 'Integrated Surveillance & Access Control', d: 'Protect sensitive server rooms and corporate facilities with high-definition IP video surveillance, biometric door access control, and intelligent intruder alarms.', b: ['Enterprise IP CCTV architecture & remote monitoring', 'Biometric & smart-card door access integration', '24/7 perimeter intruder detection & rapid response'], tags: ['IP CCTV', 'Biometric Access', 'Intruder Alarms'] },
    { num: '05 / OPTICAL BACKBONE', c: 'network', ic: 'fiber', t: 'Fiber Optics & High-Speed Backbone', d: 'Connect campuses and high-rise buildings at light speed with glass-core fiber optic cabling delivering maximum bandwidth and near-zero signal attenuation.', b: ['Single-mode & multi-mode glass-core fiber installation', 'Precision fusion splicing, termination & loss testing', 'Copper-to-fiber enterprise backbone upgrades'], tags: ['Single-Mode Fiber', 'Multi-Mode', 'Fluke Tested'] },
    { num: '06 / STRUCTURED CABLING', c: 'network', ic: 'net', t: 'Certified Structured Network Cabling', d: 'Eliminate network bottlenecks with neat, standards-compliant Cat6/Cat6A structured cabling and server cabinet dressing engineered for peak speed and reliability.', b: ['Rack dressing, patch panels & port labeling', 'Fluke-certified bandwidth & signal integrity testing', 'High-density office & data center cabling layouts'], tags: ['Cat6 / Cat6A', 'Patch Panels', 'Fluke Certified'] },
    { num: '07 / UNIFIED VOICE', c: 'cloud', ic: 'voip', t: 'IP Phone Systems (Hosted PBX & VoIP)', d: 'Modernize corporate voice communications with Hosted PBX, VoIP telephony, and SIP trunking—dramatically reducing local, long-distance, and international call bills.', b: ['In-house IP-PBX & cloud-hosted VoIP deployment', 'Low-cost SIP trunking for high call volumes', 'Enterprise desk phones, softphones & IVR menus'], tags: ['Hosted PBX', 'SIP Trunking', 'Enterprise VoIP'] },
    { num: '08 / WORKFORCE SYSTEMS', c: 'security', ic: 'sec', t: 'Real-Time Time & Attendance Management', d: 'Drive operational discipline and workforce efficiency with automated biometric attendance terminals and live analytics dashboards for instant management decisions.', b: ['Real-time clock-in/out tracking & shift reporting', 'Automated payroll-ready attendance exports', 'Seamless synchronization with facility access doors'], tags: ['Biometric Terminals', 'Live Dashboards', 'HR Sync'] }
  ];

  function draw(cat) {
    grid.innerHTML = '';
    services.filter(function(s) { return cat === 'all' || s.c === cat; }).forEach(function(s) {
      var card = mk('div', 'stl-card'), ban = mk('div', 'stl-banner'), bl = mk('div', 'stl-banner-left'), ib = mk('div', 'stl-icon-box'), body = mk('div', 'stl-body'), top = mk('div'), ul = mk('ul', 'srv-bullets'), tg = mk('div', 'stl-tags');
      bl.appendChild(mk('small', '', s.num)); bl.appendChild(mk('h4', '', s.t));
      ib.innerHTML = icons[s.ic]; ban.appendChild(bl); ban.appendChild(ib);
      top.appendChild(mk('p', '', s.d));
      s.b.forEach(function(pt) { ul.appendChild(mk('li', '', pt)); }); top.appendChild(ul);
      s.tags.forEach(function(t) { tg.appendChild(mk('span', 'stl-tag', t)); }); top.appendChild(tg);
      var cta = mk('div', 'srv-cta'); cta.appendChild(mk('span', '', 'Request Technical Proposal')); cta.appendChild(mk('span', '', '->'));
      body.appendChild(top); body.appendChild(cta); card.appendChild(ban); card.appendChild(body);
      card.onclick = function() { var bx = document.getElementById('q-msg'); if (bx) bx.value = 'Enterprise Inquiry (' + s.num + '): ' + s.t; window.BXT.go('contact'); };
      grid.appendChild(card);
    });
  }

  [{c:'all',l:'All Enterprise Solutions (08)'},{c:'network',l:'Infrastructure, Cabling & Fiber'},{c:'cloud',l:'Microsoft Cloud & VoIP'},{c:'security',l:'Cybersecurity, CCTV & Attendance'}].forEach(function(f, i) {
    var b = mk('button', i === 0 ? 'f-btn active' : 'f-btn', f.l);
    b.onclick = function() { fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); draw(f.c); };
    fBar.appendChild(b);
  });
  draw('all');
  pages.services.appendChild(sSec);
})();
