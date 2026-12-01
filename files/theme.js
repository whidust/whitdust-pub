/* 主题桥：主站把用户选择的主题存在 localStorage 的 whitdust-theme；
   所有工具页读这里，没存过就跟随系统。
   必须在 <head> 里、样式之前加载，避免深色用户看到一闪的浅色。 */
(function () {
  var key = 'whitdust-theme';
  var t = null;
  try { t = localStorage.getItem(key); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
})();
