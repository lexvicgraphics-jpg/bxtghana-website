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

document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
var menuBtn = document.getElementById('mobile-menu-btn');
var mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
  });
}

// Service icons SVG set
var icons = [
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
  '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
];

window.selectService = function(title) {
  var msgBox = document.getElementById('inquiry-message');
  if (msgBox) {
    msgBox.value = 'Hello Bit-Expert Team, I would like a consultation/quote regarding: ' + title;
  }
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
};

fetch('content.json')
  .then(function(res) { return res.json(); })
  .then(function(data) {
    if (data.heroBadge) document.getElementById('hero-badge').textContent = data.heroBadge;
    if (data.heroTitle) document.getElementById('hero-title').textContent = data.heroTitle;
    if (data.heroSubtitle) document.getElementById('hero-subtitle').textContent = data.heroSubtitle;
    if (data.aboutHeading) document.getElementById('about-heading').textContent = data.aboutHeading;
    if (data.aboutText) document.getElementById('about-text').textContent = data.aboutText;
    if (data.objectivesText) document.getElementById('objectives-text').textContent = data.objectivesText;
    if (data.aimText) document.getElementById('aim-text').textContent = data.aimText;
    if (data.supportText) document.getElementById('support-text').textContent = data.supportText;
    if (data.address) document.getElementById('contact-address').textContent = data.address;
    if (data.phone) {
      document.getElementById('contact-phone').textContent = data.phone;
      var cleanPhone = data.phone.replace(/[^0-9]/g, '');
      var waBtn = document.getElementById('whatsapp-btn');
      if (waBtn && cleanPhone.length > 7) {
        waBtn.href = 'https://wa.me' + cleanPhone;
      }
    }
    if (data.email) document.getElementById('contact-email').textContent = data.email;

    if (data.services && Array.isArray(data.services)) {
      var container = document.getElementById('services-container');
      container.innerHTML = data.services.map(function(s, idx) {
        var icon = icons[idx % icons.length];
        var safeTitle = s.title.replace(/'/g, "\\'");
        return '<div class="group bg-slate-900/90 border border-slate-800 hover:border-sky-500/60 p-7 rounded-2xl shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">' +
               '<div>' +
                 '<div class="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">' + icon + '</div>' +
                 '<h4 class="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">' + s.title + '</h4>' +
                 '<p class="text-slate-400 text-sm leading-relaxed mb-6">' + s.description + '</p>' +
               '</div>' +
               '<button onclick="selectService(\'' + safeTitle + '\')" class="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-sky-400 hover:text-sky-300 transition">' +
                 'Request This Service <span class="ml-1.5 group-hover:translate-x-1 transition-transform">&rarr;</span>' +
               '</button>' +
               '</div>';
      }).join('');
    }
  });

// Scroll reveal animation
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
      entry.target.classList.remove('opacity-0', 'translate-y-6');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(function(el) {
  observer.observe(el);
});
