/* 博客深色模式：在 <head> 中提前应用主题，避免刷新闪白，并在浮动音乐按钮上方生成切换按钮 */
(function () {
  var KEY = 'blog-theme';
  var root = document.documentElement;

  try {
    if (localStorage.getItem(KEY) === 'dark') {
      root.classList.add('dark');
    }
  } catch (e) {}

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    if (document.getElementById('theme-toggle')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'theme-toggle';

    var icon = document.createElement('span');
    icon.className = 'theme-icon';
    btn.appendChild(icon);

    // 用实心 SVG 图标替代文字符号，月亮为中间填充的实心月牙
    var MOON_SVG = '<svg class="theme-svg" viewBox="0 0 24 24" aria-hidden="true"><mask id="theme-moon-mask"><rect width="24" height="24" fill="#fff"/><circle cx="14.83" cy="9.17" r="8.6" fill="#000"/></mask><circle cx="12" cy="12" r="9" fill="currentColor" mask="url(#theme-moon-mask)"/></svg>';
    var SUN_SVG = '<svg class="theme-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.3" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="12" y1="1.5" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22.5"/><line x1="1.5" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22.5" y2="12"/><line x1="4.6" y1="4.6" x2="6.4" y2="6.4"/><line x1="17.6" y1="17.6" x2="19.4" y2="19.4"/><line x1="4.6" y1="19.4" x2="6.4" y2="17.6"/><line x1="17.6" y1="6.4" x2="19.4" y2="4.6"/></g></svg>';

    function isDark() {
      return root.classList.contains('dark');
    }

    function render() {
      var dark = isDark();
      icon.innerHTML = dark ? SUN_SVG : MOON_SVG;
      btn.title = dark ? '切换到浅色模式' : '切换到深色模式';
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      var dark = !isDark();
      if (dark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      try {
        localStorage.setItem(KEY, dark ? 'dark' : 'light');
      } catch (e) {}
      render();
    });

    render();
    document.body.appendChild(btn);
  });
})();
