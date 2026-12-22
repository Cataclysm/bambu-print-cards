// Fake Home Assistant page for the tests (jsdom), a fixed clock and a tiny test runner.
process.env.TZ = 'UTC';
import {JSDOM} from 'jsdom';
// "now" for every test: Wednesday, 17 March 2027, 10:00 UTC; move it with at()
let now = Date.UTC(2027, 2, 17, 10, 0, 0);
Date.now = () => now;
export const NOW = now, at = t => { now = t; };
const w = new JSDOM('<!doctype html><html><body></body></html>', {url: 'http://ha.test/lovelace/printer', pretendToBeVisual: true}).window;
Object.assign(globalThis, {window: w, document: w.document, HTMLElement: w.HTMLElement, customElements: w.customElements, CustomEvent: w.CustomEvent});
Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {language: 'en'}});
w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); }; w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); this.dispatchEvent(new w.Event('close')); };
console.info = () => {};
export const fire = (el, type = 'click', o = {}) => el.dispatchEvent(new w.MouseEvent(type, {bubbles: true, composed: true, cancelable: true, ...o}));
export function card(tag, config, hass, parent = document.body) { const c = document.createElement(tag); c.setConfig(config); parent.append(c); c.hass = hass; return c; }
export const $ = (c, sel) => c.shadowRoot.querySelector(sel), $$ = (c, sel) => [...c.shadowRoot.querySelectorAll(sel)];
export const text = e => e?.textContent.replace(/\s+/g, ' ').trim();
export const sleep = (ms = 15) => new Promise(r => setTimeout(r, ms));
export const throws = f => { try { f(); return null; } catch (e) { return e.message; } };
export const moreInfo = (c, el) => { let id = null; const f = e => { id = e.detail.entityId; }; c.addEventListener('hass-more-info', f); fire(el); c.removeEventListener('hass-more-info', f); return id; };
let failed = 0, passed = 0;
export function ok(cond, name, detail) { if (cond) { passed++; console.log('PASS ' + name); return; } failed++; process.exitCode = 1; console.log('FAIL ' + name + (detail === undefined ? '' : '\n     ' + JSON.stringify(detail))); }
export const eq = (a, b, name) => ok(JSON.stringify(a) === JSON.stringify(b), name, {got: a, want: b});
export function done(file) { console.log(`${file}: ${passed} passed, ${failed} failed`); process.exit(); }
await import(new URL('../bambu-print-cards.js', import.meta.url));
export const X = w.BambuPrintCards;
