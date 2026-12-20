export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const icon = (name, cls = 'size-5') => `<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
