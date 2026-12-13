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

  // ABOUT PAGE CONTENT
  var aboutBox = el('div', 'py-16 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center');
  var aLeft = el('div');
  aLeft.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-widest', 'Company History'));
  var aHead = el('h2', 'text-3xl md:text-4xl font-bold text-white mt-2 mb-4', 'Certified Professionals in Ghana');
  var aTxt = el('p', 'text-slate-300 leading-relaxed mb-6');
  var objCard = el('div', 'bg-slate-900 border-l-4 border-sky-400 p-5 rounded-r-xl mb-6');
  objCard.appendChild(el('h3', 'font-bold text-white mb-1', 'Our Objectives'));
  var objTxt = el('p', 'text-sm text-slate-300 leading-relaxed');
  objCard.appendChild(objTxt);

  var vCard = el('div', 'bg-slate-900 p-6 rounded-2xl border border-slate-800');
  vCard.appendChild(el('h3', 'text-xs font-bold text-sky-400 uppercase tracking-wider mb-2', 'Our Aim & Multi-Vendor Partners'));
  var aimTxt = el('p', 'text-xs text-slate-400 leading-relaxed mb-4');
  vCard.appendChild(aimTxt);
  var vWrap = el('div', 'flex flex-wrap gap-2');
  ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].forEach(function(v) {
    vWrap.appendChild(el('span', 'bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-200', v));
  });
  vCard.appendChild(vWrap);
  aLeft.appendChild(aHead);
  aLeft.appendChild(aTxt);
  aLeft.appendChild(objCard);
  aLeft.appendChild(vCard);

  var aImg = el('img', 'rounded-3xl shadow-2xl border border-slate-800 object-cover w-full h-[460px]');
  aImg.src = window.BXT.photo('1573164574572-cb89e39749b4');
  aboutBox.appendChild(aLeft);
  aboutBox.appendChild(aImg);
  r.aboutSec.appendChild(aboutBox);

  // SOLUTIONS PAGE CONTENT
  var srvIn = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var srvTop = el('div', 'text-center max-w-3xl mx-auto mb-10');
  srvTop.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-widest', 'What We Deliver'));
  srvTop.appendChild(el('h2', 'text-3xl md:text-5xl font-extrabold text-white mt-2 mb-3', 'Enterprise Technology & Security Solutions'));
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
  var mBtns = el('div', 'flex gap-3');
  var mQuote = el('button', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm', 'Request Quote');
  var mClose = el('button', 'bg-slate-800 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl text-sm', 'Close');
  mClose.onclick = function() { modal.classList.add('hidden'); };
  mBtns.appendChild(mQuote);
  mBtns.appendChild(mClose);
  mBody.appendChild(mTitle);
  mBody.appendChild(mDesc);
  mBody.appendChild(mBtns);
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
      body.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-wider', 'Inspect & Quote ->'));
      card.appendChild(im);
      card.appendChild(body);
      card.onclick = function() {
        mImg.src = im.src;
        mTitle.textContent = s.title;
        mDesc.textContent = s.description;
        modal.classList.remove('hidden');
        mQuote.onclick = function() {
          modal.classList.add('hidden');
          iMsg.value = 'Consultation request regarding: ' + s.title;
          window.BXT.showPage('contact');
        };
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
  r.srvSec.appendChild(srvIn);

  // CONTACT & 24/7 CARE PAGE
  var cWrap = el('div', 'py-16 px-4 max-w-7xl mx-auto');
  var supBanner = el('div', 'bg-gradient-to-r from-sky-600 to-blue-700 rounded-3xl p-8 md:p-10 text-center text-white mb-12 shadow-xl');
  supBanner.appendChild(el('h2', 'text-2xl md:text-4xl font-extrabold mb-3', '24/7 Customer Care & Rapid Field Response'));
  var supTxt = el('p', 'text-sky-100 max-w-3xl mx-auto text-sm md:text-base');
  supBanner.appendChild(supTxt);
  cWrap.appendChild(supBanner);

  var cGrid = el('div', 'grid md:grid-cols-2 gap-10 items-start');
  var cLeft = el('div', 'bg-slate-900 p-8 rounded-3xl border border-slate-800');
  cLeft.appendChild(el('h3', 'text-2xl font-bold text-white mb-4', 'Reach Our Accra Office'));
  var addrP = el('p', 'text-slate-300 text-sm mb-3', 'Location: Accra, Ghana');
  var phP = el('p', 'text-slate-300 text-sm mb-3', 'Phone / WhatsApp: +233 XX XXX XXXX');
  var emP = el('p', 'text-slate-300 text-sm mb-3', 'Email: info@bxtghana.com');
  cLeft.appendChild(addrP);
  cLeft.appendChild(phP);
  cLeft.appendChild(emP);

  var form = document.createElement('form');
  form.name = 'contact';
  form.method = 'POST';
  form.setAttribute('data-netlify', 'true');
  form.className = 'bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-4';
  form.appendChild(el('h3', 'text-2xl font-bold text-white mb-2', 'Send Direct Inquiry'));
  var iName = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm');
  iName.name = 'name'; iName.placeholder = 'Your Name / Organization'; iName.required = true;
  var iEmail = el('input', 'w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm');
  iEmail.type = 'email'; iEmail.name = 'email'; iEmail.placeholder = 'Your Email Address'; iEmail.required = true;
  var iMsg = el('textarea', 'w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm');
  iMsg.name = 'message'; iMsg.rows = 4; iMsg.placeholder = 'How can Bit-Expert help you?'; iMsg.required = true;
  var subBtn = el('button', 'w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm transition', 'Submit Request');
  subBtn.type = 'submit';
  form.appendChild(iName); form.appendChild(iEmail); form.appendChild(iMsg); form.appendChild(subBtn);

  cGrid.appendChild(cLeft);
  cGrid.appendChild(form);
  cWrap.appendChild(cGrid);
  r.contactSec.appendChild(cWrap);

  var foot = el('footer', 'bg-slate-950 py-8 px-4 border-t border-slate-800 text-center text-xs text-slate-500', '© ' + new Date().getFullYear() + ' Bit-Expert Technology (bxtghana.com). Together We Make It Perfect.');
  r.root.appendChild(foot);

  window.BXT.showPage('home');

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
    if (d.services) { allServices = d.services; renderCards('all'); }
  });
})();
