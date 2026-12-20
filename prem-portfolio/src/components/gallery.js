import { esc } from '../utils/dom.js';

export const Gallery = (p) => `
<section id="gallery" class="border-y border-line bg-surface py-20"><div class="mx-auto max-w-6xl px-5">
  <h2 class="section-title" data-reveal>Photos</h2>
  <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
    ${p.gallery.map((g) => `
      <a href="${g.src}" class="glightbox group block aspect-[4/5] overflow-hidden rounded-xl" data-gallery="photos" data-title="${esc(g.alt)}">
        <img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" class="size-full object-cover transition duration-500 group-hover:scale-105" />
      </a>`).join('')}
  </div>
</div></section>`;
