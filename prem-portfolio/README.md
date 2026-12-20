# Prem Bhoi – Personal Portfolio

A fast, responsive personal portfolio with dark mode, built with modern tooling and deployed free on GitHub Pages.

**Live site:** https://prem0239.github.io

## Tech stack

| Purpose | Tool |
| --- | --- |
| Build tool and dev server | [Vite](https://vite.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Scroll and entrance animations | [GSAP](https://gsap.com) + ScrollTrigger |
| Hero photo slider | [Swiper](https://swiperjs.com) |
| Typing effect | [Typed.js](https://github.com/mattboldt/typed.js) |
| Photo lightbox | [GLightbox](https://github.com/biati-digital/glightbox) |
| Icons | [Lucide](https://lucide.dev) |
| Fonts (self-hosted) | Fraunces and DM Sans via Fontsource |
| CI/CD | GitHub Actions to GitHub Pages |

## Project structure

```
.
├── .github/workflows/deploy.yml   # Builds and deploys on every push to main
├── public/                        # Copied as-is (favicon, robots.txt, og image)
├── src/
│   ├── assets/images/             # Photos (optimised and hashed by Vite)
│   ├── components/                # One file per page section (HTML templates)
│   ├── css/main.css               # Tailwind import, theme colours, dark mode
│   ├── data/profile.js            # ALL personal content: edit this file
│   ├── js/                        # Behaviour: theme, navbar, hero, gallery, animations...
│   ├── utils/                     # Small helpers (DOM, icons)
│   └── main.js                    # Entry point that assembles the page
├── index.html                     # SEO meta, Open Graph, JSON-LD
├── vite.config.js
└── package.json
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Customise

- Text, skills, projects, links and photos: `src/data/profile.js`
- Add a project link: set `link` on the project in `profile.js`; a "View project" link appears.
- Colours and fonts: `src/css/main.css`
- Replace photos: put new files in `src/assets/images/` and update the imports in `profile.js`.

## Deploy free on GitHub Pages

1. Create a **public** repository on GitHub. Name it `prem0239.github.io` for the URL `https://prem0239.github.io`, or any name for `https://prem0239.github.io/<name>/`.
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio website"
   git branch -M main
   git remote add origin https://github.com/prem0239/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub open **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When "Deploy to GitHub Pages" finishes (about a minute), your site is live. Every future `git push` redeploys automatically.

Other free hosts also work: Netlify, Vercel and Cloudflare Pages. Use build command `npm run build` and output folder `dist`.

## Notes

- The contact form opens the visitor's email app (no server needed). For a hosted form, you can swap it for Formspree or Web3Forms.
- After deploying, update the `og:image` URL in `index.html` if your site address differs from `https://prem0239.github.io`.

## License

MIT
