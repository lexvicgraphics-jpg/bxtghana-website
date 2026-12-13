window.BXT = {};
(function() {
  var s1 = document.createElement('script');
  s1.src = atob('aHR0cHM6Ly9jZG4udGFpbHdpbmRjc3MuY29t');
  document.head.appendChild(s1);

  window.BXT.photo = function(id) {
    return atob('aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==') + id + '?auto=format&fit=crop&w=900&q=80';
  };

  function el(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x) e.textContent = x;
    return e;
  }
  window.BXT.el = el;

  var root = document.getElementById('root');
  root.className = 'min-h-screen bg-slate-950 text-slate-200 font-sans';

  var nav = el('nav', 'bg-slate-950/90 backdrop-blur border-b border-slate-800 sticky top-0 z-40');
  var navIn = el('div', 'max-w-7xl mx-auto px-4 flex justify-between items-center h-16');
  var logo = el('a', 'text-xl font-extrabold tracking-wider text-white', 'BIT-EXPERT ');
  logo.href = '#';
  logo.appendChild(el('span', 'text-sky-400 font-light', 'TECHNOLOGY'));
  var links = el('div', 'hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300');
  var cta = el('a', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 py-2 rounded-full transition', 'Get a Quote');
  cta.href = '#contact';
  links.appendChild(cta);
  navIn.appendChild(logo);
  navIn.appendChild(links);
  nav.appendChild(navIn);
  root.appendChild(nav);

  var header = el('header', 'relative overflow-hidden py-24 px-4 border-b border-slate-800');
  var hBg = el('img', 'absolute inset-0 w-full h-full object-cover opacity-25');
  hBg.src = window.BXT.photo('1558494949-ef010cbdcc31');
  header.appendChild(hBg);
  var hBox = el('div', 'relative max-w-5xl mx-auto text-center');
  var badge = el('div', 'inline-block bg-slate-900 border border-sky-500/40 text-sky-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6', 'Together We Make It Perfect');
  var h1 = el('h1', 'text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight', 'Bit-Expert is the Best Choice for All Network Services');
  var sub = el('p', 'text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10', 'Certified IT infrastructure, cybersecurity, fiber optics, surveillance, and enterprise consulting solutions across Ghana.');
  var btnRow = el('div', 'flex flex-col sm:flex-row justify-center gap-4 mb-12');
  var b1 = el('a', 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition', 'Explore Our Solutions');
  b1.href = '#services';
  var b2 = el('a', 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-8 py-4 rounded-xl transition', 'Book Consultation');
  b2.href = '#contact';
  btnRow.appendChild(b1);
  btnRow.appendChild(b2);

  var stats = el('div', 'grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 p-6 rounded-2xl');
  [['24/7','Rapid Field Support'],['10+','Enterprise Vendors'],['100%','Certified Engineers'],['Ghana','Registered & Trusted']].forEach(function(st) {
    var d = el('div');
    d.appendChild(el('div', 'text-2xl md:text-3xl font-extrabold text-sky-400', st[0]));
    d.appendChild(el('div', 'text-xs text-slate-400 uppercase mt-1', st[1]));
    stats.appendChild(d);
  });

  hBox.appendChild(badge);
  hBox.appendChild(h1);
  hBox.appendChild(sub);
  hBox.appendChild(btnRow);
  hBox.appendChild(stats);
  header.appendChild(hBox);
  root.appendChild(header);

  window.BXT.refs = { badge: badge, h1: h1, sub: sub, root: root };
})();
