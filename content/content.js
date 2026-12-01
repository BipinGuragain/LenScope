// LenScope page script: collects page signals, scans every link, and shows the in-page safety indicator.
(() => {
  'use strict';
  if (window.top !== window || !/^https?:$/.test(location.protocol) || window.__lensScope) return;
  window.__lensScope = true;

  const send = (m) => new Promise((res) => { try { chrome.runtime.sendMessage(m, (r) => { void chrome.runtime.lastError; res(r); }); } catch { res(undefined); } });
  const ready = (fn) => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, { once: true }) : fn();
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const COLORS = { safe: '#16a34a', trusted: '#16a34a', caution: '#d97706', danger: '#dc2626' };
  const LABELS = { safe: 'No threats found', trusted: 'Known site', caution: 'Be careful', danger: 'Dangerous' };

  let cfg = { settings: {}, child: false }, url = location.href, hideStyle = null, runId = 0, lastRec = null;
})