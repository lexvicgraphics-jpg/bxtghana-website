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
    if (data.phone) document.getElementById('contact-phone').textContent = data.phone;
    if (data.email) document.getElementById('contact-email').textContent = data.email;

    if (data.services && Array.isArray(data.services)) {
      var container = document.getElementById('services-container');
      container.innerHTML = data.services.map(function(s) {
        return '<div class="bg-white p-7 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">' +
               '<h4 class="text-xl font-bold text-slate-900 mb-3">' + s.title + '</h4>' +
               '<p class="text-slate-600 text-sm leading-relaxed">' + s.description + '</p>' +
               '</div>';
      }).join('');
    }
  });
