// Phishing check for webmail, Code is incomplete, notes in copy 1 for coding mail.js.
// (() => {
//   'use strict';
//   if (window.top !== window || window.__lsMail) return;
//   window.__lsMail = true;
//   const send = (m) => new Promise((res) => { try { chrome.runtime.sendMessage(m, (r) => { void chrome.runtime.lastError; res(r); }); } catch { res(undefined); } });
//   const $ = (s, r = document) => r.querySelector(s);
// }