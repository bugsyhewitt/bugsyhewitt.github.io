# STATUS — bugsyhewitt.github.io

_As of 2026-11-20 · branch `main` @ bf0208c (post-pass)_

## What it is

Single-page Vite + TypeScript portfolio for Bugsy Hewitt, offensive-security
researcher and bug-bounty hunter, in a dark "digital necromancer" aesthetic.
Sections: hero → intro/marquee → Grimoire (01, project cards + necromancer
carousel, 02) → Specialities (03) → Loadout (04, the rig) → Services (05, AI
security review brief → Pine Point) → Séance/Contact (06). Static output
ships to GitHub Pages; no backend.

## Working

- ✅ Hero + intro marquee
- ✅ Grimoire: AlienClaw / Chimera project cards (01) with GitHub inspect links
- ✅ Necromancer Suite carousel (02): 20 relic cards injected by JS, keyboard + tilt controls
- ✅ Specialities (03): pinned scroll track, three discipline panels
- ✅ Loadout (04): four-column rig (Offensive / Engineering & AI / Environment / B-side)
- ✅ Services (05, NEW): "The Consultation" — AI security review CTA, links pinepointsecurity.com; clean professional tone, no necromancer branding bleed
- ✅ Séance / Contact (06): terminal with live command REPL (`help`, `whoami`, `ls relics`, `summon <relic>`, `cat dossier`, `clear`); four contact channels
- ✅ WebMCP agent tools (merged): four read-only agent tools + séance "stir" integration via `document.modelContext`
- ✅ Nav: five links — Grimoire, Specialities, Loadout, Services, Contact
- ✅ Reduced-motion fallbacks, aria-labels on inspect/contact links, print path
- ✅ Brand scrub complete (af67110): no v3x / pho3nix / l3viathan in source or terminal

## Building & tests

- ✅ `npm run build` exits 0 — 7 output files including WebMCP chunk (~692 KB total)
- ✅ `npm test` — 90 tests across 12 files, all pass

## Open / unfinished

- ◻ **Pine Point domain status unknown.** `pinepointsecurity.com` is registered but live/deploy status unconfirmed (separate professional brand, private repo `bugsyhewitt/pinepoint-website`, Hostinger). The Services section links it — 404s until live.
- ◻ **No pricing signal or deliverable on Pine Point.** The Services section drives to Pine Point but Pine Point needs a "what you get / what it costs" page before inbound converts.
- ◻ **No case study.** One anonymized AI-app vuln story would close far more than any adjective. See MONEY.md.
- ◻ **WebMCP origin-trial token.** For the agent tools to work in regular Chrome 149+ (not just flag-enabled), Bugsy needs to register `bugsyhewitt.github.io` at the origin trial and add `<meta http-equiv="origin-trial" content="TOKEN">` to index.html head. Tools work today in flag-enabled Chrome and ChatGPT Desktop.
- ◻ **3 pre-existing low-contrast findings** (Impeccable): nav `--ash` on dark background and `--ash`/`--bone` in print stylesheet. Intentional aesthetic choices; not introduced by this pass.

## Notes

- Untracked and staying untracked: `Plans/` and `sound-harness.html`. Never `git add -A`.
- Secret scan clean: no real credentials. False positives: tool taglines ("leaked keys and secrets", "token validation"), CSS `mask-image`, `Plans/` origin-trial token references (no live value), `scripts/raised.ts:26` env var reference (`process.env.GITHUB_TOKEN` — no hardcoded value).
- Pine Point Security (`pinepointsecurity.com`) is a distinct professional consulting brand, deliberately walled off from the necromancer persona.
