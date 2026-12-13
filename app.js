(function() {
  function loadScript(b64, cb) {
    var s = document.createElement('script');
    s.src = atob(b64);
    if (cb) s.onload = cb;
    document.head.appendChild(s);
  }

  loadScript('aHR0cHM6Ly9jZG4udGFpbHdpbmRjc3MuY29t');
  loadScript('aHR0cHM6Ly9pZGVudGl0eS5uZXRsaWZ5LmNvbS92MS9uZXRsaWZ5LWlkZW50aXR5LXdpZGdldC5qcw==', function() {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on('init', function(u) {
        if (!u) window.netlifyIdentity.on('login', function() { location.href = '/admin/'; });
      });
    }
  });

  function photoUrl(id) {
    return atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==') + id + '?auto=format&fit=crop&w=900&q=80';
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  var root = document.getElementById('root');
  root.className = 'min-h-screen bg-slate-950 text-slate-200 font-sans';

  // Navbar
  var nav = el('nav', 'bg-slate-950/90 backdrop-blur border-b border-slate-800 sticky top-0 z-40');
  var navIn = el('div', 'max-w-7xl mx-auto px-4 flex justify-between items-center h-16');
  var logo = el('a', 'text-xl font-extrabold tracking-wider text-white', 'BIT-EXPERT ');
  logo.href = '#';
  logo.appendChild(el('span', 'text-sky-400 font-light', 'TECHNOLOGY'));
  var links = el('div', 'hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300');
  [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Solutions' },
    { href: '#vendors', label: 'Partners' },
    { href: '#support', label: '24/7 Care' }
  ].forEach(function(item) {
    var a = el('a', 'hover:text-sky-400 transition', item.label);
    a.href = item.href;
    links.appendChild(a);
  });
  var cta = el('a', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 py-2 rounded-full transition', 'Get a Quote');
  cta.href = '#contact';
  links.appendChild(cta);
  navIn.appendChild(logo);
  navIn.appendChild(links);
  nav.appendChild(navIn);
  root.appendChild(nav);

  // Hero
  var header = el('header', 'relative overflow-hidden py-24 px-4 border-b border-slate-800');
  var hBg = el('img', 'absolute inset-0 w-full h-full object-cover opacity-25');
  hBg.src = photoUrl('1558494949-ef010cbdcc31');
  header.appendChild(hBg);
  var hBox = el('div', 'relative max-w-5xl mx-auto text-center');
  var badge = el('div', 'inline-block bg-slate-900 border border-sky-500/40 text-sky-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6', 'Together We Make It Perfect');
  var h1 = el('h1', 'text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight', 'Bit-Expert is the Best Choice for All Network Services');
  var sub = el('p', 'text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10', 'Certified IT infrastructure, cybersecurity, fiber optics, surveillance, and enterprise consulting solutions across Ghana.');
  var btnRow = el('div', 'flex flex-col sm:flex-row justify-center gap-4 mb-14');
  var b1 = el('a', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition', 'Explore Our Solutions');
  b1.href = '#services';
  var b2 = el('a', 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-8 py-4 rounded-xl transition', 'Book Consultation');
  b2.href = '#contact';
  btnRow.appendChild(b1);
  btnRow.appendChild(b2);

  var stats = el('div', 'grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 p-6 rounded-2xl');
  [
    { num: '24/7', txt: 'Rapid Field Support' },
    { num: '10+', txt: 'Enterprise Vendors' },
    { num: '100%', txt: 'Certified Engineers' },
    { num: 'Ghana', txt: 'Registered & Trusted' }
  ].forEach(function(st) {
    var d = el('div');
    d.appendChild(el('div', 'text-2xl md:text-3xl font-extrabold text-sky-400', st.num));
    d.appendChild(el('div', 'text-xs text-slate-400 uppercase mt-1', st.txt));
    stats.appendChild(d);
  });

  hBox.appendChild(badge);
  hBox.appendChild(h1);
  hBox.appendChild(sub);
  hBox.appendChild(btnRow);
  hBox.appendChild(stats);
  header.appendChild(hBox);
  root.appendChild(header);

  // About Section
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
  vCard.id = 'vendors';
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

  var aRight = el('div');
  var aImg = el('img', 'rounded-3xl shadow-2xl border border-slate-800 object-cover w-full h-[460px]');
  aImg.src = photoUrl('1573164713988-8665fc963095');
  aRight.appendChild(aImg);
  about.appendChild(aLeft);
  about.appendChild(aRight);
  root.appendChild(about);

  // Services Section
  var srvSec = el('section', 'py-20 bg-slate-900/40 border-y border-slate-800 px-4');
  srvSec.id = 'services';
  var srvIn = el('div', 'max-w-7xl mx-auto');
  var srvTop = el('div', 'text-center max-w-3xl mx-auto mb-10');
  srvTop.appendChild(el('span', 'text-xs font-bold text-sky-400 uppercase tracking-widest', 'What We Do'));
  srvTop.appendChild(el('h2', 'text-3xl md:text-5xl font-extrabold text-white mt-2 mb-3', 'Enterprise Technology & Security Solutions'));
  srvTop.appendChild(el('p', 'text-slate-400 text-sm', 'Filter by category or click any card to inspect details and request a quote.'));
  srvIn.appendChild(srvTop);

  var filterBar = el('div', 'flex flex-wrap justify-center gap-3 mb-10');
  var grid = el('div', 'grid md:grid-cols-2 lg:grid-cols-4 gap-6');
  var allServices = [];

  // Modal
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
  root.appendChild(modal);

  function renderCards(cat) {
    grid.innerHTML = '';
    var list = cat === 'all' ? allServices : allServices.filter(function(s) { return s.category === cat; });
    list.forEach(function(s) {
      var card = el('div', 'group cursor-pointer bg-slate-900 border border-slate-800 hover:border-sky-500 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 transition flex flex-col');
      var im = el('img', 'w-full h-44 object-cover group-hover:scale-105 transition duration-500');
      im.src = photoUrl(s.photoId || '1558494949-ef010cbdcc31');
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
          iMsg.value = 'Inquiry about: ' + s.title;
          foot.scrollIntoView({ behavior: 'smooth' });
        };
      };
      grid.appendChild(card);
    });
  }

  [
    { cat: 'all', label: 'All Solutions' },
    { cat: 'network', label: 'Network, Fiber & VoIP' },
    { cat: 'security', label: 'Cybersecurity & CCTV' },
    { cat: 'cloud', label: 'Cloud & Hospital' }
  ].forEach(function(f, i) {
    var b = el('button', i === 0 ? 'bg-sky-500 text-slate-950 font-bold px-5 py-2 rounded-full text-sm' : 'bg-slate-900 text-slate-300 border border-slate-700 px-5 py-2 rounded-full text-sm', f.label);
    b.onclick = function() {
      Array.from(filterBar.children).forEach(function(c) {
