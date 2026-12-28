# Handoff — read this first

Written 2026-08-18, **last updated 2026-08-22** with the real content in and the performance pass done. Kept current as work lands — if it disagrees with the code, the code is right and this needs fixing.

This file exists so a session that remembers nothing can pick the work up without asking. Everything below is either recorded here or in a committed document — nothing important lives only in a conversation.

---

## Where the work stands

**Branch:** `main`, **191 commits**, and **pushed to GitHub for the first time on 2026-08-22**. `feat/foundation-and-content-layer` is merged; nothing is unmerged. Remote is `https://github.com/DaffaFirasyan/Portfolio.git`, **public**, `main` as default. Verified after the push: local and remote both at `9c258f0`, and `Konten_Asli/` on the remote holds **only `README.md`** — the unredacted scans and the raw CV stayed out, which is what `.gitignore` has been protecting all along.

Until that push, 191 commits existed on exactly one disk with no remote and no backup. That is no longer the largest risk in this project.

**State (2026-08-22):** 344 tests pass across 48 files. `npm run lint`, `npx tsc --noEmit`, and `npm run build` all exit 0. Working tree clean.

**All content is the owner's own and nothing is a placeholder** — profile, education, three engineering roles, four projects, fourteen certificates, the IEEE paper, and every asset. `grep -rn "TODO(owner)" src/` returns nothing. What remains is deployment, not content; see [Then, in order](#then-in-order).

**Bundle, gzip, measured on this commit:**

| Loaded | Chunks | gzip |
|---|---|---|
| Eagerly | `react` 57.15, `gsap` 50.27, `index` 46.76, `motion` 39.94, `lenis` 5.39, `icons` 2.31, runtime 0.51 | **202.3 KB JS** + 11.2 KB CSS |
| On the hero, desktop only | `Galaxy` 15.99, `SplashCursor` 6.04 | 22 KB |
| On approach to Contact, desktop only | `Globe` 7.36 (includes `cobe`) | 7 KB |

The eager 213.5 KB is inside spec §12.3's 250 KB budget, and **everything lazy fits in 29 KB.** Until 2026-08-22 that lazy line read **1.4 MB**, because the Spline robot sat behind it — see [the globe](#the-globe-and-what-stood-in-that-slot-before-it).

Two animation libraries with overlapping capability, `gsap` and `motion`, are 44% of the eager bundle. That is the single largest reduction still available and it was **evaluated and declined** on 2026-08-22: five vendored components use `motion` and four use `gsap`, none are dead, and `CountUp`'s `useSpring` and `ScrollVelocity`'s `useVelocity` have no equal in the other. Both are needed above the fold, so neither can be deferred. The payoff is ~40 KB for a rewrite of nine components that would change how the motion feels. The owner's condition was "only if nothing changes"; it changes things.

**Three UI vendors are in the tree now**, all installed by hand and all governed by the same import boundary: `reactbits/`, `aceternity/` (Comet Card, Focus Cards), `lightswind/` (Globe). None arrived through its own CLI — see each section for why.

| Plan | Covers | Status |
|---|---|---|
| [Foundation & content](plans/2026-08-17-foundation-and-content-layer.md) | Spec phases 0–1 | **Built.** 16 tasks |
| [Navigation](plans/2026-08-17-navigation.md) | Spec phase 2 | **Built.** 9 tasks |
| [Motion & hero](plans/2026-08-17-motion-and-hero.md) | Spec phases 3–4 | **Built.** 7 tasks |
| [Sections & cross-highlight](plans/2026-08-18-sections-and-cross-highlight.md) | Spec phase 5 + phase 7 animation | **Built.** 7 tasks |
| [Interactive surfaces](plans/2026-08-18-interactive-surfaces.md) | Project filter, modal, certificate lightbox | **Built.** 6 tasks |
| [Contact & launch](plans/2026-08-18-contact-and-launch.md) | Spec phases 8–10 | **Tasks 1–9 built.** Task 10, deploy, held until real content lands |
| [Motion enrichment](plans/2026-08-18-motion-enrichment.md) | The spec §6 effects never built, plus `ScrollFloat` | **Built.** 7 of 8 effects; Task 8 skipped by choice |
| [Hierarchy & rhythm](plans/2026-08-18-hierarchy-and-rhythm.md) | Projects, Certificates, Experience — hierarchy from data already there | **Built.** 5 tasks |

The authority on decisions is [the design spec](specs/2026-08-17-portfolio-onepage-design.md). Each plan records the decisions it changed and why.

## What to do next

**Every plan is built and the content is in.** What remains is listed below, and most of it is the owner's.

### Still the owner's to fill

None of this is guessed or invented — the project's standing rule is that a portfolio describing work in words its author did not choose is worse than one that says less. Each is marked `TODO(owner)` in the file, so `grep -rn "TODO(owner)" src/` is the live list.

| What | Where | State |
|---|---|---|
| ~~**Dukunify** — five empty fields~~ | — | **Replaced by AssetMind on 2026-08-22.** No `TODO(owner)` copy remains anywhere on the page. See [AssetMind](#assetmind-replaced-dukunify). |
| ~~**AssetMind's thumbnail**~~ | — | **Supplied by the owner 2026-08-22.** A real CMMS login capture. It arrived as a 2,556 KB PNG named `.webp` at 2880×1800 and was re-encoded to 800×500 WebP, 29 KB — a 98.9% saving on a featured row. |
| ~~**AssetMind's stack**~~ | — | **Supplied 2026-08-22**: six of the eighteen the owner listed, one per layer. |
| ~~**`village-portal.webp` is the wrong screenshot**~~ | — | **Fixed 2026-08-22** from `Konten_Asli/gambar/projects/Profil Desa.png`. It was byte-identical to `simpel-ibs.webp` and showed the SimpelBS homepage on the 01 featured row. |
| ~~**`Neo4j` and `FastAPI` missing from Skills**~~ | — | **Added 2026-08-22**, both `intermediate` and both linked to `assetmind`. The `level` on each is a guess held deliberately low — one word to change. |
| ~~**About renders the hero's portrait a second time**~~ | — | **Resolved 2026-08-22.** The IEEE paper took the column; the page now carries exactly one avatar `<img>`, measured. See [the About column](#the-about-column). |
| **Animart** — the owner's own part on it | [`src/data/projects.ts:66`](../../src/data/projects.ts) | `role` was deliberately removed rather than guessed: the project report says the team chose the approach, and an earlier inferred "Solo — analysis and build" was wrong. Optional; the meta line reads "Data · 2025" without it. |
| ~~**Certificate dates** — 7 of 14~~ | — | **Closed 2026-08-22 by deleting the fields**, not by filling them. See [no dates on certificates](#no-dates-on-certificates). |
| ~~**The `web-developer` certificate title**~~ | — | **Confirmed 2026-08-22**: "Web Developer — Programming and Software Development". Nothing in `src/data/` is unverified now. |
| **`site.url`** | [`src/data/site.ts:4`](../../src/data/site.ts) | `https://daffa-firasyan.vercel.app` — a guess at the deploy target. Canonical URL, OG tags and JSON-LD all read from it, and `site.test.ts` guards it against drift, so changing it is one line. |

### Then, in order

**It is live.** [https://daffafirasyan.vercel.app](https://daffafirasyan.vercel.app) — deployed 2026-08-22, from `main` on GitHub.

Verified against the running site: `/`, `/robots.txt`, `/sitemap.xml`, `/favicon.svg`, the CV PDF and the OG cover all return **200** with the right content types, and `vercel.json`'s three security headers are being applied (`nosniff`, `strict-origin-when-cross-origin`, `SAMEORIGIN`).

**`VITE_WEB3FORMS_KEY` is set in Vercel and took effect** — the key is inlined in the live bundle, confirmed by fetching `/assets/index-*.js` from the deployed site. That was the step with a real trap in it: Vite inlines env values at *build* time, so a deployment built before the variable exists silently ships without it and the live form shows its error state while the local one works.

**`site.url` is reconciled** to the real domain across all four places that must agree — `src/data/site.ts`, `index.html` (canonical, `og:url`, `og:image`, and both JSON-LD fields), `public/robots.txt` and `public/sitemap.xml`. `site.test.ts` enforces that agreement and passes; it is the guard that stops a canonical URL drifting from the sitemap.

**What is genuinely left, all of it the owner's:**

- **Send one real message through the form.** It has never sent one. Wiring is confirmed on the live site — the fields, the `botcheck` honeypot, and the key present in the bundle — but wiring is not delivery, and only he should put a message in his own inbox.
- **Re-measure Lighthouse against the live URL**, in incognito. Every score on record predates the real content *and* predates removing 1.4 MB of Spline, so the last number here (80 mobile) is stale in both directions.
- **Look at the fourteen certificate scans.** He has confirmed he checked, and the repo is public so they are already permanent in history — but no test can check redaction and nothing else will catch it.
- **Revoke the leaked token**, below.

### A security finding from 2026-08-22 — closed 2026-11-11

While diagnosing why `git push` failed, `cmdkey /list` showed **a GitHub personal access token stored in plain text as a credential username** on this machine — the target read `git:https://<token>@github.com`. Anything able to run `cmdkey /list` there can read it.

**It was revoked** (owner's report, 2026-11-11) and its Credential Manager entry deleted — verified: no entry named after a `ghp_` token remains, and `git ls-remote` still authenticates through the other entries. Had it not been, it would have needed revoking at *GitHub → Settings → Developer settings → Personal access tokens*, if that has not happened already. The token value is deliberately **not** written into this file, because the repository is public.

That stale entry is also what broke the push, and the mechanism is worth knowing. Git Credential Manager found a credential, sent the dead token, GitHub rejected it — and because *a* credential was found, GCM never prompted for a fresh login, so no browser window ever appeared and the error looked like a bad password. Clearing the stale `git:https://…@github.com` entries and pushing again is what fixed it.

### `Konten_Asli/` is gitignored, and must stay that way

The owner's source folder holds unredacted certificate scans and a real CV. `.gitignore` excludes everything in it except its `README.md`. **Do not `git add -f` anything from it.** A file committed once stays in history after it is deleted, and there is no undo for that on a pushed branch.

`docs/KONTEN_ASLI.md` is the committed specification of what belongs in that folder — every file, its format and its pixel size. It is safe to read and safe to share; it contains no content, only requirements.

Expect the page to look different from what the plans describe. After the hierarchy plan the owner said four times that it still read as flat, and the sections were reworked conversationally rather than through a new plan document. What shipped is recorded under "The design pass that followed the plans" below.

Before vendoring any further React Bits component, read its source. **Seven have now been rejected on inspection**, all for the same reason — they are finished widgets rather than pieces:

| Rejected | Why |
|---|---|
| `PillNav` | 15KB importing `react-router-dom` into a site with no routes |
| `StaggeredMenu` | 25KB more, for a seven-item disclosure |
| `MagicBento` | 26KB of particles, tilt, magnetism and hardcoded demo content; its spotlight duplicates `Surface` |
| `ScrollReveal` | One span and one ScrollTrigger per word, on prose |
| `GlareHover` | A showcase tile that imposes width, height, background and `cursor-pointer` |
| `Masonry` | Packs items of differing heights; every thumbnail is 800×500 in an equal-height grid |
| `PixelTransition` | A second hover effect on cards that already carry the spotlight |

`LogoLoop` was dropped once and then brought back on 2026-08-18, when the owner named the seventeen logos they wanted. Both original objections were answerable rather than fatal. It takes `{ node }` items as well as `{ src }`, so it needs no image files — the logos are SVG path data in `src/data/technologies.ts`. And its 21 lint problems reduced to zero: sixteen were `no-explicit-any` from a union the code never narrowed, which `'node' in item` already narrows, so deleting the casts type-checked untouched. Of the remainder, three were genuine (a ref missing from a dependency list, and two generic hooks whose dependency array arrives as a parameter and cannot be verified statically).

Two of the seventeen are not from simple-icons: **Java and C# were removed from that set**, so they come from devicon's monochrome variants. Both sets draw single paths, but on different grids — 24 units versus 128 — which is why `viewBox` is stored per logo rather than assumed, and why a test asserts more than one distinct viewBox exists.

Four of the eleven vendored components needed edits. `SplitText` renders its own heading via a `tag` prop and `BlurText` its own `<p>`, so wrapping either naively nests a heading in a heading or a paragraph in a paragraph. `SpotlightCard` hardcoded `bg-neutral-900`, which collided with the design tokens. `Magnet` and `SplitText` both set state synchronously inside an effect.

## What exists in `src/`

Enough of a map to orient without reading everything.

| Path | What is there |
|---|---|
| `data/` | `profile`, `projects` (4, three featured), `skills` (4 categories), `experiences` (3, all engineering) + `EXPERIENCE_TYPE_LABEL`, `education` (1), `certificates` (14), `technologies` (18 logo paths), `site` (canonical URL, title, OG), `sections` (`SECTIONS` + `shellProps`), `constraints` (`LIMITS`, `longest`, `STRESS_RATIO`), plus `invariants.test.ts` and `site.test.ts` — the data rules and the metadata drift guards. **All of it is the owner's real content now**, except what is listed under "Still the owner's to fill" |
| `types/` | Every content interface, plus `SectionMeta`, `SectionNavProps`, `Site`, `Technology` |
| `lib/` | All pure and tested directly: `scroll`, `filter`, `cycle`, `rail` (node geometry), `group` (`groupByCategory`, `CATEGORY_ORDER`), `validate` (contact fields), `web3forms` (the submit call), `token` (`cssToken` — canvas cannot read `var()`), `skillIcon` (kebab-case data key → lucide component, explicit table not a derived lookup) |
| `hooks/` | `useActiveSection`, `useScrolledPast`, `useMotionAllowed`, `useOnScreen`, `useLenis` — the last is a **module singleton**, see the traps |
| `motion/` | The wrapper layer, and the only place React Bits is touched: `Reveal` (takes `fill`), `Heading`, `Surface` (the one hover language), `Backdrop`, `Chip`, `Dialog` (takes `wide`), `Counter`, `BlurIn`, `Shine`, `RotatingRole`, `Grain`, `StarButton`, `Typed`, `Marquee`, `Sparks`, `PulseDot`, `AvatarCard`, `LogoMarquee`, `ProjectFlow`, `SplashCursor`, `OrbMark` (the `ogl` shader at the foot of Contact, which replaced a 1.4 MB Spline scene) |
| `highlight/` | `SkillHighlightProvider` and `useSkillHighlight` — the skill-to-project cross-highlight |
| `nav/` | `NodeRailNav` (in use), `PillNavAdapter` (kept unimported as the second implementation that proves the seam), `Navbar` (owns the hooks) |
| `sections/` | The seven sections. Governed: no React Bits imports |
| `components/reactbits/` | Eighteen vendored components, owned and edited by this project |
| `components/ui/` | `ContactForm`, `FeaturedProject` |
| `components/layout/` | `SectionShell` |
| `test/` | `setup.ts`, and `stubs.ts` with the seven APIs jsdom lacks plus the drivable `observers` registry |

The timeline rule that forced absolutely positioned dots outside their `Reveal` is gone, so that constraint no longer binds anything — but the rule behind it still does: a transformed ancestor becomes the containing block for absolutely positioned descendants, and `AnimatedContent` transforms its wrapper.

## Working practices this project arrived at the hard way

- **Read a component's source before planning around it.** Seven React Bits components were rejected on inspection and four of the eleven vendored ones needed edits. Assuming an API cost a wrong plan every time it was tried.
- **Query the registry for versions.** Every version pinned from memory in the first plan was wrong.
- **Open the browser before calling visual work done.** The project modal shipped pinned to a corner with 177 tests green; it was caught from a screenshot, not a test. Verification scheduled for a later task is verification that arrives too late.
- **Prove a guard fails.** Several tests here were checked by deliberately breaking the thing they watch — the import boundary, the asset invariant, the focus return, the cross-highlight wiring. A guard nobody has seen fail is a guess.
- **Commit after each task.** Two sessions were cut off mid-task by usage limits, each time stranding finished work uncommitted. Per-task commits cap the loss at one task.
- **Never `git add -A` in this repo.** The owner edits files while a session is working, so a blanket stage silently absorbs his in-progress changes into a commit whose message says nothing about them. It happened twice. Stage the specific paths the task touched, and run `git status` first to see what else is live.
- **A report that "nothing changed" is evidence, not noise.** Three separate rounds of tuning the Spline pose were spent on an input the scene never read, and the owner saying his own console edits did nothing was the fact that finally ruled the approach out. When a change that must work appears not to, stop tuning and question the mechanism — after ruling out stale HMR, which produced the same symptom in this project more than once.

## The design pass that followed the plans

Everything below was decided in conversation, not in a plan document, after the owner said the page still read as flat. It is recorded here because nothing else records it — and because several of the decisions were reversals.

**The hero avatar is Aceternity's Comet Card as of 2026-08-22**, and React Bits' `ProfileCard` is deleted. Recover it from `a217fc3~1` if ever wanted.

Comet Card is a **tilt-and-glare wrapper, not a card** — it renders children with spring-smoothed 3D rotation, a lift, and a moving highlight. The card inside is this project's, built from its own tokens, so no vendored styling has to be fought. `ProfileCard` was the opposite: a finished identity widget carrying name, title, handle, status, a contact button and a holographic gradient, of which the page used the photograph and nothing else.

**It was installed by hand, not by `npx shadcn add`.** The CLI would have fought four things at once: there is no `components.json`, components live under `src/components/` rather than `components/ui/`, there is no `@/lib/utils` holding `cn`, and Tailwind v4 is configured from CSS with no JS config to edit. Every third-party component here arrives the same way — copied in, read, owned.

**It needs no new dependency**, and it made the bundle *smaller*: `motion/react` was already eager at 39.94 KB for the counters and the rotating role, and `index` fell from 49.83 to 47.16 KB because ProfileCard was much the larger component.

**Upstream's glare had to come down before this could touch a face.** It paints white at 0.9 alpha through `mix-blend-overlay` at 0.6 — stronger than the setting the owner had already asked to reduce once, in as many words: his skin went white. It is a `glare` prop now, defaulting to 0.22 of upstream's.

**Two upstream details in the demo were not copied.** Its card is a `<button>` with an `aria-label` and no action, which announces itself as a control and then does nothing; this is a plain `div`. And its image carries `loading="lazy"` — on the one image the LCP is measured against, which is the case Lighthouse warns about by name and which this project already shipped once.

**The aspect ratio is exact, not approximate.** The portrait is 2000×2666, a ratio of 0.750, and the frame is `aspect-[3/4]`. Measured on the built page: `object-cover` crops **nothing**. `hero-avatar.test.ts` fails if the file and Hero's declared ratio drift apart.

**The width had to be restored deliberately.** Comet Card adds a 12px frame either side, so at the old `max-w-xs` the portrait rendered 294px against ProfileCard's 388px — smaller than the size the owner settled after several rounds. `max-w-[26rem]` puts it back to 390px.

**And the swap retired a bug by construction.** ProfileCard sized itself from `height: 80svh` and an aspect ratio, consulting its container never, and pushed the document 94px sideways at exactly 753px. The Comet card takes its width from its container, and measured at 753 the page overflow is 0.

**A caption was built and removed within the hour.** The demo has a name row along the bottom; putting the owner's name there prints it a second time directly beside the page's `h1`, which *is* his name. `AvatarCard.test.tsx` had asserted since long before this component existed that the card contributes no heading and no second copy of the name, and it caught it immediately. Guards written for one component kept the next one honest.

**The import boundary now covers `components/aceternity/` as well as `components/reactbits/`.** It did not, which would have let a section import the new directory directly and quietly reopened the seam the rule exists to hold shut. Proved by breaking it.

**The portrait still has to be a cut-out.** It anchors the image to the bottom of the card and lets the gradient show around it, so an opaque square renders as a pasted block with a seam across the card. Spec §5 carries the requirement; the placeholder is a transparent silhouette so the wrong shape is obvious in development. `mix-blend-mode: luminosity` was removed from the vendored component — it tinted the portrait into the card's hue and would have rendered a real face in blue-violet. `showUserInfo={false}` does **not** suppress the name and title upstream; the flag closes before them, and they are gated now.

**The technology strip is `LogoLoop` with seventeen logos as path data** in `src/data/technologies.ts`. Java and C# are from devicon because simple-icons removed them, which is why `viewBox` is per logo.

**Certificates are a wall, not a list.** Fourteen tiles in a six-column grid, labels revealed on hover, categories as a filter row above. This replaced grouped three-column cards, which replaced full-width thumbnails. The measurements that drove it: the section was 3484px with 3151px of it thumbnail — ninety percent — and is 1143px now. Grouping was tried and removed: it gave structure at the cost of the "look how many" reaction, and the smallest group held one tile.

**Projects is one bento grid as of 2026-08-22, and `FeaturedProject`, `ProjectFlow` and `FlowingMenu` are all deleted.** Importance used to be expressed by *using a different component per tier* — 323px `FeaturedProject` rows for the featured three, 76px `FlowingMenu` rows for the rest — which is why the section read as two unrelated things stacked on each other. It is expressed by **area** now: `featured` becomes a wider cell in the same grid, alternating so each row sums to three columns.

The interaction is Aceternity's **Focus Cards**, vendored as a *mechanic* rather than a card. Upstream owns everything — a fixed `h-60 md:h-96`, a hardcoded `grid-cols-3 max-w-5xl`, `bg-gray-100 dark:bg-neutral-900`, an untyped `card: any`, a bare `<img>`, and a title in a `<div>`. Taken whole it would have imposed a height on the one section this project keeps cutting down, broken the heading outline `projects-filter.test.tsx` asserts, and reintroduced exactly the hardcoded palette `SpotlightCard` already had edited out of it. What was kept is the twelve lines that matter: one index is hovered, everything else softens. **It rhymes with the skill-to-project cross-highlight deliberately**, so the two read as one language; the softening here is gentler because one is an answer to a question the reader asked and the other is just the cursor moving.

**Lightswind was evaluated for the same job and lost on availability.** Its `focus-cards`, `cool-bento-effect`, `bento-grid` and `split-image-grid` are **Pro** — the registry returns `403` with a subscription notice. Of what is free, `glowing-cards` and `magic-card` both duplicate `Surface`'s cursor spotlight, which is the exact objection that rejected `MagicBento`, and `interactive-card` wants `framer-motion` — the old name for `motion`, already eager in this bundle, so it would have shipped the same library twice.

**The height claim was over-promised and the real number is worth recording.** The estimate given before building was ~600px. It came out at **1,335px against 1,720px — 22% off**, not the ~65% implied. The gap is that roughly 490px of that section is `SectionShell`'s own padding, the heading and the filter row, none of which a grid change can touch, and each tile carries ~200px of text below its image before any crop is chosen. The crops were letterboxed twice for this: at `aspect-[21/9]` the wide tile alone rendered 299px of image and the section came out at 1,569px, which was barely worth doing.

**The bento became one lead plus a row of three on the same day, and that is the better shape.** The first arrangement alternated 2+1 / 2+1, which is balanced and says nothing: two double-width tiles read as two leads competing, on a site whose own title claims one thing and where exactly one project proves it. **AssetMind leads now** — full grid width, image beside the text rather than above it, which is where the height actually was. The other three take a column each in one row.

Measured at 1280: the lead is 1,078px wide and 337px tall with a 539×337 image; the three are 331px each. **Section 1,720px → 1,237px, 22.1% of the page → 16.9%.**

**The lead's tall image is `md` and up only, and that was a mistake first.** Below `md` everything stacks, so "beside the text" describes nothing and `min-h-[13rem]` was simply a taller image — the mobile section went *up*, 1,962px to 2,096px. It takes the same flat crop as the others there now, and mobile is 2,020px.

**Which project leads is decided in `src/data/projects.ts` by array order, never in the section.** `Projects.tsx` puts featured first and otherwise renders the array as it finds it, so moving an entry in the data file is the whole mechanism. That keeps an editorial decision in the place this project keeps editorial decisions.

**Two things about the grid are load-bearing and easy to undo by accident.** Featured projects must *lead* the section while unfiltered — `projects-filter.test.tsx` asserts "promoted, not merely reordered" — while a filtered set keeps pure data order, which the same file asserts separately. And the `md:col-span-2` sits on a plain wrapper `div`, never on `Reveal`: when `Reveal` animates it renders `AnimatedContent` as its outermost element and forwards `className` only to an inner div, so a span passed to `Reveal` lands one level below the grid and silently does nothing.

**~~The quiet project tier is `FlowingMenu` rows~~** that reveal a screenshot on hover, at 75px each against 285px as tiles. The three `featured` projects stay editorial rows above them.

**A carousel was considered and rejected**, for reasons worth keeping: it hides work from a reader the spec says scans for 30–60 seconds, its slides must be large to justify the chrome so the height does not drop, and for Projects it would flatten the hierarchy the featured split had just created. Spec §9 had already excluded `CardSwap`, `CircularGallery`, `DomeGallery`, `FlyingPosters`, `InfiniteMenu` and `ScrollStack`. The distinction that mattered: the certificate wall hides no work, only labels, and all fourteen are on screen at once.

**Every React Bits card component was rejected**: `ChromaGrid`, `ReflectiveCard` and `PixelCard` impose fixed pixel widths, and `BorderGlow` and `PixelCard` add render loops. They are showcase pieces sized for a demo page, and none of them addressed height, which was the actual complaint.

**The featured project row went through a second pass**, because shrinking the margins wasn't the actual complaint — "itu sebatas card besar dengan penjelasan" (it's just a big card with an explanation) was about the row duplicating the dialog. `problem` used to print in full beside `outcome`, when the dialog already shows problem, solution and outcome together; nothing on the row earned a click. `problem` now lives in the dialog only, the row leads with `outcome` alone as the hook, and the image is a second labelled button opening the same dialog as the title — a third, always-visible "View case study" control covers the rest, since nothing on this row gets a hover cue on a touch device. The three rows went from 433/433/373px to a uniform 373px, no longer duplicated dialog content, and are no longer different heights from each other, because a fixed-height teaser stopped depending on copy length at all.

**Skills got two additions with no reactbits component at all.** `Skill.icon` had been in the data and the type since the first plan, unread by any component — the same shape of gap `EXPERIENCE_TYPE_LABEL` closed earlier. `lucide-react@1.32.0` renders it now (16 icons, ~2.4 KB gzip; two of the sixteen data values, `chart` and `flask`, have no bare-word icon in the set and map to `ChartColumn`/`FlaskConical` through `src/lib/skillIcon.ts` rather than a derived lookup). Separately, the skill chip that drives the Projects cross-highlight gave no feedback of its own — the dimming lands on Projects, which can be a scroll away — so the active chip now gets `bg-accent/15`, added rather than a border or text-colour override because both of those already exist on `Chip`'s base classes and a second utility for the same property is a coin flip on which one wins in the generated stylesheet. This is also what surfaced that the pane never gives the document real focus (see the environment facts below) — a `cross-highlight.test.tsx` assertion that had looked fine for months turned out to pass whether or not focus did anything at all, and only failed to catch that because it never needed to.

**Three later fixes in the same conversational pass, each from something the owner saw:**

- **Skill names were wrapping untidily inside their cards.** `LIMITS.skill.name` came down from 24 to 22, which is what actually fits the 162px the card gives it. A limit derived from a measurement, not from a round number.
- **The `FlowingMenu` reveal is a near-white panel with near-black type**, which is the component's own default and what the owner asked for. It replaced the accent field, because a 76px band of amber reads as a warning, and a neutral field sidesteps the hue question rather than trading one loud hue for another — it also suits the panel's job, which is showing a screenshot, the way a gallery mat does. It uses `--color-primary` and `--color-void` rather than `#ffffff` and `#000000`: this page deliberately has no pure white anywhere. Stated plainly because it is a real trade — off-white sits at 0.841 luminance against the page's 0.004, roughly twice the brightness of the amber it replaced. `--color-elevated` is the quiet version if it ever reads as a flash.
- **The Experience years hung 29px outside the section's own left edge**, and the current entry's year sat further out still than the others — the two things the owner spotted were one bug. The column was 7rem against a year that renders 120–123px, and `justify-end` sends overflow leftwards; on top of that the pulse dot shares the year's flex row and pushed the one current year a further 19px. Left-aligning at 10rem fixes both, because only the year's own box now decides where it starts and the dot grows rightwards into space the column has.

## The real content, and what pasting it actually took

Landed 2026-08-21/22 across five commits, from the owner's CV and his own accounts of each project. **The architectural promise held**: `git show --stat` on `514ff25` and `1fd57e7` touches `src/data/`, `public/`, `index.html` and tests, and not one component. That was spec §11 criterion 3, written before there was any content to test it with, and it is now tested.

**What is on the page:** Raden Daffa Firasyan Adikusumah (short form "Daffa Firasyan" everywhere, and the comment in `profile.ts` says why), Bachelor of Information Systems from Telkom University at 3.65, Cum Laude, three engineering roles — Telkom University (freelance), Pertamina Hulu Indonesia, PT Sinar Harsa Grasia (formerly written "Arranet" here) — fourteen certificates, four projects, and the real avatar, CV and OG cover.

### Experience is engineering only, and nothing is current

Three student-organisation roles — media, human-capital and external-relations staff — were removed on 2026-08-22 at the owner's decision. The section is headed "Where I have worked", and those posts are not that.

**They also held the section's only signal for *now*.** Both ongoing entries were organisational, so the accent year and the pulse dot — the one device the timeline uses to mean "this is what I do today" — were pointing at organisational admin rather than at engineering. That was the strongest argument for removing them and it was not the one that prompted it.

Nothing is hidden by the removal: the CV is a download on the page and carries the complete record. The portfolio is the curated subset; the CV is the whole one.

**The consequence to accept is that no role is current.** The timeline ends January 2026 and no pulse dot renders anywhere. That is simply true of a fresh graduate looking for work, and `profile.openToWork` is what says so.

**Two tests had encoded a fact about the owner's life as an invariant, and it has now been wrong in both directions.** `invariants.test.ts` first insisted on *at most* one current role, which held only while the content was invented — he genuinely held two at once. It was then changed to insist on *at least* one, and removing the organisational roles left zero and failed it. Both versions were making the same mistake as the five deleted stress clauses: asserting something about a person rather than about the data. What survives is the part that is a real invariant — "present" must mean present, so an ongoing entry still needs a real start date — which is vacuous at zero, and correctly so. The companion assertion in `sections-lower.test.tsx` moved from `getAllByText` to `queryAllByText`, because `getAllBy*` throws on an empty result and made zero literally inexpressible.

`EXPERIENCE_TYPE_LABEL` still covers all six `ExperienceType` members even though only `work` and `internship` are used. It is a `Record`, so the compiler requires exhaustiveness, and that is what stops a newly-added type rendering `undefined` beside an organisation. That is not dead data in the way `credentialId` is.

**Two content decisions worth not re-litigating:**

- **Outcome lines say what a system does, not what its marketing claims.** Simpel IBS's own homepage advertises "500+ residents, 1,200+ letters, 98% satisfaction". Those are the product's claims about itself, not measurements, and an outcome line on a portfolio reads as something its author stands behind. What the system does is verifiable by opening it; what it achieved is not. The line describes the former.
- **Nothing was invented to fill a field.** Animart's stack and role were inferred once, and the owner's project report contradicted both. `role` is optional on `Project` precisely so a project without a stated one renders "Data · 2025" rather than a dangling separator — that filter lives in both `FeaturedProject` and the dialog.

**Five stress clauses were deleted, not worked around.** `certificate.issuer`, `certificate.title`, `skill.name`, `experience.role` and `experience.organization` are proper nouns owned by someone else: "BNSP" cannot be stretched to 90% of a 36-character limit, and a test demanding it would only ever be satisfied by lying in the data. Spec §4.1 anticipated exactly this. The length *ceilings* all still apply — it is only the floor that came off.

**Two certificate test regexes broke on real titles**, both for the same underlying reason: a real string is not a pattern. `Python (Basic)` contains regex groups, and `Web Developer` is a substring of `Junior Web Developer — …`, so a `.includes` match hit the wrong row. Both are function matchers now.

**Two inconsistencies were found by reading the data against the page, and both are fixed.** `profile.stats` claimed 8 projects against the 4 in `projects.ts` — a reader counts what is on screen, so the stat came down to 4. And `site.description` called him "an Information Systems student" while `profile.bio` says fresh graduate; it says graduate now, in `site.ts` *and* in the two `index.html` meta tags, because `site.test.ts` asserts the HTML contains the description verbatim and fails if only one moves. That guard was written for exactly this and this is the first time it has been needed.

### AssetMind replaced Dukunify

Dukunify sat in the data from the content paste with all five of its fields still `TODO(owner)` — the one place on the page where placeholder copy was actually visible. On 2026-08-22 the owner replaced it with **AssetMind AI Engine**, his final-year research project: an LLM decision support system for palm oil asset maintenance using KG-RAG, presented at ICADEIS 2026 and published in IEEE Xplore.

**It is the only `category: 'AI'` project, and that is deliberate.** A one-item filter chip is a weak filter and a strong signal: the site calls its owner an AI/ML Engineer, and the filter row is where a reader goes looking for the evidence. Until this landed, all three featured projects were Laravel web portals.

**The outcome line leads with explainability, not with the headline 4.73.** Two reasons: it is the dimension the problem statement is actually about — a maintenance system that cannot say *why* is one nobody trusts — and it moved furthest across the two prototype iterations, 0.30 against 0.15 for relevance. It also avoids repeating the Education highlight, which already carries 4.73, 92.9% and the 39/39.

**The `AI & Retrieval` skills now point at something.** That whole category had no `relatedProjectIds` at all, because the only AI project on the page was the unwritten Dukunify slot — so hovering RAG, KG-RAG, Knowledge Graphs or LLM Applications dimmed the entire Projects section and highlighted nothing. Six of the seven link to `assetmind` now, plus `Python`. Only `NLP` stays unlinked, because it is the one skill in that category AssetMind's own account never names.

Embeddings and Sentence Transformers were left out on the first pass, on the reasoning that they were evidenced for the Pertamina work rather than this one. The owner's stack table then showed `sentence-transformers` and PyTorch in AssetMind too, so that reasoning was superseded rather than wrong — which is the normal way a link like this should change: on evidence, not on a hunch.

**It took Animart's featured slot on the same day**, at the owner's decision after it was put to him. `featuredMax` is 3 and all three held Laravel builds; of those three, Animart's moving-average forecast was the weakest technically, so it is the one that moved to the quiet tier. The featured order is now 01 village portal, 02 Simpel IBS, 03 AssetMind, which is array order — **leading with AssetMind is a one-line move** and has not been made.

**The stack is six of the eighteen the owner listed**, chosen so each names a different layer rather than a different package: `Python`, `FastAPI`, `LangChain`, `Llama 3.3 70B`, `Neo4j`, `Sentence Transformers`. Uvicorn, Pydantic, pytest, httpx and the `langchain-*` adapters are real and implied by those six — a chip row listing a test runner beside a 70B model tells a reader less, not more. Neo4j earns its slot over anything competing for it because the knowledge graph is the whole claim of the project, and it is the only chip that says the graph is real rather than a diagram.

**The thumbnail needed re-encoding, and the reason generalises.** The owner's capture was a 2,556 KB **PNG carrying a `.webp` extension** at 2880×1800. Browsers sniff content, so it rendered correctly and nothing failed — the file simply lied about its format while shipping 2.5 MB to a featured row on a page whose Performance score was fought from 57 to 80. Its ratio was already exactly 1.6, so a resize to 800×500 needed no crop and lost nothing from frame: **29 KB, a 98.9% saving.** Check format and pixel dimensions on every supplied asset; the extension is not evidence.

### The About column

**It used to render `/profile/avatar.webp` — the exact file the hero's `ProfileCard` renders.** Measured on the built page at the time: two `<img>` elements, one `src`. The owner spotted it, and on 2026-08-22 chose the published paper to replace it.

**It is now a credential rail: the IEEE paper, then the Location/Status list**, with the bio prose beside it. The rail is DOM-second and `md:order-1`, so a phone reads the bio before the citation while a desktop sees the rail on the left. That split is normally a tab-order hazard and is safe here for one specific reason — the rail contains exactly one focusable element, the DOI link.

**"Both columns are 520px" was a false reading, and the mistake is worth keeping.** Grid items stretch to the row height by default, so measuring `getBoundingClientRect().height` on two grid children *always* returns the same number and proves nothing about balance. The owner saw the imbalance on his own screen while that measurement said it was fine. Measuring the content instead — top of the first child to the bottom of the last — showed the prose at 344px against the rail's 520px: **176px of empty column.** To measure whether two grid columns are balanced, measure their contents, never their boxes.

That gap is **40px at 1280** now, closed with a fourth bio paragraph sized from the measurement: 8 lines at 78 characters and a 24px line height. Paragraphs one and two were already at 407 and 419 of 420, so `LIMITS.profile.bio` went 3 → 4 because there was nowhere else to put the words.

**At 768 the sign flips** — prose runs 112px *taller* than the rail, because the narrow column wraps the same prose into far more lines while the rail's height barely moves. That is the better failure mode and it is deliberate: leftover space under a stack of cards reads as padding, leftover space under prose reads as a gap. Perfect balance at every width is not available here.

**The paper's metadata came from Crossref, not from the CV**, and that caught a real error. The CV — and the Education highlight built from it — carried a shortened title, stopping before *"for Explainable Asset Maintenance Recommendations"*. A truncated title in quotation marks, beside a link to the paper it truncates, is exactly the sort of small wrongness a reader who follows the link will notice. The full title plus the rest of that sentence runs past the 160-character highlight limit, so the highlight drops the title rather than clipping it, and About carries it in full. **IEEE Xplore refuses automated fetches; `api.crossref.org/works/<doi>` answers with the registered record** and is the better source anyway.

He is **first author** of four. The card prints the list in publication order because naming only himself would claim more than the paper says, and an invariant asserts he is first rather than merely present.

**That invariant was wrong on its first attempt, in an instructive way.** It asserted `authors[0] === profile.name` and failed: `profile.name` is the short form "Daffa Firasyan" while the paper carries the full legal name. Those differ *on purpose* — `profile.ts` says why — so equality was asserting a sameness the data had deliberately refused. It matches every word of the short name against the first author now.

While looking, a second fault turned up that was nothing to do with redundancy. **The `<img>` declared `width={800} height={800}` for a file that is 320×446** — a square reservation for a 0.717 portrait, so the browser held the wrong box until the image arrived and then reflowed the column. It survived the CLS pass that fixed the desktop 0.245, because nothing about it looks wrong: the numbers simply never matched what `crop-avatar.mjs` writes. Corrected to 320×446. **If a component states an image's dimensions, check them against the file rather than against the spec** — this project's spec says the profile photo is 800×800, and the hero portrait deliberately is not.

The options that were put to the owner, and the reasoning, are worth keeping if this comes back: the strongest candidate is the **IEEE Xplore publication**, because it is the one hard credential on this page that appears nowhere prominent — it is currently a single bullet inside an Education highlight. A skills panel would duplicate Skills, a timeline would duplicate Experience, and a second photo is another asset to source.

### No dates on certificates

`Certificate` has **no `issueDate` and no `expiryDate`**, by the owner's decision on 2026-08-22, and the fields are gone from the type rather than left optional and empty.

The reason is that the lightbox shows the scan at full size and **every scan states its own date**, so a caption printing it was reprinting part of the picture it captions. Seven of the fourteen were still placeholder `2025-01` values, which would have shipped as confident misinformation sitting directly beneath an image that contradicted them — the worst version of a wrong date, not the mildest.

Nothing broke, because nothing depended on them: the wall groups by `category` and walks in array order, so **no sort used the date** despite an old comment in `certificates.ts` claiming it did. `expiryDate` existed on exactly one certificate and was rendered nowhere at all. The lightbox caption is now the issuer alone, which is the one thing a scan does not always make scannable at a glance.

The YYYY-MM invariant for certificates went with the fields; the compiler enforces their absence now, which is stricter than the test was. **Experience dates are untouched** and still checked.

If a date is ever wanted as *data* — for sorting, or a "valid until" badge the scan cannot provide — it comes back as a field. It does not come back to be printed under a picture of itself.

**`credentialId` went the same way, same day, for the same reason.** It was set on one certificate and rendered nowhere — the scan carries the number, so the field was a third way of reprinting the image. `credentialUrl` stays available, because it is the one field of this kind that does something a picture cannot: take a reader to the issuer to verify independently. No certificate sets it yet.

### The hero portrait has a dial, and it is the only thing to turn

**Superseded on 2026-08-22: the owner supplies this file himself now**, and `npm run avatar` refuses to run without `--force`. He asked that his portrait not be touched, because the generated version looked wrong on his screen. The likely reason is arithmetic the pane cannot see: the script writes 320px wide, the card renders it at up to 388 CSS px, so a 2× display upscales it about two and a half times and it goes soft — and the pane reports `devicePixelRatio: 1`, so it can never reproduce that. Raising `OUT_W` to twice the rendered width is the first thing to fix if the script is ever wanted again; re-running it as-is would reproduce the problem.

**The file is his photo, re-encoded losslessly to real WebP at his request** — 2000×2666 in, 2000×2666 out, PNG to WebP, 1,540 KB to 622 KB. Verified pixel by pixel rather than trusted: **zero differences in the alpha channel and zero in any visible pixel.** The 851,076 subpixels that do differ are all RGB inside fully transparent pixels, where RGB has no meaning and the encoder normalises it. Lossy at q95 was measured too — 150 KB, alpha still exact, mean visible error 0.643/255 — and not taken, because he was burned once by a degraded portrait and lossless costs him nothing he can see.

**It is still 622 KB in the LCP slot**, preloaded with `fetchpriority="high"`. That is known and is his call.

The historical note, for context: `scripts/crop-avatar.mjs` has **one number in it**, `const ZOOM`. Higher crops tighter and renders the person larger. It always writes 320×446 — which is no longer the shape of the file that ships, so running it now means updating `Hero.tsx`'s declared pair as well, and `hero-avatar.test.ts` will say so.

`sharp` fought this three ways, each worth knowing before editing that script:

- **A raw buffer carries no metadata between calls.** Piping `.raw()` output into a new `sharp()` loses width and height, and the next operation guesses.
- **It reorders `extend` and `extract` inside one pipeline**, which surfaces as `bad extract area` on a pipeline that reads correctly top to bottom. Going through an intermediate **PNG buffer** forces the order.
- **Clamping height without reducing width squeezes the subject.** My first version did, by 9%, and only the taller source image ever reached that branch — so it passed on the old photo and distorted the new one.

**And the check for that distortion was wrong before it was right.** Thresholding alpha at >24 to find the subject's edges catches antialiased pixels differently at two resolutions, so it reported a squeeze that was not there and missed one that was. Comparing a **ratio** — head width ÷ subject height — is resolution-independent, and gives 0.1% drift on a correct crop.

### The card effects were turned down because they were bleaching a real face

`ProfileCard`'s holographic layers are tuned for the demo's stock portrait. On an actual photograph they washed the skin out — the owner's words were that his face had gone very pale. `SHINE` is 0.32 and `GLARE_LIGHTNESS` 62 now, and the portrait sits at `zIndex: 6`, **above** the glare layers rather than under them. This is the second time this component has had to be edited for the same reason: `mix-blend-mode: luminosity` came out earlier because it tinted a face blue-violet. Anything added to that card gets checked against the real photo, not the placeholder silhouette.

## The orb at the foot of Contact, and the robot it replaced

**As of 2026-08-22 this is an `ogl` shader, and the Spline robot is gone.** The numbers are the argument:

| | gzip |
|---|---|
| Spline, across nine chunks (`physics` 733.92, `react-spline` 571.22, `opentype` 50.62, `ui`, `gaussian-splat-compression`, `process`, `boolean`, `navmesh`, `howler`) | **1,462.53 KB** |
| Plus a scene fetched from `prod.spline.design` | 1,349,622 bytes |
| `Orb` + `Galaxy` + shared `ogl` | **19.31 KB** |

**A saving of 1,459 KB gzip, about 98.7%**, plus roughly 930ms of main thread and the ~28 Lighthouse points the robot cost wherever it ran. `prod.spline.design` also leaves this page's critical path, and it was a third party with no error hook — `SplineProps` extends the div's HTML attributes, so its `onError` is the DOM media handler and never fires for a failed scene fetch.

**`ogl` came out of `Galaxy` and became a shared chunk.** It was inlined into `Galaxy` at 15.99 KB when nothing else needed it; with two consumers Rolldown hoisted it, so `Galaxy` is 3.33 KB now and `Orb` 3.07 KB against a 12.91 KB `Triangle` chunk they share. Adding a third ogl component would cost only its own shader.

**Three edits were needed before vendoring `Orb`**, each for a fault this project had already paid for once. Every prop was in the effect's dependency array while being read inside the render loop anyway, so any prop change rebuilt the WebGL context — the same shape as `SplashCursor`'s `BACK_COLOR`. It listened on its own container, so it only woke once the pointer was already inside its box, which is the behaviour the owner rejected on the robot in as many words; it reads the window and normalises against its own rect now, the fix `Galaxy` needed for a different reason. And `Orb.css` was dropped: six lines the caller can say in Tailwind, one of which made a stacking context nobody asked for.

**`EvilEye` was read and rejected, on one line.** Its shader ends `gl_FragColor = vec4(color, 1.0)` — alpha hardcoded to 1.0 — *despite* a renderer configured with `alpha: true` and `clearColor(0, 0, 0, 0)`. It can only ever be an opaque rectangle, measured against a page background of `#0a0c10`, and the owner had already rejected a frame around the robot. This is the `SplashCursor` lesson exactly: **the renderer's configuration is not evidence of transparency; the last line of the fragment shader is.** `Orb` emits `vec4(col.rgb * col.a, col.a)` and composites with no box.

**What the browser pane could and could not prove**, recorded because it is the same wall every WebGL change here hits. Verified: the chunk loads, the canvas mounts at 528×400, the context is live, `gl.getError()` is 0, and zero requests go to Spline. Not verifiable: what it looks like. `Orb` draws only from `requestAnimationFrame`, which measured **0 frames in one second** here, so an empty framebuffer is what a working shader also produces. That reading was nearly reported as a defect.

---

### The globe, and what stood in that slot before it

**The slot at the foot of Contact is Lightswind's `Globe` as of 2026-08-22**, on `cobe`. Before it: an `ogl` orb, and before that a 1.4 MB Spline robot. `OrbMark` and `Orb` are deleted — recover from `741ada7~1` if wanted.

**`cobe` is pinned to 0.6.5 and must stay there until the component is rewritten.** This is the sharpest thing in this section. The registry lists `cobe` with no version, so `npm i cobe` installs **2.0.1**, and 2.x **removed `onRender`** — the callback every moving part of that component lives inside. Verified in the installed package rather than assumed: `onRender` appears **zero** times in 2.0.1's bundle and zero times in its types, and 2.x ships **no `requestAnimationFrame` of its own** either, so a caller must drive it through `update()`. On 2.x the globe draws one frame and freezes — no rotation, no drag, no zoom — with nothing thrown and nothing for a test to catch. Bumping that number is a rewrite, not a bump.

Only `cobe` was installed. The registry also lists `clsx` and `tailwind-merge`, which exist solely to build `cn` — two packages for one `join(' ')`.

**`enableZoom` is off, and not as a preference.** The component's wheel handler calls `preventDefault()`, so with zoom on the wheel stops scrolling the page whenever the pointer is over the globe — on the last section before the footer, on a page running Lenis. Dragging to spin still works, which is the interaction worth having.

**Colours are hex strings, never RGB tuples.** Every prop is in that component's effect dependency array, and a tuple literal is a new array identity on every render — which would tear the globe down and re-sample the map each time.

The two markers are Bandung and Jakarta: the city `profile.location` names, and the city both internships were in. Arbitrary dots would be texture; these say something the page already claims.

**Cost: a 7.33 KB chunk including cobe.** The eager bundle is untouched. It is slightly more than the orb's share only because `ogl` stopped being shared between two consumers and folded back into `Galaxy`.

**It shipped broken for one commit, and the bug is the most instructive in this file.** Scrolling into Contact turned the page blank and unresponsive.

`markers` sits in that component's effect dependency array, and `GlobeMark` passed it as an **inline array literal** — a new identity on every render — directly beneath a comment I had written warning that exactly this rebuilds the globe. `useOnScreen` calls `setOnScreen` on *every* IntersectionObserver callback, and those fire continuously while scrolling. So each scroll tick re-rendered, re-created the array, and made `createGlobe` re-sample a **60,000 point map** on the main thread. Enough to lock a tab by itself.

**Fixed in two places on purpose.** `MARKERS` is hoisted to module scope in the wrapper, which is correct usage; and `Globe` now depends on the serialised markers rather than the array identity, so no future caller can reintroduce it by writing the natural thing. `Globe.test.tsx` counts builds across re-renders and was proved by reverting the fix: **6 renders produced 6 rebuilds.**

**A theory that was measured and rejected.** It looked like the rebuild loop might also be exhausting the browser's WebGL context limit, which would explain the *blank* rather than merely the freeze. It does not: this browser handed out **24** live contexts without complaint. The rebuild loop alone is the confirmed cause; the context story is not supported and is not in the code as an explanation.

**What the blank did reveal is separate and worse: nothing in this project caught an error at all.** There was no boundary anywhere, so a throw in any component — including an `aria-hidden` decoration — unmounted the entire page. `src/motion/DecorationBoundary.tsx` now wraps the globe and the starfield. Its fallback is `null`, deliberately: a reader who never knew the globe existed should not be shown an apology for it. It does not retry, and it logs rather than swallows, because a decoration that fails silently stays broken for months. **Do not wrap anything a reader came for.**

**Then it did not appear at all, and the cause was neither a crash nor the shader.** Its container in Contact is `hidden lg:block`, because Contact only becomes two columns at `lg` — below that there is no left column for an absolutely positioned globe to occupy. A `display: none` ancestor has **zero area**, an element with zero area **never reports as intersecting**, so the IntersectionObserver that mounts the globe never fires. On a browser window even one pixel under **1024** the globe is simply absent, with nothing logged and nothing broken. Measured: at 1000 the box is `display: none` at 0×0; at 1024 it is `block` at 433×400.

**And it mounts once now, never unmounting, which is a leak fix.** `useOnScreen` toggles, so scrolling past Contact and back unmounted and remounted the globe — and React hands a *new* `<canvas>` to each mount. **cobe never releases its WebGL context:** `destroy()` stops the render loop, and `loseContext` appears nowhere in the package, verified rather than assumed. Every remount therefore stranded a live context on a discarded canvas until the browser began evicting the oldest, which is the `Too many active WebGL contexts` warning. `ready` latches true and the observer disconnects on first hit — the shape `SplineRobot` reached for the same reason.

Releasing the context in cleanup was the other candidate repair and is the one this project has already been burnt by: `SplashCursor` called `loseContext()` on a canvas React reuses across StrictMode's mount/cleanup/mount, and the second mount got a dead context and drew nothing for the life of the page.

**Installing a dependency while the dev server runs breaks that server, not the code.** After `cobe` was installed and then downgraded under a live `npm run dev`, Vite served `504 (Outdated Optimize Dep)` for it and the dynamic import of `Globe.tsx` failed — on the dev server only. The production build was fine throughout, which is why nothing here caught it: this project's browser checks run against `npm run preview` on 4173. **The fix is to delete `node_modules/.vite` and restart the dev server**, and it is a rebuildable cache so deleting it costs nothing.

**That failure is also the first proof `DecorationBoundary` works.** The console shows exactly the intended sequence: the import fails, React reports it caught the error, and `[decoration: globe] disabled after an error` is logged — while the page stays up. Before the boundary existed, a failed dynamic import in a decoration would have unmounted the whole tree.

**`cobe` is pinned exactly**, not with a caret. `^0.6.5` is safe on paper — a caret on a `0.x` version cannot reach `2.x` — but the failure mode if it ever did is a globe that draws one frame and freezes with nothing thrown, and that is not worth leaving to semver rules.

**It could not be dragged, and `pointer-events-none` was why.** The slot's container in Contact carried it, correctly, for the two things that held the slot before: the Spline robot and the orb both read the **window** and normalised against their own rect, so neither needed the box to be hittable. The globe does not work that way — it listens on its own canvas for `mousedown`/`mousemove`. With pointer events disabled on an ancestor nothing ever reached it, and the canvas was sitting there carrying `cursor: grab` the whole time.

Removing it was measured first, because an absolutely positioned box across a column is exactly the shape that swallows clicks silently: it begins **15px below** the social links so it covers none of them, and the only thing it overlaps is **40px of footer**, which has no links, no buttons and nothing focusable — just the credit marquee. Verified after: a hit test at the canvas centre resolves to the canvas, a real `mousedown` reaches its listener, and the cursor flips to `grabbing`, which is the component's own drag handler engaging.

**A third wrong reading of mine, in the same check.** Probing whether the globe swallowed the wheel returned `defaultPrevented: true` and looked like a bug. It is not: **Lenis preventDefaults wheel events page-wide** — over the body and over ordinary paragraphs just the same — because that is how it drives smooth scrolling. `enableZoom={false}` was working correctly. A `defaultPrevented` reading means nothing on this page unless it is compared against an ordinary element.

**Two of my own readings were wrong in this episode and both are worth keeping.** I rejected the WebGL context-exhaustion theory after a probe granted 24 contexts in a burst — the probe was fresh canvases created and released in one synchronous loop, which is not the same thing as contexts stranded on discarded elements, and the browser then printed the exhaustion warning outright. And I read `getContext('webgl2') === null` on the starfield as a dead context, when asking for webgl2 on a webgl1 canvas returns null regardless. **In this pane the console also keeps its history across navigations**, so a warning list is not evidence about the load you just did.

**What the pane could and could not prove, again.** Verified: the chunk loads, the canvas mounts at 528×400, the context is live, `gl.getError()` is 0. Not verifiable: what it looks like. cobe draws only from `requestAnimationFrame`, which measures **0 frames per second** here, so an empty framebuffer is exactly what a working globe also produces. That reading was nearly filed as a defect for the second time.

### The ask widget that was built and removed

**The orb is what is on the page.** `OrbMark` sits in Contact's left column, an `ogl` shader in the slot the Spline robot held.

**A retrieval widget was built beside it on 2026-08-22 and deleted the same day, at the owner's decision: the answers were not accurate enough.** He is right, and the reason is worth keeping because it is a property of the approach rather than a bug in the implementation. Keyword retrieval over roughly thirty-five short passages can answer *"Neo4j"* well and *"what does he think about X"* not at all — there is no paraphrase, no synonym, no inference. Every gap has to be closed by hand: `name` was invisible until a profile passage was added, and `who is he` tokenised to nothing at all because every word in it is a stop word. Each fix worked and each revealed the next hole. A wrong answer about its author is worse than no widget, and on a small corpus a keyword index produces those steadily.

**Do not rebuild this as-is if it comes up again.** The honest options are an LLM behind a serverless function — a key, a per-request cost, and an abuse surface on a static site that currently has no backend at all — or nothing. The middle option is the one that was tried.

Recoverable from git if wanted: `88a1991` built it, `800c842` made it a floating panel, `a66be1a` added the profile passage and the animations, `b4c5b0e` removed it.

**What the attempt left behind is worth knowing**, because two of them were faults in this project rather than in the widget:

- **`search.test.ts` had `home` missing from its list of reachable sections** — the hero's own id. That guard would have passed a link to a section that does not exist just as happily.
- **An overclaim in my own copy.** The panel said answers were "quoted from this page"; the profile line, the certificates and the skill cards were assembled from fields with a fixed frame, because "his name is X" is not a sentence anyone had written down. Narrower guarantees need narrower words.
- Sentence splitting in this corpus cannot be naive: `4.73`, `.NET Core 8` and `banjarsarigarut.id` are all real strings here, and a split on `.` cuts every one of them in half.

### History: the Spline robot (removed 2026-08-22)

Everything below describes what is no longer on the page. It is kept because the findings outlived it.


Added 2026-08-19 in the slot the rotating `CircularText` badge held. `CircularText` and its `CircularBadge` wrapper were deleted, following what already happened to `ElectricBorder` and `CurvedLoop` when they were replaced.

**Both embedding routes were built, and which one you need is decided by the URL you have.** A `.splinecode` asset can only be driven by `@splinetool/react-spline`; a `my.spline.design/...` public-view link is a self-contained HTML document and is embedded as an iframe, needing no npm dependency at all. Deriving one from the other does not work — the id in a share URL is not the asset id, and asking `prod.spline.design` for it returns **403**. The owner's public-view URL was fetched and searched: 1 MB of HTML, zero occurrences of `splinecode`.

The iframe route was tried and reverted. It cost **zero JavaScript** — both `@splinetool` packages were uninstalled and the build dropped to `index` 204.15, `Galaxy` 15.95, `SplashCursor` 6.00 and nothing else — but the scene published behind that URL does not follow the pointer, and following the pointer is the entire reason this element is on the page. A 3D object that ignores the reader is a picture.

**So the runtime is back, and this is the most expensive thing in the project by a wide margin:**

| Chunk | Raw | gzip |
|---|---|---|
| `react-spline` | 2,034.90 KB | **571.18 KB** |
| `physics` | 1,987.83 KB | **733.92 KB** |
| `opentype` | 169.90 KB | 50.62 KB |
| `ui`, `gaussian-splat-compression`, `process`, `boolean`, `navmesh`, `howler` | — | 107 KB combined |
| The scene, from `prod.spline.design` | — | 1,349,622 bytes |

Spline splits by feature and pulls what a scene uses, so `react-spline` at 571 KB is the floor rather than the total. Spec 12.3 sets a 250 KB budget and the rest of the page fits in 204 KB; this breaks that budget several times over, knowingly, on the owner's decision with these numbers in front of them.

**The initial payload is still 204 KB.** Everything above is behind a lazy import and the `webgl && hover` gate, which does double duty: a phone spends nothing, and a cursor-tracking robot has nothing to track without a hovering pointer.

**`renderOnDemand` is deliberately not set.** It suits a scene that redraws only on interaction; this one follows the pointer continuously, and on-demand rendering is what would make it stutter.

**Mounted on approach, exactly once.** This went through three shapes. `useOnScreen` was tried and removed, because it tore the scene down when the reader scrolled away and rebuilt a WebGL context on every return. Deferring to the `load` event was tried next and made the score *worse* — see [the performance pass](#the-performance-pass) for why. What it does now is its own `IntersectionObserver` at `rootMargin: '150% 0px'`, which **disconnects on the first hit**, with a `ready` flag that only ever goes true. So it starts loading a viewport and a half before Contact arrives, is ready long before anyone reaches it, and is never rebuilt by scrolling away and back — which is what the owner asked for on both counts. A reader who never scrolls that far never pays for it, and an audit that never scrolls is simply the most extreme such reader.

**Layout: no frame, standing on the footer border.** A border and surface background made it read as a picture of a robot hung on the page rather than something standing in it. It bleeds into the section's bottom padding instead, and the offset is not a tuned number — `-mb-20 md:-mb-32` is exactly the `py-20 md:py-32` that `SectionShell` applies, so the two cancel. `overflow-hidden` cuts anything past that line rather than pushing it into the footer, which is what makes standing the robot on the border safe: its feet are allowed to be cut.

Verifying that flush landing needed the pane's own limitation worked around, and the technique generalises. The box measured 40px *past* the footer, which looked like a layout bug and was not: `Reveal` wraps its children in a transform that this pane never animates away, so the wrapper sits frozen at `translateY(40px), opacity: 0`. Setting `transform: none` on that one ancestor by hand and re-measuring gave a gap of exactly **0**. Anything measured inside a `Reveal` here carries that 40px until it is settled by hand.

### The pose: three attempts failed for one reason, and it is worth knowing before touching this again

The scene ships a **`lookAt` event**, and the obvious way to drive it is to hand the canvas pointer events. That was built, then refined twice — forwarding the events, then mapping viewport coordinates onto the canvas, then pinning their vertical axis — and the owner reported that **nothing changed, including when he set values from the console himself**. That report was the evidence that ruled the whole approach out, and it should have been sooner: `lookAt` is serviced by Spline's own internal event manager, which **does not read synthetic events dispatched onto the canvas**. Every one of those three rounds was tuning an input the scene never consulted. `lookAt` also aims the whole upper body, so while it was in charge the torso bent no matter what else was tried.

`getAllObjects()` shows the rig is addressable — `Bot`, `Top part`, `Head`, `Neck` — and every `rotation` on it is writable. **So the pose is written rather than requested.** Each frame the head takes a yaw from the cursor, the torso takes a fraction of it, and **pitch and roll are written to zero**. A body assigned zero lean every frame cannot lean, whatever the scene's event would have done with it. The loop is registered after Spline's, so its values are the last written before the frame draws.

**The settled rig is the owner's, measured against the running scene:** `{ headYaw: 0.8, headPitch: 0.8, torsoYaw: 0.25 }`. `headPitch` is far above the cautious `0.12` this started at — the nodding was never what bent the robot over. It is overridable at runtime for tuning without a rebuild: set `robotRig` in the console and move the mouse. `window.spline` is the loaded app.

**The canvas is deliberately bigger than the box that shows it.** Spline fits the scene to its canvas, so a larger canvas renders a larger robot; `h-[44rem] w-[44rem]` anchored to the top of a clipping box sends the overflow to the legs, below the crop. That is what lets the head and torso be large in a column that has no room for a whole figure.

**Suspect stale HMR before suspecting the code.** During this work Vite served stale modules at least three times, reporting old values in a way that reads exactly like "the change did nothing" — which is almost certainly what defeated the owner's own attempts at tuning it. Hard-reload before concluding an edit had no effect.

**Three things to know before deploy.** The scene is Spline's own sample robot, the same one the 21st.dev demo points at — worth replacing with a scene made in Spline's free editor, because a recognisable template asset on a portfolio argues against the portfolio. `prod.spline.design` is a third party in this page's critical path, with no error hook to catch a failure: `SplineProps` extends the div's HTML attributes, so its `onError` is the DOM media handler and never fires for a failed scene fetch. And re-measure Lighthouse — Performance was 85 against a threshold of 85 before any of this.

## The performance pass

Run on 2026-08-20/21 after the owner chose performance as the first thing to fix, and before the content landed. Every score below is a real Lighthouse run on `npm run preview`, mobile, incognito. **Six commits, `bdb6802` through `3c7187c`, and each one carries its own measurements in its message** — read those rather than trusting a summary.

| Run | Mobile Performance | What had changed |
|---|---|---|
| Baseline, pre-robot | 85 | The last score in this file before the Spline work |
| 1 | **57** | The robot landed, deferred to the `load` event |
| 2 | **70** | Robot tied to approach instead of to a timer |
| 3 | **78** | Starfield off phones; vendor chunks split |
| 4 | **80** | Below-the-fold decorations stopped mounting at load |

Two more landed after that fourth run and have **not been measured**: the LCP preload plus removing the hero blur (`00b9f19`), and the desktop CLS fix (`3c7187c`).

**The one lesson that changed how the rest was approached: Lighthouse does not stop measuring at the `load` event.** Deferring the robot to `load` did exactly what it was meant to — transfer before `load` fell from 931 KB to 210 KB, measured — and the score went *down*, 85 to 57, with blocking time going 220ms to 1,150ms. Parsing 2 MB of runtime and initialising a 3D scene still lands inside the blocking-time window; it just lands later. Lighthouse keeps going until the page is quiet. **Moving expensive work later in the same page does not help. Not doing it does.** Tying the robot to an IntersectionObserver instead — so an audit that never scrolls never pays for it, and neither does a reader who never scrolls — is what recovered the points.

**The robot costs about 930ms of main thread and roughly 28 points wherever it runs.** That number is the price of the decision, and it is the owner's decision with the number in front of him.

**Three findings from that pass that generalise past this project:**

- **`useOnScreen` started `true`, and its own comment carried the condition that made that safe** — "callers are elements that are on screen by construction anyway". True while the hero backdrop was the only caller. It silently stopped being true when the Skills logo strip and the footer marquee adopted the hook, and nothing failed, so nothing said so: 71 SVGs and two scrolling animations mounted on page load for sections two and nine screens down. The starting value is an explicit argument now. **An assumption written in a comment is not enforced by the comment.**
- **`webgl` was the wrong gate for "is this a phone".** It tests memory, cores and Save-Data — none of which a phone-emulating audit fakes — so a continuous WebGL starfield ran through every mobile run, and on real phones too whenever one reported enough memory. `hover` is the flag that actually separates a laptop from a phone.
- **Splitting the vendor chunks was diagnostic before it was an optimisation.** A single 598 KB `index.js` makes "4.9s of script execution" unactionable. Named chunks turned it into an answer.

**The accessibility dip was not a colour problem, and three passes over the rendered page missed it.** Lighthouse dropped Accessibility to 97 and named the About paragraph, whose colour measures 6.58:1 and passes comfortably. The cause was `opacity`: `AnimatedContent` fades from 0, so every block of text on the page spends the first six tenths of a second below its own contrast ratio, and the audit photographed one mid-fade. A reader scrolling quickly sees the same thing, so it is a real defect rather than an artefact of being measured. `Reveal` passes `animateOpacity={false}` now and the entrance rises without fading. **An entrance fade on text is an accessibility cost, not a matter of taste.** Fading a container that holds no text is free; fading one that does is not.

**Measuring contrast in a Tailwind v4 page requires compositing, not reading.** Colours resolve to `oklab(…)`, and scraping the computed value and treating it as RGB produces confident nonsense — 1.04:1 on an element that plainly passes. Paint both colours to a canvas and read the pixels back. A related trap in my own probe: starting the background search at `parentElement` skips the element's own `background-color`, which reported the accent-filled "View projects" button at 1.0:1.

**The desktop audit is a different page from the mobile one**, and reading only one of them hides half the problems. Desktop scored **79** with FCP 1.1s, LCP 1.4s and TBT 50ms — all excellent — and **CLS 0.245** against a 0.1 budget, dragging the score down almost single-handedly. Two causes, both invisible on mobile:

- **The rotating job title had no reserved width.** The four roles render between 103px and 212px, so the hero line resized by up to 109px every 2.6 seconds with no user interaction behind it. That is exactly what CLS counts. The width is held by the longest role rendered invisibly in the same single-cell grid — a sizer rather than a magic number, so it survives the roles in `src/data` changing.
- **`ProfileCard`'s portrait carried `loading="lazy"`, and on desktop that portrait *is* the LCP.** Lazy-loading the one image the metric is measured against is the case Lighthouse warns about by name.

**The remaining structural CLS risk is the font fallbacks, and it is unfixed.** Measured on the real page: Geist renders 3.9% wider than `system-ui`, Bricolage 8.1%, and **JetBrains Mono 51.8% wider than `ui-monospace`**. Any font swap therefore reflows. That wants `size-adjust` overrides in `@font-face`, not a quick fix.

**Known remaining targets, named by Lighthouse itself:** render-blocking requests, main-thread work, JavaScript execution, and the non-composited animations. They are GSAP and WebGL, not file size — which is why shrinking images will not move this score.

## Decisions that changed after the spec was approved

The spec is not silently wrong anywhere, but three of its decisions were revised once reality was checked. Each is argued in the plan that changed it; this is the index.

1. **TypeScript is pinned to 6.0.3, not the 7.x that npm calls latest.** typescript-eslint refuses to load under TS 7. Under TS 7 the section import boundary matched *nothing* while still exiting 0 — a lint rule that silently guards nothing.
2. **The React Bits navigation components are not used.** Spec D6 chose `PillNav` because it was "drop-in". It is not: 15KB importing `react-router-dom` for a site with no routes, plus 25KB more for `StaggeredMenu`, to render seven anchors. The navigation is written instead. D6's substance survives — a simple pill nav ships now, the node-rail nav replaces it later through the same `SectionNavProps` contract.
3. **Certificate thumbnails are 10:7, not 4:3.** The spec asked for both; §2.3 of the spec records the resolution.

## Environment facts that cost real time to discover

Every one of these produced a wrong turn before it was understood. They are not obvious from the code.

**The browser pane does not composite unless it is displayed, and `requestAnimationFrame` never fires there** — measured at 0 frames. That one fact explains every symptom: no scroll events, CSS transitions frozen at `currentTime: 0`, no IntersectionObserver callbacks, and every GSAP animation stuck at its starting values, since GSAP runs entirely on rAF. Always force an explicit size with `resize_window` first, too; the pane's native size is 0x0 when hidden, which makes every element measure zero wide. This produced two false bug reports during the plan-2 verification — the navbar background looked broken and scroll tracking looked dead, and both were fine. If a browser measurement looks impossible, check `element.getAnimations()` and whether the page is compositing before concluding the code is wrong. Screenshots and real input events are unavailable in this pane.

**`resize_window` in the browser pane changes the viewport without dispatching a `resize` event.** Measured: a listener installed by hand counted **0 events** while the viewport genuinely went from 1425 to 1085. Anything that resizes itself from `window.addEventListener('resize', …)` — the `Galaxy` backdrop calls `renderer.setSize()` there — therefore looks frozen at its mount size in the pane, and looks exactly like a real bug. It is not. Resizing only proves things about CSS-driven layout, never about JavaScript that reacts to a resize.

**Bash heredocs truncate above roughly 8 KB.** The command is passed as an argv string, so a long `cat > file <<'EOF'` either fails with `ENAMETOOLONG` or, worse, gets cut mid-content and dies on an unterminated quote. Both happened. Write long files with the file tools instead.

**jsdom 29 implements none of** `IntersectionObserver`, `ResizeObserver`, `matchMedia`, `scrollIntoView`, `document.fonts`, or `HTMLDialogElement.showModal`/`close`, and every `getBoundingClientRect()` returns zeroes. `src/test/stubs.ts` provides observable fakes — `observers` is a live registry a test can drive by hand, which is the only way to exercise observer wiring here. Layout-derived logic therefore lives in pure functions over numbers (`src/lib/scroll.ts`), not in components.

**ImageMagick is not installed, and the `convert` on PATH is the Windows FAT-to-NTFS disk utility.** Placeholder assets are generated by `scripts/generate-placeholders.mjs` using `sharp`. Run `npm run placeholders` to regenerate; it derives its file list from `src/data/` so it cannot drift.

**`.gitattributes` is load-bearing.** The placeholder CV is mostly ASCII, so git misdetected the PDF as text and line-ending conversion corrupted it — valid in the working tree at 570 bytes, broken in a fresh clone at 602. Binary types are marked explicitly.

**Verify package versions against the registry rather than recalling them.** Every version pinned from memory in the first plan was wrong, including three majors. `npm view <pkg> version` before writing a plan.

**Shell and tooling traps on this machine**, each of which cost a wrong turn:

- `/tmp` is a Git Bash path that Node and PowerShell do not share. A `cp` to `/tmp` fails or lands somewhere the next command cannot read. Use the session scratchpad directory instead.
- `git checkout <file>` on a file with uncommitted changes discards them. Backing a file up before deliberately breaking it needs a real copy, not git.
- A literal non-breaking space in source trips `no-irregular-whitespace`, and it is invisible in an editor and in `JSON.stringify`. Write ` `.
- A `{/* comment */}` cannot sit beside a JSX element inside a `return (…)` — that is two expressions. Between attributes in an opening tag, `//` is fine.
- Writing a ref during render trips `react-hooks/refs`, correctly: it breaks under concurrent rendering. Depend on the value in a callback instead.

**Two layout traps this project has already hit.** `AnimatedContent` sets a transform on its wrapper, and a transformed ancestor becomes the containing block for absolutely positioned descendants — so anything positioned against a section must stay outside its `Reveal`, as the timeline dots do. And `Reveal` adds one or two divs, which breaks a `h-full` chain: it takes `fill` for the grid-item case and must not take it anywhere else, because stacked Reveals each claim the full height of their column.

**A hook that constructs a page-wide engine gives every caller its own copy.** `useLenis` built `new Lenis()` inside its own effect, and both `Navbar` and `Dialog` called it — so two instances drove the same window. Opening a modal stopped the dialog's copy while the navbar's kept scrolling the page behind it, which is exactly what it looked like. Lenis is a module-level singleton now, acquired and released by reference count, and a test builds two callers and asserts one construction; it was proved by restoring the old shape, which reports `expected [ …(2) ] to have a length of 1 but got 2`.

**Lenis also has to be told to keep out of a scroll container.** It reads wheel events on the window, so a modal's own `overflow-y-auto` never receives them even once Lenis is stopped. `data-lenis-prevent` on the dialog is what hands the subtree back to native scrolling; Lenis 1.3 reads the attribute itself.

**A sweep that only tests the extremes misses the middle.** `ProfileCard` sizes itself from `height: 80svh` capped at 540px and derives its width from `aspect-ratio: 0.718` — 388px — so it never consults its container and overflowed it at every width. It went unnoticed through several sweeps because the two ends hide it: below 768 the pane emulates touch, so `AvatarCard` ships its plain `<img>` and the card never renders at all; at 1280 and above the hero column is wide enough that the overflow does not grow the document. Only at **753** did it push the page 94px sideways. Sweep 320, 375, **768**, 1440 — the tablet width is where hover exists and space does not.

**Canvas 2D silently ignores a CSS variable.** `ctx.strokeStyle = 'var(--color-accent)'` does not throw and does not resolve — it keeps whatever was there, which is `#000000` by default. Measured in a browser. `ClickSpark` shipped that way for one task and drew black sparks on a near-black page, invisible, with the whole suite green. Anything that paints to a canvas needs the resolved value: `src/lib/token.ts` reads it, so CSS keeps the single source of truth. The same applies to `ElectricBorder`, which additionally parses its colour as hex.

**Tailwind v4 resolves colours to `oklab()`, so contrast cannot be measured by scraping a computed value.** Reading `getComputedStyle().color` and treating the string as RGB produces confident nonsense — it reported 1.04:1 on an element that plainly passes. Composite both colours to a canvas and read the pixels back instead. Two more ways the same probe went wrong here, both mine: starting the background walk at `parentElement` skips the element's *own* `background-color`, which reported an accent-filled button at 1.0:1; and a contrast failure Lighthouse reports may not be about colour at all — the one that cost a point on this page was `opacity` mid-fade.

**Vite 8 runs Rolldown, which accepts only the function form of `manualChunks`.** The familiar object map — `{ react: ['react', 'react-dom'] }` — does not compile, rather than being quietly ignored. `vite.config.ts` carries the working form.

**Measuring layout after `resize_window` without reloading gives false results.** The pane fires no `resize` event and no `ResizeObserver` callback, so anything that sizes itself from either keeps its old dimensions and drags the layout with it. Measured: resizing 1265 → 320 left `ClickSpark`'s canvas at its old width and reported **808px of page overflow**, with `<header>` — a `fixed` element — claiming to be 1128px wide inside a 320px viewport. That impossible header width is the tell. On a fresh load at 320 the overflow was 0. **Always reload after resizing before believing a measurement.**

**An element at a negative z-index never receives a pointer event.** Hit testing follows paint order, and a child with `z-index: -1` or lower paints behind its parent's own background — so the parent wins every hit test over it. `Backdrop` sits at `-z-10`, which meant `Galaxy`'s `mousemove` listener was correctly attached to a container that could not receive a single event: measured on the built page, **no point anywhere in the hero resolved to it**. The pointer parallax was wired up and silently dead from the day it shipped. Raising the z-index does not fix it either, because the hero's `max-w-[1200px]` content wrapper legitimately covers most of the section and must stay hittable for text selection. `Galaxy` now listens on the window and normalises against its own `getBoundingClientRect()`, which works regardless of stacking; outside that box it fades the effect out rather than clamping to an edge. Anything decorative behind the content that wants pointer input has to do the same.

**Tailwind preflight un-centres native dialogs.** A modal dialog is centred by the UA stylesheet through `margin: auto`, and preflight resets margin to 0 on every element, so it pins itself to the top-left corner. `Dialog` carries `m-auto` for exactly that reason. Nothing in jsdom can catch it, because every rect there is zero — it shipped looking broken and was only found from a screenshot.

**A fixed header can overflow invisibly.** `documentElement.scrollWidth` does not grow for a fixed element, so an overflow sweep reports clean while a control sits off screen and unreachable. Measure the header contents against `clientWidth` directly.

## Architectural rules that are enforced, not just documented

- **No file under `src/sections/` may import `src/components/reactbits/`.** ESLint rule, verified to fire on relative, alias, and barrel import forms. The fix for a violation is a wrapper in `src/motion/`, never an exception in the config.
- **Swapping the navigation touches one file.** `Navbar.tsx` is the only non-test file naming `NodeRailNav`, and a test in `Navbar.test.tsx` enforces it by scanning `src/`.
- **Replacing placeholder content touches only `src/data/` and `public/`.** Section headers read from `SECTIONS` via `shellProps(id)`, so a section's number, nav label, and heading cannot drift apart.
- **`src/index.css` contains `@source not '../docs'`.** Tailwind v4 scans the whole repository, and these plan documents name utility classes in prose. Without the exclusion, `docs/` generates real CSS and "this class is in the bundle" stops proving a component uses it.

## Things known to be imperfect

- **~~The stress rule does not apply to proper nouns.~~ Settled.** Five clauses were deleted when the real content landed — `certificate.issuer`, `certificate.title`, `skill.name`, `experience.role`, `experience.organization` — rather than worked around, which is what spec §4.1 anticipated. The length ceilings still apply; only the 90%-of-limit floor came off, and only for names owned by someone else. If a sixth field turns out to be a proper noun, delete that clause too.
- **Nothing animates while Windows has animation effects off**, and that setting is easy to forget. It makes every Chromium browser on the machine report `prefers-reduced-motion: reduce`, which correctly disables the starfield, per-character headings, the rotating role, the counters, the tilt, the grain, and Lenis smooth scroll all at once. The switch is **Settings → Accessibility → Visual effects → Animation effects**. The low-end heuristic is not involved on this machine — `deviceMemory` is 16 and `hardwareConcurrency` is 20.

  With the setting on, verified in a browser: `prefers-reduced-motion` reads false, Lenis mounts (`html.lenis`), `SplitText` splits the h1, the Galaxy chunk is fetched on demand, and there is **exactly one WebGL 2.0 context** at hero width with the gradient fallback gone.

  Do not relax the gate to make the effects visible during development. The preference is an explicit request, and honouring it completely is the thing this architecture was built around.

  The owner confirmed in a real browser that both canvases leave the DOM once the hero is scrolled past, so the unmount works end to end. The film grain is gated the same way through `useOnScreen` — it repainted every third frame regardless of visibility until that was fixed.

  **Still unverified:** that the hero entrance reads as a staggered sequence finishing inside ~1.2s. Needs a compositing browser; the in-app pane advances no transitions and delivers no IntersectionObserver callbacks.
- **Active-section tracking has never been watched in a real browser.** Its logic is covered by unit tests driving the observer directly, including fast scroll and document-order tie-breaks, but nobody has seen the indicator follow a real scroll. Worth a look in `npm run dev`.
- **The profile photo had to be cut out of its background, and it now is.** `ProfileCard` anchors the image to the bottom of the card and lets the gradient show around it, so an opaque square renders as a pasted block with a visible seam — measured at 388×388 covering 72% of a 540px card, with 153px of bare gradient above it. Spec §5 carries the requirement, the owner supplied a cut-out, and `npm run avatar` frames it from a single `ZOOM` constant. `mix-blend-mode: luminosity` was removed from the vendored component early, because it tinted the portrait into the card's hue and would have rendered a real face in blue-violet; the glare and shine were turned down later for the same class of reason. See [the portrait dial](#the-hero-portrait-has-a-dial-and-it-is-the-only-thing-to-turn).

- **~~All content is placeholder.~~ It landed on 2026-08-21/22** and touched only `src/data/`, `public/`, `index.html` and tests, exactly as promised. What is still unfilled is in [Still the owner's to fill](#still-the-owners-to-fill); how it went is in [The real content](#the-real-content-and-what-pasting-it-actually-took).

  **`npm run placeholders` is now a destructive command.** It writes unconditionally — no existence check anywhere in `scripts/generate-placeholders.mjs` — over every asset the data references. Running it today replaces the real avatar, all fourteen certificate scans, four project thumbnails, the education logo, the OG cover **and the real CV PDF** with generated stand-ins, and prints a cheerful count of files written. Git would recover them; nothing else would. It was the right tool while the content was fixtures and it is a footgun now.
- **The dialogs are fully verified as of 2026-08-18.** The owner confirmed in a real browser that Tab cannot escape an open dialog and that Escape closes it, for both the project modal and the certificate lightbox, with the arrow keys stepping through certificates. Together with what was already measured — focus moves in on open, returns to the trigger on close, the body locks and Lenis genuinely stops — the native `<dialog>` bet is settled. Nothing here is outstanding.
- **Lighthouse no longer passes Performance, and that is a known, priced decision rather than a regression to hunt.** The last mobile run reads **80** against spec §12.3's threshold of 85, down from 85 before the Spline robot, which costs about 28 points wherever it runs. Accessibility, Best Practices and SEO are 100/100/100 (a dip to 97 was found and fixed — it was `opacity`, not colour). Desktop last read 79, dragged down by a CLS of 0.245 that has since been fixed and not re-measured. The full journey, every number and every lesson, is in [the performance pass](#the-performance-pass).

  Two commits landed after the last run and should raise it. **Re-measure before deciding anything**, and re-measure on the content that is actually shipping — every score above predates it.

  The 2026-08-18 baseline, for comparison: Performance 85, Accessibility 100, Best Practices 100, SEO 100, FCP 2.7s, LCP 3.1s, TBT 220ms, CLS 0.001.

  **Run it against `preview`, never `dev`.** The first two runs scored 27 and 34 against the Vite dev server, which serves hundreds of unbundled ES modules — Lighthouse reported a 7,951 KB payload and offered to save 6,091 KB by minifying. The real initial payload is 179 KB gzip (170 JS, 8 CSS) plus about 109 KB of latin font subsets, with the Galaxy chunk a further 15 KB loaded only on demand. A run against `dev` is measuring the wrong artefact by a factor of ten.

  Chrome extensions cost 8 accessibility points in the very first run. In incognito it is 100.

  **Performance sits exactly on the threshold, so it has nowhere to fall.** Real content is the risk: fourteen certificate scans at up to 250 KB each and eight project thumbnails replace placeholders that are currently a few KB of flat colour. If the score drops after the paste, Lighthouse already names the targets — render-blocking requests (750ms), main-thread work (7.6s), JavaScript execution (4.2s), and 18 non-composited animations. All four are GSAP and WebGL, not file size.

- **The reduced-motion pass is confirmed too.** With Windows animation effects off, the owner verified no canvas remains on the page. The keyboard pass through the whole page is likewise done.

- **The `Galaxy` resize is confirmed** in the owner's browser. Nothing from the contact-and-launch sweep is outstanding.

- **Seven motion effects landed; one was declined and three were replaced after being built.** `StarBorder` on the CV and Send buttons, `TextType` on the contact opening line, `ClickSpark` in Contact, and `PulseDot` marking the current role. `CircularText` was a badge and is **deleted** — the Spline robot took its slot, and its `CircularBadge` wrapper went with it, following what already happened to `ElectricBorder` and `CurvedLoop`. The footer marquee began as `CurvedLoop` and is `ScrollVelocity` now: the curve locked the element to `aspect-[100/12]`, so it took 152px of a 281px footer with no way to ask for less, and its replacement is 32px and moves with the scroll rather than on its own. It reads `© {year} {profile.name} · Built with React`, composed in `App.tsx` from the data and the real clock, so the year cannot go stale. `ScrollFloat` was deleted rather than wired, because `SplitText` already carries `scrollTrigger: { once: true }` and running both would put two heading languages on one page.

  `ElectricBorder` was built and then removed: the owner found it too loud beside prose, and it cost a render loop for as long as Experience was on screen. What replaced it is cheaper in every direction — a tinted card plus a three-second ring on the 10px timeline dot, animating only transform and opacity so it composites.

  `GlassIcons` was declined. It imposes its own grid and a six-colour 90%-saturation palette, needs `React.ReactElement` icons the data does not have and no installed library provides, and on Skills it would have cost the working skill-to-project cross-highlight. Same objection that rejected `MagicBento` and `GlareHover`.

  **Cost: about 10 KB gzip.** Initial payload went from 179 KB to 189 KB (179.62 JS + 9.42 CSS) against a 250 KB budget. Width sweep on the production build at 320, 753 and 1425, each on a fresh load: no page overflow and no header overflow at any of them.

  **Not yet measured: Lighthouse after these effects.** The last recorded run is 85/100/100/100, taken before any of them. Three render loops now exist — the starfield, the footer marquee and the click sparks — all gated on visibility, and the sparks idle when no spark is alive.

- **`SplashCursor` was built, shipped and reverted on 2026-08-19, and the reason is the sharpest warning in this file.** A full-screen WebGL fluid cursor, vendored with six real fixes — upstream has *no effect cleanup at all* (discarded rAF handle, five inline-arrow window listeners that `removeEventListener` can never match, and `BACK_COLOR` in the dependency array so a re-render stacks a second simulation on the first), and it *throws* `Unable to initialize WebGL` from inside its effect, making its own `if (!gl || !ext) return;` unreachable. All of that was fixed and tested. It still had to be reverted, because none of it was the problem.

  The problem: a full-screen canvas at `z-30` covers every piece of page content, and the pane cannot render it to show that. Everything below `z-40` vanished behind an opaque canvas — the owner's screenshot showed a white page with only the navbar and the node rail, both of which sit at `z-40`, still visible. Every check that *was* possible here passed: the canvas mounted with a live `webgl2` context, `z-index` computed to 30 against the navigation's 40, and `elementFromPoint` at three places hit page content rather than the canvas. The display shader even emits alpha correctly (`vec4(c, max(c.r,c.g,c.b))`), so reading the source predicts transparency. It was not transparent in a real browser.

  Two lessons. **`TRANSPARENT` is a dead prop** — it is declared, defaulted, threaded into `config` and listed in the dependency array, and never read anywhere in the render path, which is the kind of thing only a browser tells you. And more generally: **the pane can verify that a canvas exists, not what it paints.** For anything whose whole purpose is pixels on a full-screen surface, no amount of DOM measurement here substitutes for one look in a real browser.

  **It was brought back the same day at `-z-10`, with a second fault fixed that the first attempt had introduced.** The cleanup called `gl.getExtension('WEBGL_lose_context').loseContext()`, which is the tidy-looking thing to do and is wrong here: `main.tsx` renders under `StrictMode`, so effects run mount → cleanup → mount on the *same* canvas element, and a lost context is never restored automatically. The second mount called `getContext` on that canvas, got the dead one back, and every shader compile and draw failed silently for the life of the page. That alone would explain a canvas painting nothing useful in `npm run dev` while every static check passed. Dropping the reference is enough; the browser reclaims the context with the canvas.

  The placement is now the safety property rather than a judgement call: at `-z-10` the body's background paints beneath it — `html` carries no background, so body's propagates to the viewport canvas — the content paints above it, and nothing it draws can obscure a word even if it paints fully opaque. Verified there is no transformed, isolated or non-opaque ancestor to trap it in a stacking context. If it ever needs removing again, the effect is one component: delete `<SplashCursor />` from `App.tsx`.

- **GSAP-driven animation cannot be measured in the pane at all**, and the failure mode is silent. GSAP runs entirely on `requestAnimationFrame`, which never fires there, so it never applies its `from` state — every element reads `opacity: 1, transform: none` whether the animation already finished or never started. A reading like that looks like evidence and is not. Anything scheduled with `setInterval` or `setTimeout` **is** measurable there; that is why the `TextType` check worked and the `SplitText` one did not. The owner confirmed in a real browser that section headings animate per character on arrival and that the contact line types on arrival.

  What **was** measured on the production build, at 320, 375, 753, 985, 1085, 1265 and 1425: `documentElement.scrollWidth` never exceeds `clientWidth`, and the header's inner container never exceeds its own client width either — checked separately because a fixed element does not grow the document's scroll width. On a fresh load at 320 the grain canvas matches the viewport exactly.

- **Raising `testTimeout` does not raise the hook timeout, and the failure names a number you never configured.** Vitest times `beforeEach`/`afterEach` separately at a 10s default, and Testing Library registers its cleanup — which unmounts the whole App tree — as an `afterEach`. So App.test.tsx failed with `Hook timed out in 10000ms` while `testTimeout` sat at 45s looking innocent, and the test that "failed" had already finished its assertions. Unmounting this page costs about what mounting it does. `hookTimeout` is set alongside `testTimeout` now; keep them together.

- **A `:focus` style cannot be verified in the pane at all**, which is the focus gap below showing up in CSS rather than in JavaScript. `:focus` only matches while the document itself is focused, and `document.hasFocus()` is permanently false there — so a `focus:z-50` utility computes as `z-index: auto` no matter what `.focus()` did to `document.activeElement`. To check what a focus variant resolves to, apply the same utilities to a throwaway element and read *that*: `document.createElement('a')` with `className = 'absolute z-50'` reports 50, which is the fact the assertion actually needed.

- **The pane never gives the document real focus, so `.focus()` is exactly as unreliable there as `requestAnimationFrame` — same root cause, one more symptom.** Measured: `element.focus()` moves `document.activeElement` (that part is real bookkeeping, not faked), but `document.hasFocus()` reads `false` and neither a native `focus` nor `focusin` listener — attached directly, bypassing React entirely — ever fires. A React `onFocus` handler that depends on that event therefore never runs, which looked exactly like a bug in a freshly-added active-chip style before a plain `addEventListener('focusin', …)` check showed the event itself never arrives. Mouse events dispatched for real (`userEvent.hover`) still work fine in a real browser; this is specific to focus. Trust jsdom via `@testing-library/react`'s `act()` for anything focus-triggered — it has no such gap — and treat the pane the way this file already treats GSAP: fine for layout and DOM shape, blind to anything that starts with an event the pane cannot actually deliver.
- **`main` has nothing on it.** **160 commits** now sit on one branch with no merge. Nothing is broken by that, but the longer it runs the more there is to unpick if something needs reverting. The deploy task merges it.

- **The contact form has never sent a message.** `VITE_WEB3FORMS_KEY` is unset, so submitting reaches the error state and offers the `mailto:` fallback — which is the designed behaviour, not a bug, but it means the success path has only ever been seen in tests. Sending one real message is a step in the deploy task.

- **One test was wrongly called a flake, twice.** The `Sparks` frame clock flushed at an absolute timestamp of `10_000` while `ClickSpark` stamps sparks with `performance.now()`, so once the test process had been alive that long the flush stopped being past the 400ms duration. It is relative now. The lesson is the general one: a test that fails only in full-suite runs is usually reading a clock it does not own.

## How this project verifies things

The short version, because it is what makes the rest trustworthy:

- **Prove the guard fails.** Nearly every guard here was checked by breaking what it watches — the import boundary, the asset invariant, the honeypot, the band clamp, the metadata drift, the navigation seam, the render loop, the section outline, the CSS-variable-on-canvas bug. A guard nobody has seen fail is a guess.
- **Measure in a browser, then say the number.** Four visual defects shipped with a green suite before this became habit. Every layout claim in this file has a measurement behind it.
- **Distrust a measurement that is impossible.** A `fixed` header claiming to be 1128px wide inside a 320px viewport, a page overflow that appears only without a reload, an element at `opacity: 1` that GSAP never touched — each looked like a bug and was not.

## The site is bilingual now (added by the owner, Sept 2026, found 2026-11-11)

Ten commits landed on `origin/main` outside the sessions this file describes: an EN/ID language toggle (`src/context/LanguageContext.tsx`, `src/components/ui/LanguageToggle.tsx`), a complete Indonesian copy of the content in `src/data/i18n/id.ts` plus UI strings in `dictionary.ts`, two CVs (`public/cv/daffa-firasyan-cv-en.pdf` and `-id.pdf`, replacing `daffa-firasyan-cv.pdf`), a `Data Analyst` role, a WhatsApp number in `profile.ts`, and redesigned Education, Skills, Contact and Projects.

**The rule "all copy lives in `src/data/`" now means two files.** Changing English content in `experiences.ts`, `education.ts`, `projects.ts` or `profile.ts` without the matching change in `i18n/id.ts` leaves the Indonesian site stale, and no test catches it. Skills are the exception: `skillCategoriesId` is derived from `skillCategories`.

**On 2026-11-11 the CV was reconciled against the owner's two CVs:** Telkom University is `Freelance` (type `freelance`), not `Contract`; the Telkom highlight keeps WhatsApp and Shopee, which the CV omits but the owner confirmed are real; Bizagi, SAP ERP and Cisco Packet Tracer were removed from Skills because the CV does not list them; Node.js, Next.js, MongoDB, Looker, Pentaho and Jira were added, deliberately without a `level`. The three organisational roles stay off the Experience section by the owner's earlier decision.

## The rail-and-column redesign (2026-11-11, branch `redesign/rail-column`, not on `main`)

**Read this before touching any section, and before reading older parts of this file: most of the effect-layer notes above describe code that no longer exists on this branch.**

The owner asked for an elegant, minimal, light site that kept all seven sections, EN/ID and all copy. Four references were opened and screenshotted (Brittany Chiang, Emil Kowalski, Lee Robinson, Rauno Freiberg); the owner chose **Rail & Column**, light and dark following the device, and almost no motion. `PRODUCT.md` (product truth), `DESIGN.md` (the shipped system) and `.impeccable/surfaces/src-app-tsx.md` (the direction contract) carry the rest.

**What it is.** A sticky 19rem rail on the left (portrait, name, role, tagline, availability, a section index with a hairline that grows beside the current one, CV and socials, language toggle) and a 44rem reading column on the right. Below `lg` the rail stacks above the column and a slim top bar with a Menu disclosure takes navigation. `Hero` is the rail's identity block, `SectionIndex` the desktop index, `RailActions` the CV/social links, `Navbar` the phone's top bar.

**What was deleted**, and is gone from the tree rather than switched off: `reactbits/`, `aceternity/`, `lightswind/`; every `src/motion/` wrapper except `Dialog`; `NodeRailNav`, `PillNavAdapter`, `useLenis`, `useMotionAllowed`, `useOnScreen`, `useScrolledPast`, `lib/rail`, `data/technologies`; and the packages `gsap`, `@gsap/react`, `motion`, `lenis`, `ogl`, `cobe`. Section eyebrows, section numbers, hero stat counters, the rotating role, the Spline-successor wave, the globe, the grain, project and certificate modals-as-detail (projects are read in place; only the certificate scan still opens a dialog), and the Skills tabs and icons are all gone. `skill.icon` stays in the data and `lib/skillIcon.ts` stays because an invariant checks it, but nothing renders it.

**Measured, median of three Lighthouse runs on a production build (this machine swings ±10 points run to run, so never trust one):** desktop Performance 100, TBT 0 ms, LCP 0.21 s; mobile 96 (runs 99/96/96), TBT 186 ms, LCP 0.76 s; Accessibility, Best Practices and SEO 100 on both. Before: main thread 2.1 s desktop and 5.7 s mobile against 0.30 s and 1.22 s now. JS+CSS is 84 KB gzip. axe-core (WCAG 2.2 AA plus best practice) reports no violations in dark, light, tablet and phone. No horizontal overflow from 320 to 1440.

**Rules this branch established.**
- Colour is semantic. Components never name a mode or a hex; `src/index.css` swaps `--c-*` with `prefers-color-scheme`.
- Home is not in the rail's index. The identity block is on screen at every scroll position, so left in the list it always wins the visibility count and nothing else is ever marked current.
- Only one `useActiveSection` instance may exist, because the hook writes `history.replaceState`. The phone's `Navbar` deliberately does not use it.
- The portrait hides on desktop screens shorter than 800px so the rail still fits without scrolling; below `lg` it always shows. `hero-avatar.test.ts` still guards the declared ratio.
- The tests that asserted effects (GSAP reveals, rotating roles, backdrop, tabs, dialogs for projects) were deleted or rewritten to assert the surviving behaviour. 343 tests became 221; the difference is the effects.

**Still open.** The two earlier performance questions (SplitText per word, WaveBackground) are moot: both are deleted. Nothing here has been seen on a physical phone. Merging to `main` redeploys the live site, so the owner decides when.

**After the finish review (same day).** Fixed: the language toggle is two text buttons (no flags, shadows, blur or tilt); the dialog backdrop no longer blurs; form and dialog labels are plain sentence-case; Close takes first focus in the certificate dialog; email sits beside the CV in the rail with equal weight and the phone bar gains a Contact link (CV moved into the menu); the lead project's screenshot runs the column's full width; from 768 to 1023 the identity block and actions sit side by side; leftover keyframes deleted. **Left for the owner, deliberately:** (1) the 41 skill buttons are 41 tab stops whose only effect is dimming projects a scroll away — it is the "skill highlights projects" feature PRODUCT.md says to keep, so removing the focus handlers is his call; (2) no project has a `links.demo`, so a freelance client has nothing to click (`banjarsarigarut.id` is plain text) — adding it is a data decision; (3) two certificate thumbnails (`thumb-bnsp-junior-web-developer`, `thumb-web-developer`) bake black bars into the image and read as black slabs on the light ground — they are the owner's assets.

## The departure-board redesign (2026-11-11, branch `redesign/departure-board`) supersedes Rail & Column

The owner found the minimal Rail & Column "too simple": it did not make a visitor marvel at his craft. A second round of questions set the new brief: **kinetic typography** as the way the page impresses, **still light** (CSS, SVG and canvas 2D; JS under ~100 KB gzip; Lighthouse mobile 90+; no WebGL), the wow concentrated in the **hero, the projects, the transitions between sections and micro-interactions**, **structure free to change**, everything else kept. The roll assigned the departure board; the owner confirmed it over a Swiss kinetic poster and a Datamatics field. The previous minimal build was copied to the session scratchpad before work began and is otherwise only in the working tree of `redesign/rail-column`.

**What it is.** A dark strip across the top (name, section links with a yellow underline on the current one, EN/ID, CV, Email; a Menu below lg). The hero is a rounded, always-dark board: the name as two rows of hinged split-flap tiles that settle left to right, a role row that re-flips between roles every 5.2s, an accent status row, and the portrait in the margin. Touching the name replays it (1.6s cooldown). Each section hangs under a yellow sign band that stays overhead from md up and names the next section ("Skills ↓"). Experience reads as departures, with the kind of engagement as flipping tiles; each project is a chapter whose screenshot sticks while the account scrolls, with its category as a gate of tiles; Contact leads with his address as the page's largest type.

**How it moves, and what it costs.** `src/motion/Flap.tsx` holds `Flap` (one tile, five layers, transform-only), `FlapRow` (words stay together and wrap between words) and `useScramble` (one interval per row, 70ms ticks). Section entrances use CSS scroll-driven animation (`animation-timeline: view()`) behind `@supports` and `prefers-reduced-motion: no-preference`; they move with `transform` only, never opacity, so a section is never below its contrast ratio while it arrives. Elsewhere the content is simply there. After the finish review's fixes (section titles and project and skill gates as tiles, lazy tiles): mobile Performance 92, 94 and 99 across three runs (median 94; TBT 148–344 ms, LCP 0.76 s, CLS 0), desktop 100; Accessibility, Best Practices and SEO 100; axe-core clean in five configurations; no overflow from 320 to 1440. The mobile target was 90+ and it is met with less margin than the minimal build had, because several hundred tiles exist. Tiles below the fold are blank one-element placeholders until their row is first seen (`play={false}`), which is what keeps load cheap. Main-thread time rose from 1.2s to ~3.6s on throttled mobile because tiles flip during load; TBT shows it is not blocking.

**Rules this branch established.**
- The board and the yellow band are objects, not themes: `--c-board`, `--c-tile*`, `--c-band` look the same in light and dark. Yellow is wayfinding and nothing else. Everything else is semantic tokens that follow the device.
- Every tile row is `aria-hidden` and repeats words that exist as real text (the sr-only h1, role line and status line in Hero; the type label line under each role; the meta line under each project). Never let a tile row be the only place a fact appears.
- The role row holds two rows of height whatever role is showing, so the board never changes size when the role does (it did, and the page below it jumped).
- Flip layers are cleared by a timer, not by `animationend`: React registers that event under a vendor-prefixed name where the style object lacks `animation`, and nothing fires it in jsdom.
- `useActiveSection` writes `history.replaceState`; only `Navbar` may call it.
- `SectionShell`'s band is sticky from md up only; on a phone it would cost 15% of the viewport.

**Open.** Dark mode: the board (#0a0908) sits on a #14130f page and separates only weakly. The Skills hover highlight dims projects screens away, so the cursor gets no visible feedback where it is. Not seen on a physical phone. At 320px the name tiles are about 24px wide: legible and intact, but smaller than it feels it should be. Skills and Education were restyled lightly and are the weakest sections beside the hero.

**Signage refinement (same day, same branch).** The owner liked the departure board and asked for it to be more attractive, tidy and organised, with a few close concepts to choose from. Chosen from four cousins: **Sistem Rambu Terpadu**, over Boarding Pass, a Swiss-timetable layout and a full-page info display. Priorities: About, Skills, Education, Contact; motion kept as it was, with its scale tidied. What changed: a three-step type scale (board tiles up to 5.4rem, band tiles up to 1.4rem, text); each sign band carries a white pictogram on a black square (lucide icons in `SectionShell`); About gained a three-row information board built from `profile.stats` (existing data, no new copy) beside the bio and the paper; Skills category boards are all one height with the skills in even columns; every certificate scan sits on the same dark mount, which turns the two scans with baked-in black bars from slabs into document borders; Contact leads with the address (with a `<wbr>` before the `@`), puts the links in one row, closes with a status board, and gives the form its own bordered panel; the footer is a dark strip that mirrors the top one. Checks after: 225 tests, axe clean in five configurations, no overflow from 320 to 1440, mobile Lighthouse 93/94/97 (median 94, TBT 185–318 ms), desktop 100, accessibility, best practices and SEO 100.

**Known small things.** On a 320px phone the band's tiles are about 14px wide: decorative and still legible, but small. The hero status, About facts and Contact status are tiles over text that exists elsewhere in the document; never let a tile row be the only place a fact appears.

## The design-plate redesign (2026-11-11, branch `redesign/design-plate`) supersedes the departure board

The owner said the departure board was attractive but **too busy for a website**, and asked for a new design and a new theme. Asked what was busy, they said all four: tiles everywhere, the yellow bands, too many colours, too much motion. The roll assigned a design annual's plate section; they chose it over a daylight section, a data sheet and a trimmed board, with **warm paper and ink** as the mood and **one remembered moment** as the motion budget. The board build was copied to the session scratchpad before work began.

**What it is.** A printed plate section. Warm paper (`#F6F3EC`, warm graphite at night) and a never-pure-black ink, hairlines instead of boxes, Geist at regular weight for display, body and captions alike (the name goes up to 8.5rem at -0.045em), JetBrains Mono at 11px uppercase only for credit-row labels. One accent, a vermilion seal colour (`#B0351B`, `#EE7152` at night), spent on the stamp, the current link and the CV. The top bar is one line of small type with a hairline. Every section is the same twelve-column grid: a hairline draws in above it, the title takes the left four columns (sticky from lg), the evidence the right eight. The hero is a title page with a credits row and a **plate**: a hairline frame with a registration crosshair on each corner, the portrait inside on a faint tint, and a **letterpress stamp** (his name, role and city around a ring, DF in the middle) that presses itself half off the lower-left corner once at load. Projects are plates with the same crosshairs and a caption row; the publication and the skills are credits tables.

**What was deleted.** The whole tile layer (`src/motion/Flap.tsx`), the yellow bands, the pictograms, the board tokens and Bricolage Grotesque (its font import is gone from `main.tsx`). `lucide-react` is no longer imported by any rendered component.

**Portrait.** The owner's `avatar.webp` is still untouched and still the `src` fallback. `scripts/derive-avatar-sizes.mjs` only reads it and writes `avatar-640/960/1280.webp` beside it; `profile.avatarSrcSet` names them, `Hero` uses them, and `index.html` preloads the same candidates (site.test.ts checks the preload against the profile). Two traps found: a preload of the original is fetched on top of whichever small copy the page then chooses, which silently kept the 150 KB download in the LCP path; and Chrome picks the already-cached 2000px candidate over smaller ones when a `2000w` entry is in the srcset, so the srcset deliberately stops at 1280w.

**Measured** (production build, three runs each): mobile Performance 98, 98 and 93 (TBT 97–283 ms, main thread 1.15–1.38 s against 3.6 s for the board), desktop 100; Accessibility, Best Practices and SEO 100; axe-core clean in five configurations; no overflow from 320 to 1440; 219 tests.

**Rules this branch established.** Colour is semantic (ground, surface, hair, ink, muted, seal) and follows the device; never a second accent. A kicker or eyebrow above a heading is banned: labels are credit-row labels beside a value. The stamp is decoration over real text elsewhere, so it is `aria-hidden`. The h1 has an explicit `aria-label` because its two lines are block spans. Reduced motion is CSS only; there is no JavaScript reader any more.

**Open.** Not seen on a physical phone. DESIGN.md was rewritten by the documenter and the detector's font-size findings should clear against it.

**After the finish review (same day).** Fixed: the stamp now presses as the plate scrolls into view below lg (it used to finish before a phone could see it) and sits on a paper disc, larger, so the ring text is legible over the dark shirt; the Projects and certificate category filters moved into an `aside` slot under the sticky title, so the left four columns hold a working control instead of empty paper; certificate captions show every word at one height so the issuer lines align (the `line-clamp-2` was silently beaten by `block` in the built CSS); Contact fields are hairline underlines, the "address is right here" note sits under the address it points to; the dialog is square like the plates; the doubled hairline at the top of Skills and Experience is gone; labels are 12px; the Menu button says Close while open and Escape returns focus to it. Final: 221 tests, axe clean in five configurations, no overflow from 320 to 1440, mobile Lighthouse 97, 93 and 92 (TBT 168–332 ms), desktop 100, accessibility, best practices and SEO 100.

**Left for the owner.** Two thumbnails (`thumb-bnsp-junior-web-developer`, `thumb-web-developer`) bake near-black pillar bars into the image and the dialog scan shows the same bars; they are the busiest marks on the page. Trimming them with `sharp(...).trim()` would calm it but they are the owner's supplied assets, so it needs a yes. The seal colour is used more widely than the contract allowed (every outbound text link, the active skill and filter, a running role's date); DESIGN.md records it as a departure.

## The night-passport redesign (2026-11-20, branch `redesign/night-passport`) supersedes the design plate

Fifth redesign of the same site. The owner asked for something very interactive that is not boring and rewards reading, with heavy animation allowed provided it does not weigh on any device. Decisions (AskUserQuestion): concept "Passport + sky", replace the look entirely, automatic device adaptation, sound opt-in and off by default, a section is stamped after 5 s in view and a scroll past it, palette night indigo + amber. Spec `docs/superpowers/specs/2026-11-20-night-passport-design.md`, plan `docs/superpowers/plans/2026-11-20-night-passport.md`. Built task by task with subagents; nothing is committed and `main` is untouched, and a merge to `main` redeploys the live site.

**What it is.** A fixed canvas 2D sky (`src/sky/`) behind one calm reading column: three layers of parallax stars, drift away from the pointer, a short dust trail, a constellation of five clustered stars per project that draws when a skill that project used is hovered or focused (reuses `SkillHighlight`), a flat warm band at the bottom that grows with scroll, a comet every 30 to 40 s, and the owner's initials written in stars once all ten stamps are collected. A passport (`src/passport/`) of ten stamps: seven sections plus three secrets (comet, switch language, open the CV or copy the email). Hero is the data page of a passport; every `SectionShell` ends in a stamp slot (dashed until earned); a corner chip opens the sheet. Nothing is gated behind a stamp.

**Device care.** Three tiers (full, lite, still) from the median drawing work of the first 60 drawn frames (more than 8 ms of `step` + `draw` steps down, never back up; the gap between frames is not measured, so a 30 Hz power-saver is not demoted); `prefers-reduced-motion` starts still; `saveData` starts lite; the loop stops in a hidden tab; DPR 2 in full and 1 otherwise. Sound is a WebAudio oscillator with no files.

**Measured** (production build): Lighthouse mobile 94 / 98 / 98, desktop 100 three times, accessibility, best practices and SEO 100 in all six; axe-core 0 violations in desktop dark, desktop light, tablet dark, phone light (8 `color-contrast` nodes are "incomplete" because the background is a canvas); no horizontal overflow at 320, 375, 768, 1024, 1280 and 1440; JS gzip 24.5 KB + 59.6 KB react, CSS 9.7 KB; 292 tests in 38 files, `tsc` and lint clean (the Lighthouse, axe and overflow numbers were taken before the final review fixes; the tier meter and a few handlers changed after, so re-run them if the sky is touched again). Full-tier frame time on desktop about 11 ms.

**Checked in a browser:** the hero in dark desktop and light phone, a section, the passport sheet, stamps for home, about, contact and language, a quick flick through the page earning nothing, the constellation drawing on hover, and the overflow sweep.

**Not checked:** clicking the comet (the browser pane was hidden, which blocks `requestAnimationFrame`, so no comet ever flew); reduced-motion in a real browser; sound; a physical phone.

**Traps found this round**
- A hidden browser pane freezes `requestAnimationFrame`. The sky then never ticks and a comet test waits forever; ask for the pane to be shown.
- `pathFor` first drew the same anchor star for `assetmind` and `animart`; one `rand()` is discarded before the draw, and `engine.test.ts` now checks that the four real project ids give four different shapes.
- The idle time between two tool calls counts as dwell time: a page left sitting on a section for a minute is legitimately stamped when it is scrolled past.
- In light mode dark stars on pale paper read heavier than light stars on night, so the star alpha is multiplied by 0.55 there.
- `new URL('../index.css', import.meta.url)` fails under this jsdom setup; read files with `join(process.cwd(), ...)` as `site.test.ts` does.
- Node on Windows cannot open `/c/...` paths from Git Bash; use `C:/...` inside Node scripts.

**Known gaps.** The comet only crosses in the full tier, so readers with reduced motion cannot earn the Comet stamp or the ten-stamp reward (the seven-stamp reward and all content stay available), and it is a moving target that a keyboard user cannot reach. The closing-note wording in the dictionary (`completeTitle`, `completeNote`) is placeholder text for the owner to edit. In the lite tier constellations fade in at about half speed. The two BNSP thumbnails with baked black bars are untouched.

## The star-map redesign (2026-11-21, branch `feature/star-map`, built on "Star Sky v1")

Round six. After seeing the night-passport build the owner said it was not interactive enough and pointed at a friend's portfolio (rilga.vercel.app, a museum with a guard character) as the kind of interaction wanted, without copying it. Decisions (AskUserQuestion): direction "Star Map you explore", map by default with a Reading-mode switch, and the anti-copy rules recorded in `CLAUDE.md`. Spec `docs/superpowers/specs/2026-11-20-star-map-design.md`, plan `docs/superpowers/plans/2026-11-20-star-map.md`. Built task by task with subagents; nothing is committed and `main` is untouched; a merge to `main` redeploys the live site.

**What it is.** The sky is a map. Six constellations on a ring (one per section), drag with a short coast, wheel and two-finger pinch zoom about the pointer, arrow keys and +/-/0. Clicking or tapping a figure or its label button flies the camera there (650 ms, a cut under reduced motion) and opens the section in a panel (a 720 px drawer from 1024 px wide, a full sheet below). The open region is the URL hash, so links, reload and Back work. Reading mode is the previous linear page, switched from the top bar (the Menu on phones) and remembered in `localStorage` (`daffa_view`); without a 2D canvas the page is always Reading. Stage two: with Projects open, four project figures stand in the free sky beside the panel, light up when a skill that project used is hovered, and can be tapped or traced (drag through the stars in order) to scroll that project's card into view. The passport works on the map: a region is stamped after five seconds in its panel and the reader then leaving it; the overview counts as Home.

**Structure.** `src/map/mapEngine.ts` (pure maths), `ViewProvider.tsx` (mode, hash, camera refs, `flyTo`), `StarMap.tsx` (input and labels), `MapPanel.tsx`, `MapStamps.tsx`; `SkyCanvas` gained a camera mode; `PassportPage.tsx` was extracted from Hero; sections are `hidden` unless open and `SectionShell` is one compact column in the panel; `src/test/mapHarness.tsx` (`renderInMap`) gives tests a canvas so Map mode can render under jsdom.

**Measured** (production build, headless Chrome): Lighthouse mobile 100 / 100 / 100 (LCP 0.8 s, TBT 20 to 40 ms), desktop 100 three times, accessibility, best practices and SEO 100 in all six; axe-core 0 violations in map and read mode (desktop dark and light, tablet dark, phone light) and with the Projects and Skills panels open (one `color-contrast` item is "incomplete" because the background is a canvas); no horizontal overflow at 320, 375, 768, 1024, 1280, 1440 in either mode; JS gzip about 89 KB; 379 tests in 44 files, `tsc` and lint clean; frame time median about 11 ms.

**Checked in a browser (scripted headless Chrome):** overview on desktop dark and phone light and dark, open and close, focus return, drag (200 px moves the sky 200 px, no coast after a slow release), wheel zoom, keyboard, deep link, mode switch and remembered choice, tap on a phone, the stamp rule, the still tier (no running loop, flights cut, no coast), project tap and trace, out-of-order trace does nothing. **Not checked:** a physical phone (pinch and drag were scripted pointer events), sound, a user's real Chrome with a visible pane.

**Traps found this round**
- A drag moved the sky twice as far as the pointer: `onMove` panned the camera and also wrote the velocity into `motion`, so the loop panned again. jsdom has no loop, so every test passed. Velocity is now local while dragging and written to `motion` only on release; `StarMap.test.tsx` has a test that runs `stepCamera` between moves.
- A hard flick coasted 800 px; the coast is now 220 ms from at most 2.5 px/ms.
- The overview's button row had `pointer-events-auto` over its whole width, so a drag started beside the buttons never reached the sky. Only the links take the pointer now.
- The Projects figures did not fit beside the panel at zoom 1.6 and some stars sat under it; `cameraFor` fits the zoom for Projects.
- The React compiler lint rejects writing `.current` on anything destructured from a hook unless its name ends in `Ref`, and rejects filling a variable declared outside a component during render (tests fill an object inside an effect).
- A hidden browser pane freezes `requestAnimationFrame`; headless Chrome through puppeteer-core (the scratch tools) is a reliable way to run the loop and take screenshots.

**Known gaps.** The Comet stamp and the ten-stamp reward remain unreachable under reduced motion. Time with the tab hidden counts toward a stamp. After Close, the browser's Back button reopens the panel. The phone overview drops the tagline and the CV and email buttons (they are in the Menu). Region labels sit on a translucent pill over the stars. `projectFigures` is built in both `StarMap` and `SkyCanvas`. The closing-note wording in the dictionary is still placeholder copy.

### Map discoverability (2026-11-21, same branch)

The owner tried the map and said visitors would not know how to use it (nothing says a constellation is clickable, and after opening a panel you had to go back to the sky to reach another section). Decisions via AskUserQuestion: scroll carries the reader to the next section; Previous / Next in the panel; pulsing constellations with a hover preview; the map stays the default on every screen. Spec `docs/superpowers/specs/2026-11-21-map-discoverability-design.md`.

**What was added.** A plain wheel on the sky steps through overview, About, Skills, Experience, Projects, Education, Contact (about 80 px of delta per step, one step per gesture: `createWheelStepper` locks until the wheel has been quiet 200 ms and 700 ms have passed, so a trackpad's inertia tail cannot skip sections). Ctrl+wheel (a trackpad pinch arrives that way), pinch and the `+`/`-` keys zoom; the Ctrl delta is clamped so one mouse notch zooms by about a third. `PageDown`/`PageUp` step. Inside a panel the wheel scrolls it as normal, and about 220 px more past its end (or start) steps on. The panel bar has `‹ previous` and `next ›` with names (the previous one is icon-only on a phone; Contact has no next, About's previous is the Back button) and every panel ends with a "Next: X →" row. A "Start exploring ↓" pill (bottom left) on the overview serves touch screens, where a vertical swipe still pans. Constellations breathe until the first touch (full tier only); hovering one with a mouse lights it amber, shows the section's own title under its label and turns the cursor into a pointer. The overview hint gains "Scroll to begin." on fine pointers only.

**Measured / checked:** 415 tests in 44 files, `tsc` and lint clean; axe-core 0 violations in map and read mode (desktop dark and light, tablet dark, phone light, Projects and Skills panels open); no horizontal overflow 320 to 1440 in either mode; scripted headless Chrome: one flick steps, a 12-event inertia tail does not skip, a flick after quiet steps again, upward steps back, overscroll 120 px does not step and 240 px does, mid-panel wheel only scrolls, Next focuses the back button and resets the panel to the top, Ctrl+wheel zoom 1.35x, hover shows the title and a pointer cursor, the Start pill opens About, the pulse varies before a touch and is quieter after.

**Not checked:** a physical trackpad (inertia, pinch) or a notched wheel mouse (`deltaMode` 1), a physical phone. The 80 px and 220 px thresholds and the lock timings are conservative guesses.

**Traps:** with a panel open on a wide screen the pointer is often over the panel, so a wheel there scrolls the panel (and only steps at its edge): a scripted test that expects a step must put the pointer on the sky side (x below 560). A wheel stepper created inside an effect that re-runs on every region change would drop its lock each step; it lives in its own mount effect and calls the latest `step` through a ref.

**Known gaps.** A vertical swipe cannot advance sections on touch (it pans); the Start pill and Next/Previous do that. Zoom without Ctrl is gone for a mouse. The first press counts as interaction, and so does arriving on a deep link.

### Justified text and "one page per scroll" in Reading mode (2026-11-21)

**Done.** Long paragraphs are justified and hyphenated from `md` up: the About bio paragraphs (the large lead stays ragged) and each role summary in Experience (`md:text-justify md:hyphens-auto`, `src/sections/justify.test.tsx`). Phones stay ragged. Problem / Solution / Outcome in `ProjectTile` were deliberately left ragged: they sit in three columns about 200 px wide, where justified text opens wide gaps. `ViewProvider` writes `document.documentElement.dataset.view` (`map` or `read`), and in Reading mode each section has `min-height: calc(100svh - 3.5rem)`, so a jump from the bar lands on a page of its own.

**Not done, on purpose: CSS scroll-snap.** Measured in headless Chrome with wheel events: `scroll-snap-type: y proximity` with `scroll-snap-align: start` on the sections pulled the reader back from the hero every time (scrollY stuck at 321 after the first flicks; the hero is 1177 px tall, and 321 is where the viewport's bottom edge meets the next section). Snapping only a 1 px marker at each section start was worse (stuck at 0). Chrome treats `proximity` almost like `mandatory` here, and Experience, Projects and Education are taller than a screen too. A paged scroll in Reading mode would have to be done in script, like the map's wheel stepper (`createWheelStepper`), with the "scroll past the end, then step" rule for tall sections.

**Not verified.** Whether the user's Chrome hyphenates English or Indonesian: headless Chrome has no hyphenation dictionaries, so the test word never broke in either language. From memory Chromium's list does not include Indonesian, so ID text is probably justified without hyphenation (a screenshot shows wider word gaps on some lines than the English page). If that is not acceptable, scope justification to `lang(en)` with `md:[&:lang(en)]:text-justify`.

**Owner's follow-up the same day.** The `P<DAFFA<<FIRASYAN<<<` machine line under the passport page was removed (readers took it for a glitch). Justification was widened to what the owner listed: the whole About text including the lead; in Experience the summaries, bullet lists and stack lines; in Projects Problem, Solution, Outcome and the stack line; in Education the degree line and its bullets; in Contact both paragraphs. All `md:text-justify md:hyphens-auto`, so phones stay ragged; `src/sections/justify.test.tsx` covers each. Known weakness, seen in a screenshot of the Indonesian page: Problem / Solution / Outcome are three columns about 220 px wide, and justified text there opens obvious gaps between words ("manual   cetak,   memicu"). If it bothers, stack the three as label-left, text-right rows (the credit-row layout used elsewhere) so each paragraph gets the full column width.

### Loading screen (2026-11-21)

Requested by the owner; chosen via AskUserQuestion: the constellation writes his initials, shown once per browser session, about 1.5 s, skippable.

**What it is.** Plain HTML, CSS and SVG inside `index.html`, so it paints before any script and adds nothing to the bundle. Eleven amber stars come on one by one and three thin lines join them into **D F** (about a second, pure CSS animation), over the night or chart-paper ground. `src/boot.ts` (`dismissBoot`, called from `main.tsx` after the first render) fades it out once the app has rendered, the fonts are in (waits at most 2.5 s) and the page is 1.5 s old; a slow load gets no extra wait. A click, a key or the Skip button ends it at once. An inline script decides before first paint: skipped for the rest of the session (`sessionStorage` `daffa_boot`), skipped for `prefers-reduced-motion`, `noscript` hides it; while it is up `#root` is `inert` so nothing behind it can be focused; a 6 s timer frees the page if the bundle never arrives. The Skip and status labels follow the saved language (`Lewati`/`Memuat`).

**Deliberate exceptions to "all copy from src/data".** `Skip`, `Lewati`, `Loading`, `Memuat` and the initials live in `index.html`: they must exist before any script has run. Its colours are copies of the `--c-*` tokens; `src/boot.test.ts` fails if they drift from `src/index.css`.

**Checked** in headless Chrome: stars and lines draw in order (D finished, F drawing at about 0.8 s); fades at about 1.5 s and is gone by about 2 s; `#root` inert while shown and freed after; a reload in the same session shows nothing; the Skip button works and frees the page; reduced motion shows nothing; Indonesian labels; dark desktop and light phone screenshots. 431 tests in 46 files.
