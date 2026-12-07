# Saurabh Chaudhari — Portfolio

Personal portfolio of Saurabh Chaudhari, Java backend / full-stack engineer (Pune, India).
An interactive 3D keyboard of the stack I work with (graphite keycaps that light up per
project), four themes named after Indian seasons (Monsoon rain, Summer dust, Winter snow,
Diwali sparks), a track-record section and project deep-dives for PulseOps, OmniPost and a
GST billing SaaS.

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

Docker: `docker build -t portfolio . && docker run -p 3000:3000 portfolio`

## Where the content lives

| What | File |
|------|------|
| Projects, experience, email, profile links | `app/page.tsx` (`projects`, `experiences`, `EMAIL`, `LINKS`) |
| All UI copy and keyboard taglines | `lib/i18n.ts` |
| The 15 logos on the 3D keyboard | `lib/skills.ts` |
| Page title and social preview text | `app/layout.tsx` |
| CV download | `public/cv.pdf` |
| Project pop-up images | `public/projects/<project>/` |
