import { icon } from '../utils/dom.js';

const row = (href, ic, label, value, ext = false) =>
  `<a href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''} class="flex items-center gap-4 rounded-xl border border-line bg-bg p-4 transition hover:border-accent"><span class="text-accent">${icon(ic, 'size-6')}</span><span><small class="block text-muted">${label}</small>${value}</span></a>`;

export const Contact = (p) => `
<section id="contact" class="border-t border-line bg-surface py-20"><div class="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
  <div data-reveal>
    <h2 class="section-title">Contact me</h2>
    <p class="mb-6 text-muted">Open to internships, projects and collaborations in AI, data science and GIS.</p>
    <div class="grid gap-3">
      ${row(`tel:+91${p.phone}`, 'phone', 'Phone', `+91 ${p.phone}`)}
      ${row(`https://wa.me/91${p.phone}`, 'message-circle', 'WhatsApp', 'Send a message', true)}
      ${row(`mailto:${p.email}`, 'mail', 'Email', p.email)}
      <div class="flex items-center gap-4 rounded-xl border border-line bg-bg p-4"><span class="text-accent">${icon('map-pin', 'size-6')}</span><span><small class="block text-muted">Location</small>${p.location}</span></div>
    </div>
    <div class="mt-5 flex flex-wrap gap-3">
      <a class="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 hover:border-accent" href="${p.social.linkedin}" target="_blank" rel="noopener">${icon('briefcase', 'size-4')} LinkedIn</a>
      <a class="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 hover:border-accent" href="${p.social.github}" target="_blank" rel="noopener">${icon('code', 'size-4')} GitHub</a>
      <a class="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 hover:border-accent" href="${p.social.instagram}" target="_blank" rel="noopener">${icon('camera', 'size-4')} Instagram</a>
    </div>
  </div>
  <form id="contact-form" class="grid content-start gap-3" data-reveal data-email="${p.email}">
    <input name="n" required placeholder="Your name" aria-label="Your name" class="rounded-lg border border-line bg-bg p-3" />
    <input name="e" type="email" required placeholder="Your email" aria-label="Your email" class="rounded-lg border border-line bg-bg p-3" />
    <textarea name="m" rows="6" required placeholder="Your message" aria-label="Your message" class="rounded-lg border border-line bg-bg p-3"></textarea>
    <button class="btn btn-fill justify-center" type="submit">${icon('send', 'size-4')} Send message</button>
    <p id="form-status" class="font-medium text-green" role="status"></p>
  </form>
</div></section>`;
