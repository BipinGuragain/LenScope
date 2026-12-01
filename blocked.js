const $ = (id) => document.getElementById(id);
const send = (m) => new Promise((r) => chrome.runtime.sendMessage(m, (x) => { void chrome.runtime.lastError; r(x || {}); }));
const q = new URLSearchParams(location.search);
const TXT = {
  adult: ['This website is blocked', 'It contains adult content, so Child Safety blocked it.'],
  search: ['This search is blocked', 'Child Safety does not allow searches for adult content.'],
  content: ['This page is blocked', 'LenScope read the page and found adult content.'],
  proxy: ['This site is blocked', 'Proxy and VPN sites could be used to get around Child Safety.'],
  browser: ['This browser page is locked', 'Child Safety keeps the extensions page closed so it cannot be switched off.'],
};
