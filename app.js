(function() {
  var el = window.BXT.el, r = window.BXT.refs;

  // 1. ABOUT US PAGE
  var ab = el('div', 'py-16 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center');
  var aL = el('div');
  aL.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-widest', 'Company History'));
  var aHead = el('h2', 'text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4', 'Certified IT & Cybersecurity Engineers in Ghana');
  var aTxt = el('p', 'text-slate-600 leading-relaxed mb-6');
  var objBox = el('div', 'bg-white border-l-4 border-blue-700 p-6 rounded-r-xl shadow-sm mb-6');
  objBox.appendChild(el('h3', 'font-bold text-slate-900 mb-1', 'Our Objectives'));
  var objTxt = el('p', 'text-sm text-slate-600 leading-relaxed');
  objBox.appendChild(objTxt);

  var vBox = el('div', 'bg-white p-6 rounded-2xl border border-slate-200 shadow-sm');
  vBox.appendChild(el('h3', 'text-xs font-bold text-blue-700 uppercase tracking-wider mb-2', 'Our Aim & Multi-Vendor Partners'));
  var aimTxt = el('p', 'text-xs text-slate-600 leading-relaxed mb-4');
  vBox.appendChild(aimTxt);
  var vList = el('div', 'flex flex-wrap gap-2');
  ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].forEach(function(v) {
    vList.appendChild(el('span', 'bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-800', v));
  });
  vBox.appendChild(vList);
  aL.appendChild(aHead); aL.appendChild(aTxt); aL.appendChild(objBox); aL.appendChild(vBox);

  var aImg = el('img', 'rounded-2xl shadow-xl border border-slate-200 object-cover w-full h-[460px]');
  aImg.src = window.BXT.photo('1558494949-ef010cbdcc31');
  ab.appendChild(aL); ab.appendChild(aImg);
  r.aboutSec.appendChild(ab);

  // 2. SOLUTIONS PAGE
  var sWrap = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var sTop = el('div', 'text-center max-w-3xl mx-auto mb-10');
  sTop.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-widest', 'Core Capabilities'));
  sTop.appendChild(el('h2', 'text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-3', 'IT Infrastructure, Cybersecurity & Digital Forensics'));
  sTop.appendChild(el('p', 'text-slate-600 text-sm', 'Filter by category or click any card to inspect technical details and request service.'));
  sWrap.appendChild(sTop);

  var fBar = el('div', 'flex flex-wrap justify-center gap-3 mb-10');
  var grid = el('div', 'grid md:grid-cols-2 lg:grid-cols-4 gap-6');
  var all = [];

  function draw(cat) {
    grid.innerHTML = '';
    var list = cat === 'all' ? all : all.filter(function(s) { return s.category === cat; });
    list.forEach(function(s) {
      var c = el('div', 'group cursor-pointer bg-white border border-slate-200 hover:border-blue-600 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition flex flex-col');
      var im = el('img', 'w-full h-44 object-cover group-hover:scale-105 transition duration-500');
      im.src = window.BXT.photo(s.photoId || '1558494949-ef010cbdcc31');
      var b = el('div', 'p-5 flex-1 flex flex-col justify-between');
      var t = el('div');
      t.appendChild(el('h4', 'text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition', s.title));
      t.appendChild(el('p', 'text-slate-600 text-xs leading-relaxed mb-4', s.description));
      b.appendChild(t);
      b.appendChild(el('span', 'text-xs font-bold text-blue-700 uppercase tracking-wider', 'Request Service ->'));
      c.appendChild(im); c.appendChild(b);
      c.onclick = function() {
        iMsg.value = 'Service request regarding: ' + s.title;
        window.BXT.showPage('contact');
      };
      grid.appendChild(c);
    });
  }

  [{c:'all',l:'All IT Solutions'},{c:'network',l:'Data Center, Fiber & VoIP'},{c:'security',l:'Cybersecurity & CCTV'},{c:'forensics',l:'Data Recovery & Forensics'}].forEach(function(f, i) {
    var btn = el('button', i === 0 ? 'bg-slate-950 text-white font-bold px-5 py-2 rounded-lg text-sm' : 'bg-white text-slate-700 border border-slate-300 px-5 py-2 rounded-lg text-sm', f.l);
    btn.onclick = function() {
      Array.from(fBar.children).forEach(function(x) { x.className = 'bg-white text-slate-700 border border-slate-300 px-5 py-2 rounded-lg text-sm'; });
      btn.className = 'bg-slate-950 text-white font-bold px-5 py-2 rounded-lg text-sm';
      draw(f.c);
    };
    fBar.appendChild(btn);
  });
  sWrap.appendChild(fBar); sWrap.appendChild(grid);
  r.srvSec.appendChild(sWrap);

  // 3. CONTACT & 24/7 CARE PAGE
  var cWrap = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var ban = el('div', 'bg-slate-950 rounded-2xl p-8 md:p-12 text-center text-white mb-12 shadow-xl');
  ban.appendChild(el('h2', 'text-2xl md:text-4xl font-extrabold mb-3', '24/7 Customer Care & Rapid Field Engineering'));
  var supTxt = el('p', 'text-slate-300 max-w-3xl mx-auto text-sm md:text-base');
  ban.appendChild(supTxt);
  cWrap.appendChild(ban);

  var cGrid = el('div', 'grid md:grid-cols-2 gap-10');
  var cLeft = el('div', 'bg-white p-8 rounded-2xl border border-slate-200 shadow-sm');
  cLeft.appendChild(el('h3', 'text-2xl font-bold text-slate-900 mb-4', 'Contact Our Accra Engineering Desk'));
  var addrP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Location: Accra, Ghana');
  var phP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Phone / WhatsApp: +233 XX XXX XXXX');
  var emP = el('p', 'text-slate-700 text-sm mb-3 font-medium', 'Email: info@bxtghana.com');
  cLeft.appendChild(addrP); cLeft.appendChild(phP); cLeft.appendChild(emP);

  var form = document.createElement('form');
  form.name = 'contact'; form.method = 'POST'; form.setAttribute('data-netlify', 'true');
  form.className = 'bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4';
  form.appendChild(el('h3', 'text-2xl font-bold text-slate-900 mb-2', 'Submit Technical Request'));
  var iName = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm');
  iName.name = 'name'; iName.placeholder = 'Your Name / Organization'; iName.required = true;
  var iEmail = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm');
  iEmail.type = 'email'; iEmail.name = 'email'; iEmail.placeholder = 'Your Email Address'; iEmail.required = true;
  var iMsg = el('textarea', 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm');
  iMsg.name = 'message'; iMsg.rows = 4; iMsg.placeholder = 'Describe your IT, security, recovery, or forensics need...'; iMsg.required = true;
  var sBtn = el('button', 'w-full bg-blue-700 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl text-sm shadow', 'Send Technical Request');
  sBtn.type = 'submit';
  form.appendChild(iName); form.appendChild(iEmail); form.appendChild(iMsg); form.appendChild(sBtn);

  cGrid.appendChild(cLeft); cGrid.appendChild(form);
  cWrap.appendChild(cGrid);
  r.contactSec.appendChild(cWrap);
  r.root.appendChild(el('footer', 'bg-slate-950 py-8 px-4 text-slate-400 text-center text-xs', '© ' + new Date().getFullYear() + ' Bit-Expert Technology (bxtghana.com). Together We Make It Perfect.'));

  fetch('content.json').then(function(res) { return res.json(); }).then(function(d) {
    if (d.heroBadge) r.badgeTxt.textContent = d.heroBadge;
    if (d.heroTitle) r.h1.textContent = d.heroTitle;
    if (d.heroSubtitle) r.sub.textContent = d.heroSubtitle;
    if (d.aboutHeading) aHead.textContent = d.aboutHeading;
    if (d.aboutText) aTxt.textContent = d.aboutText;
    if (d.objectivesText) objTxt.textContent = d.objectivesText;
    if (d.aimText) aimTxt.textContent = d.aimText;
    if (d.supportText) supTxt.textContent = d.supportText;
    if (d.address) addrP.textContent = 'Location: ' + d.address;
    if (d.phone) phP.textContent = 'Phone / WhatsApp: ' + d.phone;
    if (d.email) emP.textContent = 'Email: ' + d.email;
    if (d.services) { all = d.services; draw('all'); }
  });
})();
