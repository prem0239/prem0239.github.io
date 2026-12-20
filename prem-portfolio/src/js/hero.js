import Swiper from 'swiper';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import Typed from 'typed.js';
import { reducedMotion } from '../utils/dom.js';

export function initHero(profile) {
  new Swiper('.hero-swiper', {
    modules: [Autoplay, EffectFade],
    effect: 'fade',
    fadeEffect: { crossFade: true },
    loop: true,
    speed: 1000,
    allowTouchMove: false,
    autoplay: reducedMotion() ? false : { delay: 4500, disableOnInteraction: false },
  });

  if (reducedMotion()) {
    document.getElementById('typed').textContent = profile.roles[0];
    return;
  }
  new Typed('#typed', { strings: profile.roles, typeSpeed: 55, backSpeed: 30, backDelay: 1400, loop: true });
}
