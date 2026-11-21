# PLAN — merge WebMCP, add Services section, write MONEY.md

_For the executing agent (Claude Sonnet). Work on `main`. Stage explicit paths only — never `git add -A`. No push/PR/deploy unless Bugsy approves._

---

## Step 1 — Merge the WebMCP branch

```bash
cd /home/xil/dev/bugsyhewitt.github.io
git checkout main
git merge feat/webmcp-agent-tools
```

Expect a clean merge (verified merge-clean 2026-11-20). It brings in:
`src/webmcp/tools.ts`, `src/webmcp/index.ts`, `src/webmcp/tools.test.ts`,
`src/webmcp/index.test.ts` (new); `src/contact/seance.ts`,
`src/contact/seance.test.ts`, `src/main.ts` (edited).

Then confirm nothing broke:

```bash
npm test        # expect 71+ tests, all pass (WebMCP adds suites, so > 71)
npm run build   # expect exit 0; webmcp emits as its own chunk
```

If the merge conflicts, stop and report — do not force it.

## Step 2 — Secret scan

```bash
grep -rn 'ghp_\|AKIA[A-Z0-9]\|-----BEGIN.*PRIVATE\|sk-[a-zA-Z0-9]\{20,\}' \
  --include='*.ts' --include='*.html' --include='*.json' --include='*.md' . \
  | grep -v node_modules | grep -v '\.git/'
```

Also run a broader pass for context:

```bash
grep -rniE 'secret|api[_-]?key|token|password|bearer|private[_-]?key' \
  --include='*.ts' --include='*.html' --include='*.json' . \
  | grep -v node_modules | grep -v '\.git/'
```

Document any hits by **file + line only, no values**. Known-benign (do not treat as leaks):
tool taglines in `src/carousel/cards.ts` ("leaked keys and secrets", "token validation"),
CSS `mask-image`, and `Plans/*.md` references to an "origin-trial token" (a WebMCP
origin-trial registration string Bugsy has not generated — not a live credential).
If anything new and real appears, STOP and report before committing.

## Step 3 — Add the Services section + nav link

**3a. Insert the section** into `index.html` immediately before line ~981
`<!-- ============ CONTACT ============ -->`. Use existing classes only
(`.section`, `.eyebrow`, `.reveal`, `.heading`, `data-rise`, `.lede`) — no new CSS.
Tone is clean + professional (NOT necromantic); the wall is intentional.

```html
<!-- ============ SERVICES ============ -->
<section class="section" id="services">
  <div class="eyebrow reveal">05 &mdash; the brief</div>
  <h2 class="heading" data-rise>The Consultation</h2>
  <p class="lede">Building applications powered by large language models? I find the
    gaps before attackers do &mdash; prompt injection, model inversion, data
    exfiltration, logic flaws.</p>
  <p class="lede">Structured AI security reviews, available through Pine Point Security.
    <a href="https://pinepointsecurity.com" target="_blank" rel="noopener">pinepointsecurity.com <span aria-hidden="true">&rarr;</span></a></p>
</section>
```

Confirm this block contains **no** v3x / pho3nix / l3viathan / Grimoire / necromancer
wording — it must read as a straight professional offering.

**3b. Renumber the séance eyebrow** at line ~985 from `05 — the séance` to
`06 — the séance`:

```
<div class="eyebrow reveal">06 — the s&eacute;ance</div>
```

(The `&mdash;`/`—` style: match whatever the surrounding eyebrows use — the séance
currently uses a plain `—`, so keep `06 — the s&eacute;ance`.)

**3c. Add the nav link** in `index.html` at line ~742–743, immediately **before**
the Contact link so order is Grimoire · Specialities · Loadout · Services · Contact:

```html
    <a href="#services">Services</a>
    <a href="#contact">Contact</a>
```

## Step 4 — Write MONEY.md

Create `/home/xil/dev/bugsyhewitt.github.io/MONEY.md` with the content below
(for Bugsy's eyes — direct and honest, < 60 lines). Refine wording if needed but
keep the substance:

```markdown
# MONEY — fastest path to paid work

_For Bugsy. Honest read, 2026-11-20._

## The gap

The site proves capability — tools, carousel of 20 rebuilt relics, disciplines,
a working rig. It does **not** say "here is a thing you can hire me for, here is
what you get, here is how to start." A visitor leaves impressed but with nowhere
to spend money. The new Services section + Pine Point link is the missing hinge:
it turns a portfolio into a front door.

## What a buyer needs to see (and the site still lacks)

- **A named service** — now present: "AI Security Review" via Pine Point. ✅ (this pass)
- **A pricing signal** — none yet. Even "engagements from $X" or "fixed-scope / retainer" cuts the tire-kickers.
- **A deliverable** — what do I actually hand over? (report, severity-ranked findings, re-test). Not stated anywhere.
- **Social proof** — no case study, no testimonial, no logo. One anonymized war story closes more than any adjective.
- **A contact path for business** — the séance is clever but reads as a hacker toy. A plain email/booking link for paid work lives better on the Pine Point site than here.

## Next actions (rough effort)

1. Merge WebMCP + ship Services section + nav link (this pass). — ~1h
2. Pine Point homepage: one clear "AI Security Review" page — scope, deliverable,
   contact form. This is where money is actually captured; the portfolio only points here. — ~1 day
3. Write 1 public case study: an AI-app vuln found, fully anonymized, no client name.
   Prompt injection or data exfil reads best. Doubles as social proof + SEO. — ~2h
4. Confirm `pinepointsecurity.com` is registered and pointed at the Hostinger deploy;
   register/point it if not. The Services link 404s until this is live. — ~30 min
5. One LinkedIn post linking the site + the new Services section, framed around AI
   security review. Cheapest inbound you can run today. — ~15 min

## One-line verdict

Capability is already proven; the bottleneck is a service page with a price and a
deliverable at `pinepointsecurity.com`. Build that next — the portfolio is done enough.
```

## Step 5 — Build + test confirmation (gate)

```bash
npm run build   # must exit 0
npm test        # must pass (71+)
```

Both must pass before committing. If either fails, fix or report — do not commit red.

## Step 6 — Commit (explicit paths only)

Stage exactly these (whatever exists after the merge + edits), never `git add -A`:

```bash
git add index.html STATUS.md MONEY.md PLAN.md \
        src/webmcp/tools.ts src/webmcp/index.ts \
        src/webmcp/tools.test.ts src/webmcp/index.test.ts \
        src/contact/seance.ts src/contact/seance.test.ts src/main.ts
git status   # confirm Plans/ and sound-harness.html remain UNTRACKED
```

Note: if Step 1's `git merge` already created a merge commit, the webmcp `src/*`
files are committed — do not re-add them; stage only `index.html`, `STATUS.md`,
`MONEY.md`, `PLAN.md` in that case. Either way, leave `Plans/` and
`sound-harness.html` untracked.

Commit in the site's lowercase-prefix style, e.g.:

```
services: AI-review brief wall + WebMCP agent tools

Add a clean, non-necromancer Services section (05 — the brief) linking
Pine Point Security, renumber the séance to 06, and add the Services nav
link. Merge the WebMCP read-only agent tools and séance stir integration.
```

End the commit message with:

```
Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JyNhxJL3A7J5cBLJec94EX
```

Do **not** push, open a PR, or deploy unless Bugsy approves.

---

## Acceptance checklist

- [ ] `feat/webmcp-agent-tools` merged into `main`, no conflicts
- [ ] `npm test` passes (> 71 tests)
- [ ] `npm run build` exits 0, 6+ files, webmcp its own chunk
- [ ] Secret scan documented (file+line, no values); no new real secrets
- [ ] `#services` section present, numbered 05, brand-free, Pine Point link
- [ ] Séance eyebrow now `06`
- [ ] Nav order: Grimoire · Specialities · Loadout · Services · Contact
- [ ] MONEY.md written (< 60 lines)
- [ ] STATUS.md, PLAN.md, MONEY.md present
- [ ] Commit made with explicit paths; `Plans/` + `sound-harness.html` still untracked
- [ ] No push/PR/deploy
