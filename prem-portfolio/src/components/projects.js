import { esc, icon } from '../utils/dom.js';

const tops = ['border-t-green', 'border-t-accent', 'border-t-gold'];

export const Projects = (p) => `
<section id="projects" class="py-20"><div class="mx-auto max-w-6xl px-5">
  <h2 class="section-title" data-reveal>Academic projects</h2>
  <div class="grid gap-5 md:grid-cols-3">
    ${p.projects.map((x, i) => `
      <article data-reveal class="flex flex-col rounded-xl border border-line border-t-4 ${tops[i % 3]} bg-surface p-6 transition hover:-translate-y-1">
        <h3 class="mb-2 font-display text-xl font-semibold">${esc(x.title)}</h3>
        <p class="mb-4 text-muted">${esc(x.text)}</p>
        <ul class="mt-auto flex flex-wrap gap-2">${x.tags.map((t) => `<li class="rounded-full bg-bg px-3 py-0.5 text-xs">${esc(t)}</li>`).join('')}</ul>
        ${x.link ? `<a href="${x.link}" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">View project ${icon('arrow-up-right', 'size-4')}</a>` : ''}
      </article>`).join('')}
  </div>

  <h2 class="section-title mt-16" data-reveal>Internship and achievements</h2>
  <ul class="grid gap-3 md:grid-cols-2">
    ${p.achievements.map((a) => `<li data-reveal class="flex gap-3 rounded-lg border-l-4 border-accent bg-surface p-4"><span class="mt-0.5 text-accent">${icon('award')}</span><span>${esc(a)}</span></li>`).join('')}
  </ul>
</div></section>`;
