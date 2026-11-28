(function () {
  if (window.__carrotCursor) return;
  window.__carrotCursor = true;

  var CURSOR = 'url("/assets/pet/carrot-cursor.png?v=1") 3 3';
  var COLORS = ['#f08a2a', '#ffb457', '#3fb554', '#ffffff', '#2b2b2b'];

  var style = document.createElement('style');
  style.textContent =
    'html, body { cursor: ' + CURSOR + ', auto; }' +
    'a[href], button, [role="button"], summary, label[for] { cursor: ' + CURSOR + ', pointer; }' +
    '.carrot-click { position: fixed; z-index: 2147483647; width: 0; height: 0; pointer-events: none; }' +
    '.carrot-click i { position: absolute; display: block; will-change: transform, opacity;' +
    ' animation: carrot-click-fly 0.55s steps(6, end) forwards; }' +
    '.carrot-click .carrot-click-ignite { position: absolute; left: -7px; top: -7px; width: 14px; height: 14px;' +
    ' background: #ffffff; box-shadow: 0 0 0 2px #111111; will-change: transform, opacity;' +
    ' animation: carrot-click-ignite 0.24s steps(3, end) forwards; }' +
    '@keyframes carrot-click-fly {' +
    ' 0% { transform: translate(0, 0) scale(1); opacity: 1; }' +
    ' 70% { transform: translate(var(--dx), var(--dy)) scale(0.9); opacity: 1; }' +
    ' 100% { transform: translate(var(--dx), var(--dy)) scale(0.4); opacity: 0; }' +
    '}' +
    '@keyframes carrot-click-ignite {' +
    ' 0% { transform: scale(0.5); opacity: 1; }' +
    ' 100% { transform: scale(1.9); opacity: 0; }' +
    '}';
  document.head.appendChild(style);

  document.addEventListener('click', function (e) {
    if (e.button !== 0) return;
    var host = document.createElement('span');
    host.className = 'carrot-click';
    host.style.left = e.clientX + 'px';
    host.style.top = e.clientY + 'px';

    var ignite = document.createElement('b');
    ignite.className = 'carrot-click-ignite';
    host.appendChild(ignite);

    for (var i = 0; i < 12; i++) {
      var bit = document.createElement('i');
      var angle = Math.PI * 2 / 12 * i + (i % 2 ? 0.18 : -0.12);
      var dist = 20 + (i % 4) * 6;
      var size = 5 + (i % 3) * 2;
      bit.style.width = size + 'px';
      bit.style.height = size + 'px';
      bit.style.left = (-size / 2) + 'px';
      bit.style.top = (-size / 2) + 'px';
      bit.style.background = COLORS[i % COLORS.length];
      bit.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      bit.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
      host.appendChild(bit);
    }

    document.body.appendChild(host);
    setTimeout(function () {
      if (host.parentNode) host.parentNode.removeChild(host);
    }, 700);
  }, true);
})();
