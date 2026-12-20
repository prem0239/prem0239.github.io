import { icon } from '../utils/dom.js';

const links = [['About', '#about'], ['Education', '#education'], ['Projects', '#projects'], ['Photos', '#gallery'], ['Contact', '#contact']];

export const Navbar = (p) => `
<nav class="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur" aria-label="Main">
  <div class="mx-auto flex h-14 max-w-6xl items-center gap-5 px-5">
    <a href="#home" class="mr-auto font-display text-xl font-semibold">${p.name}</a>
    <div class="hidden gap-6 md:flex">
      ${links.map(([t, h]) => `<a href="${h}" class="text-sm text-muted transition hover:text-accent">${t}</a>`).join('')}
    </div>
    <button id="theme-toggle" class="rounded-full border border-line p-2" aria-label="Switch light or dark theme">
      ${icon('sun', 'size-4 hidden dark:block')}${icon('moon', 'size-4 dark:hidden')}
    </button>
    <button id="menu-toggle" class="rounded-full border border-line p-2 md:hidden" aria-label="Open menu" aria-expanded="false">${icon('menu', 'size-4')}</button>
  </div>
  <div id="mobile-menu" class="hidden border-t border-line px-5 py-3 md:hidden">
    ${links.map(([t, h]) => `<a href="${h}" class="block py-2 text-muted">${t}</a>`).join('')}
  </div>
</nav>`;
