export const Github = (p) => `
<section id="github" class="py-20"><div class="mx-auto max-w-6xl px-5">
  <h2 class="section-title" data-reveal>Latest from GitHub</h2>
  <div id="repos" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-user="${p.githubUser}"><p class="text-muted">Loading my repositories…</p></div>
</div></section>`;
