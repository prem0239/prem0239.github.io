import '@fontsource-variable/fraunces';
import '@fontsource-variable/dm-sans';
import './css/main.css';

import { profile } from './data/profile.js';
import { Navbar } from './components/navbar.js';
import { Hero } from './components/hero.js';
import { About } from './components/about.js';
import { Education } from './components/education.js';
import { Projects } from './components/projects.js';
import { Gallery } from './components/gallery.js';
import { Github } from './components/github.js';
import { Contact } from './components/contact.js';
import { Footer } from './components/footer.js';

import { renderIcons } from './utils/icons.js';
import { initTheme } from './js/theme.js';
import { initNavbar } from './js/navbar.js';
import { initHero } from './js/hero.js';
import { initGallery } from './js/gallery.js';
import { initAnimations } from './js/animations.js';
import { initGithub } from './js/github.js';
import { initContact } from './js/contact.js';

document.getElementById('app').innerHTML = `
  ${Navbar(profile)}
  <main id="main">
    ${Hero(profile)}${About(profile)}${Education(profile)}${Projects(profile)}${Gallery(profile)}${Github(profile)}${Contact(profile)}
  </main>
  ${Footer(profile)}`;

renderIcons();
initTheme();
initNavbar();
initHero(profile);
initGallery();
initAnimations();
initGithub();
initContact();
