import { esc } from '../utils/dom.js';

export const About = (p) => {
  const age = Math.floor((Date.now() - new Date(p.birth)) / 31557600000);
  const facts = [['Age', `${age} years`], ...p.facts];
  return `
<section id="about" class="py-20"><div class="mx-auto grid max-w-6xl items-start gap-12 px-5 md:grid-cols-[340px_1fr]">
  <img data-reveal src="${p.aboutPhoto}" alt="Portrait of ${p.name}" class="aspect-[4/5] w-full max-w-[340px] rounded-2xl object-cover" loading="lazy" />
  <div data-reveal>
    <h2 class="section-title">A little about me</h2>
    <div class="space-y-4">${p.bio.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    <dl class="mt-8 grid gap-4 sm:grid-cols-2">
      ${facts.map(([k, v]) => `<div class="border-l-4 border-green pl-4"><dt class="text-sm text-muted">${esc(k)}</dt><dd class="font-medium">${esc(v)}</dd></div>`).join('')}
    </dl>
  </div>
</div></section>`;
};
