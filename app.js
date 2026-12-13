(function() {
  var mk = window.BXT.mk, pages = window.BXT.pages, photo = window.BXT.photo;
  var sSec = mk('section', 'section'), sTop = mk('div'), fBar = mk('div', 'filter-row'), grid = mk('div', 'srv-grid');
  sTop.style.textAlign = 'center';
  sTop.appendChild(mk('span', 'eyebrow', 'Together We Make It Perfect'));
  sTop.appendChild(mk('h2', 'sec-title', 'Our Enterprise Network, Security & IT Services'));
  sSec.appendChild(sTop); sSec.appendChild(fBar); sSec.appendChild(grid);

  var services = [
    { t: 'Enterprise Network & Security Architecture', c: 'network', tag: 'Core Infrastructure', id: '1558494949-ef010cbdcc31', d: 'Future-proof your enterprise backbone with end-to-end network design, security reviews, configuration, and 24/7 maintenance across Cisco, Extreme, VMware, Dell, HP, and Symantec.', b: ['Multi-vendor routing, switching & firewall hardening', 'Architecture design reviews & performance optimization', '24/7 proactive troubleshooting & preventive maintenance'] },
    { t: 'Microsoft Cloud Solutions (Azure & Microsoft 365)', c: 'cloud', tag: 'Microsoft Cloud', id: '1451187580459-43490279c0fa', d: 'Empower seamless on- and off-premises collaboration without heavy hardware overhead using Microsoft 365, Microsoft Azure, and hybrid cloud infrastructure built for strict data privacy.', b: ['Microsoft 365 & Teams enterprise deployment & migration', 'Microsoft Azure cloud hosting, scalability & disaster recovery', 'Zero-trust data encryption, governance & cost reduction'] },
    { t: 'Cybersecurity & Penetration Testing', c: 'security', tag: 'Offensive Security', id: '1550751827-4bd374c3f58b', d: 'Expose critical vulnerabilities before attackers do. We combine automated scanning with deep static and dynamic code analysis to uncover weak encryption, malicious code, and hidden backdoors.', b: ['Dynamic & static application security testing', 'Encryption strength & hard-coded backdoor audits', 'Actionable executive remediation & hardening roadmap'] },
    { t: 'Integrated Surveillance & Access Control', c: 'security', tag: 'Physical Security', id: '1557597774-9d273605dfa9', d: 'Safeguard sensitive facilities and information assets with precision-engineered IP video surveillance, smart access control, and intelligent intruder alarm ecosystems.', b: ['High-definition IP CCTV design & remote monitoring', 'Biometric & smart-card door access control systems', '24/7 perimeter intruder detection & rapid response'] },
    { t: 'Fiber Optics & High-Speed Backbone', c: 'network', tag: 'Optical Connectivity', id: '1563986768609-322da13575f3', d: 'Eliminate signal attenuation across campuses and high-rise buildings with ultra-fast glass-core fiber optic cabling delivering maximum bandwidth and minimal signal loss.', b: ['Single-mode & multi-mode glass-core fiber installation', 'Precision splicing, termination & optical loss testing', 'Expert copper-to-fiber upgrade advisory'] },
    { t: 'Structured Network Cabling', c: 'network', tag: 'Physical Layer', id: '1544197150-b99a580bb7a8', d: 'Do not let faulty cabling bottleneck your business. We deploy neat, standards-compliant Cat6/Cat6A structured cabling engineered for peak speed and long-term reliability.', b: ['Rack dressing, patch panel termination & labeling', 'Fluke-certified bandwidth & signal integrity verification', 'Scalable cabling layouts tailored to your floor plan'] },
    { t: 'IP Phone Systems (Hosted PBX & VoIP)', c: 'cloud', tag: 'Unified Voice', id: '1520333789090-1afc82db536a', d: 'Replace costly legacy phone closets with modern Hosted PBX, VoIP telephony, and SIP trunking—slashing local, long-distance, and international call bills for offices of any size.', b: ['In-house IP-PBX & cloud-hosted VoIP deployment', 'Low-cost SIP trunking for heavy outbound call volume', 'Crystal-clear desk phones, softphones & auto-attendants'] },
    { t: 'Real-Time Time & Attendance Systems', c: 'security', tag: 'Workforce Automation', id: '1518770660439-4636190af475', d: 'Drive workplace accountability and operational efficiency with automated biometric and smart-terminal attendance software delivering live dashboards for instant management decisions.', b: ['Real-time clock-in/out tracking & shift analytics', 'Instant payroll-ready attendance reporting', 'Seamless integration with facility access control'] }
  ];

  function drawSrv(cat) {
    grid.innerHTML = '';
    services.filter(function(s) { return cat === 'all' || s.c === cat; }).forEach(function(s) {
      var card = mk('div', 'srv-card'), ib = mk('div', 'srv-img-box'), im = mk('img'), bd = mk('div', 'srv-body'), tp = mk('div'), ul = mk('ul', 'srv-bullets');
      im.src = photo(s.id); im.alt = s.t; ib.appendChild(im); ib.appendChild(mk('span', 'srv-badge', s.tag));
      tp.appendChild(mk('h4', '', s.t)); tp.appendChild(mk('p', '', s.d));
      s.b.forEach(function(pt) { ul.appendChild(mk('li', '', pt)); }); tp.appendChild(ul);
      var cta = mk('div', 'srv-cta'); cta.appendChild(mk('span', '', 'Request Technical Proposal')); cta.appendChild(mk('span', '', '->'));
      bd.appendChild(tp); bd.appendChild(cta); card.appendChild(ib); card.appendChild(bd);
      card.onclick = function() { var bx = document.getElementById('q-msg'); if (bx) bx.value = 'Requesting technical proposal for: ' + s.t; window.BXT.go('contact'); };
      grid.appendChild(card);
    });
  }

  [{c:'all',l:'All Enterprise Solutions'},{c:'network',l:'Network, Cabling & Fiber'},{c:'cloud',l:'Microsoft Cloud & VoIP'},{c:'security',l:'Cybersecurity, CCTV & Attendance'}].forEach(function(f, i) {
    var b = mk('button', i === 0 ? 'f-btn active' : 'f-btn', f.l);
    b.onclick = function() { fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); }); b.classList.add('active'); drawSrv(f.c); };
    fBar.appendChild(b);
  });

  drawSrv('all');
  pages.services.appendChild(sSec);
})();
