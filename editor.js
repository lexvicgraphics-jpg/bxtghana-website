(function() {
  var mk = window.SITE.mk, app = document.getElementById('app'), editBtn = document.getElementById('bxt-edit-btn');
  var eBar = mk('div', 'edit-bar');
  eBar.appendChild(mk('span', '', 'Page Builder: Click text to edit'));
  var tv = mk('button', 'btn-outline', 'Toggle Vendors'); tv.style.padding = '7px 12px';
  var sv = mk('button', 'btn-outline', 'Save Page'); sv.style.padding = '7px 14px';
  var rs = mk('button', 'btn-outline', 'Reset'); rs.style.padding = '7px 14px';
  eBar.appendChild(tv); eBar.appendChild(sv); eBar.appendChild(rs); app.appendChild(eBar);

  tv.onclick = function() { var vb = document.getElementById('bxt-vendor-bar'); if (vb) vb.style.display = (vb.style.display === 'none') ? 'block' : 'none'; };
  var on = false;
  editBtn.onclick = function() {
    on = !on; editBtn.textContent = on ? '✓ Publish Edits' : '✎ Edit Page';
    editBtn.classList.toggle('editing', on); eBar.classList.toggle('show', on);
    document.querySelectorAll('.editable').forEach(function(el, idx) { el.setAttribute('contenteditable', on ? 'true' : 'false'); el.setAttribute('data-ed-id', 'ed-' + idx); });
  };
  sv.onclick = function() { var d = {}; document.querySelectorAll('.editable').forEach(function(el, i) { d['ed-' + i] = el.innerHTML; }); localStorage.setItem('bxt_custom_edits', JSON.stringify(d)); alert('Page builder changes saved!'); };
  rs.onclick = function() { localStorage.removeItem('bxt_custom_edits'); location.reload(); };
  app.appendChild(mk('footer', 'footer editable', '© 2026 Bit-Expert Technology. Enterprise IT, Microsoft Cloud & Cybersecurity Solutions.'));
})();
