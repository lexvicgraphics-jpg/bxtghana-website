(function() {
  var mk = window.BXT.mk, pages = window.BXT.pages, photo = window.BXT.photo;
  var sSec = mk('section', 'section'), sTop = mk('div'), fBar = mk('div', 'filter-row'), stageWrap = mk('div', 'ent-showcase');
  sTop.style.textAlign = 'center';
  sTop.appendChild(mk('span', 'eyebrow', 'ENTERPRISE SOLUTIONS ARCHITECTURE'));
  sTop.appendChild(mk('h2', 'sec-title', 'End-to-End IT, Security & Microsoft Cloud Stack'));
  sSec.appendChild(sTop); sSec.appendChild(fBar); sSec.appendChild(stageWrap);

  var services = [
    {
      num: '01', c: 'network', tag: '01 / 08 — Enterprise Infrastructure',
      t: 'Enterprise Network & Security Architecture',
      id: '1558494949-ef010cbdcc31',
      d: 'Mission-critical LAN/WAN and data center infrastructure designed, built, and monitored for zero-downtime operations across Cisco, Extreme, VMware, Dell, HP, and Symantec.',
      b: ['Multi-vendor core routing, switching & firewall design', 'Comprehensive network & security architecture reviews', '24/7 NOC troubleshooting & preventive SLA maintenance'],
      stack: ['Cisco', 'Extreme Networks', 'VMware', 'Dell / HP', 'Symantec']
    },
    {
      num: '02', c: 'cloud', tag: '02 / 08 — Microsoft Cloud',
      t: 'Microsoft Cloud Solutions (Azure & Microsoft 365)',
      id: '1451187580459-43490279c0fa',
      d: 'Blend on-premises reliability with the agility of Microsoft Cloud—enabling secure hybrid collaboration, automated disaster recovery, and strict data governance without heavy hardware costs.',
      b: ['Microsoft 365 & Teams enterprise tenant deployment', 'Microsoft Azure virtual servers, backup & disaster recovery', 'Zero-trust identity, encryption & compliance management'],
      stack: ['Microsoft Azure', 'Microsoft 365', 'Exchange Online', 'Defender Cloud']
    },
    {
      num: '03', c: 'security', tag: '03 / 08 — Offensive Cybersecurity',
      t: 'Cybersecurity & Penetration Testing',
      id: '1526374965328-7f61d4dc18c5',
      d: 'Protected before an incident happens. Our security engineers combine automated scanning with deep static and dynamic code analysis to eliminate vulnerabilities, weak encryption, and backdoors.',
      b: ['Dynamic & static application vulnerability testing', 'Encryption strength & hard-coded backdoor audits', 'Executive risk remediation & firewall hardening'],
      stack: ['IronPort', 'BlueCoat', 'Cyberoam', 'Symantec Security']
    },
    {
      num: '04', c: 'security', tag: '04 / 08 — Physical & Facility Security',
      t: 'Integrated Surveillance & Biometric Access Control',
      id: '1557597774-9d273605dfa9',
      d: 'Safeguard sensitive server rooms, corporate offices, and industrial facilities with high-definition IP video surveillance, biometric door access control, and intelligent intruder alarms.',
      b: ['Enterprise IP CCTV architecture & central monitoring', 'Biometric & smart-card access control integration', '24/7 perimeter intruder alarms & rapid field response'],
      stack: ['IP Surveillance', 'Biometric Access', 'Intruder Detection', 'NVR Storage']
    },
    {
      num: '05', c: 'network', tag: '05 / 08 — Optical Backbone',
      t: 'Fiber Optics & High-Speed Backbone Connectivity',
      id: '1563986768609-322da13575f3',
      d: 'Connect every campus, branch, and high-rise floor at light speed with glass-core fiber optic cabling engineered for ultra-high bandwidth and near-zero signal attenuation.',
      b: ['Single-mode & multi-mode glass-core fiber deployment', 'Precision fusion splicing, termination & OTDR testing', 'Copper-to-fiber enterprise backbone upgrades'],
      stack: ['Single-Mode Fiber', 'Multi-Mode Optical', 'Fluke Certified', 'SFP+ Uplinks']
    },
    {
      num: '06', c: 'network', tag: '06 / 08 — Structured Cabling',
      t: 'Certified Structured Network Cabling',
      id: '1544197150-b99a580bb7a8',
      d: 'Eliminate network bottlenecks and physical-layer faults with neat, standards-compliant Cat6/Cat6A structured cabling and server rack dressing built for long-term scalability.',
      b: ['Data cabinet dressing, patch panels & port labeling', 'Fluke-certified bandwidth & signal integrity certification', 'High-density office & data center cabling layouts'],
      stack: ['Cat6 / Cat6A', 'Patch Management', 'Fluke Networks', 'TIA/EIA Standards']
    },
    {
      num: '07', c: 'cloud', tag: '07 / 08 — Enterprise Communications',
      t: 'IP Phone Systems (Hosted PBX & VoIP)',
      id: '1520333789090-1afc82db536a',
      d: 'Modernize corporate voice communications with Hosted PBX, VoIP telephony, and SIP trunking—eliminating legacy phone closets and dramatically cutting local and international call bills.',
      b: ['In-house IP-PBX & cloud-hosted VoIP deployment', 'Low-cost SIP trunking for high-volume call centers', 'Executive desk phones, mobile softphones & IVR menus'],
      stack: ['Hosted PBX', 'SIP Trunking', 'Enterprise VoIP', 'Unified Voice']
    },
    {
      num: '08', c: 'security', tag: '08 / 08 — Workforce Intelligence',
      t: 'Real-Time Time & Attendance Management',
      id: '1518770660439-4636190af475',
      d: 'Boost operational discipline and workforce productivity with automated biometric attendance terminals and live management software for instant, accurate decision-making.',
      b: ['Real-time clock-in/out tracking & shift analytics', 'Automated payroll-ready attendance exports', 'Seamless synchronization with facility access doors'],
      stack: ['Biometric Terminals', 'Live Analytics', 'HR Integration', 'Access Sync']
    }
  ];

  var rail = mk('div', 'ent-rail'), stage = mk('div', 'ent-stage');
  stageWrap.appendChild(rail); stageWrap.appendChild(stage);

  function showService(s, activeBtn) {
    rail.querySelectorAll('.ent-rail-item').forEach(function(x) { x.classList.remove('active'); });
    if (activeBtn) activeBtn.classList.add('active');
    stage.innerHTML = '';

    var vis = mk('div', 'ent-stage-visual'), im = mk('img'), ov = mk('div', 'ent-stage-overlay');
    im.src = photo(s.id); im.alt = s.t;
    ov.appendChild(mk('div', 'ent-counter', s.tag));
    ov.appendChild(mk('h3', '', s.t));
    vis.appendChild(im); vis.appendChild(ov);

    var body = mk('div', 'ent-stage-body');
    body.appendChild(mk('p', 'ent-lead', s.d));

    var sg = mk('div', 'ent-spec-grid'), b1 = mk('div', 'ent-spec-box'), b2 = mk('div', 'ent-spec-box');
    b1.appendChild(mk('h5', '', 'Key Enterprise Deliverables'));
    var ul = mk('ul', 'srv-bullets');
    s.b.forEach(function(pt) { ul.appendChild(mk('li', '', pt)); });
    b1.appendChild(ul);

    b2.appendChild(mk('h5', '', 'Certified Technology Stack'));
    var tags = mk('div', ''); tags.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
    s.stack.forEach(function(st) {
      var pill = mk('span', '', st);
      pill.style.cssText = 'background:#ffffff;border:1px solid #cbd5e1;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:800;color:#0f172a;';
      tags.appendChild(pill);
    });
    b2.appendChild(tags);
    sg.appendChild(b1); sg.appendChild(b2); body.appendChild(sg);

    var bar = mk('div', 'ent-cta-bar');
    var btn1 = mk('button', 'btn-primary', 'Plan Your Project / Request Proposal');
    btn1.onclick = function() {
      var bx = document.getElementById('q-msg');
      if (bx) bx.value = 'Enterprise Inquiry (' + s.num + '): ' + s.t;
      window.BXT.go('contact');
    };
    var btn2 = mk('button', 'f-btn', 'Talk to a 24/7 Engineer');
    btn2.onclick = function() { window.BXT.go('contact'); };
    bar.appendChild(btn1); bar.appendChild(btn2);
    body.appendChild(bar);

    stage.appendChild(vis); stage.appendChild(body);
  }

  function renderRail(cat) {
    rail.innerHTML = '';
    var list = services.filter(function(s) { return cat === 'all' || s.c === cat; });
    list.forEach(function(s, i) {
      var item = mk('button', i === 0 ? 'ent-rail-item active' : 'ent-rail-item');
      item.appendChild(mk('span', 'ent-num', s.num));
      item.appendChild(mk('span', 'ent-rail-title', s.t));
      item.onclick = function() { showService(s, item); };
      rail.appendChild(item);
      if (i === 0) showService(s, item);
    });
  }

  [{c:'all',l:'All Enterprise Solutions (08)'},{c:'network',l:'Infrastructure, Cabling & Fiber'},{c:'cloud',l:'Microsoft Cloud & VoIP'},{c:'security',l:'Cybersecurity, CCTV & Attendance'}].forEach(function(f, i) {
    var b = mk('button', i === 0 ? 'f-btn active' : 'f-btn', f.l);
    b.onclick = function() {
      fBar.querySelectorAll('.f-btn').forEach(function(x) { x.classList.remove('active'); });
      b.classList.add('active');
      renderRail(f.c);
    };
    fBar.appendChild(b);
  });

  renderRail('all');
  pages.services.appendChild(sSec);
})();
