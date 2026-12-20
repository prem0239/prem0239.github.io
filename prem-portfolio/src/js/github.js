import { $, esc, icon } from '../utils/dom.js';
import { renderIcons } from '../utils/icons.js';

export async function initGithub() {
  const box = $('#repos');
  const user = box.dataset.user;
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=9`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter((r) => !r.fork).slice(0, 6);
    box.innerHTML = repos.length
      ? repos.map((r) => `
        <a href="${r.html_url}" target="_blank" rel="noopener" class="rounded-xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:border-accent">
          <h3 class="font-display text-lg font-semibold">${esc(r.name)}</h3>
          <p class="my-2 text-sm text-muted">${esc(r.description || 'No description yet.')}</p>
          <small class="inline-flex items-center gap-1 text-muted">${esc(r.language || 'Code')} · ${icon('star', 'size-3')} ${r.stargazers_count}</small>
        </a>`).join('')
      : '<p class="text-muted">No public repositories yet. Check back soon.</p>';
    renderIcons();
  } catch {
    box.innerHTML = `<p class="text-muted">Could not load repositories. <a class="text-accent underline" href="https://github.com/${user}" target="_blank" rel="noopener">Open my GitHub profile</a>.</p>`;
  }
}
