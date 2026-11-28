/* 标签页标题鱼群：鱼原地摆尾、星光旋转，页面标题固定在末尾 */
(function () {
  var baseTitle = document.title;
  if (!baseTitle) return;

  // 𓆝 𓆟 𓆞
  var FISH = ['\uD80C\uDD9D', '\uD80C\uDD9F', '\uD80C\uDD9E'];
  // 星光随帧旋转，模拟水流
  var STAR_L = ['⋆｡˚', '｡˚⋆', '˚⋆｡'];
  var STAR_R = ['˚｡⋆', '｡⋆˚', '⋆˚｡'];

  var STEP = 120;
  var start = Date.now();
  var last = -1;

  function compose(n) {
    var o = n % 3;
    return FISH[o] + ' ' + STAR_L[o] + ' ' +
      FISH[(o + 1) % 3] + ' ' + STAR_R[o] + ' ' +
      FISH[(o + 2) % 3];
  }

  // 按时间取整，避免累加误差；每帧只变字符形状，不做整段位移
  function tick() {
    var n = Math.floor((Date.now() - start) / STEP);
    if (n !== last) {
      last = n;
      document.title = compose(n) + '|' + baseTitle;
    }
    setTimeout(tick, 40);
  }

  tick();
})();
