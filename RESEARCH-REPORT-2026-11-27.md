# Council Research Report — bugsyhewitt.github.io
**Date:** 2026-11-27 | **Branch:** feat/overnight-council-ideas | **Agents:** 10

---

## Executive Summary

- **The Case Files section is the highest-ROI build on the entire site.** Every agent that touched portfolio conversion, CVE display, security storytelling, or terminal UX identified the deferred dossier section as the single change most likely to convert visitors into clients or program operators. It was flagged independently in 6 of 10 reports.
- **The séance terminal is the site's most differentiated asset — and it is currently underpowered.** Tab completion, arrow-key history, Ctrl+R fuzzy search, and a virtual filesystem are table-stakes for any technical visitor who works in a real shell. Without them the terminal reads as decorative. With them it becomes the site's primary navigation layer.
- **Ambient audio is already in motion** (`sound-harness.html` is untracked on this branch) and can be completed entirely with zero audio file assets using Web Audio API synthesis. The DKTON opt-in gate pattern solves the autoplay problem. This should be finished before the next deploy.
- **Three WebGL FX techniques stand above the rest for brand fit:** ASCII/dithering decode reveal (Codrops Efecto, Jan 2026), Gray-Scott reaction-diffusion ping-pong FBOs, and the Physarum slime-mold GPGPU simulation. All three are MIT-licensed with working reference code and require no framework changes.
- **The site needs explicit service tiers and pricing.** Dark editorial portfolios that show confident pricing convert at a measurably higher rate than those that only have a contact form. The existing séance terminal CTA should route into a named-service tier before the contact ritual fires.

---

## Highest-Impact Ideas

### 1. Dossier Case Files — Typed Data Model First
**What it is:** A TypeScript `Dossier` data model (target class, methodology, severity histogram, disclosure status, CVE IDs, synthetic evidence array) that drives the entire Case Files section. Cards render as classified government files with `████████.com` redacted target names, CVSS severity badges (Critical = crimson, High = amber), and a CSS grid-row expand animation revealing sanitized methodology and kill chain narrative.

**Why it fits:** The deferred Case Files section is already on the roadmap (round3-polish memory). The necromancer aesthetic gives every dossier built-in narrative framing — a sealed file cracked open. Buyers described structured dossier-format case studies as the deciding factor in every "how I landed my first pentest contract" account found across the conversion research.

**Source:** `github.com/w0rkd4tt/pro5`, `github.com/mohd-rehan13/portfolio`, `github.com/Bugatsec/bugatsec.dev`

**Effort:** M (data model + card component, no new visual infrastructure needed)

---

### 2. Terminal Shell UX — Tab Completion, Arrow History, Ctrl+R
**What it is:** ~150–200 lines of TypeScript that intercept terminal input, maintain an in-memory history array, and implement path-aware tab completion over the virtual filesystem state. Up/down arrow cycles history. Ctrl+R opens inline fuzzy history search with ghost-text autosuggestion.

**Why it fits:** This is the single biggest gap between terminals that feel authentic and those that feel gimmicky. Every security researcher who uses a real shell daily will try Tab and Up within the first 10 seconds. Termfolio (`micahkepe/term-website`, TypeScript + xterm.js) implements all three; it is the reference implementation.

**Source:** `github.com/micahkepe/term-website`, `github.com/satnaing/terminal-portfolio`, Julia Evans jvns.ca/blog/2025/01/11

**Effort:** S-M (pure TypeScript, no new dependencies if xterm.js is already in use)

---

### 3. Hacking Easter Egg Commands
**What it is:** A set of commands that only security-aware visitors think to try: `nmap -sV bugsyhewitt.com` returns fake scan output with open ports 80, 443, and filtered 1337 `[necromancer's backdoor]`; `exploit CVE-XXXX-XXXX` returns mock PoC output cross-linking to the matching dossier; `bind wraith` triggers a Three.js particle burst and opens the contact ritual; `man bugsy` renders a full POSIX man page with NAME, SYNOPSIS, BOUNTIES, SEE ALSO sections.

**Why it fits:** The target audience (bug hunters, recruiters, researchers) will specifically try `nmap` and `sudo`. Each command discovered produces a social share moment. The `exploit` command that cross-links to a real write-up turns an easter egg into a portfolio piece. Cost per command is under 50 lines.

**Source:** `github.com/brainphreak/hacking-terminal-simulator`, `guest-portfolio.dev` easter egg docs

**Effort:** S (pure data/copy, no new rendering infrastructure)

---

### 4. ASCII/Dithering Hero Decode Reveal
**What it is:** A postprocessing EffectComposer pass that re-renders the existing Three.js hero scene as monospace ASCII characters or ordered Bayer dithering on the GPU. The scene boots in ASCII mode and "decodes" to full fidelity on a timed reveal or first user interaction — a terminal handshake.

**Why it fits:** 100% on-brand for an offensive-security portfolio. It reads as a terminal, as hacking, as the necromancer summoning something from noise. The technique is documented in full in Codrops Efecto (Jan 4 2026) with working code. No library change — one postprocessing pass added to the existing EffectComposer.

**Source:** `tympanus.net/codrops/2026/01/04/efecto-building-real-time-ascii-and-dithering-effects-with-webgl-shaders/`

**Effort:** M (shader pass + timing logic)

---

### 5. Gray-Scott Reaction-Diffusion Background Layer
**What it is:** A fullscreen Gray-Scott simulation running in WebGL2 fragment shader ping-pong FBOs. Two alternating framebuffers apply the Gray-Scott differential equations each frame, producing organic spreading patterns — corruption, rot, spreading void. Parameter set F=0.0545, K=0.062 produces mitosis; F=0.025, K=0.060 gives dense stable spots like necrotic cells. Layered behind the hero at 60-80% opacity. Fallback: Amanda Ghassaei's MIT-licensed ReactionDiffusionShader for WebGL1.

**Why it fits:** The spreading organic patterns read as literal necromancy. The technique is extremely GPU-cheap for the visual payoff (single fullscreen quad, two FBOs). Mouse interaction perturbs the simulation locally, creating a reactive void where the cursor passes. Already flagged by two separate agents independently.

**Source:** `apps.amandaghassaei.com/ReactionDiffusionShader/`, `tympanus.net/codrops/2024/05/01/reaction-diffusion-compute-shader-in-webgpu/`

**Effort:** M (self-contained WebGL module, can share or sit below existing Three.js canvas)

---

### 6. CRT Postprocessing Chain with GSAP-Driven Intensity Spikes
**What it is:** Chaining `ChromaticAberrationEffect`, `ScanlineEffect`, `VignetteEffect`, and `NoiseEffect` from the pmndrs postprocessing library over the existing EffectComposer. GSAP drives a `ChromaticAberration` intensity spike (peak at fast cursor movement or section-change scroll events) that decays back to identity over ~400ms — a "signal glitch" on every transition. The scanlines layer renders the site as a cathode-ray monitor displaying the necromancer's terminal.

**Why it fits:** The Premium FX branch (dae12aa) is already live with a postprocessing chain. This extends it. The chromatic aberration trigger on section transitions directly reinforces the terminal/signal-disruption narrative. Reduced-motion guard already exists in `src/fx`.

**Source:** `github.com/iTzRitual/folio-2026`, `pmndrs.github.io/postprocessing`, `tympanus.net/codrops/2026/01/04/efecto...`

**Effort:** S (additional passes on existing EffectComposer, GSAP uniform driver)

---

### 7. Procedural Drone Audio Engine (Zero Asset Ambient)
**What it is:** A `DroneEngine` TypeScript class (~60 lines) using Web Audio API: two detuned oscillators (sine + triangle), a sub-oscillator, bandpass-filtered white noise, two slow LFOs at non-integer ratios so the texture never repeats. A `ConvolverNode` with a synthesized decaying-noise impulse response adds chamber reverb with no external file. `morphTo(preset, duration)` called from an IntersectionObserver transitions filter cutoff, reverb wet, and noise gain between section-specific presets.

**Why it fits:** `sound-harness.html` is already untracked on this branch — this direction is in motion. Zero asset weight, satisfies the browser user-gesture requirement via the existing séance entry interaction, and can be gated behind a localStorage `audio:opt-in` flag that persists across return visits.

**Source:** `dev.to/max_alyokhin/drone-ambient-noise-synthesizer-in-javascript...`, `tympanus.net/codrops/?p=117096` (Trionn architecture), DKTON Codrops case study

**Effort:** M (self-contained module, section preset wiring)

---

### 8. Researcher Stat Block — Dossier Combat Sheet
**What it is:** A compact credential summary strip in the hero or at the top of the security showpiece section: `CVEs Assigned: N | Highest CVSS: 9.8 | Vendors Pwned: N | HoF Credits: N | Active Since: YYYY`. Each number typewriters in on first scroll-into-view using the existing terminal print-in animation. A `last-verified` date stamp makes it read as a live dossier.

**Why it fits:** The pattern is documented from Wordfence researcher profiles, HackFolio, and the Cobalt 2026 Pentester Profile Report as the clearest credibility signal before the detail view. One static TypeScript object — no API needed. Reuses the existing terminal animation.

**Source:** `wordfence.com/threat-intel/vulnerabilities/researchers/`, `github.com/0xAb1d/HackFolio`

**Effort:** S (data object + existing animation wiring)

---

### 9. Vendor Hall of Fame — Sigil Wall
**What it is:** Each vendor acknowledgement rendered as a glowing arcane seal — a circular SVG sigil where the outer ring uses vendor color and the inner mark is a seeded canvas hash of the vendor name. Hovering opens a tooltip with acknowledgement details and a date. Filter buttons by category (browser/OS/cloud/IoT/API). Data model: `{ vendor, url, date, category, credentialUrl }`.

**Why it fits:** Turns a standard CV bullet list into a trophy wall. The "sigil" framing gives the aesthetic vocabulary an in-universe artifact. Sits naturally between the CVE cards and the terminal contact — the proof wall before direct engagement. Sigil SVG is generated per-vendor at render time, no manual asset work.

**Source:** `primandito.github.io/hall-of-fame.html`, `raoufabedini.dev/hall-of-fame`, `github.com/Vijay-raghav7/Hall-of-fame-`

**Effort:** M (SVG generation function + data array + filter UI)

---

### 10. Sector-Personalized Terminal Landing (`?sector=fintech`)
**What it is:** A URL query parameter hook: `?sector=fintech` causes the terminal to greet with `DETECTED: fintech target — loading relevant dossier...` and surfaces the two most relevant case studies for that sector. The portfolio becomes a personalized landing page for cold outreach. Build cost is minimal: read query param, map sector→dossier IDs, surface them first.

**Why it fits:** No other offensive security researcher portfolio does this. The WebMCP agent tools PR #37 (open, unmerged) already provides the agent-readable infrastructure. The autobound.ai cold email guide (2026) documents that timeline-based personalized CTAs achieve 3.4x higher meeting rates than generic ones.

**Source:** `autobound.ai/blog/cold-email-guide-2026`, `warmysender.com/blog/posts/cold-email-for-cybersecurity-vendors-2026`

**Effort:** S (query param read + dossier map, no new rendering)

---

### 11. GSAP ScrambleText + Clip-Path Curtain Preloader
**What it is:** Large typographic elements (`BUGSY HEWITT`, `DEAD RECKONING`) scramble through an occult/hex character pool while a `clip-path: inset(0 0 0 100%)` curtain sweeps left-to-right at the same rate — only legible text ever visible. Exit: `clip-path` wipe-up over 600ms reveals the Three.js scene. ASCII boot log tracks real asset load progress. SessionStorage once-per-session guard. Skip affordance after 1.5s styled as a terminal prompt.

**Why it fits:** GSAP is already a dependency. The May 2026 Codrops case study documents exactly this dual-timeline pattern. The CRT power-on CSS bookend (20 lines) wraps the boot log naturally. Timing rule from UX research: 2.2s forced minimum, real-load ceiling, skip after 1.5s.

**Source:** `tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/`, `tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap...`

**Effort:** M (GSAP timeline + CSS clip-path + real asset tracker + sessionStorage guard)

---

### 12. Neural Cellular Automata Wordmark (Grows and Regenerates)
**What it is:** A small NCA model (~50 KB weights JSON) pre-trained offline to target the site's wordmark or a custom skull/sigil PNG. On page load, the simulation starts from a single-pixel seed and grows the image over ~1–2 seconds. Hovering the logo area injects damage (zero out a 10×10 patch) and the network regenerates. Inference runs as a fixed fragment shader loop in WebGL — no ongoing maintenance after training.

**Why it fits:** Almost no portfolio sites do this. It directly embodies the necromancer concept: something that cannot truly be destroyed. The growing phase looks like living tissue spreading. Training is a one-time 5–30 minute run offline; the front-end shader is static. Highest novelty of any idea in the full report.

**Source:** `github.com/semvdn/Growing-NCA-WebUI`, `github.com/mspitzna/NCAtorch`, `arxiv.org/html/2604.24990`

**Effort:** L (offline training run + WebGL inference shader; front-end implementation is M once weights exist)

---

## Per-Topic Deep Dives

### Topic 1: Portfolio Conversion — Winning Consulting Engagements

**Top 3 ideas:**

**1. Impact-First Case Study Format**
Structure: target type (anonymized) → attack chain summary → business impact in plain language → remediation outcome. The business impact line is the differentiator: "gained unauthenticated admin on a Fortune 500 SaaS" outperforms raw CVE output. Even 8–12 deeply documented case studies with this structure outperforms a full raw write-up archive.
*Source: `sanjanarahmansec.github.io`, `foliox.me/portfolio-for/cybersecurity-professionals`*

**2. Transparent Tiered Services Pricing**
Three named tiers: Quick Risk Scan ($400–$700), Full Audit ($900–$1,500), Audit + 90-Day Retainer ($1,800–$2,800). Transparent pricing eliminates unqualified leads and signals confidence — buyers arriving through a portfolio are already warm. Name the tiers in the necromancer vocabulary (summon, bind, commission) and route the terminal CTA into this section.
*Source: `freelancingnetwork.org`, `biztoolkit.co/post/freelance-cybersecurity-consultant-rates-in-2026`, `millo.co/landing-page-tactics...`*

**3. Bug-Bounty Origin Story as Explicit Sales Pitch**
A 3–4 sentence first-person narrative stating numbers: bugs found, programs, payout range, attack classes. "I have raised 200+ vulnerabilities from live production systems across 40 programs" is more compelling than a resume bullet. This text becomes the cold-email subject line source: "I found 3 critical auth bypass bugs in fintech apps this year — want me to look at yours?" linked to the dossier.
*Source: `criticalthinkingpodcast.io/episode-154`, `junoonbro.medium.com/how-i-got-a-10-000-penetration-testing-project`*

**Agent summary:** Portfolios that actually convert share three properties — numbered proof-of-volume, frictionless buying with explicit pricing, and one piece of findable content per attack class. The séance terminal is the most unique element in the category and should be extended into a personalized outbound landing page. Case Files is the highest-ROI build.

---

### Topic 2: WebGL / Three.js Hero FX

**Top 3 ideas:**

**1. ASCII/Dithering Shader Pass**
Run the entire Three.js hero scene through a fragment shader that re-renders it as ASCII or Bayer ordered dithering in real time on the GPU. Boot in ASCII mode, decode to full fidelity on timed reveal or interaction. Full tutorial with 8 ASCII styles at Codrops Efecto (Jan 4 2026). No library change — one postprocessing pass.
*Source: `tympanus.net/codrops/2026/01/04/efecto...`*

**2. Gray-Scott Reaction-Diffusion**
Single fullscreen quad, two ping-pong FBOs, Gray-Scott differential equations per frame. Tune toward F=0.037, K=0.06 (worms/labyrinthine regime) for most threatening dark aesthetic. Mouse perturbs locally. MIT-licensed reference at `apps.amandaghassaei.com/ReactionDiffusionShader/`. Drop into the existing `.veil` canvas layer noted in memory.
*Source: `piellardj.github.io`, `framerhub.io/components/reaction-diffusion`*

**3. Full CRT Postprocessing Chain**
ChromaticAberration + Scanlines + Barrel + Grain + Vignette via pmndrs postprocessing. GSAP drives chromatic aberration intensity spike on fast cursor movement or section-change, decays back. The site's existing EffectComposer takes additional passes directly.
*Source: `github.com/iTzRitual/folio-2026`, `pmndrs.github.io/postprocessing`*

**Agent summary:** ASCII/dithering and CRT chain are highest-impact lowest-effort; reaction-diffusion and FBM are most atmospherically unique. All five detected trends have full 2025–2026 Codrops or GitHub tutorials with working code.

---

### Topic 3: Generative Art and Simulation-Based FX

**Top 3 ideas:**

**1. Physarum Slime-Mold GPGPU Simulation**
500K–1M simple particles deposit and follow chemical trails stored in a texture, producing emergent vein-like networks that look exactly like mycelium or neural tissue. MIT-licensed, WebGL2 only (no WebGPU required), 60fps with 1M agents. Amanda Ghassaei's gpu-io library has a production-ready Physarum example. Color: trail field in deep crimson fading to black; deposit glow in acid-green at low alpha.
*Source: `apps.amandaghassaei.com/gpu-io/examples/physarum/`, `github.com/n-1x/websarum`*

**2. Neural Cellular Automata Wordmark**
Pre-train a small NCA offline to target the site's wordmark or skull sigil. On load, grows from a single-pixel seed. On hover-damage, regenerates. ~50KB weights JSON, fixed fragment shader inference. `semvdn/Growing-NCA-WebUI` is the browser implementation reference. One-time training run, no ongoing maintenance.
*Source: `github.com/semvdn/Growing-NCA-WebUI`, `github.com/mspitzna/NCAtorch`*

**3. Gray-Scott via WebGPU Compute Shader**
Full-resolution simulation on GPU compute pipeline with no CPU involvement between timesteps. Sustains 60fps at 1024×1024+. WGSL kernel with ping-pong storage textures. F=0.0545, K=0.062 for mitosis ("spreading corruption"). WebGL2 fallback to Ghassaei's MIT shader.
*Source: `tympanus.net/codrops/2024/05/01/reaction-diffusion-compute-shader-in-webgpu/`, `shi-yan.github.io/webgpuunleashed/Compute/reaction_diffusion.html`*

**Agent summary:** Physarum is the highest visual-impact-to-complexity ratio of any technique — the vein network it produces is immediately striking and unlike anything on comparable security portfolios. NCA wordmark is the highest-novelty single idea in the full report.

---

### Topic 4: Glitch Text, Scramble-Decode, Cipher Typography

**Top 3 ideas:**

**1. GSAP ScrambleTextPlugin + ScrollTrigger**
Every section heading triggers a decode animation on scroll-entry. Use occult/hex Unicode instead of default alphanumeric pool. Free since GSAP v3.13. GSAPVault has a copy-paste-ready "Text Scramble Decode" effect. Four corruption style variants (displacement shift, RGB chromatic aberration, VHS scan-slice, character chaos) switchable by config flag.
*Source: `gsapvault.com/effects/text-decode`, `gsapvault.com/effects/glitch-text`*

**2. glitched-writer Zalgo Mode**
TypeScript npm package, zalgo mode draws from Unicode combining diacritics to stack vertical glitch artifacts above and below characters — the corrupted/cursed-text look. Endless mode with low jitter gives persistent low-level noise on subtitles and labels. Corrupted-text starting state is perfect for the loading/splash state before Three.js initializes.
*Source: `npmjs.com/package/glitched-writer`*

**3. Three.js GlitchPass + `goWild` Trigger**
Ships in `three/examples/jsm/postprocessing/GlitchPass.js`. Fire `goWild = true` for 300–600ms on section-transition events, flip back. Makes every section change feel like a signal disruption. Also fire on the 404 page and terminal error states. Highest-ROI postprocessing effect for dark cyberpunk aesthetics per 2026 benchmark.
*Source: `threejsdemos.com/demos/postfx/glitch`, `aidxn.com/engineering/three-js-glsl-shader-effects-portfolio-2026/`*

**Agent summary:** The pattern distinguishing standout dark-aesthetic portfolios in 2026: effects fire at meaningful moments (scroll entry, hover, section change, terminal error), use the site's established accent palette rather than cliché #00FF00, and respect prefers-reduced-motion. Restraint-by-design is the differentiator.

---

### Topic 5: CVE Disclosure, Bug Bounty HoF, Security Credentials

**Top 3 ideas:**

**1. Per-CVE Disclosure Cards with CVSS Severity Rings**
Individual cards per CVE: CVE ID, CVSS numeric score with standard severity color scale, affected product + version, vulnerability class, disclosure type, PoC/advisory link. Cards flip on hover to reveal full CVSS vector string and one-line exploit summary. CVSS severity rendered as an animated glowing rune circle using Three.js. Auto-fetch CVSS from NVD JSON API at build time via Vite plugin so scores never go stale.
*Source: `github.com/abbos200405/CVE-Research`, `github.com/neonsea/jekyll-cve-badge`, `nvd.nist.gov`*

**2. Live CVE Feed with EPSS Exploit Probability**
GitHub Actions workflow runs nightly: fetches NVD data for the CVE ID list, fetches EPSS scores from `api.first.org/epss`, writes `src/data/generated/cve-live.json`, commits if changed, triggers rebuild. Zero runtime API calls, no CORS, no rate limiting. EPSS score (0.00–1.00 probability of exploitation in next 30 days) is a credibility detail most researcher portfolios don't show yet.
*Source: `tamasczaban.github.io/projects/kev-explorer/`, `first.org/epss`*

**3. Disclosure Write-Up Scroll — Markdown-Sourced Expandable Advisory Cards**
Advisory write-ups stored as Markdown in `src/data/advisories/` with frontmatter (cveId, cvss, product, date, publicUrl). Vite plugin transforms to generated JSON manifest + HTML at build time. Card expand animation via CSS `grid-template-rows: 0fr → 1fr` with rotated chevron — no JavaScript needed for the toggle. This matches the deferred "case files" roadmap item directly.
*Source: `github.com/htrgouvea/research`, `offsetsec.com`, `github.com/Bugatsec/bugatsec.dev`*

**Agent summary:** Researcher portfolios in 2025–2026 converge on five credibility patterns: per-CVE cards, stat block, vendor trophy wall, EPSS-enriched live feed via CI, and expandable on-site write-ups. All five translate directly to the necromancer aesthetic using assets already on the site.

---

### Topic 6: Ambient Audio and Sound Design

**Top 3 ideas:**

**1. Procedural Drone Oscillator Engine**
Two slightly detuned oscillators, sub-oscillator, bandpass-filtered white noise generated from AudioBuffer. Two slow LFOs at non-integer ratios (never repeats). Synthesized ConvolverNode reverb (decaying noise IR in-code, no file download). Section-aware morphing via IntersectionObserver + `linearRampToValueAtTime`. Total: ~80 lines of TypeScript, zero audio assets, zero CDN requests.
*Source: `dev.to/max_alyokhin/drone-ambient-noise-synthesizer...`, `darkambientmusic.com`*

**2. DKTON-Style Audio Opt-in Gate**
Entry screen: "Enter with sound / Enter without sound". Gate waits until audio engine is fully initialized so the first sound never lags. User choice saved to `localStorage` — returning visitors skip the gate. The séance's first terminal line doubles as the audio consent moment, keeping the aesthetic coherent.
*Source: `tympanus.net/codrops/?p=125819` (DKTON Codrops case study), `uxdesign.cc/back-when-websites-had-a-pulse...`*

**3. Microsonic UI Feedback (Synthesized, No Samples)**
10ms noise burst per terminal character (triggered by existing typewriter JS). Nav links get 50ms electrical-buzz hover sounds. Card pointer-enter events fire short synthesized clicks. All generated at runtime by Web Audio API — zero memory accumulation. All mute if user chose "no audio" at the gate. Total code addition: ~80 lines in a `MicrosonicFX` module.
*Source: `dev.to/hexshift/how-to-generate-procedural-audio-textures-in-the-browser...`, `uxdesign.cc/the-ux-state-of-audio...`*

**Agent summary:** Highest-impact additions in order: DroneEngine TypeScript module → synthesized reverb → entry gate tied to séance interaction → scroll-driven presets per section → microsonic UI feedback. The Tone.js generative note-layer is a stretch goal. `sound-harness.html` is already in the working tree — this direction is active.

---

### Topic 7: Cinematic Site Preloaders and Boot Sequences

**Top 3 ideas:**

**1. GSAP ScrambleText + Clip-Path Curtain Combo**
Large typographic elements scramble through hex/occult character pool while `clip-path: inset(0 0 0 100%)` sweeps left-to-right at the same rate — the curtain and scramble resolve together so only legible text is ever visible. Exit: wipe-up over 600ms reveals the Three.js scene. Documented in May 2026 Codrops case study. GSAP is already a dependency.
*Source: `tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/`*

**2. CRT Power-On + ASCII Boot Log with Real Asset Progress**
CRT power-on CSS: single horizontal white line expands to full viewport (`scaleY` keyframes, ~200ms). ASCII boot log scrolls with offensive-security themed strings. Live percentage counter tracks real page asset loading via `Promise.all([...images].map(i => i.decode()), document.fonts.ready, window.load)` weighted across three signals. Last line: `[ OK ] séance interface ready`. SessionStorage once-per-session guard. Skip affordance after 1.5s.
*Source: `github.com/zazieproductions/zazie-horror-portfolio`, `github.com/dorian-cg/portfolio`, `framer.com/marketplace/components/threshold-preloader/`*

**3. WebGL Noise/Glitch Dissolve Reveal**
Preloader overlay IS a Three.js plane covering the camera. `uDissolve` uniform goes 0→1 over 800ms, discarding fragments where `noise(uv) < uDissolve`. Combined with chromatic aberration pass peaking at midpoint of dissolve. The hero never gets "presented" — it materializes through decay. Shares existing Three.js renderer. Full tutorial at Codrops Oct 2025.
*Source: `tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap...`*

**Timing rule (non-negotiable):** Show no preloader if load < 1s. Force minimum 2.2s. Never stall at 99% (use real asset tracking). Skip affordance at 1.5s styled as a terminal prompt. SessionStorage once-per-session.

**Agent summary:** The GSAP ScrambleText + Clip-Path curtain is highest craft-to-effort. CRT power-on wraps the boot log naturally. The timing and skip contract must be applied regardless of which visual technique is chosen — it is what separates premium from gimmicky.

---

### Topic 8: 3D Card Tilt, Foil Shimmer, Holographic Effects

**Top 3 ideas:**

**1. CSS @property + getBoundingClientRect — Zero-Library Tilt**
Register `--tilt-x` and `--tilt-y` as typed `<number>` CSS custom properties (Baseline 2024). `transform: perspective(600px) rotateX(calc(var(--tilt-x) * 1deg)) rotateY(calc(var(--tilt-y) * 1deg))`. One `pointermove` handler writes the properties; the browser handles easing. A holographic `::before` pseudo-element uses the same vars to shift a conic-gradient background-position, keeping shimmer angle in sync with tilt. ~30 lines to `cards.ts`, one `@property` block to stylesheet.
*Source: `freefrontend.com/code/holographic-3d-interactive-card-2026-02-03/`, `web.dev/blog/at-property-baseline`*

**2. simeydotme Layered CSS Blend-Mode Recipe**
`conic-gradient` pseudo-element with `mix-blend-mode: color-dodge` (or `overlay` for dark backgrounds — use overlay on the necromancer site to avoid washing out dark card bodies). Second layer with `mix-blend-mode: screen` for specular glare. Third sparkle layer with repeating radial-gradient at low opacity for grain. `data-rarity` attribute drives intensity — featured tools (Chimera, v3x) get full foil; standard project cards get subtle etched finish.
*Source: `github.com/simeydotme/pokemon-cards-css`, `deepwiki.com/simeydotme/pokemon-cards-css/3.3-shine-and-glare-effects`*

**3. Three.js MeshPhysicalMaterial Iridescence**
Built-in `iridescence`, `iridescenceIOR`, `clearcoat`, and `metalness` parameters added in Three.js r140. Physically based thin-film interference produces hue shift with viewing angle — holographic foil natively in the existing WebGL stack, no custom GLSL required. `iridescenceIOR` around 1.3–1.8 produces the purple-green flip that reads as foil under the existing dark-background palette.
*Source: `feedbagel.com/post/creating-foil-sticker-effects-with-custom-threejs-shaders`, `github.com/ektogamat/threejs-vanilla-holographic-material`*

**Agent summary:** Blend-mode choice is the key distinction for the dark aesthetic: `color-dodge` works on artwork over light backgrounds; `overlay` or `screen` for dark-background cards. `MeshPhysicalMaterial` iridescence handles foil natively in the Three.js scenes. A rarity-tier system differentiates featured tools from general project cards.

---

### Topic 9: Security Research Case Study and Dossier Formats

**Top 3 ideas:**

**1. Kill Chain Narrative Cards**
Multi-step attack chains rendered as numbered node graphs: Recon → Foothold → Lateral → Impact. Each node labels vulnerability type, severity contribution, and how it feeds the next step. Never list a standalone open redirect — park it and use it as a chain link. The séance terminal typewriter drives the kill chain reveal step by step. Three.js draws a glowing node graph between chain links. Each bug is a "spirit" summoned in sequence to complete the ritual.
*Source: `infosecwriteups.com` (multiple chained-vuln write-ups), `github.blog/security/application-security/real-world-exploit-chains-explained`*

**2. Responsible Disclosure Coordinated Timeline per CVE**
Interactive scroll-triggered timeline per CVE: T+0 Discovery → T+N Initial Report → T+N Vendor Triage → T+N Patch Released → T+N Public Disclosure. Reframes the researcher as professional and process-oriented. GSAP/CSS scroll-triggered timeline component matches existing scroll pacing. `github.com/ranas-mukminov/Disclosure-Portfolio` ships report templates and timeline templates designed as portfolio artifacts.
*Source: `github.com/ranas-mukminov/Disclosure-Portfolio`, `zeroscience.mk/lablog/zsl-new-website-design-v3.html`*

**3. Sanitized Pentest Attestation Letter Gallery**
CSS-styled "classified document" tiles: letterhead, blurred body text, visible seal/stamp, metadata visible (engagement type, scope, year, outcome: critical/high findings remediated). No real PDFs — art-directed typographic compositions signaling professional credibility without disclosure. The existing `--veil` canvas and scanline overlays from the Premium FX branch (LIVE) are already the right visual layer.
*Source: `blazeinfosec.com/post/pentest-attestation-letter`, `cybersecjobs.com/preparing-a-sanitized-report-sample`*

**Agent summary:** Priority implementation order: typed Dossier data model (#7 from the full agent report) first as the foundation, then Dossier Cards, Kill Chain Cards, Trophy Room, Disclosure Timeline, Attestation Gallery, Synthetic Evidence. The site's existing Three.js canvas, séance terminal, and Premium FX layer are already the right infrastructure for all ideas.

---

### Topic 10: Interactive Terminal / Command-Line UX

**Top 3 ideas:**

**1. Virtual Filesystem as Site Content Architecture**
Replace conventional navigation with a Unix-style VFS: `/grimoire/` for tools, `/bounties/` for CVEs and HoF, `/writeups/` for published reports, `/séance/contact.txt` for the contact page. Tab-completion on file paths (not just command names) is what makes it feel real. URL-based routing mapped to shell commands so deep-linking works. `github.com/micahkepe/term-website` (TypeScript + xterm.js) implements URL-routed VFS.
*Source: `github.com/micahkepe/term-website`, `github.com/jayasuryapazhani/jay-shell`*

**2. Full Shell Input UX (Tab Completion + Arrow History + Ctrl+R)**
~150–200 lines of TypeScript. Intercept input, maintain in-memory history array, path-aware tab completion over VFS state. Up/down arrow cycles history. Ctrl+R opens inline fuzzy search with ghost-text autosuggestion. This is the single biggest gap between terminals that feel authentic and those that feel gimmicky. Table-stakes for any visitor who works in a real shell.
*Source: `github.com/satnaing/terminal-portfolio`, `jvns.ca/blog/2025/01/11/getting-a-modern-terminal-setup/`, `canonical.com/blog/command-line-usability`*

**3. tte-js Terminal Text Effects for Content Reveals**
Flavio Copes' `tte-js` (dependency-free, MIT, 37 canvas effects from ChrisBuilds/TerminalTextEffects). `decrypt` effect on `cat` output: characters cycle rapidly through random values before settling — like deciphering a grimoire. `rain` effect on `ls` directory listings. `wipe` on boot prompt. Canvas overlay approach works inside a terminal container div without xterm.js coupling.
*Source: `flaviocopes.com/software/tte-js/`, `github.com/ChrisBuilds/terminaltexteffects`*

**Agent summary:** Highest-ROI starting point is shell input UX (tab completion + arrow history) because it makes the existing terminal feel authentic before anything visual changes. Pair with hacking easter eggs for immediate social share value. The clearest gap between this site's terminal and the best 2025 examples is the missing shell input UX.

---

## Decision Queue

**1. Case Files section: build now or defer again?**
Recommendation: **Build now.** It was deferred in Round 3 and flagged by 6 of 10 research agents as the highest-ROI item on the site. Use the typed Dossier data model as the foundation so every future case study is a data entry, not a code change. Start with 3–4 real (sanitized) dossiers rather than waiting for a full corpus.

**2. Pricing / Services page: add or keep contact-only?**
Recommendation: **Add an "Engage" section with three named tiers and price ranges.** The conversion research is unambiguous: transparent pricing on a dark editorial site reads as confidence. Necromancer vocabulary (summon/bind/commission) keeps it on-brand. Route the terminal CTA into this section before the séance contact ritual fires.

**3. Terminal VFS: extend séance terminal or build a separate layer?**
Recommendation: **Extend the existing séance terminal** rather than adding a second terminal widget. The VFS gives the terminal purpose beyond the séance section and justifies the shell input UX investment. The séance interaction becomes the entry point into the VFS, not a standalone novelty.

**4. Ambient audio: proceed or hold?**
Recommendation: **Proceed — `sound-harness.html` is already in the branch.** The DroneEngine TypeScript module (~60 lines, zero assets) completes this. Gate behind the séance entry interaction using the DKTON localStorage pattern. This is the most complete "already-in-motion" item in the report.

**5. WebGL FX priority: ASCII decode, Gray-Scott, or Physarum first?**
Recommendation: **ASCII/dithering decode reveal first** (lowest implementation effort, highest brand-narrative payoff — the terminal handshake on page load). Gray-Scott reaction-diffusion second (layer behind hero, MIT reference code exists). Physarum third (highest visual uniqueness, requires more integration work).

**6. Preloader: build now or wait?**
Recommendation: **Build now, alongside or just after the audio gate.** The CRT power-on + ASCII boot log is the fastest full implementation (~4 hours). The sessionStorage once-per-session guard is non-negotiable. The 2.2s forced minimum + real asset tracking separates premium from gimmicky.

**7. Card foil/tilt effects: CSS blend-mode or Three.js MeshPhysicalMaterial?**
Recommendation: **Both, by layer.** DOM-side project cards get the CSS `@property` tilt + simeydotme `overlay` blend-mode recipe (no new dependencies). Three.js canvas cards (in hero and séance scenes) get `MeshPhysicalMaterial` iridescence natively. Rarity tier system maps featured tools (Chimera, v3x) to full foil; standard cards to subtle etched finish.

**8. EPSS live CVE feed: set up the GitHub Actions pipeline now?**
Recommendation: **Yes, once the first CVE IDs are in the data model.** The pipeline is trivial given the existing deploy-pages Actions workflow. EPSS score is a credibility detail no other researcher portfolio in the indexed set currently shows — it's a free differentiator at ~1 hour of setup.

**9. Sector-personalized terminal landing (`?sector=fintech`): Sprint 2 or 3?**
Recommendation: **Sprint 3** — it requires the Dossier data model (Sprint 1) and sector tags per dossier (Sprint 2) before the query param hook is meaningful. The build cost is minimal once the data layer exists.

**10. Neural Cellular Automata wordmark: proceed?**
Recommendation: **Proceed when you have a stable wordmark/sigil design to train on.** The offline training run is a one-time 5–30 minute investment. The front-end shader is static and maintenance-free. This is the highest-novelty single idea in the report and directly embodies the necromancer metaphor — highest payoff for the right moment.

---

## Implementation Order — Next 3 Sprints

### Sprint 1 — Foundation and Authenticity (highest ROI, least blocked)

| Item | Effort | Rationale |
|---|---|---|
| Typed Dossier data model | S | Unblocks every Case Files idea; data-first architecture |
| Shell input UX (tab completion + arrow history + Ctrl+R) | S-M | Removes the most obvious gap for technical visitors |
| Researcher stat block in hero | S | One static object, existing animation, immediate credibility signal |
| Hacking easter egg commands (`nmap`, `exploit`, `man bugsy`) | S | High social share value, low code cost |
| CRT GlitchPass on section transitions (extend existing EffectComposer) | S | Existing dependency, 1 new pass, high visual payoff |
| Audio: DroneEngine + opt-in gate (`sound-harness.html` → production module) | M | Already in motion; zero asset weight |

---

### Sprint 2 — Case Files and Credential Wall

| Item | Effort | Rationale |
|---|---|---|
| Dossier Case Files cards (3–4 real entries, redacted format) | M | The site's most critical missing section |
| Kill chain narrative component | M | Pairs with dossier cards; highest conversion storytelling format |
| Vendor Hall of Fame sigil wall (filterable grid) | M | Proof wall between claimed skills and direct contact |
| Per-CVE disclosure cards with CVSS severity display | M | Data layer already from Sprint 1; rendering is the sprint's work |
| Disclosure timeline per CVE (scroll-triggered) | S | Wraps CVE cards; trust signal for program operators |
| ASCII/dithering hero decode reveal (postprocessing pass) | M | First WebGL FX upgrade; high brand-narrative payoff |
| Engage/services section with three named tiers | S-M | Removes the final friction before a buyer contacts |

---

### Sprint 3 — Deepening and Differentiation

| Item | Effort | Rationale |
|---|---|---|
| Gray-Scott reaction-diffusion background layer | M | Layers behind hero; MIT reference code exists |
| GSAP ScrambleText + Clip-Path curtain preloader | M | Existing GSAP dependency; May 2026 Codrops tutorial covers it |
| Card foil/tilt (CSS @property + simeydotme overlay blend-mode) | S-M | No new dependencies; both CSS layers well-documented |
| EPSS live CVE feed (GitHub Actions nightly pipeline) | S | Trivial given existing deploy-pages Actions; free differentiator |
| Sector-personalized terminal landing (`?sector=fintech`) | S | Requires Sprint 1 data model + Sprint 2 sector tags |
| Virtual filesystem as primary navigation layer | M-L | High-impact re-architecture; builds on Sprint 1 terminal UX |
| Scroll-driven audio morphing (section presets for DroneEngine) | S | Sprint 1 DroneEngine wired to IntersectionObserver per section |

**Stretch / when wordmark is locked:**
- Neural Cellular Automata wordmark (offline training run + WebGL inference shader)
- Physarum slime-mold GPGPU simulation as ambient section background
- Transparent services pricing page (builds on Sprint 2 "Engage" section)

---

*Report compiled 2026-11-27 from 10 research agent reports covering portfolio conversion, WebGL FX, generative art, glitch typography, CVE/HoF display, ambient audio, cinematic preloaders, holographic card effects, security case study formats, and interactive terminal UX.*
