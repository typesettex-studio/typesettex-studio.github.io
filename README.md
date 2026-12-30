# TypeSetTeX Studio — business website

**Live site:** [https://typesettex-studio.github.io/](https://typesettex-studio.github.io/) (GitHub Pages, source repo: `typesettex-studio/typesettex-studio.github.io`)

A complete, responsive **single-page website** for **TypeSetTeX Studio**, a LaTeX typesetting and academic formatting studio (research papers, theses, conference papers, books, reports, academic CVs, Word/PDF → LaTeX conversion).

It is a **static site**: plain HTML, CSS and JavaScript with no build step at runtime, no framework and no dependencies to install. Fonts are loaded from Google Fonts; everything else is local. One `index.html` carries every chapter and shares one `styles.css` and one `script.js`; the request builder and submission checklist add their own small scripts (`intake.js`, `submission.js`).

**One page, seven chapters:** Hero → **01** Services (`#services`) → **02** Inside the studio (`#work`, plus 02.1 Behind every sample) → **03** Process (`#process`, plus 03.1 Deliverables `#deliverables`) → **04** Submission guide (`#submission`: 04.1 readiness checklist `#check`, 04.2 what to send `#what-to-send`, 04.3 pipeline `#pipeline`, 04.4 package `#package`) → **05** Free in training mode (`#free`, with `#plans`, 05.1 `#included`, 05.2 `#how`) → **06** FAQ (`#faq`) → **07** Request builder (`#request`).

Seven tiny redirect files (`services.html`, `work.html`, `process.html`, `submission.html`, `free.html`, `faq.html`, `request.html`) keep old links and bookmarks from the multi-page v3.4 release working: they forward to the matching section of `index.html` (keeping query strings and hashes). Old v3.3 single-page anchors also work again: `#quote` → `#request`, `#pricing` → `#free`.

---

## 1. Preview the site

**Simplest:** double-click `index.html` — it opens in your browser and everything works.

**Recommended (closer to real hosting):** run a tiny local server from this folder and open `http://localhost:4173`.

```powershell
# Python 3
python -m http.server 4173

# or Node.js
npx serve -l 4173 .
```

Then open `http://localhost:4173` in Chrome, Edge, Firefox or Safari. (A server is needed only if you later add a form backend; `file://` works for everything currently in the site.)

---

## 2. Files in this folder

```
typesettex-studio/
├── index.html            The whole site: hero + chapters 01–07 + footer (single page)
├── services.html         Redirect stub → index.html#services
├── work.html             Redirect stub → index.html#work (keeps #journal / #thesis / #book / #cv)
├── process.html          Redirect stub → index.html#process
├── submission.html       Redirect stub → index.html#submission
├── free.html             Redirect stub → index.html#free
├── faq.html              Redirect stub → index.html#faq (maps old FAQ hashes, e.g. #templates → #faq-templates)
├── request.html          Redirect stub → index.html#request (keeps ?service=&plan=&step= query)
├── styles.css            Complete design system + responsive styles + reduced-motion support
├── script.js             Shared interactions (edit STUDIO_EMAIL and the LaTeX examples here)
├── intake.js             Request-builder logic (validation, live summary, draft autosave, prefill buttons, brief copy, mailto send)
├── submission.js         Readiness-checklist logic (live score ring, saved progress, copy summary, reset)
├── README.md             This file
└── assets/
    ├── logo-mark.svg     Orange rounded tile mark used in the header, menu and footer
    ├── favicon.svg       Browser tab icon
    └── og-card.png       1200 × 630 social sharing / link-preview card
```

External requests: only Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`). No analytics, no trackers, no cookies, no server.

The header, mobile menu and footer are plain repeated markup at the top and bottom of `index.html`. If you edit a nav link or footer line, edit it there once.

---

## 3. What's on the site

Every visitor lands on the single page and scrolls (or jumps via the nav) through the chapters. The sticky glass header, mobile menu, footer, toast and back-to-top button stay with them throughout.

| Chapter | What it does |
|---|---|
| **Header** | Logo (`#top`), glass nav pill with six links (**Services** `#services`, **Work** `#work`, **Process** `#process`, **Submission** `#submission`, **Free** `#free`, **FAQ** `#faq`) and a **Start free** button → `#request`. A gradient pill **scroll-spies** the chapter in view: it slides to the active link as you scroll and stays hidden over the hero and the request builder (no nav link belongs there). It previews whichever link is hovered or focused and returns to the active chapter when the pointer leaves. Clicking a link commits the highlight immediately while the page scrolls, then hands control back to the spy. Collapses to a full-screen frosted menu below 940px (the mobile menu adds a seventh link, **Start free**). Scroll-progress bar under the header. |
| **Hero** (`#top`) | Headline, free-training lead, **Get free typesetting** → `#request`, **See the work** → `#work`, trust points, 3D paper mock-up with parallax + floating chips, H.x.H scribble and the template marquee. |
| **01 Services** (`#services`) | Six detailed service cards — Research papers, Theses & dissertations, Conference papers, Books & reports, Academic CVs, Word/PDF → LaTeX conversion. Each has a description, what's included checklist, template/style chips, best-for line, a **Free in training mode** badge, a **See a sample** link that opens the matching showcase tab (`data-project="journal|thesis|book|cv"` → `#work`) and a **Start free** button that pre-fills the request builder (`data-request-service` + `data-request-plan`). Section footer links to the free plans (`#plans`). |
| **02 Inside the studio** (`#work`) | Sample showcase with tabs (Journal paper / Thesis / Book / Academic CV), highlighted LaTeX source, file name, engine, page count, **Copy** button and a rendered paper preview. Tab clicks update the hash (`#journal`, `#thesis`, `#book`, `#cv`) with `replaceState`; arrow keys / Home / End move between tabs. A deep link or sample link to a project key opens that tab and scrolls to `#work`. **02.1 Behind every sample** explains the three ways to read the showcase and closes with **Start a free request** → `#request` and **Explore all six services** → `#services`. |
| **03 Process** (`#process`) + **03.1 Deliverables** (`#deliverables`) | Four calm steps with time chips beside a sunset-gradient card with the 12-point "publish-ready" check; then six "what you receive" cards (compiled PDF, editable LaTeX source, figures & images, bibliography files, compile notes & custom styles, a revision round) and a free-training note. |
| **04 Submission guide** (`#submission`) | **04.1 Interactive checklist** (`#check`): 12 checkboxes in three groups with live count (`n of 12`), progress bar, animated score ring (`--p`), four readiness tiers (0–4, 5–8, 9–11, 12), saved progress in `localStorage` (`typesettex.submission.v1`), **Copy summary** and **Reset**, plus a "not sure yet?" CTA that pre-fills the request builder. **04.2** six things to send (`#what-to-send`), **04.3** five-step pipeline from brief to delivery (`#pipeline`), **04.4** delivery package checklist with CTAs to `#request` and `#process` (`#package`). |
| **05 Free in training mode** (`#free`) | Training-mode explainer and the three free plans (#plans: Quick typeset, Research paper, Thesis & long-form — each **Free**, buttons pre-fill the request builder via `data-request-service` / `data-request-plan`), **05.1** what free includes (`#included`: 4 fact cards + the promise band), **05.2** how training mode works (`#how`: send a brief → we typeset & deliver → tell us honestly) with links to `#faq` and `#request`. |
| **06 FAQ** (`#faq`) | Eleven native `<details>` items (first one open by default, explaining training mode) with a quick-jump index of chips (all 11 answers), an email card, animated height open/close with JavaScript, native toggle without it, and deep links (`index.html#faq-free`, `#faq-return`, `#faq-charged`, `#faq-getting-started`, `#faq-files-scope`, `#faq-templates`, `#faq-conversion`, `#faq-scope`, `#faq-timing`, `#faq-revisions`, `#faq-confidential`) that open the target item and scroll it below the header. |
| **07 Request builder** (`#request`) | **Four-step request builder**: 01 Service & plan → 02 Document → 03 Files, deadline & scope → 04 Review & send. Query prefill (`?service=…&plan=…&step=1..4`), clickable stepper, per-step validation with inline errors, live summary sidebar (service, plan, document, includes, deadline, contact, completeness % bar), draft autosave in `localStorage` (`typesettex.request.v1`), generated plain-text brief preview (selectable), **Copy brief** and **Send free request** (opens the visitor's mail app with the brief pre-filled). Works without JavaScript too: all four steps stay visible and the form still posts via `mailto:`. |
| **Footer** | Glass footer with brand, service links (`#research-papers` … `#conversion`), studio links (`#work`, `#process`, `#submission`, `#free`, `#faq`, `#request`), format chips, a signed **H.x.H — HAPPYLYZER.x.HACKSUN** signature card, owner credit, dynamic year and back-to-top link. |
| **Extras** | **“Atelier (v3.5)”**: the multi-page v3.4 release was folded back into one single-page site — every chapter from the eight pages now lives on `index.html` with LaTeX-style sub-numbering (01 … 07, 02.1, 03.1, 04.1–04.4, 05.1–05.2), restored full section rhythm, scroll-spy nav pill, delegated pre-fill buttons, `replaceState` project hashes, legacy alias hashes and redirect stubs for every old `.html` URL. **“Atelier (v3.4)”** design language is kept in full: card grids with the sunset top rule and pointer spotlight, dark promise/teaser panels, interactive request wizard, submission readiness ring, showcase explain cards, delivery package. **“Training mode” (v3.3)**: all prices and payment wording removed — every service and plan is shown as **Free in training mode** (no charges, no subscriptions, no payment details; honest feedback requested in return), across the page, meta/OG tags and JSON-LD `priceRange`. **“Silk” (v3.2)**: blur-free frosted glass tuned for 60fps scrolling, static sunset gradients, composited-only motion with iOS-like easing, native-app text selection (only the LaTeX source, request brief preview, email addresses and form fields can be selected/copied), 2 × 2 showcase tabs on phones, tighter small-phone spacing. **“Liquid Glass” (v3)**: fixed living aurora backdrop, transparent frosted surfaces, sliding nav pill, pointer-parallax hero, 3D paper tilt, card spotlights, animated FAQ accordion, floating back-to-top, H.x.H signature everywhere, scroll reveals, gradient accents, button shine, custom sunset scrollbar, 320px → 4K fit, notch-safe insets, keyboard-accessible tabs, toast notifications, `prefers-reduced-motion`, JSON-LD `ProfessionalService`, Open Graph/Twitter tags. |

---

## 4. ⚠️ Replace before going live (placeholders)

Everything below is a **placeholder** written to make the site look complete. Check each one and replace it with your real details before launch.

### 4.1 Email address
The studio email is already set to **`hellotypesettex.studio@gmail.com`** everywhere (JSON-LD, header/mobile menu, FAQ, footer, `mailto:` links, form fallbacks and `script.js` / `intake.js`).

To change it later:
1. Open `script.js` and change the constant near the top:
   ```js
   const STUDIO_EMAIL = 'hellotypesettex.studio@gmail.com';
   ```
   All email links, visible addresses, copy-email buttons and the request-brief text update automatically from this constant (when JS is enabled).
2. Update the hard-coded fallbacks too (for no-JS visitors, search engines and link previews): replace every `hellotypesettex.studio@gmail.com` in `index.html` (header/mobile menu, footer, FAQ card, submission tip, request note, JSON-LD `"email"`, `mailto:` links). `intake.js` also carries the same address as its no-toolkit fallback.

### 4.2 Training mode — everything is free (current state)
The studio is in **training mode** right now, so the site charges nothing: every service and all three plans are shown as **Free** — no charges, no subscriptions, no payment details — in exchange for honest feedback on the formatted document. This is applied consistently across the page:

- **Free chapter (`#free`)** — the three plan cards say **Free / document**, **Free / paper**, **Free / project** with **Free in training mode** badges, the pricing note, the promise band (*free now · paid plans announced first · training requests stay free*), the training steps (`#how`) and the FAQ.
- **Hero** — hero lead + trust list (**Free in training mode**, **Source files included**, **NDA on request**), header/footer labels (**Free**, **Start free**), and the JSON-LD `priceRange` (“Free during training mode”).
- **Services (`#services`)** — every service card has a **Free in training mode** badge and free-request CTAs.
- **Showcase explain, process, deliverables, submission guide, FAQ** — steps, pipeline, delivery package, checklist notes and FAQ answers all describe training mode as free; no payment is requested anywhere.
- **Request builder (`#request`) + `intake.js`** — plan choices carry **Free** badges, the sidebar shows `Research paper — Free`, the brief subject/body read “Free typesetting request … (training mode)”, and the step-3 consent checkbox asks the visitor to confirm training mode is free and feedback is requested.
- Meta description, Open Graph / Twitter descriptions and the JSON-LD `description` + `priceRange`.

When you later leave training mode and introduce paid plans:
1. Replace the **Free** labels in the three plan cards in `index.html` (`plan__amt plan__amt--text` + `plan__per`, card badges and the pricing note) with prices or “Custom”, and update the plan buttons.
2. Update the **plan radios and their `Free` badges** in the request wizard (Step 1), the sidebar summary, `PLAN_LABELS` + `— free (training mode)` / consent wording in `intake.js`, and the request note at the bottom of Step 4.
3. Update the promise band and free facts in the Free chapter, the **Free in training mode** badges on the service cards / hero / deck, and the FAQ answers (training-mode items).
4. Update the hero/CTA copy, the header/footer **Free** / **Start free** labels if needed, and the page's meta description, Open Graph description + `og:title`/`twitter:title` and JSON-LD `description` / `priceRange`.
5. Republish. Keep the promise shown in the promise band: nothing requested during training mode is ever charged later, and paid plans are announced clearly in advance.

### 4.3 Turnaround times, promises and claims
These are illustrative and should reflect what you can actually deliver:

- Process step chips & process card: **“Takes ~5 minutes”**, **“Typical: 1–3 working days”**, **“1–2 revision rounds”**.
- Submission pipeline chips (`#pipeline`): **Day 0**, **Day 0–1**, **1–3 working days**, **+1–2 rounds**, **ready to submit**.
- FAQ answers (`#faq`): **24–48 hours** for short documents, **2–4 working days** for research papers, thesis/book timelines, revision policy, confidentiality/NDA, templates supported, “we don't write or edit your research content”, etc.
- Request builder / help cards (`#request`): **“About 3 minutes”**, **“We reply with scope & timeline, usually within one working day”**, **“Free in training mode — no charges, no payment details”**.
- Hero and checklist claims: **“0 errors · 0 warnings”** sample chip, **“NDA on request”**, **“Source files included”**, 12-point checklist card, **“12 practical checks”**.
- Showcase example stats: **6 pages**, **128 pages**, **184 pages**, **2 pages** for the demo documents.

### 4.4 Sample documents (illustrative)
The hero paper, four showcase papers and all LaTeX snippets use fictional examples (author “Aarav Sharma”, titles such as “Adaptive Graph Learning…”, Northfield Institute of Technology, etc.). They are design mock-ups, not real client work. You can edit the snippets, file names, engines and page counts in the `projects` object in `script.js`. The rendered paper previews are static HTML inside `index.html` (search for `panel-journal`, `panel-thesis`, `panel-book`, `panel-cv`).

### 4.5 Domain, social preview and SEO
- The site is live on GitHub Pages at **`https://typesettex-studio.github.io/`**, and `index.html` carries the canonical URL, **absolute** `og:url`, `og:image` and `twitter:image` tags pointing at `https://typesettex-studio.github.io/…`, and `"url"` in the JSON-LD. The repo is a user/org Pages site, so the repo name (`typesettex-studio.github.io`) and the org name (`typesettex-studio`) must stay unchanged for this URL to keep working.
- The redirect stubs (`services.html`, `work.html`, `process.html`, `submission.html`, `free.html`, `faq.html`, `request.html`) each carry `<meta name="robots" content="noindex, follow">`, `<link rel="canonical" href="https://typesettex-studio.github.io/#…">`, a `<meta http-equiv="refresh">` fallback, a small inline script that forwards to `index.html` **keeping the visitor's query string and hash** (`#templates` → `#faq-templates` on `faq.html`, `#thesis` stays `#thesis` on `work.html`, `request.html?service=…` keeps the query), and a plain `<a href="index.html#…">` fallback link. With JS disabled the meta refresh still lands on the right section, though old FAQ hash names (`faq.html#templates`) won't be translated without JS.
- If you later connect a **custom domain** (e.g. `typesettex.studio`): add the domain in the repo's Settings → Pages → Custom domain (a `CNAME` file gets committed), point DNS at GitHub Pages, then replace `https://typesettex-studio.github.io` in `index.html`, the seven redirect stubs (canonical links), `assets/og-card.png` (if you regenerate it), this README and the summary footer in `submission.js` with the new domain. Optionally add `"sameAs"` (LinkedIn, GitHub, Google Scholar…) to the JSON-LD block in `<head>`.
- The social card image `assets/og-card.png` (1200 × 630) was rendered from an HTML mock-up; it's a PNG you can use as-is, or replace it with a screenshot/design made in Canva or Figma. Keep the same 1200 × 630 size.
- Legacy anchors: `index.html#quote` → `#request`, `index.html#pricing` → `#free` (handled at the top of `script.js` with `location.replace`, so the old hash is swapped for the new one without a reload). Project hashes `#journal`, `#thesis`, `#book`, `#cv` open the matching showcase tab and scroll to `#work`.

---

## 5. How to customise

### Colours, fonts and spacing
Open `styles.css`. It is a single generated file made of nine stacked layers (each later layer overrides the one before; the banner comment in the file marks where each begins):

1. **Structure & layout rules** (`01-base.css`) — variables, resets, grid, spacing, typography scale, buttons, header, footer, responsive breakpoints and reduced-motion handling.
2. **Luminous theme (v2)** (starts at `LUMINOUS THEME (v2)`): the bright “sunlit editorial” colour system — ivory paper, coral → rose → violet gradients, gradient accent words, gradient checklist & featured plan, light footer, etc.
3. **Liquid Glass theme (v3)** (starts at `LIQUID GLASS (v3)`): frosted-glass surfaces, the fixed living aurora backdrop, the sliding nav pill, glass cards/FAQ/forms, owner signature styles (`H.x.H`) and the motion hooks.
4. **Finish & Fit (v3.1)** (starts at `FINISH & FIT (v3.1)`): custom sunset scrollbar, safe-area padding, `color-scheme` + autofill styling, 16px mobile form text, larger touch targets, compact mobile menu, small-laptop hero fix, wider container on 4K.
5. **Silk (v3.2)** (starts at `SILK (v3.2)`): performance + feel pass — removes every `backdrop-filter`, drops the noise blend pass, freezes animated gradient positions, swaps aurora drift for slow translate, moves button shine / status-dot pulse onto transform/opacity, softens reveals, throttles card spotlight to one write per frame, adds `touch-action: manipulation`, locks text selection except copy-worthy content, 2 × 2 phone tabs, tighter phone spacing.
6. **Atelier (v3.4)** (starts at `ATELIER (v3.4)`, parts h1–h6): the multi-page design layer that is now shared by the single page — tokens (`--h-*`), header fit rules, nav-indicator transition control (`.nav.is-ready`), dark on-light helpers, section footer, services detail cards, showcase head + explain cards, process/deliverables, submission readiness checker, request wizard, pricing, FAQ page, and the responsive layer for all of the above.
7. **Atelier single-page (v3.5)** (starts at `ATELIER (v3.5)`, part h7): restores the full section rhythm for chapter openers (the v3.4 layer had tightened their tops to tuck under page heroes), spaces the 02.1 explain block inside the showcase gradient, styles the FAQ quick-jump label, and sets `scroll-margin` for sub-block anchors.

> **Editing tip:** the nine layers are also kept as separate source parts in a build workspace during development (`css-parts/01-base.css`, `theme-*.css`, …) and concatenated by a small `apply.js` script. In this folder only the combined `styles.css` ships — if you hand-edit it, keep the brace balance and add your overrides at the very end (or inside the last `ATELIER (v3.5)` block) so they win the cascade.

The palette variables live at the top of the v2 block:

```css
--ink: #231a35;          /* deep plum — headings & primary text */
--paper: #fff7ee;        /* warm ivory base */
--accent: #ff5a3c;       /* coral */
--accent-deep: #c2351a;  /* accessible coral for small text on light backgrounds */
--rose: #ff3d7f;
--violet: #7c5cff;
--mint: #1fa878;
--gold: #ffb347;
--grad-warm: linear-gradient(100deg, #ff5a3c 0%, #ff3d7f 46%, #6d4bff 100%);
--grad-sunset: linear-gradient(140deg, #ff6a3d 0%, #ff3f79 50%, #7b5bff 100%);
--font-display: "Instrument Serif", …;   /* headlines */
--font-sans: "Manrope", …;               /* body & UI */
--font-mono: "JetBrains Mono", …;        /* code, labels */
--font-paper: "STIX Two Text", …;        /* rendered paper previews */
--font-script: "Caveat", …;              /* handwritten “typeset with love” note */
--font-sign: "Mrs Saint Delafield", …;   /* H.x.H signature (v3) */
--container: 1240px;
```

The Atelier block adds its own tokens (indigo night surfaces, hairlines, soft shadows and the shared easing curve):

```css
--h-ink-soft: #4d4360;      /* secondary text on glass */
--h-ink-mute: #6a6080;      /* meta / helper text */
--h-night: #15101f;         /* dark bands: promise, showcase cards, brief preview */
--h-hairline: rgba(35, 26, 53, 0.08);
--h-shadow-soft: …;         /* resting card shadow */
--h-shadow-lift: …;         /* hover-lifted card shadow */
--h-ease: cubic-bezier(0.22, 1, 0.36, 1);
```

The v3 block adds the glass tokens at its top — tweak these to make the glass stronger/softer:

```css
--glass-bg: linear-gradient(140deg, rgba(255, 255, 255, 0.66) 0%, rgba(255, 255, 255, 0.32) 100%);
--glass-bg-strong: linear-gradient(140deg, rgba(255, 255, 255, 0.86) 0%, rgba(255, 255, 255, 0.56) 100%);
--glass-border: rgba(255, 255, 255, 0.74);
--glass-blur: blur(12px) saturate(150%);
--glass-shadow: 0 26px 56px -34px rgba(84, 42, 84, 0.42), …;
```

Only the LaTeX code window (`.code-window`) stays dark as a deliberate contrast moment (plus the sunset gradient panels, promise band and brief preview inside the request builder). Every section background is transparent over the fixed aurora; cards, nav, tabs, FAQ, form, footer, chips and toast keep the frosted-glass look with layered white gradients, hairline borders and inset highlights. The original `--glass-blur` token is still defined in the v3 block, but the Silk (v3.2) layer sets `backdrop-filter: none` on every surface — live background blur is what made scrolling feel heavy — so the glass now costs nothing extra per frame.

Animations & interactions:
- **CSS keyframes:** `auroraOne` / `auroraTwo` (drifting hero blobs), `auroraSoft` (slow translate-only drift of the full-page aurora), `orbitSpin` (dashed orbit), `cardFloat` (floating hero paper), `twinkle` (sparkles), `floatY` (chips), `marquee` (template strip), `panelIn` (tab panel swap), `dotPing` (composited status-dot pulse), `drawUnderline` (hand-drawn line under “publish-ready.” and the signature swash) and `faqOpen` (answer fade/slide). Everything that loops is transform/opacity only, so it runs on the compositor. The old `gradientFlow`, `gradientDrift`, `ambientDrift` and `pulseDot` keyframes still exist in earlier layers but are switched off in Silk (gradient words and the sunset panels use rich static blends instead).
- **Scroll reveals:** opacity + rise (`translate`) on a calm ease-out curve, triggered by `IntersectionObserver`, with halved stagger delays so content settles quickly.
- **Pointer effects (fine pointers only):** hero glows parallax, paper stack tilts in 3D (`--rx` / `--ry`), floating chips drift, and service / plan / svc / explain / fact cards get a light spotlight (`--mx` / `--my`) that follows the cursor, throttled to one style write per animation frame.
- **Components:** scroll-spy sliding gradient nav pill (active chapter, hover & keyboard-focus preview, click lock — see `script.js`), height-animated FAQ accordion + deep links, request wizard (stepper, validation, autosave, live summary, brief preview, delegated prefill buttons), submission readiness ring/bar, floating back-to-top button with hide-on-footer, logo wiggle on hover, custom sunset scrollbar, mobile menu (one-frame delayed focus move so the menu can receive focus while fading in).
- **Text selection:** `html, body { user-select: none }` makes the site behave like a native app — headings, paragraphs, buttons, cards and menu items don't highlight when tapped or dragged. Selection is switched back on only for `.code-window__pre` (the LaTeX source, with its own coral selection tint), `.brief-preview` (the generated request brief), `.js-email-text` (email addresses) and `input` / `textarea` / `select` / `[contenteditable]`. Copy buttons keep working as before.
- **Devices & browsers:** content fits every screen from 320px phones to 2560px+ desktops, in portrait and landscape. Safe-area insets (`env()`) keep the header, mobile menu, to-top button, toast and footer clear of notches and home indicators. Touch screens get 40px tap targets, no sticky hover lifts, 16px form fields (no iOS auto-zoom), a compact menu on short screens and a two-column menu in landscape. Phones (≤600px) see all four showcase tabs at once as a 2 × 2 grid, a 2 × 2 wizard stepper, single-column cards and a compact 42px back-to-top button (≤390px). `color-scheme: light` keeps native pickers, dropdowns and autofill consistent even when the device is in dark mode.
- **Reduced motion:** `prefers-reduced-motion: reduce` turns off reveals, pointer tilt/parallax/spotlight JS, aurora drift, FAQ height animation, wizard/checklist bar + ring transitions and looping CSS motion; the nav pill cross-fades via opacity only; glass surfaces and all content stay readable.

If you change fonts, update the Google Fonts `<link>` in `index.html` as well. To run fully offline (e.g., in a demo with no internet), download the font files and self-host them with `@font-face` rules instead of the Google Fonts link.

### Services
Service cards live in the `#services` chapter of `index.html`. Each **Start free** button is an in-page link to `#request` carrying the service and the default plan:

```html
<a class="btn btn--primary btn--small" href="#request" data-request-service="Research paper" data-request-plan="research">Start free</a>
```

`intake.js` listens for clicks on any `a[data-request-service], a[data-request-plan]` anywhere on the page: it pre-fills the matching radio buttons, jumps the wizard back to Step 1, saves the draft, sets the hash to `#request`, glides down to the builder and shows a toast. There are 11 prefill triggers on the page: the 6 service cards, the 3 plan cards, the checklist CTA (`#check`) and the showcase CTA (both pre-fill “Other / not sure yet”).

The `service` value **must match** one of the service radio values in the request form (matching is case-insensitive and fuzzy, so `research` or `Thesis / dissertation` both work):

`Research paper`, `Thesis / dissertation`, `Conference paper`, `Book / report`, `CV / cover letter`, `Word/PDF to LaTeX conversion`, `Other / not sure yet`.

If you add a new service, add a matching radio choice in Step 1 of the request form (and the services list in the footer) before linking to it.

### Plan buttons
Each plan card in `#plans` (Free chapter) carries the service and plan to pre-select:

```html
<a class="btn btn--primary btn--full" href="#request" data-request-service="Research paper" data-request-plan="research">Start a paper …</a>
```

The plan keys are `quick` (Quick typeset), `research` (Research paper) and `thesis` (Thesis & long-form); see `PLAN_LABELS` in `intake.js` and the Step 1 plan radios in `index.html`.

The old query-string entry points still work as well: `index.html?service=Research+paper&plan=research&step=2#request` (or `request.html?service=…&plan=…`) pre-fills the wizard and opens that step. Query params are consumed once and stripped with `history.replaceState` so a reload keeps the visitor's edits.

### FAQ
Edit/add/remove `<details class="faq-item" id="faq-…">` blocks in the `#faq` chapter of `index.html` (ids: `faq-free`, `faq-return`, `faq-charged`, `faq-getting-started`, `faq-files-scope`, `faq-templates`, `faq-conversion`, `faq-scope`, `faq-timing`, `faq-revisions`, `faq-confidential`). The quick-jump chips in the same chapter point to those ids — if you rename or add an item, update the chips too, and add the old-hash mapping in the `faq.html` redirect stub if needed (e.g. `"templates": "faq-templates"`). No JavaScript changes are needed for the accordion; with JS on the open/close height animates, and without JS (or with reduced motion) the native `<details>` toggle takes over. Deep links (`#faq-templates`, `faq.html#templates`, …) open the matching item and snap it below the header.

### Owner name & signature (HAPPYLYZER.x.HACKSUN / H.x.H)
The site is signed by **HAPPYLYZER.x.HACKSUN**, short **H.x.H**. To change or localise it, search for `HAPPYLYZER` / `H.x.H` in:
- `index.html` — `meta name="author"`, JSON-LD `founder` / `creator`, hero scribble (`.hero__sign`), mobile menu credit (`.mobile-nav__credit`) and footer signature card (`.signature`), plus the footer credit line.
- `assets/og-card.png` — social card (also shows the signature; regenerate or edit the image if you change the name).
- The signature font is `Mrs Saint Delafield` (Google Fonts); the cursive “typeset with love” note uses `Caveat`.

### Phone / WhatsApp
There is currently **no phone number or WhatsApp button** (I didn't want to invent one). If you want WhatsApp, add a link to `https://wa.me/91XXXXXXXXXX` in the hero actions, the request help card and the footer, and update the copy accordingly.

---

## 6. Making the request form send real emails

Right now the request builder (`#request` + `intake.js`) is **100% static and privacy-friendly**:

- **Send free request** (Step 4) re-validates all four steps, updates the brief preview and sets `window.location.href` to a `mailto:` URL addressed to `STUDIO_EMAIL` with the subject and plain-text brief pre-filled — the visitor's own mail app opens and they press Send. If no mail app is configured, nothing is sent; that's why **Copy brief** exists (it copies “To / Subject / body” to the clipboard and tells the visitor to paste it into an email).
- Drafts live only in this browser (`localStorage` key `typesettex.request.v1`); **Start over** clears the draft. Nothing is transmitted to any server.
- Without JavaScript, the `<form action="mailto:…" method="post" enctype="text/plain">` posts the four fieldsets as a plain email (all four steps stay visible and the stepper/next buttons hide).

If you want submissions to arrive without the visitor opening their email app, connect a form service. The easiest options (all have free tiers):

1. **Formspree / Getform / Basin / Web3Forms** — create a form endpoint, then in `index.html` change the `<form id="requestForm">` tag to your endpoint (`action="https://…" method="POST"`) or, in `intake.js`, replace the `window.location.href = mailto;` line in the `form.addEventListener('submit', …)` handler with a `fetch('https://…', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })` call and show a success state. All fields already have `name` attributes.
2. **Netlify Forms** (if hosting on Netlify) — add `name="request" method="POST" data-netlify="true"` to `<form id="requestForm">`, include a hidden `<input type="hidden" name="form-name" value="request">`, and remove the `event.preventDefault()` submit handler so the browser posts normally.
3. **Your own endpoint** — any serverless function or PHP script that accepts a POST and emails you.

Whichever you choose, add a spam honeypot field and test it before launch. Keep the **Copy brief** button as a fallback.

> The submission checklist (`#check` + `submission.js`) never sends anything anywhere — it only saves ticked boxes in this browser (`typesettex.submission.v1`) so a visitor can return to it. Its “Copy summary” text ends with the page URL `https://typesettex-studio.github.io/#request`.

---

## 7. Publishing the site

**Current deployment:** live on **GitHub Pages** at [https://typesettex-studio.github.io/](https://typesettex-studio.github.io/) from the public repo `typesettex-studio/typesettex-studio.github.io` (branch `main`, folder `/`, `.nojekyll` included). To update the live site after editing files here:

```powershell
git add -A
git commit -m "Describe your change"
git push
```

GitHub Pages rebuilds automatically (usually within a minute). This folder is already a git repo whose `origin` is `https://github.com/typesettex-studio/typesettex-studio.github.io.git`; its local config uses the GitHub CLI (`C:/Users/ashwin.megha/.tools/gh/bin/gh.exe auth git-credential`) so pushes authenticate as the org owner account `HAPPYLYZER200715`. If a push ever asks for credentials, run `gh auth login` (or `gh auth setup-git`) for that account, then push again.

Any static host works because there is no build step:

- **Netlify Drop** — go to `app.netlify.com/drop` and drag this whole folder onto the page. Add your custom domain in Site settings → Domain management.
- **Cloudflare Pages / Vercel** — import the folder/repository; leave build command empty and output directory as the root.
- **GitHub Pages** — push the folder to a repo and enable Pages on the main branch.
- **Any shared hosting / cPanel** — upload `index.html`, the seven redirect `.html` files, `styles.css`, `script.js`, `intake.js`, `submission.js` and `assets/` into `public_html`.

After publishing: open the live URL on a real phone, scroll through every chapter and watch the nav pill, click a service/plan “Start free” button, tick a few submission checks and reload, try an old bookmarked URL like `/services.html` or `/faq.html#templates`, and run the page through Google's Rich Results Test (for the JSON-LD) and a social preview debugger (LinkedIn Post Inspector / Facebook Sharing Debugger / opengraph.xyz) to confirm the preview image loads.

---

## 8. Notes for developers

- **No JavaScript?** The whole page, its content, the layout and the FAQ accordion stay visible and usable (native `<details>` toggle), every in-page link still works, the showcase shows the first (Journal) panel, and the H.x.H signature swash shows fully drawn. The request wizard shows all four steps (the clickable stepper and next/back buttons hide) and the form still posts via `mailto:`. The 12 readiness checkboxes remain tickable but the score ring, saved progress and copy/reset buttons are inactive. The showcase tabs/code copy, nav scroll-spy pill, mobile menu toggle, copy buttons, prefill buttons and wizard enhancements need JavaScript. Reveal animations are opt-in via the `js` class on `<html>` (added by an inline script in `<head>`), so nothing stays hidden if JS fails or is disabled. Old `.html` URLs still land on the right section via the stub's meta refresh, and `#quote` / `#pricing` do not alias without JS.
- **Accessibility:** skip link, landmarks (`header`, `main`, `footer`, `nav`), one `h1` and ordered `h2`/`h3` headings across chapters, labelled form fields, `aria-selected` / `role="tab"` on showcase tabs, `aria-expanded` on the menu toggle, `aria-current="location"` on the scroll-spy active nav link, `role="status"` / `aria-live="polite"` on the toast, wizard status and checklist status (the live summary is intentionally not a live region, so screen readers aren't flooded while typing), visible `:focus-visible` rings, `prefers-reduced-motion` media query, decorative SVGs marked `aria-hidden`. Wizard steps use `aria-current="step"` on the stepper and `aria-invalid` + `aria-describedby` on fields that fail validation; the readiness ring exposes its value via `aria-valuenow` on `role="progressbar"`.
- **Clipboard:** uses the async Clipboard API on `https://` or `localhost`, with an `execCommand('copy')` fallback for `file://` and older browsers.
- **Fonts:** the Google Fonts URL loads Instrument Serif (display), Manrope (UI), JetBrains Mono (code/labels), STIX Two Text (paper previews), Caveat (handwritten note in the hero) and Mrs Saint Delafield (H.x.H signature).
- **Scrollbar:** in Chromium, Edge and Safari the page scrollbar is a rounded coral → rose → violet pill on a clear 12px track (`::-webkit-scrollbar` rules in the Finish & Fit layer); Firefox falls back to `scrollbar-width: thin; scrollbar-color`. On iOS/Android the native overlay scrollbar is used (nothing to style there) and the dark code window gets its own subtle light thumb.
- **Text selection:** global `user-select: none` lives in the Silk (v3.2) layer, with `user-select: text` re-enabled only for `.code-window__pre`, `.brief-preview`, `.js-email-text`, and form controls. Native inputs still select/edit normally; the JS clipboard fallback uses a temporary off-screen `<textarea>`, so it is unaffected.
- **Local data keys:** `typesettex.request.v1` (request-builder draft) and `typesettex.submission.v1` (ticked readiness items). Both are read/written in `try/catch`, so private mode or blocked storage degrades to "saves for this visit only". Query-prefilled wizard links (`?service=…&plan=…&step=…`) are consumed once and stripped with `history.replaceState`, so a reload keeps the visitor's edited draft instead of re-applying the link. **Start over** on the wizard clears the draft without re-saving an empty one.
- **Anchors & hashes:** `html { scroll-behavior: smooth; scroll-padding-top: 96px }` (86px ≤940px). Chapter sections are `#services`, `#work`, `#process`, `#submission`, `#free`, `#faq`, `#request`; sub-blocks `#deliverables`, `#check`, `#what-to-send`, `#pipeline`, `#package`, `#plans`, `#included`, `#how` have their own `scroll-margin`. The scroll-spy watches `top, services, work, process, submission, free, faq, request` and activates a link once its section top crosses 38% of the viewport height; because `#request` has no nav link, the pill hides over the request builder and hero. Project hashes `#journal|#thesis|#book|#cv` are written with `replaceState` (typing them manually or following an old `work.html#thesis` link still works via the stub + `hashchange`). FAQ hash links snap the opened answer below the header and re-assert the position once layout settles (cancelled if the visitor starts scrolling).
- **Redirect stubs:** each stub is a tiny standalone HTML file: `<meta name="robots" content="noindex, follow">`, canonical to `https://typesettex-studio.github.io/#…`, `<meta http-equiv="refresh" content="0; url=index.html#…">`, inline script:
  ```js
  var keepQuery = false; // true only on request.html
  var hashMap = {...};   // only on faq.html
  var target = hashMap[hash] || hash || 'free';
  window.location.replace('index.html' + query + '#' + target);
  ```
  and a fallback link. `work.html#thesis` passes the project key through as `#thesis`; `faq.html#templates` maps to `#faq-templates`; `faq.html#questions` maps to `#faq`; `request.html?service=…&plan=…&step=…` keeps the query string.
- **Testing done:** Chrome headless at 320–2560 px widths plus landscape phones and touch emulation (no horizontal overflow, no clipped text, no console errors, mobile menu fits without scrolling at every phone size), tab switching/keyboard navigation across all four showcase tabs, copy-code, service & plan pre-fill, form validation, copy-brief, mobile menu (open / Escape / link click), FAQ animated open/close, nav sliding pill, pointer tilt/spotlight, back-to-top, anchor offsets, scroll reveals, `file://` mode, no-JS mode and reduced-motion mode — all re-checked after the v3.2 Silk pass (email set to `hellotypesettex.studio@gmail.com`). The Silk checks additionally confirm: zero `backdrop-filter` / blend-mode surfaces, no looping `background-position` animations, computed `user-select: none` on headings/paragraphs/buttons and `text` on code, brief preview, email text and inputs, triple-click copy of every email address, drag/double-click selection in the code window, and the 2 × 2 phone tab layout at 320px. The v3.3 training-mode content update was re-tested across desktop and phone widths with zero overflow and zero console errors.
- **v3.4 Atelier QA (multi-page, historical):** all eight pages were checked with the static validator (internal links, `#hash` targets, duplicate ids, missing assets, UTF-8, CSS brace balance) and a class audit (every class used in HTML exists in `styles.css`), plus a Playwright pass on 27 widths from 320 to 2560px per page (0 overflow), console/network checks, and interaction tests.
- **v3.5 single-page QA:** `index.html` + 7 redirect stubs verified with the static validator (99 unique ids, 67 in-page anchors, 78 links, 11 prefill triggers, 11 FAQ items, kicker order 01 → 07 with 02.1/03.1/04.1–04.4/05.1–05.2, no duplicate ids, no leftover `.html` links, no currency prices, exact email everywhere, owner branding ≥ 5, JSON-LD `ProfessionalService`, all three scripts, stubs' meta refresh + canonical + hash map + query forwarding + fallback links, CSS brace balance, no `backdrop-filter` in the new layer) and a class audit (385 classes in `index.html`, 0 missing from CSS). Playwright pass at 1440×900 and 390×844: scroll-spy active chapter for all six nav links and sub-blocks, pill hidden in hero and request, hover preview, nav click lock; all 11 prefill buttons (service, plan, checklist, showcase), wizard step reset, draft restore across reload, `?service=&plan=&step=` entry with URL cleanup; readiness checklist (3/12 → 25%, bar, ring `--p`, status, copy summary to clipboard, reset); showcase tabs, sample links and `#journal|#thesis|#book|#cv` deep links; FAQ quick-jump, deep links and accordion; legacy `#quote` / `#pricing` aliases; every redirect stub (including `faq.html#templates`, `faq.html#confidential`, `work.html#thesis`, `faq.html#questions` and `request.html?service=…&plan=…&step=1`); mobile menu open/close/link scroll; no horizontal overflow at 320 / 390 / 768 / 1024 / 1280px and clean header fit at 1024px; zero console/page errors.

---

## 9. Quick launch checklist

- [x] ~~Replace `hello@typesettex.studio`~~ — set to `hellotypesettex.studio@gmail.com` in `script.js` (`STUDIO_EMAIL`) and `index.html` (including JSON-LD and the request-builder fallbacks).
- [x] ~~Review prices, plan features and payment wording~~ — all three plans are **Free in training mode** (no prices; feedback requested in return), with matching CTAs, FAQ, promise band, meta tags and JSON-LD. When paid plans open later, follow §4.2.
- [x] ~~Restore the single-page site~~ — v3.4's eight pages are back on one `index.html` with scroll-spy nav, prefill buttons, legacy aliases and redirect stubs for every old URL.
- [ ] Review turnaround times and FAQ claims.
- [ ] Add phone/WhatsApp if you want it.
- [ ] Confirm the owner name & signature (`HAPPYLYZER.x.HACKSUN` / `H.x.H`) in `index.html`, JSON-LD and `assets/og-card.png`.
- [x] Deploy on GitHub Pages at `https://typesettex-studio.github.io/` with absolute canonical / Open Graph / Twitter image URLs and JSON-LD `url`.
- [ ] (Optional) Connect a custom domain or add `sameAs` social profile links to the JSON-LD.
- [ ] Test the request form on the live site (and connect a form backend if you don't want to rely on `mailto:`).
