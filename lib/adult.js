// Child-safety detection logic (pure functions, no chrome.* calls so it can be unit-tested in Node).
import { ADULT_DOMAINS, PROXY_SITES, SAFE_CONTEXT } from './data.js';
import { parse, registrable } from './util.js';