import { icon } from '../utils/dom.js';

export const Hero = (p) => {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return `
<header id="home" class="overflow-hidden bg-maroon text-[#fbf6ec] dark:bg-[#2b0e0e]">
  <div class="mx-auto grid max-w-6xl items-end gap-10 px-5 md:grid-cols-[1.2fr_1fr] md:min-h-[640px]">
    <div class="py-14 md:py-20">
      <p class="hero-anim mb-2 font-medium text-gold">${greet}, I'm</p>
      <h1 class="hero-anim font-display text-5xl font-bold tracking-tight sm:text-7xl">${p.name}</h1>
      <p class="hero-anim my-5 min-h-[2.2em] text-xl sm:text-2xl"><span id="typed"></span></p>
      <p class="hero-anim max-w-[46ch] opacity-85">${p.tagline}</p>
      <div class="hero-anim mt-7 flex flex-wrap gap-3">
        <a class="btn btn-fill" href="#contact">${icon('send', 'size-4')} Get in touch</a>
        <a class="btn text-[#fbf6ec]" href="#projects">See my projects</a>
      </div>
      <div class="hero-anim mt-6 flex flex-wrap gap-3 text-sm">
        <a class="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 hover:border-gold hover:text-gold" href="tel:+91${p.phone}">${icon('phone', 'size-4')} ${p.phone}</a>
        <a class="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 hover:border-gold hover:text-gold" href="mailto:${p.email}">${icon('mail', 'size-4')} ${p.email}</a>
      </div>
    </div>
    <div class="swiper hero-swiper mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-t-[200px] border-[6px] border-b-0 border-gold">
      <div class="swiper-wrapper">
        ${p.heroPhotos.map((s) => `<div class="swiper-slide"><img src="${s}" alt="Portrait of ${p.name}" /></div>`).join('')}
      </div>
    </div>
  </div>
</header>`;
};
