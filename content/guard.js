// Runs in the PAGE's own JavaScript world at document_start (see manifest "world": "MAIN").
// Blocks pop-ups/pop-unders that were not opened by a real user click.
(() => {
  if (window.__lsGuard) return;
  Object.defineProperty(window, '__lsGuard', { value: true });
  let on = true, last = 0;
  window.addEventListener('message', (e) => { const d = e.data; if (e.source === window && d && d.__lenscope === 'config' && typeof d.popupBlock === 'boolean') on = d.popupBlock; });
  const report = (u) => window.postMessage({ __lenscope: 'popup-blocked', url: String(u == null ? '' : u).slice(0, 300) }, '*');
  const active = () => { const a = navigator.userActivation; return a ? a.isActive : true; };
  const open = window.open;
  window.open = function (...args) {
    if (on) { const now = Date.now(); if (!active() || now - last < 1500) { report(args[0]); return null; } last = now; }
    return open.apply(this, args);
  };
  const click = HTMLElement.prototype.click;
  HTMLElement.prototype.click = function () {
    if (on && this instanceof HTMLAnchorElement && this.target && this.target !== '_self' && !active()) { report(this.href); return; }
    return click.call(this);
  };
})();
