/* 全站返回按钮（2026-12-02）
   左上角一枚纯箭头，不写文字；悬停、按下有轻微光晕。
   用法：<body data-back="../index.html#tools-web"> + <script src="back.js"></script>
   主页传 data-back="#home"，回到主页后自动隐藏；没有 data-back 的页面不显示。 */
(function () {
  var CSS = [
    '#back-fab{position:fixed;left:18px;top:calc(18px + env(safe-area-inset-top));z-index:50;',
    'width:42px;height:42px;display:inline-flex;align-items:center;justify-content:center;',
    'border-radius:50%;background:var(--panel,#fbfdff);color:var(--fg,#22303f);',
    'border:1px solid var(--line,#cfe0f2);box-shadow:var(--shadow-soft,0 3px 12px rgba(70,110,150,.1));',
    'text-decoration:none;transition:box-shadow .22s ease,border-color .22s ease,color .22s ease,',
    'transform .16s ease,background-color .3s ease;}',
    '#back-fab[hidden]{display:none}',
    '#back-fab svg{width:20px;height:20px;display:block}',
    '#back-fab:hover{border-color:var(--accent,#3f74a8);color:var(--accent,#3f74a8);',
    'box-shadow:0 0 0 5px var(--accent-soft,rgba(63,116,168,.12)),0 0 20px rgba(63,116,168,.35);}',
    '#back-fab:active{transform:scale(.93);box-shadow:0 0 0 5px var(--accent-soft,rgba(63,116,168,.12)),',
    '0 0 18px rgba(63,116,168,.32);}',
    '#back-fab:focus-visible{outline:2px solid var(--accent,#3f74a8);outline-offset:2px;}',
    'html[data-theme="dark"] #back-fab:hover{box-shadow:0 0 0 5px var(--accent-soft,rgba(109,168,220,.16)),',
    '0 0 24px rgba(109,168,220,.45);}',
    '@media (max-width:30rem){#back-fab{width:40px;height:40px;left:14px;',
    'top:calc(14px + env(safe-area-inset-top));}}'
  ].join('');

  function paint(el) {
    if (el.getAttribute('href').charAt(0) !== '#') return;
    var home = location.hash || '#home';
    var hide = (home === el.getAttribute('href'));
    el.hidden = hide;
    document.body.classList.toggle('has-back', !hide);
  }

  function init() {
    if (document.getElementById('back-fab')) return;
    var target = document.body.getAttribute('data-back');
    if (!target) return;

    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var a = document.createElement('a');
    a.id = 'back-fab';
    a.href = target;
    a.setAttribute('aria-label', '返回');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>';
    document.body.appendChild(a);

    paint(a);
    window.addEventListener('hashchange', function () { paint(a); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
