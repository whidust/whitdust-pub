/* 全站返回按钮（2026-12-02 建立；同日晚改为实心圆、加大，主站放进导航栏左侧）
   实心圆 + 白箭头，够显眼；悬停、按下有轻微光晕。
   用法：<body data-back="../index.html#tools-web"> + <script src="back.js"></script>
   主页传 data-back="#home"，回到主页后自动隐藏；没有 data-back 的页面不显示。
   主站（有 .site-nav 且宽度 > 48rem）时按钮插进导航栏左侧，不贴屏幕边；
   其余情况固定在左上角。 */
(function () {
  var CSS = [
    '#back-fab{position:fixed;left:16px;top:calc(16px + env(safe-area-inset-top));z-index:50;',
    'width:46px;height:46px;min-width:0;padding:0;box-sizing:border-box;',
    'display:inline-flex;align-items:center;justify-content:center;',
    'border-radius:50%;background:var(--accent-grad,var(--accent,#3f74a8));color:#f6fbff;',
    'border:1px solid rgba(255,255,255,.22);',
    'box-shadow:0 6px 18px var(--accent-soft,rgba(63,116,168,.32));',
    'text-decoration:none;transition:box-shadow .22s ease,border-color .22s ease,',
    'transform .16s ease,filter .22s ease;}',
    '#back-fab[hidden]{display:none}',
    '#back-fab svg{width:22px;height:22px;display:block;transition:transform .2s ease}',
    '#back-fab:hover{filter:brightness(1.07);border-color:rgba(255,255,255,.45);transform:translateY(-2px);',
    'box-shadow:0 8px 24px var(--accent-soft,rgba(63,116,168,.42));}',
    '#back-fab:hover svg{transform:translateX(-1.5px)}',
    '#back-fab:active{transform:scale(.93)}',
    '#back-fab:focus-visible{outline:2px solid var(--accent,#3f74a8);outline-offset:3px}',
    /* 主站桌面：进导航栏左侧，垂直居中，离栏边留一点空 */
    '#back-fab.in-nav{position:absolute;left:.35rem;top:0;bottom:0;margin:auto 0}',
    '@media (max-width:30rem){#back-fab{width:44px;height:44px;left:12px;',
    'top:calc(12px + env(safe-area-inset-top))}}'
  ].join('');

  function paint(el) {
    if (el.getAttribute('href').charAt(0) !== '#') return;
    var home = location.hash || '#home';
    var hide = (home === el.getAttribute('href'));
    el.hidden = hide;
    document.body.classList.toggle('has-back', !hide);
  }

  function place(a) {
    var nav = document.querySelector('.site-nav');
    var wide = window.matchMedia('(min-width:48.01rem)').matches;
    if (nav && wide) {
      a.classList.add('in-nav');
      if (a.parentNode !== nav) nav.insertBefore(a, nav.firstChild);
    } else {
      a.classList.remove('in-nav');
      if (a.parentNode !== document.body) document.body.appendChild(a);
    }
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
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>';
    document.body.appendChild(a);

    place(a);
    window.addEventListener('resize', function () { place(a); });
    paint(a);
    window.addEventListener('hashchange', function () { paint(a); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
