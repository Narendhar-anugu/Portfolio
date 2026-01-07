# Narendhar Anugu — Portfolio (Local)

This is a Next.js + Tailwind starter scaffold for Narendhar Anugu — Power Platform & SharePoint Developer.

Quick start (local):

1. cd portfolio-site
2. npm install
3. npm run dev

Build for production:

1. npm run build
2. npm start

Replace `/public/Narendhar_Anugu_Resume.pdf` with your real PDF resume for downloads.

Deployment (recommended):

- Vercel: Create a GitHub repo, push the code, then import the repository in Vercel (https://vercel.com). Vercel auto-detects Next.js and sets up builds automatically.
- Netlify: Use manual configuration with build command `npm run build` and publish directory `.next` (Netlify requires additional settings for Next.js depending on dynamic features).

Accessibility & Performance checklist:

- Add descriptive alt text for all images.
- Ensure interactive elements (buttons/links) have accessible labels (`aria-label`, `aria-live` where appropriate).
- Respect `prefers-reduced-motion` (implemented using Framer Motion helpers).
- Run Lighthouse and fix any high priority accessibility and performance issues.

Notes:

- I added Framer Motion page transitions and reduced-motion handling.
- Dark mode preference is persisted to `localStorage` and respects system preference by default.

Next steps:

- Add real resume PDF to `/public` and project screenshots to `/public/images` (optional).
- When ready, push to GitHub and I can provide a deployment checklist or help set up Vercel.
