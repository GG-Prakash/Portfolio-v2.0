# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Next.js dev server (Turbopack)
- `npm run build`: production build to `.next/`
- `npm run start`: serve the production build
- `npm run lint`: ESLint with `eslint-config-next/core-web-vitals` (flat config in `eslint.config.js`). Next 16 has no `next lint`, so this calls ESLint directly.

There is no test suite and no TypeScript. Plain JS/JSX only.

## Architecture

This is a single-page personal portfolio built with Next.js 16 (App Router, under `src/app/`), React 19 and Tailwind CSS v4.

- **Routing**: `src/app/layout.jsx` holds the `<html>` shell and the page metadata (title and favicon). `src/app/page.jsx` is a server component that renders `components/Home.jsx`. `src/app/about/page.jsx` renders `About` on its own. `/?preview=about` does the same thing through `searchParams`, which makes `/` render dynamically. Removing that preview param would let `/` be prerendered as a static page.
- **Client components**: every file in `src/components/` begins with `"use client"` because they all use hooks, framer-motion or browser APIs. Keep that directive on new interactive components. Browser APIs (`window`, `matchMedia`) are only touched inside effects and event handlers, and that has to stay true so server rendering doesn't crash.
- **Page composition** happens in `components/Home.jsx`. It renders `SiteHero`, `Intro`, `SelectedWork`, `Clients`, `ContactSection` and `SiteFooter`. `Preloader` (a Lottie animation, previously shown for a fixed 2s), `Navbar`, `Contact`, `Footer` and `WorkflowAutomationCard` exist but are **not currently rendered**. To show one, add it there.
- **Imports**: the `@/*` alias maps to `src/*` (`jsconfig.json`). Component filenames are inconsistently cased (`navbar.jsx`, `service.jsx`, `projects.jsx` next to `Hero.jsx`, `About.jsx`), so imports must match the exact case.
- **Tailwind v4** runs through PostCSS (`postcss.config.mjs` with `@tailwindcss/postcss`). There is no `tailwind.config.js`. `src/app/globals.css` loads the Google Fonts (that `@import url(...)` must stay above `@import "tailwindcss"`) and defines shared `@apply` classes (`.section`, `.sectioneven`, `.title`, `.logos` and others). Reuse those classes for new sections.
- **Styling is mixed.** Components combine Tailwind classes with large inline `<style>{`...`}</style>` blocks or `style={{}}` objects (`About.jsx`, `projects.jsx`, `work.jsx`). `resume.jsx` imports its own `resume.css`.
- **Animation is GSAP.** Import `gsap`, `ScrollTrigger`, `Flip`, `useGSAP`, `revealOnScroll` and `prefersReducedMotion` from `@/lib/gsap`, which registers the plugins and defines the `"site"` ease (`cubic-bezier(.22,1,.36,1)`). Run animations inside `useGSAP` with a `scope` so they're cleaned up. The unrendered legacy components (`Hero.jsx`, `Footer.jsx`, `service.jsx`, `workflowautomationcard.jsx`) still use `framer-motion`.
- **UI primitives are shadcn/ui** (Radix, `radix-nova` style, JS) in `src/components/ui/`. Add more with `npx shadcn@latest add <name>`. The CLI rewrites the utils import to `from "cn"`, so after adding a component, change it back to `from "@/lib/utils"` and make sure the unrelated `cn` npm package didn't get installed. Theme tokens (`--primary` is brand yellow `#F0C020`) live in `globals.css`. The radius scale is deliberately left on Tailwind defaults.
- **Static assets** live in `public/` and are referenced by root-absolute paths like `/Profile.jpg`. Several filenames contain spaces. Images use plain `<img>` tags, not `next/image`.
- **Contact form** (`Contact.jsx`) sends mail client-side through `@emailjs/browser`, using `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` from `.env` (gitignored). Next only exposes variables with the `NEXT_PUBLIC_` prefix to the browser.
- **Known lint errors that existed before the migration**: the stricter React Compiler hook rules flag refs read during render in `About.jsx` (`react-hooks/refs`, `set-state-in-effect`), plus unescaped apostrophes in `Contact.jsx`. These errors don't block `next build`.
- `services_section_premium.html` in the repo root is a standalone, untracked design mockup. It is not part of the build.
- `dist/` is leftover output from the old Vite build and can be deleted.
