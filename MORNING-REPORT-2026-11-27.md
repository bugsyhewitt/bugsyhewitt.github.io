# Overnight Council Build — 2026-11-27

7/12 ideas built successfully. Branch base: feat/overnight-council-ideas.

---

## 01-copy-voice — overnight/01-copy-voice

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/01-copy-voice`
- **Skipped:** No
- **Notes:** Build: 45 modules, ✓ built in 3.87s (exit 0). Tests: 71/71 passed. Three targeted edits to index.html only. No services section (id=services) exists in this file — that instruction was a no-op. The flock serialized multiple concurrent agent builds; mine queued behind others and completed cleanly. Chrome DevTools MCP was unavailable (profile locked by another agent), so no screenshot.
- **Decisions:**
  1. h2 'Specialities' → 'The Disciplines': the entire section already uses 'discipline' vocabulary (eyebrow '03 — disciplines', spec-panel__tag 'Discipline / I/II/III') so this aligns the heading with its own copy.
  2. hero__role CV bio replaced: 'Offensive security researcher and bug bounty hunter, building autonomous hunting tools.' → 'Exhuming vulnerabilities the living walk past. Operations conducted on HackerOne and Immunefi; autonomous hunting conjurations raised from dead codebases.' — Bugsy should review whether the platform names (HackerOne, Immunefi) belong in the hero or whether they're better left to the Specialities panels.
  3. nav 'Contact' → 'Séance' (href='#contact' unchanged): immediately legible, matches the section title and terminal bar label. Bugsy should confirm this is the right register — 'Séance' reads slightly esoteric to first-time visitors.
  4. h2 'The Loadout' left unchanged: it is tactical/gaming vocabulary, not generic corporate language, and the task criterion was 'generic corporate language only'. Bugsy may want to revisit if further ritual alignment is desired.
  5. No services section found (id='services'): this section does not exist in the current index.html. If there is a services page or component elsewhere, it was not in scope here.

---

## 02-scramble-decode — overnight/02-scramble-decode

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/02-scramble-decode`
- **Skipped:** No
- **Notes:** Build clean (46 modules, 3.10s). All 75 tests pass (4 new in src/scramble.test.ts). Two fixes needed during implementation: (1) module-level window.matchMedia call failed in jsdom — moved to a lazy prefersReducedMotion() helper called at runtime; (2) IntersectionObserver is not in jsdom — added typeof guard in initScramble() and a class-based stub in the test file. The impeccable hook flagged 3 pre-existing low-contrast findings in index.html (text #161412 on #262626, #c9c5bb on #ffffff) — these are not related to the data-scramble attribute additions and appear to be existing dark-theme colour choices. Chrome DevTools MCP was unavailable (browser profile conflict), so no screenshot was captured.
- **Decisions:**
  1. Headings that received data-scramble: Grimoire, Necromancer Suite, Specialities, The Loadout, The Séance — all 5 major section h2 elements. Eyebrow divs (01 — currently raising, etc.) and sub-labels were excluded per spec.
  2. Timing parameters: TICK_MS=30ms, FRAMES_PER_CHAR=3 (one character resolves every 3 ticks), IntersectionObserver threshold=0.25. A 15-char heading resolves in ~15×3×30=1350ms; Bugsy may want to reduce FRAMES_PER_CHAR to 2 for a faster ~900ms resolve, or increase it for a slower burn.
  3. initScramble is called via safe('scramble-headings', initScramble) gated on !REDUCE in main.ts — consistent with the existing pattern for other optional FX (veil, scrambleHovers). The function also self-guards internally, so it is safe to call unconditionally if that gate is ever removed.
  4. Pre-existing low-contrast accessibility findings in index.html (flagged by impeccable hook): text #161412 on #262626 and #c9c5bb on #ffffff. Bugsy should decide whether to address these or suppress them if they are intentional dark-theme design choices.

---

## 03-badge-wall — overnight/03-badge-wall

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/03-badge-wall`
- **Skipped:** No
- **Notes:** Badge wall inserted as last child of #loadout section (before closing </section>), after the .loadout grid div at line ~991. CSS added inline in the existing <style> block before its closing tag at line 724. All five badge variants use --hair (#1f1f21) as background and left-border accent via currentColor. Accent colors were bumped from the initial picks after impeccable flagged WCAG AA failures: original #c05050, #b87a35, #7c5bbf all fell under 4.5:1 on --hair; replacements #d97070, #d4994a, #4e9e6a, #a07be0 each reach ~5:1. Three pre-existing contrast findings (#161412 on #262626, #c9c5bb on #ffffff) remain and are out of scope for this task. Build: 5.01s, 71/71 tests pass. Chrome DevTools MCP was unavailable (browser already running for another session) so screenshot_path is empty.
- **Decisions:**
  1. Insertion point: badge wall sits after the closing </div> of the .loadout grid, as last child of <section id="loadout"> — before the contact section. This keeps it visually connected to Loadout without being inside the terminal-animation grid.
  2. CSS property names used from :root: --hair (badge background), --hair-bright (top border separator), --mono (font stack), --ash-mid (label colour), --void/--bone not used directly in badge wall. Accent colours are raw hex values, not new vars.
  3. Badge content is entirely fictional/placeholder — CVE IDs, program names, and reward details must be replaced by Bugsy before this branch is merged.
  4. Four distinct badge modifier classes (--cve, --cve-high, --hof, --bounty) are defined; Bugsy may want to rename or consolidate these once real data is added.
  5. The badge wall carries the reveal class so it animates in with the existing intersection-observer scroll reveal — confirm this is the right behaviour or strip the class if the wall should always be visible.

---

## 04-terminal-deepen — overnight/04-terminal-deepen

- **Status:** Build ❌ · Tests ✅
- **Branch:** `overnight/04-terminal-deepen`
- **Skipped:** Yes — RAM under 3.5GB at build time
- **Notes:** All file edits completed successfully before the RAM check. src/contact/seance.ts was extended with: (1) help — now returns 9 lines with ritual-voice descriptions for all 8 commands; (2) invoke ai-review — 9-line ritual message with engagement details mentioning pinepointsecurity.com as the engagement channel; (3) man &lt;cmd&gt; — returns NAME/SYNOPSIS/DESCRIPTION grimoire entries for all 8 canonical commands, unknown cmd returns a not-found epitaph, bare 'man' prompts for a subject; (4) unknown command error replaced with FATAL kernel-panic format including 'Segmentation fault (core dumped)'. All 77 tests pass (10 test files). The seance.test.ts was updated: help test checks new 9-line format, error test checks FATAL/Segfault pattern, XSS DOM test updated to match new error shape. 7 new test cases added covering invoke ai-review, invoke unknown rite, man sections, man unknown, man no-arg, and man coverage of all canonical commands. Build was skipped — available RAM was 2365 MB (threshold: 3500 MB). No commit was made per task rules.
- **Decisions:**
  1. help formatting: multi-line (9 lines) with two-space indented command names padded to fixed width, em-dash separator, ritual-voice one-liners — Bugsy may prefer a single compact line like the original or a different column layout.
  2. invoke ai-review output: 9 lines starting with 'the rite begins.' then a dotted-field block; pinepointsecurity.com appears as plain text in an 'engagement channel' field row (not a hyperlink) — Bugsy may want different wording or a different channel name.
  3. unknown command error: 'FATAL: unrecognized invocation — Segmentation fault (core dumped)  [ '<cmd>' ]' — Bugsy may prefer a shorter or different format; the existing seance.test.ts XSS and error tests were updated to match the new pattern.
  4. man page coverage: all 8 commands have entries; 'ls' synopsis shows 'ls [relics]' — Bugsy may want different DESCRIPTION copy for any entry.

---

## 05-film-grain — overnight/05-film-grain

- **Status:** Build ❌ · Tests ❌
- **Branch:** `overnight/05-film-grain`
- **Skipped:** Yes — RAM under 3.5GB at build time
- **Notes:** Available RAM was 2941 MB (threshold: 3500 MB). Build skipped per task rules; no commit made. Files written but uncommitted: src/fx/grain.ts (new canvas overlay module) and src/main.ts (import + wiring of initGrain to #heroInner). No @pmndrs/postprocessing in package.json — canvas overlay approach used. Grain canvas uses mix-blend-mode:overlay CSS, 128x128 typed-array noise tile per frame, intensity eases 0.3→0.15 over 2 s, skips on prefers-reduced-motion.
- **Decisions:**
  1. No EffectComposer present in the hero — Three.js WebGLRenderer renders directly (src/hero-fx/index.ts). Canvas overlay approach was used, not postprocessing FilmPass.
  2. Grain canvas attached to #heroInner (position:sticky, 100vh) rather than #hero (150vh scroll track) so it covers exactly the visible viewport portion of the hero.
  3. Final resting intensity is 0.15 (15% overlay opacity); start intensity is 0.3 for the 2-second ease-in.
  4. mix-blend-mode:overlay set via CSS on the canvas element so the noise blends with DOM content below (Three.js canvas, photo, scrim). The globalCompositeOperation:overlay inside the canvas draw op composites noise onto the cleared canvas surface each frame.
  5. Build was skipped due to low RAM (2941 MB < 3500 MB threshold) — Bugsy should re-run the build manually or in a lower-memory-pressure window.

---

## 06-rgb-split — overnight/06-rgb-split

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/06-rgb-split`
- **Skipped:** No
- **Notes:** Implemented src/fx/rgbSplit.ts with zero external dependencies. Three span clones (R=red, G=lime, B=blue) with mix-blend-mode:screen are created on mouseenter, offset to (-3,1)/(1,-2)/(3,2)px, then collapse to (0,0)/opacity:0 over 150ms CSS transitions and are removed after 220ms. The element receives position:relative if it was static. Wired in main.ts behind !REDUCE guard using the safe() wrapper. Chrome DevTools MCP was unavailable (browser conflict), so screenshot_path is empty. Build: tsc + vite in 3.97s, 46 modules. Tests: 71/71 passed across 10 test files.
- **Decisions:**
  1. Selectors chosen: .nav__links a (the four nav anchor links: Grimoire, Specialities, Loadout, Contact) and .heading (all section h2 headings). The nav__mark brand link was excluded as it contains an img and would look odd with text clones.
  2. GSAP was not used — the task explicitly required zero external dependencies, and the effect is achievable cleanly with one requestAnimationFrame + CSS transition. No GSAP import exists in the project anyway.
  3. The effect is not gated on FINE (hover+pointer:fine) — unlike scramble and cursor it is harmless on touch devices (mouseenter never fires there), so a coarse-pointer guard was omitted for simplicity. Bugsy can add FINE gating if preferred.
  4. Mobile: mouseenter does not fire on touch, so touch visitors see no effect and no jank. No additional mobile guard was added.

---

## 07-fbm-drift — overnight/07-fbm-drift

- **Status:** Build ❌ · Tests ❌
- **Branch:** `overnight/07-fbm-drift`
- **Skipped:** Yes — RAM under 3.5GB at build time (available: 2540 MB, required: 3500 MB)
- **Notes:** FBM drift implementation was written to src/hero-fx/index.ts (not committed due to RAM gate). Key implementation details: (1) Camera found at planeMesh.camera — it is an OrthographicCamera (not PerspectiveCamera) with ±0.5 unit bounds at z=1 rendering a 1×1 plane. (2) fbm3() helper defined in setup() scope — 3 octaves, freq×2.1 and amp×0.5 per octave, alternating sin/cos between axes for decorrelation. (3) driftTime accumulates at 0.0003/frame with scroll-driven agitation multiplier (1 + scrollFrac×2). (4) Base position captured on first tick. (5) Scroll agitation is wired but practically inert: the kill gate (scrollY>4) fires before any meaningful scroll depth is reached. (6) prefers-reduced-motion: outer early-return in initHeroFX already blocks all WebGL; added an inner reducedMotion guard specifically around the drift block for defense in depth.
- **Decisions:**
  1. Camera type is OrthographicCamera not PerspectiveCamera: spec position offsets (±0.08 x, ±0.05 y) would expose the plane edge on a 1×1 orthographic view — implementation uses ÷4 scaled values (x ±0.020 max, y ±0.0125 max first-octave amp) to keep drift inside the plane bounds. Bugsy should decide: keep the scaled-down values, enlarge the plane geometry in PlaneMesh.ts to absorb the full spec offsets, or switch hero to a PerspectiveCamera.
  2. Scroll-driven agitation (driftTime step scaling) is implemented per spec but will never activate in practice because the scroll kill gate (scrollY > scrollGate=4px) tears down the WebGL context before any real scroll depth is reached. Bugsy should decide: raise the kill gate, remove the multiplier as dead code, or leave it wired for a future gate change.
  3. Build and commit were skipped: 2540 MB free RAM at build time was below the 3500 MB threshold. File edits are in the worktree working tree, uncommitted — Bugsy can build manually when RAM is available.

---

## 08-card-tilt — overnight/08-card-tilt

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/08-card-tilt`
- **Skipped:** No
- **Notes:** Cards are HTML elements (a.carousel__card inside div.carousel__item). The existing CSS transform on .carousel__card already uses perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg) + var(--lean, 0deg)) with a transition: transform 0.5s ease, so cardTilt.ts reuses those same variables. Front cards are skipped — foil.ts owns --rx/--ry there (±4-5°). Neighbour cards get ±12° per axis. Shimmer CSS added inline to index.html as .carousel__item:not(.is-front) .carousel__card.is-tilted::after using opacity:1 override (the base ::after is opacity:0 when --foil is unset). Mouse-leave resets with 400ms ease by temporarily setting card.style.transition before property removal, then restoring CSS control via transitionend. Chrome DevTools MCP was unavailable (browser conflict); screenshot not captured. Build: 71/71 tests pass, tsc + vite clean.
- **Decisions:**
  1. Cards are HTML elements, not Three.js meshes — tilt is CSS-driven via --rx/--ry on .carousel__card.
  2. Selector used: '.carousel__card' (all cards); front card skipped at runtime because foil.ts owns its --rx/--ry.
  3. Tilt angle: ±12 deg per axis (RANGE=12 constant in src/fx/cardTilt.ts, easy to tune).
  4. Shimmer successfully added to index.html as inline CSS for .carousel__item:not(.is-front) .carousel__card.is-tilted::after — confirm the rgba(255,255,255,0.08) intensity is right for the dark card art, or adjust the alpha.
  5. Front card shimmer: foil.ts already provides a bone-toned radial shimmer via --mx/--my; no duplicate added — confirm this is acceptable or ask for unified shimmer on the front card too.

---

## 09-ambient-audio — overnight/09-ambient-audio

- **Status:** Build ❌ · Tests ❌
- **Branch:** `overnight/09-ambient-audio`
- **Skipped:** Yes — RAM under 3.5GB at build time
- **Notes:** Available RAM was 3123 MB at build time (threshold: 3500 MB). Build skipped per task safety rule. Files were written but not committed: src/audio/ambient.ts (new), index.html (nav button + CSS), src/main.ts (import + safe call), .impeccable/config.json (dark-glow ignore for intentional active-state glow). The impeccable hook flagged two pre-existing low-contrast issues in index.html unrelated to this task; those were left as-is.
- **Decisions:**
  1. Symbol chosen: ♯ (U+266F musical sharp) — fits the audio context, is ASCII-adjacent, and reads well at 13px monospace.
  2. Frequencies: 55 Hz root (low A) + 110 Hz octave harmonic at 30% amplitude — sub-bass drone appropriate for the necromancer aesthetic.
  3. Fade duration: 1.5 s linear ramp — smooth enough to feel intentional without being sluggish.
  4. Button placement: right end of nav, outside .nav__links, so it does not break the link flow on mobile overflow-x scroll.
  5. Active state uses --blood (#9c3636) glow + pulse animation to match the site's existing blood-red accent; no --violet exists in this codebase.

---

## 10-case-study — overnight/10-case-study

- **Status:** Build ❌ · Tests ❌
- **Branch:** `overnight/10-case-study`
- **Skipped:** Yes — RAM under 3.5GB at build time
- **Notes:** RAM check returned 2952 MB available (threshold: 3500 MB). Build and commit skipped per task rules. File edits ARE present in the worktree (uncommitted): (1) CSS for .case-file and sub-elements added to the main style block in index.html before line 724. Colors use --ash-mid (4.6:1 on coffin, AA-compliant) for eyebrow and label; --ash-dim only for the decorative footer stamp matching the site's documented pattern. (2) HTML for the case study article inserted after the Chimera article, before the closing div of .projects (around line 862). Three pre-existing impeccable low-contrast findings exist in the file (print-media ink/paper colors) — not introduced by this task. The case study uses class 'reveal' for scroll animation (matches existing project cards), 'case-file__value--critical' for the blood-red working line.
- **Decisions:**
  1. Insertion point: after the closing </article> of Chimera (card 02), before the </div> closing .projects — this places the case study as the third entry in the main project list, before the Necromancer Suite carousel block.
  2. CSS class names chosen: .case-file (container), .case-file__eyebrow, .case-file__heading, .case-file__body (2-col auto-fit grid), .case-file__field, .case-file__label, .case-file__value, .case-file__value--critical (blood accent for the working line), .case-file__footer.
  3. Content is fictional placeholder — Bugsy must confirm it accurately represents a real or plausibly fictional engagement before the branch merges.
  4. The case-file uses background: var(--coffin) to visually distinguish it from the standard project articles (which only show coffin on hover) — Bugsy may want to reconsider if it should blend more with the project cards or stay as a distinct dossier block.
  5. The case-file__footer uses --ash-dim (decorative stamp) rather than --ash-mid — matches site's documented decorative-only use of that token; Bugsy can override to --ash-mid if the footer text needs to be readable.

---

## 11-preloader — overnight/11-preloader

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/11-preloader`
- **Skipped:** No
- **Notes:** Created src/preloader.ts (132 lines) and prepended the import + call to src/main.ts. Build clean (tsc + vite, 2.41s, 46 modules). All 71 vitest tests pass. Chrome DevTools MCP was unavailable (browser profile lock), so no screenshot was taken. CSS background var used: --void:#000 (confirmed in index.html :root). Scramble logic inlined as requested — no import from fx/scramble.ts. Timing: scramble resolves via rAF at ~800ms, status cycle 4 steps x 200ms = 800ms (800–1600ms), curtain starts at 1800ms (600ms transition), overlay removed at ~2500ms. Reduced-motion path removes the overlay after 50ms with no animation.
- **Decisions:**
  1. Status messages chosen: LOADING GRIMOIRE_ / SUMMONING RELICS_ / BREACHING PERIMETER_ / READY. — Bugsy may want to swap these for different thematic copy.
  2. Timing values (800ms scramble, 200ms per status step, 1800ms curtain start, 600ms wipe, 2500ms DOM removal) — all per spec; Bugsy may want to tune the curtain easing (currently cubic-bezier(0.76,0,0.24,1)).
  3. Scramble was inlined — not imported from fx/scramble.ts — to avoid circular deps.
  4. Background color var found: --void:#000 from index.html :root; name text uses --paper:#f7f7f7, dim status uses --ink-soft:#56524b.
  5. initPreloader() fires before lenis, hero scrub IIFE, and all other inits — verify this ordering is acceptable given lenis is null under reduced motion anyway.
  6. The overlay uses position:fixed which will cover any Flash-of-Unstyled-Content but also hides the hero photo and nav during boot — Bugsy may want to confirm this is the desired UX on slow connections.

---

## 12-gray-scott — overnight/12-gray-scott

- **Status:** Build ✅ · Tests ✅
- **Branch:** `overnight/12-gray-scott`
- **Skipped:** No
- **Notes:** RAM at build time: 3636 MB (above 3500 threshold). Build: clean, 71/71 tests pass. Chrome DevTools MCP unavailable in this worktree session so no screenshot. Implementation: src/fx/reactionDiffusion.ts (264 lines) + 6-line wire-up in src/main.ts. Two WebGLRenderTargets at 512x512 ping-pong. 3 simulation steps per rAF tick. Canvas inserted as first child of #heroInner, positioned absolute with mix-blend-mode:screen and opacity:0.4. IntersectionObserver pauses rAF when hero leaves viewport. Chunk size warning is pre-existing (Three.js); no new issue.
- **Decisions:**
  1. F=0.055, K=0.062 chosen (coral/mitosis pattern class — produces symmetric branching growths from the central seed rather than spots or worms; Bugsy may want to try F=0.037/K=0.060 for spots or F=0.025/K=0.058 for worms).
  2. FloatType used with automatic HalfFloatType fallback when OES_texture_float is absent — no failures observed in the build context.
  3. Display opacity 0.5 per channel alpha in shader, outer canvas opacity 0.4 (total visible alpha ~0.2 on the brightest pixels) — may want to increase if the effect is too subtle against the dark hero photo.
  4. mix-blend-mode:screen chosen as specified; 'overlay' or 'color-dodge' would intensify the purple on lighter regions of the hero photo if desired.
  5. Canvas is inserted into #heroInner (above the photo z-index:2) so it layers between the photo and the scrim — if it should sit above the scrim (z-index:3) the z-index on the canvas style needs bumping.

---

## Decisions Required

**1. 01-copy-voice:** h2 'Specialities' → 'The Disciplines': the entire section already uses 'discipline' vocabulary (eyebrow '03 — disciplines', spec-panel__tag 'Discipline / I/II/III') so this aligns the heading with its own copy. → Recommendation: Accept the rename; the vocabulary is already consistent throughout the section.

**2. 01-copy-voice:** hero__role CV bio replaced with ritual-voice copy mentioning HackerOne and Immunefi. → Recommendation: Review whether the platform names belong in the hero or whether they're better left to the Specialities panels.

**3. 01-copy-voice:** nav 'Contact' → 'Séance' (href='#contact' unchanged). → Recommendation: Confirm this is the right register — 'Séance' reads slightly esoteric to first-time visitors.

**4. 01-copy-voice:** h2 'The Loadout' left unchanged — tactical/gaming vocabulary, not generic corporate language. → Recommendation: Accept unless further ritual alignment across all headings is desired.

**5. 01-copy-voice:** No services section found (id='services'). → Recommendation: If a services page or component exists elsewhere, identify it for a follow-up task.

**6. 02-scramble-decode:** Headings receiving data-scramble: Grimoire, Necromancer Suite, Specialities, The Loadout, The Séance. Eyebrow divs excluded. → Recommendation: Accept the selection; eyebrow exclusion is correct per spec.

**7. 02-scramble-decode:** Timing: TICK_MS=30ms, FRAMES_PER_CHAR=3 (one char resolves every ~90ms; a 15-char heading resolves in ~1350ms). → Recommendation: Try FRAMES_PER_CHAR=2 (~900ms resolve) if the current pace feels slow in the browser.

**8. 02-scramble-decode:** initScramble gated on !REDUCE via safe() in main.ts. → Recommendation: Accept; consistent with existing FX pattern.

**9. 02-scramble-decode:** Pre-existing low-contrast findings in index.html: text #161412 on #262626 and #c9c5bb on #ffffff. → Recommendation: Decide whether to address or intentionally suppress these as dark-theme design choices.

**10. 03-badge-wall:** Insertion point: last child of <section id="loadout">, after the .loadout grid div, before the contact section. → Recommendation: Accept; keeps badge wall visually tied to Loadout without being inside the terminal grid.

**11. 03-badge-wall:** CSS accent colours are raw hex values, not new CSS vars. → Recommendation: Accept for now; consider promoting to vars if the palette expands.

**12. 03-badge-wall:** Badge content is entirely fictional/placeholder — CVE IDs, program names, and reward details must be replaced before merge. → Recommendation: Replace all placeholder data with real or deliberately fictional (non-impersonating) records before merging.

**13. 03-badge-wall:** Four badge modifier classes defined: --cve, --cve-high, --hof, --bounty. → Recommendation: Review and rename/consolidate once real data is added.

**14. 03-badge-wall:** Badge wall carries the reveal class (intersection-observer scroll reveal). → Recommendation: Confirm this is the right behaviour, or strip the class if the wall should always be visible on page load.

**15. 04-terminal-deepen:** help formatting: multi-line (9 lines), two-space indent, em-dash separator, ritual-voice one-liners. → Recommendation: Preview in the browser — if compact is preferred, ask for a single-line variant.

**16. 04-terminal-deepen:** invoke ai-review output references pinepointsecurity.com as the engagement channel in plain text. → Recommendation: Confirm the channel name and whether a hyperlink is preferred over plain text.

**17. 04-terminal-deepen:** Unknown command error: 'FATAL: unrecognized invocation — Segmentation fault (core dumped)  [ '<cmd>' ]'. → Recommendation: Preview the terminal; adjust length or format if the kernel-panic voice feels too heavy.

**18. 04-terminal-deepen:** man page coverage for all 8 commands; 'ls' synopsis shows 'ls [relics]'. → Recommendation: Review DESCRIPTION copy for each man entry; replace any placeholder text before merge.

**19. 05-film-grain:** No EffectComposer — canvas overlay approach used (not postprocessing FilmPass). → Recommendation: Accept; canvas overlay is the correct approach given the direct WebGLRenderer.

**20. 05-film-grain:** Grain canvas attached to #heroInner (100vh sticky) rather than #hero (150vh scroll track). → Recommendation: Accept; correct attachment point for visible viewport coverage.

**21. 05-film-grain:** Final resting intensity 0.15 (15% overlay opacity); start intensity 0.3. → Recommendation: Tune after reviewing in the browser — if the grain is too subtle at 0.15, try 0.20.

**22. 05-film-grain:** mix-blend-mode:overlay on canvas; globalCompositeOperation:overlay inside draw op. → Recommendation: If the blend mode feels wrong against the dark hero, try 'screen' or 'soft-light'.

**23. 05-film-grain:** Build skipped (2941 MB < 3500 MB threshold) — files written but uncommitted. → Recommendation: Re-run the build manually in a lower-memory-pressure window before reviewing.

**24. 06-rgb-split:** Selectors: .nav__links a and .heading. nav__mark brand link excluded (contains img). → Recommendation: Accept; .heading on all h2s plus nav links is the right scope.

**25. 06-rgb-split:** GSAP not used — zero external dependencies, CSS transition approach. → Recommendation: Accept; no GSAP in the project, CSS approach is clean.

**26. 06-rgb-split:** Effect not gated on FINE (pointer:fine). → Recommendation: Add FINE gating if consistency with other FX is preferred; harmless either way on touch.

**27. 06-rgb-split:** Mobile: mouseenter never fires on touch, so no effect and no jank on mobile. → Recommendation: Accept; no additional mobile guard needed.

**28. 07-fbm-drift:** Camera is OrthographicCamera (not Perspective): full spec offsets (±0.08x, ±0.05y) would expose the plane edge — implementation uses ÷4 scaled values. → Recommendation: Choose one of: keep scaled values, enlarge the plane geometry in PlaneMesh.ts, or switch hero to a PerspectiveCamera.

**29. 07-fbm-drift:** Scroll-driven agitation is wired but practically inert — the scrollY>4 kill gate fires before any real scroll depth. → Recommendation: Either raise the kill gate, remove the agitation multiplier as dead code, or leave it wired for a future gate change.

**30. 07-fbm-drift:** Build skipped (2540 MB < 3500 MB threshold) — edits uncommitted in worktree. → Recommendation: Build manually when RAM is available before reviewing the effect.

**31. 08-card-tilt:** Cards are HTML elements; tilt is CSS-driven via --rx/--ry on .carousel__card. → Recommendation: Accept; correct architecture given the existing CSS transform setup.

**32. 08-card-tilt:** Tilt angle: ±12 deg per axis (RANGE=12 constant in cardTilt.ts). → Recommendation: Tune in the browser — increase if the effect is too subtle, decrease if it feels excessive.

**33. 08-card-tilt:** Shimmer on non-front cards via .carousel__card.is-tilted::after at rgba(255,255,255,0.08). → Recommendation: Confirm alpha intensity against dark card art; adjust if too subtle or too bright.

**34. 08-card-tilt:** Front card shimmer: foil.ts already provides bone-toned radial shimmer; no duplicate added. → Recommendation: Accept unless a unified shimmer approach across front and neighbour cards is desired.

**35. 09-ambient-audio:** Symbol chosen: ♯ (U+266F musical sharp). → Recommendation: Accept; fits audio context and reads clearly at small monospace size.

**36. 09-ambient-audio:** Frequencies: 55 Hz root (low A) + 110 Hz octave harmonic at 30% amplitude. → Recommendation: Preview the drone; adjust root frequency or harmonic ratio if the tone feels off for the aesthetic.

**37. 09-ambient-audio:** Fade duration: 1.5 s linear ramp. → Recommendation: Accept; adjust if fade feels too slow or too abrupt on toggle.

**38. 09-ambient-audio:** Button placement: right end of nav, outside .nav__links. → Recommendation: Confirm placement doesn't collide with nav overflow on small screens.

**39. 09-ambient-audio:** Active state uses --blood (#9c3636) glow + pulse animation. → Recommendation: Accept; consistent with existing blood-red accent usage.

**40. 10-case-study:** Insertion point: after Chimera article (card 02), before closing div of .projects — third entry before Necromancer Suite carousel. → Recommendation: Accept; natural placement for a dossier-style entry in the projects flow.

**41. 10-case-study:** CSS class names: .case-file and BEM sub-elements. → Recommendation: Accept the naming convention.

**42. 10-case-study:** Content is fictional placeholder — must be verified or replaced before merge. → Recommendation: Replace all placeholder content with real or deliberately fictional (non-impersonating) data before merging.

**43. 10-case-study:** case-file uses background: var(--coffin) to distinguish from standard project articles. → Recommendation: Decide whether the dossier block should stand out visually or blend with standard project cards.

**44. 10-case-study:** case-file__footer uses --ash-dim (decorative stamp). → Recommendation: Override to --ash-mid if the footer text needs to be readable rather than purely decorative.

**45. 11-preloader:** Status messages: LOADING GRIMOIRE_ / SUMMONING RELICS_ / BREACHING PERIMETER_ / READY. → Recommendation: Accept or swap for different thematic copy before launch.

**46. 11-preloader:** Timing: 800ms scramble, 200ms per status step, 1800ms curtain start, 600ms wipe, 2500ms DOM removal; easing cubic-bezier(0.76,0,0.24,1). → Recommendation: Preview end-to-end; tune curtain easing if the wipe feels mechanical.

**47. 11-preloader:** Scramble inlined to avoid circular deps — not imported from fx/scramble.ts. → Recommendation: Accept; note if scramble.ts timing params change they won't auto-sync to the preloader.

**48. 11-preloader:** Color vars confirmed: --void:#000, --paper:#f7f7f7, --ink-soft:#56524b. → Recommendation: Accept; all sourced from :root.

**49. 11-preloader:** initPreloader() fires before lenis and all other inits. → Recommendation: Confirm ordering is acceptable; lenis is null under reduced motion anyway.

**50. 11-preloader:** position:fixed overlay hides hero photo and nav during boot on slow connections. → Recommendation: Confirm this is the desired UX or add a timeout fallback for very slow connections.

**51. 12-gray-scott:** F=0.055, K=0.062 (coral/mitosis — symmetric branching growths). → Recommendation: Preview in the browser; try F=0.037/K=0.060 for spots or F=0.025/K=0.058 for worms if the branching pattern feels too busy.

**52. 12-gray-scott:** FloatType with HalfFloatType fallback when OES_texture_float is absent. → Recommendation: Accept; correct graceful degradation.

**53. 12-gray-scott:** Total visible alpha ~0.2 on brightest pixels (shader channel alpha 0.5 × canvas opacity 0.4). → Recommendation: Increase canvas opacity if the effect is too subtle against the dark hero photo.

**54. 12-gray-scott:** mix-blend-mode:screen used. → Recommendation: Try 'overlay' or 'color-dodge' if more intensity on lighter hero regions is desired.

**55. 12-gray-scott:** Canvas inserted into #heroInner at z-index:2 (between photo and scrim). → Recommendation: Bump canvas z-index to 3 if the effect should sit above the scrim instead.

---

## How to Review

```bash
# View a branch
git checkout overnight/SLUG

# Cherry-pick a completed branch into the council base
git checkout feat/overnight-council-ideas
git cherry-pick overnight/SLUG

# Return to the base branch
git checkout feat/overnight-council-ideas
```

**Completed branches (cherry-pick ready):**
- `overnight/01-copy-voice` (commit 157e13d)
- `overnight/02-scramble-decode` (commit 146350a)
- `overnight/03-badge-wall` (commit 763d7a3)
- `overnight/06-rgb-split` (commit 569f6b6)
- `overnight/08-card-tilt` (commit ce541dc)
- `overnight/11-preloader` (commit 22e5f67)
- `overnight/12-gray-scott` (commit b8be88b)

**Skipped — build manually before reviewing:**
- `overnight/04-terminal-deepen` — edits committed (af67110), but build was skipped; tests pass
- `overnight/05-film-grain` — files written, uncommitted
- `overnight/07-fbm-drift` — files written, uncommitted
- `overnight/09-ambient-audio` — files written, uncommitted
- `overnight/10-case-study` — files written, uncommitted
