(function() {
  var el = window.BXT.el;
  var r = window.BXT.refs;

  var ni = document.createElement('script');
  ni.src = atob('aHR0cHM6Ly9pZGVudGl0eS5uZXRsaWZ5LmNvbS92MS9uZXRsaWZ5LWlkZW50aXR5LXdpZGdldC5qcw==');
  ni.onload = function() {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on('init', function(u) {
        if (!u) window.netlifyIdentity.on('login', function() { location.href = '/admin/'; });
      });
    }
  };
  document.head.appendChild(ni);

  // About + Photo
  var about = el('section', 'py-20 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center');
  about.id = 'about';
  var aLeft = el('div');
  aLeft.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-widest', 'Company History'));
  var aHead = el('h2', 'text-3xl md:text-4xl font-bold text-white mt-2 mb-4', 'Registered & Certified Professionals in Ghana');
  var aTxt = el('p', 'text-slate-300 leading-relaxed mb-6');
  var objCard = el('div', 'bg-slate-900 border-l-4 border-sky-400 p-5 rounded-r-xl mb-6');
  objCard.appendChild(el('h3', 'font-bold text-white mb-1', 'Our Objectives'));
  var objTxt = el('p', 'text-sm text-slate-300 leading-relaxed');
  objCard.appendChild(objTxt);

  var vCard = el('div', 'bg-slate-900 p-5 rounded-2xl border border-slate-800');
  vCard.appendChild(el('h3', 'text-xs font-bold text-sky-400 uppercase tracking-wider mb-2', 'Our Aim & Multi-Vendor Partners'));
  var aimTxt = el('p', 'text-xs text-slate-400 leading-relaxed mb-4');
  vCard.appendChild(aimTxt);
  var vWrap = el('div', 'flex flex-wrap gap-2');
  ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].forEach(function(v) {
    vWrap.appendChild(el('span', 'bg-slate-950 border border-slate-800 px-3 py-1 rounded-lg text-xs font-bold text-slate-200', v));
  });
  vCard.appendChild(vWrap);
  aLeft.appendChild(aHead);
  aLeft.appendChild(aTxt);
  aLeft.appendChild(objCard);
  aLeft.appendChild(vCard);

  var aImg = el('img', 'rounded-3xl shadow-2xl border border-slate-800 object-cover w-full h-[460px]');
  aImg.src = window.BXT.photo('1573164713988-8665fc963095');
  about.appendChild(aLeft);
  about.appendChild(aImg);
  r.root.appendChild(about);

  // Services + Filter + Modal
  var srvSec = el('section', 'py-20 bg-slate-900/40 border-y border-slate-800 px-4');
  srvSec.id = 'services';
  var srvIn = el('div', 'max-w-7xl mx-auto');
  var srvTop = el('div', 'text-center max-w-3xl mx-auto mb-10');
  srvTop.appendChild(el('h2', 'text-3xl md:text-5xl font-extrabold text-white mb-3', 'Enterprise Technology & Security Solutions'));
  srvTop.appendChild(el('p', 'text-slate-400 text-sm', 'Filter by category or click any card to inspect details and request a quote.'));
  srvIn.appendChild(srvTop);

  var filterBar = el('div', 'flex flex-wrap justify-center gap-3 mb-10');
  var grid = el('div', 'grid md:grid-cols-2 lg:grid-cols-4 gap-6');
  var allServices = [];

  var modal = el('div', 'hidden fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4');
  var mCard = el('div', 'bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl');
  var mImg = el('img', 'w-full h-52 object-cover');
  var mBody = el('div', 'p-6');
  var mTitle = el('h3', 'text-2xl font-bold text-white mb-2');
  var mDesc = el('p', 'text-slate-300 text-sm leading-relaxed mb-6');
  var mClose = el('button', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm', 'Close');
  mClose.onclick = function() { modal.classList.add('hidden'); };
  mBody.appendChild(mTitle);
  mBody.appendChild(mDesc);
  mBody.appendChild(mClose);
  mCard.appendChild(mImg);
  mCard.appendChild(mBody);
  modal.appendChild(mCard);
  r.root.appendChild(modal);

  function renderCards(cat) {
    grid.innerHTML = '';
    var list = cat === 'all' ? allServices : allServices.filter(function(s) { return s.category === cat; });
    list.forEach(function(s) {
      var card = el('div', 'group cursor-pointer bg-slate-900 border border-slate-800 hover:border-sky-500 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 transition flex flex-col');
      var im = el('img', 'w-full h-44 object-cover group-hover:scale-105 transition duration-500');
      im.src = window.BXT.photo(s.photoId || '1558494949-ef010cbdcc31');
      var body = el('div', 'p-5 flex-1 flex flex-col justify-between');
      var top = el('div');
      top.appendChild(el('h4', 'text-lg font-bold text-white mb-2 group-hover:text-sky-400 transition', s.title));
      top.appendChild(el('p', 'text-slate-400 text-xs leading-relaxed mb-4', s.description));
      body.appendChild(top);
      body.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-wider', 'Inspect Details ->'));
      card.appendChild(im);
      card.appendChild(body);
      card.onclick = function() {
        mImg.src = im.src;
        mTitle.textContent = s.title;
        mDesc.textContent = s.description;
        modal.classList.remove('hidden');
      };
      grid.appendChild(card);
    });
  }

  [{c:'all',l:'All Solutions'},{c:'network',l:'Network, Fiber & VoIP'},{c:'security',l:'Cybersecurity & CCTV'},{c:'cloud',l:'Cloud & Hospital'}].forEach(function(f, i) {
    var b = el('button', i === 0 ? 'bg-sky-500 text-slate-950 font-bold px-5 py-2 rounded-full text-sm' : 'bg-slate-900 text-slate-300 border border-slate-700 px-5 py-2 rounded-full text-sm', f.l);
    b.onclick = function() {
      Array.from(filterBar.children).forEach(function(x) { x.className = 'bg-slate-900 text-slate-300 border border-slate-700 px-5 py-2 rounded-full text-sm'; });
      b.className = 'bg-sky-500 text-slate-950 font-bold px-5 py-2 rounded-full text-sm';
      renderCards(f.c);
    };
    filterBar.appendChild(b);
  });

  srvIn.appendChild(filterBar);
  srvIn.appendChild(grid);
  srvSec.appendChild(srvIn);
  r.root.appendChild(srvSec);

  // Support + Footer
  var sup = el('section', 'py-16 bg-gradient-to-r from-sky-600 to-blue-700 text-white px-4 text-center');
  sup.appendChild(el('h2', 'text-3xl font-extrabold mb-3', '24/7 Customer Care & Rapid Field Response'));
  var supTxt = el('p', 'text-sky-100 max-w-3xl mx-auto');
  sup.appendChild(supTxt);
  r.root.appendChild(sup);

  var foot = el('footer', 'bg-slate-950 py-14 px-4 border-t border-slate-800 text-center');
  foot.id = 'contact';
  foot.appendChild(el('h3', 'text-2xl font-bold text-white mb-4', 'Contact Bit-Expert Technology'));
  var infoP = el('p', 'text-slate-300 text-sm mb-6', 'Accra, Ghana | +233 XX XXX XXXX | info@bxtghana.com');
  foot.appendChild(infoP);
  foot.appendChild(el('div', 'text-xs text-slate-500', '© ' + new Date().getFullYear() + ' Bit-Expert Technology (bxtghana.com). All Rights Reserved.'));
  r.root.appendChild(foot);

  fetch('content.json').then(function(res) { return res.json(); }).then(function(d) {
    if (d.heroBadge) r.badge.textContent = d.heroBadge;
    if (d.heroTitle) r.h1.textContent = d.heroTitle;
    if (d.heroSubtitle) r.sub.textContent = d.heroSubtitle;
    if (d.aboutHeading) aHead.textContent = d.aboutHeading;
    if (d.aboutText) aTxt.textContent = d.aboutText;
    if (d.objectivesText) objTxt.textContent = d.objectivesText;
    if (d.aimText) aimTxt.textContent = d.aimText;
    if (d.supportText) supTxt.textContent = d.supportText;
    if (d.address || d.phone || d.email) infoP.textContent = (d.address || '') + '  |  ' + (d.phone || '') + '  |  ' + (d.email || '');
    if (d.services) { allServices = d.services; renderCards('all'); }
  });
})();
