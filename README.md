# Halcyon Shadow

**Guided intelligence. Calm value.**

Company and studio overview website for **Halcyon Shadow**, a human-led centaur product studio led by Founder & CEO **Furqan** alongside thirteen specialized AI agents. Built as a hands-on studio to learn, practice, and perfect applied AI skills by shipping real software.

- **Live Studio Overview:** https://www.furqan.one/HalcyonShadow/
- **About & Etymology:** https://www.furqan.one/HalcyonShadow/about/
- **Flagship Product:** [Roam50](https://roam50.furqan.one)

## Architecture

- Static Multi-Page App (MPA) built with Vite 6, React 18, and Tailwind CSS v3 (`base: '/HalcyonShadow/'`).
- Self-hosted `@fontsource` typography (Plus Jakarta Sans & Inter, Latin/Latin-ext subsets), zero cookies, zero analytics, strict CSP `<meta>` headers.
- Automated deployment to GitHub Pages via `.github/workflows/deploy.yml` with job-level least-privilege permissions and SHA-pinned actions.

## Local Development

```bash
npm ci
npm run build
npm run preview
```
