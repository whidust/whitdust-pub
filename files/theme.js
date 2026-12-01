/* 主题桥：主站把用户选择的主题存在 localStorage 的 whitdust-theme；
   所有工具页读这里，没存过就跟随系统。
   同时注入和主站同款的白天/黑夜切换按钮，点一下切换并写回同一个键，
   所以主站和工具页之间的主题会互相跟随。
   必须在 <head> 里、样式之前加载，避免深色用户看到一闪的浅色。 */
(function () {
  var key = 'whitdust-theme';
  var root = document.documentElement;

  var t = null;
  try { t = localStorage.getItem(key); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', t);

  var CSS = [
    '#wd-theme-btn{position:fixed;top:calc(1.15rem + env(safe-area-inset-top));right:1.15rem;z-index:50;',
    'width:2.9rem;height:2.9rem;display:inline-flex;align-items:center;justify-content:center;padding:0;',
    'background:var(--panel,#fbfdff);color:var(--fg,#22303f);border:1px solid var(--line,#cfe0f2);border-radius:50%;',
    'font-size:1.2rem;line-height:1;cursor:pointer;',
    'box-shadow:var(--shadow-soft,0 3px 12px rgba(70,110,150,.10));',
    'transition:transform .2s cubic-bezier(.22,.61,.36,1),border-color .2s ease,box-shadow .2s ease,background-color .32s ease,color .32s ease;}',
    '#wd-theme-btn:hover{transform:translateY(-2px);border-color:var(--accent,#3f74a8);}',
    '#wd-theme-btn:active{transform:translateY(0) scale(.93);}',
    '#wd-theme-btn:focus-visible{outline:2px solid var(--accent,#3f74a8);outline-offset:2px;}',
    '@media (max-width:30rem){#wd-theme-btn{width:2.6rem;height:2.6rem;font-size:1.05rem;}}'
  ].join('');

  function paint(btn) {
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? '☀' : '☾';
    btn.title = dark ? '切到浅色' : '切到深色';
    btn.setAttribute('aria-label', btn.title);
  }

  function init() {
    if (!document.body || document.getElementById('wd-theme-btn')) return;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'wd-theme-btn';
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(key, next); } catch (e) {}
      paint(btn);
    });
    paint(btn);
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
