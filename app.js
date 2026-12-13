(function() {
  var tw = document.createElement('script');
  tw.src = atob('aHR0cHM6Ly9jZG4udGFpbHdpbmRjc3MuY29t');
  document.head.appendChild(tw);

  var ni = document.createElement('script');
  ni.src = atob('aHR0cHM6Ly9pZGVudGl0eS5uZXRsaWZ5LmNvbS92MS9uZXRsaWZ5LWlkZW50aXR5LXdpZGdldC5qcw==');
  ni.onload = function() {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on("init", function(user) {
        if (!user) {
          window.netlifyIdentity.on("login", function() {
            document.location.href = "/admin/";
          });
        }
      });
    }
  };
  document.head.appendChild(ni);

  var heroImg = 'https://unsplash.com';
  var aboutImg = 'https://unsplash.com';

  var root = document.getElementById('root');
  root.innerHTML = [
    '<nav class="bg-slate-950/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">',
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">',
        '<a href="#" class="flex items-center space-x-2.5">',
          '<span class="w-3 h-3 rounded-full bg-sky-400 animate-ping"></span>',
          '<span class="text-xl font-extrabold tracking-wider text-white">BIT-EXPERT <span class="text-sky-400 font-light">TECHNOLOGY</span></span>',
        '</a>',
        '<div class="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">',
          '<a href="#about" class="hover:text-sky-400 transition">About Us</a>',
          '<a href="#services" class="hover:text-sky-400 transition">Solutions</a>',
          '<a href="#vendors" class="hover:text-sky-400 transition">Partners</a>',
          '<a href="#support" class="hover:text-sky-400 transition">24/7 Care</a>',
          '<a href="#contact" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-5 py-2 rounded-full transition">Get a Quote</a>',
        '</div>',
      '</div>',
    '</nav>',

    '<header class="relative overflow-hidden py-24 md:py-32 px-4 border-b border-slate-800">',
      '<img src="' + heroImg + '" alt="Enterprise Network Infrastructure" class="absolute inset-0 w-full h-full object-cover opacity-20" />',
      '<div class="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/85 to-slate-950"></div>',
      '<div class="relative max-w-5xl mx-auto text-center">',
        '<div class="inline-flex items-center space-x-2 bg-slate-900/90 border border-sky-500/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">',
          '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>',
          '<span id="hero-badge">Together We Make It Perfect</span>',
        '</div>',
        '<h1 id="hero-title" class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">Bit-Expert is the Best Choice for All Network Services</h1>',
        '<p id="hero-subtitle" class="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">Certified IT infrastructure, cybersecurity, fiber optics, surveillance, and enterprise consulting solutions across Ghana.</p>',
        '<div class="flex flex-col sm:flex-row justify-center gap-4 mb-16">',
          '<a href="#services" class="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl hover:-translate-y-0.5 transition">Explore Our Solutions</a>',
          '<a href="#contact" class="bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 hover:border-sky-500 font-semibold px-8 py-4 rounded-xl transition">Book Consultation</a>',
        '</div>',
        '<div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-slate-900/90 backdrop-blur border border-slate-800 p-6 rounded-2xl">',
          '<div><div class="text-2xl md:text-3xl font-extrabold text-sky-400">24/7</div><div class="text-xs text-slate-400 uppercase mt-1">Customer Care & Field Team</div></div>',
          '<div><div class="text-2xl md:text-3xl font-extrabold text-sky-400">10+</div><div class="text-xs text-slate-400 uppercase mt-1">Global Tech Partners</div></div>',
          '<div><div class="text-2xl md:text-3xl font-extrabold text-sky-400">100%</div><div class="text-xs text-slate-400 uppercase mt-1">Certified Professionals</div></div>',
          '<div><div class="text-2xl md:text-3xl font-extrabold text-emerald-400">Ghana</div><div class="text-xs text-slate-400 uppercase mt-1">Registered & Trusted</div></div>',
        '</div>',
      '</div>',
    '</header>',

    '<section id="about" class="py-24 px-4 max-w-7xl mx-auto">',
      '<div class="grid lg:grid-cols-2 gap-12 items-center">',
        '<div>',
          '<span class="text-xs font-bold text-sky-400 uppercase tracking-widest">Company History</span>',
          '<h2 id="about-heading" class="text-3xl md:text-4xl font-bold text-white mt-2 mb-5">Registered & Certified Professionals in Ghana</h2>',
          '<p id="about-text" class="text-slate-300 leading-relaxed mb-6"></p>',
          '<div class="bg-slate-900 border-l-4 border-sky-400 p-6 rounded-r-xl mb-6">',
            '<h3 class="font-bold text-white mb-2">Our Objectives</h3>',
            '<p id="objectives-text" class="text-sm text-slate-300 leading-relaxed"></p>',
          '</div>',
          '<div id="vendors" class="bg-slate-900/70 p-6 rounded-2xl border border-slate-800">',
            '<h3 class="text-sm font-bold text-sky-400 uppercase tracking-wider mb-3">Our Aim & Multi-Vendor Expertise</h3>',
            '<p id="aim-text" class="text-xs text-slate-400 leading-relaxed mb-4"></p>',
            '<div class="flex flex-wrap gap-2 text-xs font-bold text-slate-200">',
              ['Cisco','IronPort','Bluecoat','Extreme','Cyberoam','VMware','HP','Dell','Fluke','Symantec'].map(function(v) {
                return '<span class="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">' + v + '</span>';
              }).join(''),
            '</div>',
          '</div>',
        '</div>',
        '<div class="relative">',
          '<img src="' + aboutImg + '" alt="IT Engineers at Work" class="rounded-3xl shadow-2xl border border-slate-800 object-cover w-full h-[460px]" />',
          '<div class="absolute -bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur border border-slate-700 p-5 rounded-2xl shadow-xl">',
            '<div class="text-sky-400 font-bold text-sm">Together We Make It Perfect</div>',
            '<div class="text-xs text-slate-300 mt-1">Delivering end-to-end business support, logistics supply, security, and enterprise IT infrastructure across Ghana.</div>',
          '</div>',
        '</div>',
      '</div>',
    '</section>',

    '<section id="services" class="py-24 bg-slate-900/40 border-y border-slate-800 px-4">',
      '<div class="max-w-7xl mx-auto">',
        '<div class="text-center max-w-3xl mx-auto mb-10">',
          '<span class="text-xs font-bold text-sky-400 uppercase tracking-widest">What We Do</span>',
          '<h2 class="text-3xl md:text-5xl font-extrabold text-white mt-2 mb-4">Enterprise Technology & Security Solutions</h2>',
          '<p class="text-slate-400 text-sm">Filter by category or click any solution to inspect full details and request a consultation.</p>',
        '</div>',
        '<div id="filter-bar" class="flex flex-wrap justify-center gap-3 mb-12">',
          '<button data-cat="all" class="filter-btn bg-sky-500 text-slate-950 font-bold px-5 py-2 rounded-full text-sm transition">All Solutions</button>',
          '<button data-cat="network" class="filter-btn bg-slate-900 text-slate-300 hover:text-white border border-slate-700 px-5 py-2 rounded-full text-sm transition">Network, Fiber & VoIP</button>',
          '<button data-cat="security" class="filter-btn bg-slate-900 text-slate-300 hover:text-white border border-slate-700 px-5 py-2 rounded-full text-sm transition">Cybersecurity & CCTV</button>',
          '<button data-cat="cloud" class="filter-btn bg-slate-900 text-slate-300 hover:text-white border border-slate-700 px-5 py-2 rounded-full text-sm transition">Cloud & Hospital Consultancy</button>',
        '</div>',
        '<div id="services-container" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6"></div>',
      '</div>',
    '</section>',

    '<section id="support" class="py-20 bg-gradient-to-r from-sky-600 to-blue-700 text-white px-4">',
      '<div class="max-w-5xl mx-auto text-center">',
        '<span class="inline-block bg-white/15 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">24 Hours &bull; 7 Days a Week</span>',
        '<h2 class="text-3xl md:text-4xl font-extrabold mb-4">Customer Care & Rapid Field Team Response</h2>',
        '<p id="support-text" class="text-lg text-sky-100 max-w-3xl mx-auto mb-8"></p>',
        '<a href="#contact" class="inline-block bg-slate-950 hover:bg-slate-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition">Lodge a Request / Contact Support</a>',
      '</div>',
    '</section>',

    '<footer id="contact" class="bg-slate-950 text-slate-300 py-20 px-4 border-t border-slate-800">',
      '<div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 pb-12 border-b border-slate-800">',
        '<div>',
          '<span class="text-xs font-bold text-sky-400 uppercase tracking-widest">Contact Us</span>',
          '<h3 class="text-3xl font-bold text-white mt-2 mb-4">Start Your Project With Bit-Expert</h3>',
          '<p class="text-slate-400 mb-6 text-sm leading-relaxed">Whether you need structured network cabling, fiber optics, penetration testing, CCTV surveillance, VoIP phones, or hospital management consultancy, our team is ready 24/7.</p>',
          '<ul class="space-y-3 text-sm">',
            '<li><strong class="text-white">Location:</strong> <span id="contact-address">Accra, Ghana</span></li>',
