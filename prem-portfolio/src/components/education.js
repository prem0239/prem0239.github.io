import { esc, icon } from '../utils/dom.js';

export const Education = (p) => `
<section id="education" class="border-y border-line bg-surface py-20"><div class="mx-auto max-w-6xl px-5">
  <h2 class="section-title" data-reveal>Education</h2>
  <div class="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]" data-reveal>
    <dl class="space-y-4">
      ${p.education.rows.map(([k, v]) => `<div class="border-l-4 border-accent pl-4"><dt class="text-sm text-muted">${esc(k)}</dt><dd class="font-medium">${esc(v)}</dd></div>`).join('')}
    </dl>
    <div class="rounded-2xl bg-maroon p-8 text-center text-[#fbf6ec]">
      <div class="mb-2 flex justify-center text-gold">${icon('graduation-cap', 'size-8')}</div>
      <p class="font-display text-7xl font-bold text-gold" data-count="${p.education.cgpa}" data-decimals="2">${p.education.cgpa.toFixed(2)}</p>
      <p class="opacity-85">Current CGPA</p>
      <div class="mt-4 h-2 overflow-hidden rounded-full bg-white/20"><div class="h-full rounded-full bg-gold" data-bar="${(p.education.cgpa / 10) * 100}" style="width:${(p.education.cgpa / 10) * 100}%"></div></div>
    </div>
  </div>

  <h2 class="section-title mt-16" data-reveal>Skills</h2>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    ${Object.entries(p.skills).map(([group, items]) => `
      <div data-reveal class="rounded-xl border border-line bg-bg p-5">
        <h3 class="mb-3 font-display text-lg font-semibold">${esc(group)}</h3>
        <ul class="flex flex-wrap gap-2">${items.map((s) => `<li class="rounded-full border border-line bg-surface px-3 py-0.5 text-sm">${esc(s)}</li>`).join('')}</ul>
      </div>`).join('')}
  </div>
</div></section>`;
