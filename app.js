  var vendors = [
    { name: 'CISCO', color: '#049fd9', mark: '|||||', cat: 'net' },
    { name: 'IronPort', color: '#0f172a', mark: 'IP', cat: 'sec' },
    { name: 'BlueCoat', color: '#0284c7', mark: 'BC', cat: 'sec' },
    { name: 'Extreme', color: '#4f46e5', mark: 'EX', cat: 'net' },
    { name: 'Cyberoam', color: '#dc2626', mark: 'CR', cat: 'sec' },
    { name: 'vmware', color: '#1e293b', mark: 'VM', cat: 'srv' },
    { name: 'HP', color: '#0096d6', mark: 'hp', cat: 'srv' },
    { name: 'DELL', color: '#007db8', mark: 'DL', cat: 'srv' },
    { name: 'FLUKE networks', color: '#eab308', mark: 'FN', cat: 'net' },
    { name: 'Symantec.', color: '#ca8a04', mark: 'SY', cat: 'sec' }
  ];

  function buildVendorBadge(v) {
    var box = mk('div', 'logo-badge');
    var icon = mk('span', '', v.mark);
    icon.style.cssText = 'background:' + v.color + ';color:#fff;font-weight:900;font-size:11px;padding:4px 7px;border-radius:6px;letter-spacing:0.5px;';
    var lbl = mk('span', '', v.name);
    lbl.style.cssText = 'font-weight:900;font-size:14px;color:#0f172a;letter-spacing:-0.3px;';
    box.appendChild(icon);
    box.appendChild(lbl);
    return box;
  }

  var mq = document.getElementById('vendor-marquee');
  if (mq) {
    vendors.concat(vendors).forEach(function(v) { mq.appendChild(buildVendorBadge(v)); });
  }

  var av = document.getElementById('about-vendor-logos');
  var vTabs = document.getElementById('about-v-tabs');
  function renderAboutVendors(cat) {
    if (!av) return;
    av.innerHTML = '';
    vendors.filter(function(v) { return cat === 'all' || v.cat === cat; }).forEach(function(v) {
      av.appendChild(buildVendorBadge(v));
    });
  }
  if (vTabs) {
    [{c:'all',l:'All Platforms'},{c:'net',l:'Networking & Testing'},{c:'sec',l:'Cybersecurity'},{c:'srv',l:'Servers & Virtualization'}].forEach(function(t, idx) {
      var b = mk('button', idx === 0 ? 'v-tab active' : 'v-tab', t.l);
      b.onclick = function() {
        vTabs.querySelectorAll('.v-tab').forEach(function(x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderAboutVendors(t.c);
      };
      vTabs.appendChild(b);
    });
  }
  renderAboutVendors('all');

  window.highlightStep = function(card) {
    document.querySelectorAll('.step-card').forEach(function(c) { c.classList.remove('active'); });
    card.classList.add('active');
  };
