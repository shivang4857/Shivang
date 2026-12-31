# Revamp plan: conversational portfolio (targeted evolution, not a new concept)

Design read: developer portfolio for recruiters, founders and engineers, with a dark warm editorial-tech language
(single gold accent kept), leaning toward native CSS + Tailwind v4 + framer-motion + GSAP (existing), Geist type, Phosphor icons.
Dials: VARIANCE 6 / MOTION 5 / DENSITY 4. Mode: redesign-preserve (IA mostly stable, anchors kept except Education).
Inspiration (awards research): the best engineer portfolios behave like the product they build (instrument-panel feel),
and show their record as plain counts, not decoration. Our chat IS the product, so it stays the centerpiece.
No public Meta web component library fits this stack, so: Phosphor icons + existing framer-motion/GSAP, no new UI kit.

## Cuts (slop removal)
1. Hero: drop zenquotes fetch + random quote, random headline, per-letter animation, `return null` until mount.
2. Remove "Chapter 0X" eyebrow rows from every section (rule: <= 1 eyebrow per 3 sections; we keep 0).
3. Remove poetic filler copy (Craft/Journey/Dialogue, footer quote, "Always listening", cringe chat greetings/placeholders).
4. Em-dashes and en-dashes out of all source copy and the chat context/prompt.
5. Hand-rolled SVG icons and glyph "icons" replaced with Phosphor.
6. `<link>` Google Fonts + serif display (DM Serif/Inter/Plex) replaced by next/font Geist + Geist Mono.
7. Raw `window.addEventListener('scroll')` in Header replaced by framer `useMotionValueEvent`.
8. `100vh` replaced by `100dvh`.

## Structure
- Fold Education into About (2 short rows) and delete the standalone section + nav entry.
- Contact: email as the primary row, GitHub/LinkedIn/X/CV as 2x2, drop the duplicate "ask assistant" card (header owns that intent).
- Footer: name, icon links, (c) line. Nothing else.
- Section headings become plain: About, Stack, Experience, Projects, Writing, Contact.

## Chat endpoint and context
- API accepts optional `history` (last 6 turns, validated), per-IP rate limit (in-memory, 12 req/min), prompt-injection note, answers tagged to context.
- Client sends history. Context refreshed to match site (education fold, writing, links). System prompt em-dashes removed.

## Motion (choreography)
- Hero: headline (lead) 0ms, subtext +80ms, chat +140ms, one rise of 12px, fade only for the rest. Reduced motion: no movement.
- Global `prefers-reduced-motion` CSS guard.

## Verify
- `tsc --noEmit`, `eslint` on touched files, `next build`, dev server screenshot at 1440 and 390 wide, grep for em-dashes and `Chapter`.

## Review
Done: all items above, plus removed the div-built fake terminal (ProjectTerminal + invented CLI content + fake LIVE badge),
filler hint strings, Impact snapshot tiles, and fixed the python/script pre-filter regex. Hero no longer gated on mount (no hydration mismatch:
random greeting/placeholder made deterministic).
Proof: tsc clean, next build OK, eslint clean except pre-existing ThinkingIndicator set-state-in-effect, 0 console/page errors at 1440 and 390,
0 em-dashes, 0 "Chapter", API checked for 400/redirect/junk history/429.
Not verified: live model answers (OPENAI_API_KEY is commented out locally).
Follow-ups: fix ThinkingIndicator lint, add real writing posts, consider real project screenshots.
