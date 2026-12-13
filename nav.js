window.showSection = function(id) {
  var pages = document.querySelectorAll('.tab-page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = 'none';
  }
  var btns = document.querySelectorAll('.nav-btn');
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.remove('active');
  }
  var target = document.getElementById('page-' + id);
  var btn = document.getElementById('btn-' + id);
  if (target) target.style.display = 'block';
  if (btn) btn.classList.add('active');
  window.scrollTo(0, 0);
};
