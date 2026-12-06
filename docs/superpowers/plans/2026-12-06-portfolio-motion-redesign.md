# Portfolio Motion Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the current restrained portfolio into a motion-rich one on the original dark indigo/purple look, keeping the thermal-ticket hero and adding CV content.

**Architecture:** Reusable motion primitives in `components/motion/` (Motion for pointer/scroll-driven effects, CSS for constant ones). Sections consume them; copy stays in `lib/translations.ts`, project data in `lib/projects.ts`.

**Tech Stack:** Next.js 16.5, React 19, Tailwind CSS 3, `motion@15` (`motion/react`), next-themes.

**Spec:** `docs/superpowers/specs/2026-12-06-portfolio-motion-redesign-design.md`

## Global Constraints

- Animate only `transform`, `opacity` (and `clip-path`); never width/height/top/left/margin.
- Every effect has a `prefers-reduced-motion` path (fade only or static); Motion wrapped in `<MotionConfig reducedMotion="user">`.
- Pointer effects (cursor, tilt, magnetic, spotlight) only when `(hover: hover) and (pointer: fine)`.
- Easing `cubic-bezier(0.23, 1, 0.32, 1)` for entrances; springs `{ type: 'spring', duration: 0.5, bounce: 0.2 }` for pointer-follow; UI feedback ≤ 250 ms.
- Name: "Cristhian Campos". Email: `cristhiancampos187@gmail.com`. No phone, no street address.
- No test runner exists in this repo; each task's gate is `npx tsc --noEmit`, `npx eslint .` and `npx next build` all clean, plus the browser check named in the task.

## Review Focus

- Touch phones: no custom cursor, no tilt/magnetic jitter, nothing stuck in a hover state (Task 7 mobile check).
- Reduced motion on: all content visible, no movement, ticket shown printed (Task 7 emulation check).
- Switching language mid-typing: the roles line restarts cleanly with the new language, no mixed text (Task 4 check).
- Narrow screens (375 px): marquee, tilted cards and large email cause no horizontal scroll (Task 7 `scrollWidth === innerWidth`).
- Background tab / slow phone: in-view reveals never leave content invisible (reveals use `once` and start from opacity ≥ 0 only while observed; Task 7 checks every section visible after a full scroll).

---

### Task 1: Palette, fonts, dependency and CV content

**Files:**
- Modify: `package.json` (add `motion@15`), `tailwind.config.js`, `app/globals.css`, `app/layout.tsx`, `lib/translations.ts`, `lib/projects.ts`

**Interfaces:**
- Produces: Tailwind colors `bg, surface, ink, muted, line, brand (indigo #6366f1), brand2 (purple #a855f7), lane (#F2C230), paper, thermal`; utility classes `.display`, `.heading`, `.glass`, `.gradient-text`, `.btn-brand`, `.btn-ghost`, `.link`; `Dict` gains `hero.name`, `hero.roles: string[]`, `hero.stats: {value: number, suffix?: string, label: string}[]`, `education: {title, items: {period, title, place, description}[]}`, `about.marquee: string[][]` (2 rows); `links.email = 'cristhiancampos187@gmail.com'`.

- [ ] Step 1: `npm install motion@15`.
- [ ] Step 2: Dark default tokens `--bg 10 10 15`, `--surface 24 24 31`, light tokens kept; fonts Archivo (`--font-archivo`, axes wdth) + JetBrains Mono (`--font-mono`); metadata title "Cristhian Campos, desarrollador full stack".
- [ ] Step 3: Translations ES/EN with CV facts: Universidad Piloto de Colombia, Seccional Alto del Magdalena (Girardot) ago 2021 – ago 2026; Inglés B2, Oxford Centre (Ibagué) 2021–2022; "IA Explorador G50-1P", Tech Talento (Girardot) jul–ago 2025. Stats: projects = `PROJECT_COUNT`, "2023" since, "B2" English.
- [ ] Step 4: Gate: tsc, eslint, build clean. Commit `feat: dark indigo palette and CV content`.

### Task 2: Motion primitives

**Files:**
- Create: `components/motion/Reveal.tsx`, `Magnetic.tsx`, `Tilt.tsx`, `Counter.tsx`, `Marquee.tsx`, `usePointerFine.ts`

**Interfaces:**
- Produces:
  - `usePointerFine(): boolean` — true only for `(hover: hover) and (pointer: fine)`.
  - `<Reveal delay?: number y?: number as?: 'div'|'li'|'section' className?>` — whileInView once, opacity 0→1, y 24→0, 600 ms ease-out.
  - `<Stagger gap?: number className?>` + `<StaggerItem className?>` — 60 ms stagger.
  - `<Magnetic strength?: number (default 0.25)>` — spring follow of pointer offset.
  - `<Tilt max?: number (deg, default 8) spotlight?: boolean className?>` — rotateX/Y by pointer, spotlight via CSS vars on the element itself.
  - `<Counter to: number duration?: number suffix?: string>` — counts up once in view, tabular-nums; renders `to` immediately under reduced motion.
  - `<Marquee items: string[] reverse?: boolean>` — CSS `translateX(-50%)` linear loop, pauses on hover, static wrap under reduced motion.
- [ ] Step 1: Implement each with `motion/react` (`useInView`, `useSpring`, `useMotionValue`, `useReducedMotion`).
- [ ] Step 2: Gate clean. Commit `feat: motion primitives`.

### Task 3: Global effects and header

**Files:**
- Create: `components/motion/Cursor.tsx`, `ScrollProgress.tsx`, `Orbs.tsx`
- Modify: `components/Header.tsx`, `components/LanguageProvider.tsx`, `app/page.tsx`, `app/layout.tsx` (MotionConfig)

**Interfaces:**
- Consumes: `usePointerFine`, `Magnetic`.
- Produces: `<Cursor/>` (dot + spring ring, ring scales ×2.5 over `a,button,[data-cursor]`), `<ScrollProgress/>` (`useScroll` scaleX), `<Orbs variant?: 'hero'|'contact'/>` (CSS drift + `useScroll` parallax y). `LanguageProvider` exposes `locale` change; `page.tsx` wraps `<main>` in a `motion.div` keyed by locale with a 200 ms opacity crossfade.
- [ ] Step 1: Implement; header glass on scroll, active-section pill with `layoutId`.
- [ ] Step 2: Browser: cursor follows and grows on links (desktop); switch ES↔EN fades. Gate clean. Commit.

### Task 4: Hero

**Files:**
- Create: `components/Ticket.tsx` (moved from Hero), `components/TypedRoles.tsx`
- Modify: `components/Hero.tsx`

**Interfaces:**
- Consumes: `Tilt`, `Magnetic`, `Counter`, `Orbs`, `t.hero.*`.
- Produces: `<TypedRoles roles: string[]/>` — resets index and text when `roles` changes (key by locale); all timers cleared on unmount.
- [ ] Step 1: Name line + headline words revealed one by one (40 ms stagger, y 100%→0 inside overflow-hidden), typed roles, magnetic CTAs, 3 counters, ticket printing (existing CSS) wrapped in `Tilt max=10`.
- [ ] Step 2: Browser: switch language while roles are typing → new language starts fresh. Gate clean. Commit.

### Task 5: Projects

**Files:**
- Modify: `components/Projects.tsx`, `components/ProjectPreview.tsx`

**Interfaces:**
- Consumes: `Tilt`, `Reveal`, `Stagger`, `Counter`.
- [ ] Step 1: Featured cards: glass + `Tilt max=5 spotlight`; preview animations start in view: POS ticket uses `.printing`, bars scaleY from 0 with 60 ms stagger (origin bottom), MiPlata balance `Counter to=412300`, chat bubbles appear in sequence with a typing-dots bubble between.
- [ ] Step 2: More-projects rows in `Stagger`; row hover slides a gradient bar via `scaleX`.
- [ ] Step 3: Gate clean. Commit.

### Task 6: Timeline, About, Contact

**Files:**
- Create: `components/Timeline.tsx`
- Modify: `components/Experience.tsx` (uses Timeline for experience + education), `components/About.tsx`, `components/Contact.tsx`, `components/Section.tsx`

**Interfaces:**
- Consumes: `Reveal`, `Marquee`, `Magnetic`, `Orbs`.
- Produces: `<Timeline items: {period,title,place,description}[]/>` — vertical line `scaleY` bound to `useScroll({ target, offset: ['start 80%','end 60%'] })`, dots pop in.
- [ ] Step 1: Experience and Education sections (Education new nav item "Formación"/"Education").
- [ ] Step 2: About: bio reveal + two marquee rows opposite directions + tools list.
- [ ] Step 3: Contact: big gradient email inside `Magnetic strength=0.15`, copy button, orbs.
- [ ] Step 4: Gate clean. Commit.

### Task 7: Verification

- [ ] Step 1: `npx next build` clean.
- [ ] Step 2: Browser desktop (1366×860, dark and light): every section visible after full scroll; screenshots of hero, projects, timeline, contact.
- [ ] Step 3: Mobile 375×812: no cursor, `document.documentElement.scrollWidth === innerWidth`, menu works.
- [ ] Step 4: Reduced motion emulation: content visible, ticket printed, marquee static.
- [ ] Step 5: Commit `chore: verify motion redesign` (only if fixes were needed).
