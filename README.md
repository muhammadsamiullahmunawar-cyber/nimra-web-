# Nimra — A Birthday Story

A cinematic, eight-chapter birthday experience built with React, TypeScript, TanStack Start, Vite, Framer Motion and React Three Fiber.

## Requirements
- Node.js 20.19+ (Node 22 LTS recommended)
- npm

## Install and run
```bash
npm install
npm run dev
```

The V2 source archive did not include a package lockfile. After a successful dependency installation, keep the generated `package-lock.json` with the project so future installs can use `npm ci` reproducibly.

## Verification commands
```bash
npm run build
npm test
npm run lint
```

## Production preview
```bash
npm run build
npm run preview
```

Deploy the generated production output using a hosting provider compatible with the project's TanStack Start/Vite setup. Configure the provider to run the production build using the repository's `build` script.

## Experience chapters
1. Glass-bubble opening portal
2. Birthday reveal and approved Roman Urdu tagline
3. Cake celebration with retry, replay and video mute control
4. Three individually revealed wishes
5. Exactly two memories
6. Sealed letter
7. 12 DECEMBER 2005 — MONDAY
8. Grand finale

## Media notes
The cake scene uses a 16:9 H.264 delivery derivative created from the supplied 1920×1080 source. The source contains visible AI-generator branding; it has not been removed or obscured. The original source remains under `public/assets/aistudio/`. Other supplied source media is retained for provenance.

No music is embedded because no approved music asset was supplied. Audio does not autoplay; the cake video's sound is user-controlled and the music control truthfully indicates that no music has been added.

## QA status
Source syntax and story-state assertions passed in the available environment. The production build, Vitest suite, ESLint run and live browser checks remain unverified because dependency installation timed out and the archive did not include `node_modules` or a lockfile. See `QA-REPORT.md` before deployment.
