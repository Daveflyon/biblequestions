(function () {
    function setOpen(btn, open) {
      var body = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { body.removeAttribute('hidden'); } else { body.setAttribute('hidden', ''); }
    }
    function btnFor(id) { return document.querySelector('.part-btn[aria-controls="' + id + '-body"]'); }
    document.querySelectorAll('.part-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setOpen(btn, btn.getAttribute('aria-expanded') !== 'true'); });
    });
    document.querySelectorAll('.minimise-btn').forEach(function (mb) {
      mb.addEventListener('click', function () {
        var id = mb.getAttribute('data-target');
        var btn = btnFor(id);
        setOpen(btn, false);
        var sec = document.getElementById(id);
        if (sec) { sec.scrollIntoView({ block: 'start' }); }
      });
    });
    // Read on: Minimise on the left; Read on closes this fold, opens the next and brings its heading to the top
    var mins = Array.prototype.slice.call(document.querySelectorAll('.minimise-btn'));
    mins.forEach(function (mb, i) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:20px;';
      mb.parentNode.insertBefore(row, mb);
      row.appendChild(mb);
      mb.style.marginTop = '0';
      var next = mins[i + 1];
      if (!next) { return; }
      var ro = document.createElement('button');
      ro.type = 'button';
      ro.className = 'fold-btn readon-btn';
      ro.innerHTML = 'Read on &#9660;';
      ro.addEventListener('click', function () {
        var nextId = next.getAttribute('data-target');
        setOpen(btnFor(mb.getAttribute('data-target')), false);
        setOpen(btnFor(nextId), true);
        var sec = document.getElementById(nextId);
        if (sec) { sec.scrollIntoView({ block: 'start' }); }
      });
      row.appendChild(ro);
    });
    function openFromHash() {
      var raw = location.hash.slice(1);
      var target = raw && document.getElementById(decodeURIComponent(raw));
      if (!target) { return; }
      var part = target.closest('.part-body');
      var btn = part ? btnFor(part.id.replace(/-body$/, '')) : btnFor(target.id);
      if (btn) { setOpen(btn, true); }
      target.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
    document.getElementById('expand-all').addEventListener('click', function () {
      document.querySelectorAll('.part-btn').forEach(function (b) { setOpen(b, true); });
    });
    document.getElementById('collapse-all').addEventListener('click', function () {
      document.querySelectorAll('.part-btn').forEach(function (b) { setOpen(b, false); });
    });
  })();
