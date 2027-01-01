# Saurabh Chaudhari — Portfolio

[![CI](https://github.com/Saurabh-Chaudhari-18/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Saurabh-Chaudhari-18/Portfolio/actions/workflows/ci.yml)

Live: <https://saurabhbuilds.co.in>

Personal portfolio of Saurabh Chaudhari, Java backend / full-stack engineer (Pune, India).
An interactive 3D keyboard of the stack I work with (graphite keycaps that light up per
project), four themes named after Indian seasons (Monsoon rain, Summer dust, Winter snow,
Diwali sparks), a track-record section and project deep-dives for MediCore, PulseOps,
ServiceHub and OmniPost.

Built with **Next.js 16**, **React Three Fiber**, **Three.js**, **Tailwind CSS v4** and **Lenis**.

## Credits

Based on [3d-portfolio](https://github.com/Txemalon/3d-portfolio) by
[Txema Albero](https://txemaalbero.com), released under the MIT License. The original
copyright notice is kept in [LICENSE](LICENSE).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Checks (the same ones CI runs on every push):

```bash
npm run typecheck
npm run lint
npm run build && npm run test:e2e   # Playwright smoke test, desktop + mobile
```

Docker: `docker build -t portfolio . && docker run -p 3000:3000 portfolio`

## Where the content lives

| What | File |
|------|------|
| Projects and case studies (`/projects/<slug>`) | `lib/projects.ts` |
| Experience, track record, email, profile links | `app/page.tsx` (`experiences`, `EDUCATION`, `CERTIFICATES`, `PROOF`, `EMAIL`, `LINKS`) |
| All UI copy and keyboard taglines | `lib/i18n.ts` |
| The 15 logos on the 3D keyboard | `lib/skills.ts` |
| Page title and social preview text | `app/layout.tsx` |
| CV download | `public/cv.pdf` |
| Project pop-up images | `public/projects/<project>/` |
| Freelance page copy (services, work, FAQ) | `components/WorkWithMe.tsx` |
| Industry pages (`/service-center-software`, `/cafe-website`) | `lib/niches.ts` |
| Share images for the case-study pages | `public/og/case-<slug>.png` |
| Client quotes on the freelance page (hidden until filled) | `TESTIMONIALS` in `components/WorkWithMe.tsx` |
