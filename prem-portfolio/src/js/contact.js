import { $ } from '../utils/dom.js';

// No backend needed: the form opens the visitor's email app with the message filled in.
export function initContact() {
  const form = $('#contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const subject = encodeURIComponent(`Message from ${f.get('n')}`);
    const body = encodeURIComponent(`${f.get('m')}\n\nReply to: ${f.get('e')}`);
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
    $('#form-status').textContent = 'Opening your email app…';
  });
}
