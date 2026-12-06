# Portfolio motion redesign — design

Approved by Cristhian on 2026-12-06.

## Intent

The restrained redesign (concrete grey, one CSS load animation) read as "muy simple". Cristhian wants the site to impress: lots of visible, smooth motion, closer to the look he had before (dark, indigo/purple gradients, glass), while keeping the thermal-ticket hero that is unique to his work (POS systems that print tickets).

## Goals

- Rich motion across the whole page that feels fluid on laptops and phones.
- Content from his CV: name **Cristhian Campos**, education, English B2, Tech Talento AI course.
- Keep everything fixed in the previous pass: no broken CV link, no fake blog, no duplicates, bilingual, SEO assets.

## Non-goals / anti-goals

- No phone number or street address on the site.
- No jank: motion only on `transform`/`opacity` (plus `clip-path`), no layout-animating properties.
- Not a motion-sickness machine: `prefers-reduced-motion` gets fades only.

## Approaches considered

1. **Motion (motion/react) + CSS — chosen.** Motion for pointer-driven and scroll-linked effects (cursor, tilt, magnetic, in-view reveals, timeline progress, crossfades); CSS keyframes for constant/predetermined motion (ticket print, orbs, marquee) since those run on the compositor.
2. CSS only — cannot do cursor-following tilt, springs or scroll-linked progress cleanly.
3. GSAP / Lenis — extra dependencies with no gain over Motion for this scope.

## Design

- **Base:** original dark palette (#0a0a0f family) with indigo #6366f1 → purple #a855f7 gradients, glass surfaces; light mode kept. Yellow #F2C230 only as a ticket detail. Type: Archivo (wide, headings), Inter-free; JetBrains Mono for ticket/code.
- **Global:** custom cursor (dot + spring ring, grows over interactive elements, off on touch), scroll progress bar, gradient orbs with parallax.
- **Hero:** "Cristhian Campos", headline words revealing one by one, typed roles line, magnetic CTAs, animated counters (projects, since 2023, English B2), thermal ticket printing and tilting in 3D with the pointer.
- **Projects:** featured cards with 3D tilt + cursor spotlight; previews animate when in view (ticket prints, bars grow, balance counts up, chat types). "More projects" rows reveal in a stagger.
- **Experience + Education (new):** timeline whose line draws with scroll progress.
- **About:** two-row infinite tech marquee in opposite directions + bio.
- **Contact:** large magnetic email, copy-with-confirmation, glowing orbs.
- **Locale/theme switch:** short crossfade.
- **Data:** CV email `cristhiancampos187@gmail.com`; Universidad Piloto de Colombia (Girardot) 2021–2026; Oxford Centre B2 2021–2022; Tech Talento "IA Explorador" Jul–Aug 2025.

## Left to the builder

Exact durations/springs (from the animate skill's tables), component split, copy wording beyond the CV facts.
