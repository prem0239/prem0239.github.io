import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $$, reducedMotion } from '../utils/dom.js';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  if (reducedMotion()) return;

  gsap.from('.hero-anim', { y: 28, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' });

  $$('[data-reveal]').forEach((el) =>
    gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
  );

  // CGPA counter and progress bar
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const state = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(state, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => (el.textContent = state.v.toFixed(decimals)), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  $$('[data-bar]').forEach((bar) =>
    gsap.fromTo(bar, { width: '0%' }, { width: `${bar.dataset.bar}%`, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: bar, start: 'top 90%', once: true } })
  );
}
