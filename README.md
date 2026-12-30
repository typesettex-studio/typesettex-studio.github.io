# TypeSetTeX Studio — business website

**Live site:** [https://typesettex-studio.github.io/](https://typesettex-studio.github.io/) (GitHub Pages, source repo: `typesettex-studio/typesettex-studio.github.io`)

A complete, responsive **multi-page website** for **TypeSetTeX Studio**, a LaTeX typesetting and academic formatting studio (research papers, theses, conference papers, books, reports, academic CVs, Word/PDF → LaTeX conversion).

It is a **static site**: plain HTML, CSS and JavaScript with no build step at runtime, no framework and no dependencies to install. Fonts are loaded from Google Fonts; everything else is local. Eight HTML pages share one `styles.css` and one `script.js`; the request builder and submission checklist add their own small scripts (`intake.js`, `submission.js`).

**Pages:** `index.html` (home hub) · `services.html` · `work.html` · `process.html` · `submission.html` · `free.html` · `faq.html` · `request.html` (free request builder). Every page is linked from the header and footer, and old single-page bookmarks (`#quote`, `#pricing`, `#faq`) redirect automatically.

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
├── index.html            Home hub: hero, services preview, work teaser, process preview, free band, start cards, quick questions
├── services.html         All six services in detail (deliverables, formats, sample links, free-in-training badges)
├── work.html             Sample showcase: journal / thesis / book / CV tabs with LaTeX source, rendered preview, copy button
├── process.html          Four calm steps, 12-point publish-ready check, what you receive
├── submission.html       Pre-submission guide: interactive 12-point readiness check + six things to send + pipeline + delivery package
├── free.html             Training mode explained: three free plans, what free includes, clear rules, how it works, free FAQ
├── faq.html              Nine FAQ items with a quick-jump index and email card
├── request.html          Four-step request builder (service & plan → document → files & scope → review & send)
├── styles.css            Complete design system + responsive styles + reduced-motion support (shared by every page)
├── script.js             Shared interactions (edit STUDIO_EMAIL and the LaTeX examples here)
├── intake.js             Request-builder logic (validation, live summary, draft autosave, brief copy, mailto send)
├── submission.js         Readiness-checklist logic (live score ring, saved progress, copy summary, reset)
├── README.md             This file
└── assets/
    ├── logo-mark.svg     Orange rounded tile mark used in the header, menu and footer
    ├── favicon.svg       Browser tab icon
    └── og-card.png       1200 × 630 social sharing / link-preview card
```

External requests: only Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`). No analytics, no trackers, no cookies, no server.

The header, mobile menu and footer blocks are repeated in every HTML file (the site has no build step). If you edit a nav link or footer line, apply the same edit to all eight pages — or keep the pages in sync from your editor's multi-file replace.

---

## 3. What's on the site

Every page shares the same sticky glass header, mobile menu, footer, toast and back-to-top button.

| Page | What it does |
|---|---|
| **Header (all pages)** | Logo, glass nav pill with six page links (**Services, Work, Process, Submission, Free, FAQ**) and a **Start free** button → `request.html`. The sliding gradient pill marks the current page from the markup (`is-active` + `aria-current="page"`) and glides to whichever link is hovered or focused, returning once to the active page when the pointer leaves the nav or focus moves out — it never scroll-spies while scrolling, so it can't flicker between links. On `index.html` and `request.html` there is no primary nav item active, so the pill stays hidden. Collapses to a full-screen frosted menu with the owner credit on mobile (the mobile menu adds a seventh link, **Start free**). Scroll-progress bar under the header. |
| **Home** (`index.html`) | Hero (headline, free-training lead, CTAs, trust points, 3D paper mock-up with parallax + floating chips, H.x.H scribble, template marquee) → services preview (6 spotlight cards, each CTA jumps to the matching request prefill) → dark **work teaser** (four CSS-only document mock-ups that link to `work.html`) → process preview (four steps + 12-point check card) → dark **free band** (free pass card + 4 bullets) → **Two calm ways to begin** (start cards for the request builder and the submission check) → quick questions linking to FAQ anchors → dark CTA band. |
| **Services** (`services.html`) | Detailed cards for all six services — description, what's included checklist, template/style chips, best-for line, a **Sample** link into the right showcase tab (`work.html#journal` …) and **Start free** linking to `request.html?service=…`, all badged **Free in training mode** — plus a dark "not sure which service?" CTA band. |
| **Work** (`work.html`) | Sample showcase with tabs (Journal paper / Thesis / Book / Academic CV), highlighted LaTeX source, file name, engine, page count, **Copy** button and a rendered paper preview. Deep links `work.html#thesis` … open the matching tab and scroll to the showcase; tab clicks update the hash with `replaceState`; arrow keys / Home / End move between tabs. Inner pages link to `work.html#journal|#thesis|#book|#cv` (which `script.js` maps to the showcase tab). |
| **Process** (`process.html`) | Four calm steps with time chips + a sunset-gradient card with the 12-point "publish-ready" check, a six-card "what you receive" grid and a free-training note. |
| **Submission** (`submission.html`) | **Interactive readiness check**: 12 checkboxes in three groups with live count (`n of 12`), progress bar, animated score ring (`--p`), four readiness tiers (0–4, 5–8, 9–11, 12), saved progress in `localStorage` (`typesettex.submission.v1`), **Copy summary** and **Reset**. Below: six things to send, a five-step pipeline from brief to delivery, the delivery package checklist, a dark "what you don't need to send" card and CTAs. |
| **Free** (`free.html`) | Training-mode explainer: hero, the three free plans (Quick typeset, Research paper, Thesis & long-form — each **Free**, buttons pre-fill the request builder with `?service=…&plan=quick|research|thesis`), what free includes (4 fact cards), the dark **promise band** (free now, paid plans announced in advance or never, training-mode requests never charged), three steps (send a brief → we typeset & deliver → tell us honestly), a short training-mode FAQ and CTA band. |
| **FAQ** (`faq.html`) | Nine native `<details>` items (first one open by default, explaining training mode) with a quick-jump index of chips, an email card, animated height open/close with JavaScript, native toggle without it, and deep links (`faq.html#free`, `#getting-started`, `#files-scope`, …) that open the target item. |
| **Request** (`request.html`) | **Four-step request builder**: 01 Service & plan → 02 Document → 03 Files, deadline & scope → 04 Review & send. Query prefill (`?service=…&plan=…&step=1..4`), clickable stepper, per-step validation with inline errors, live summary sidebar (service, plan, document, includes, deadline, contact, completeness % bar), draft autosave in `localStorage` (`typesettex.request.v1`), generated plain-text brief preview (selectable), **Copy brief** and **Send free request** (opens the visitor's mail app with the brief pre-filled). Works without JavaScript too: all four steps stay visible and the form still posts via `mailto:`. |
| **Footer (all pages)** | Glass footer with brand, page links, service links (to `services.html`), format chips, a signed **H.x.H — HAPPYLYZER.x.HACKSUN** signature card, owner credit, dynamic year and back-to-top link. |
| **Extras** | **“Atelier” (v3.4)**: the single page became an eight-page site with its own design layer — shared page hero with breadcrumb, kicker, gradient glyph and chips; card grids with the sunset top rule and pointer spotlight; dark promise/teaser/CTA bands; interactive request wizard and submission readiness ring. The nav pill no longer runs scroll-spy. **“Training mode” (v3.3)**: all prices and payment wording removed — every service and plan is shown as **Free in training mode** (no charges, no subscriptions, no payment details; honest feedback requested in return), across every page, meta/OG tags and JSON-LD `priceRange`. **“Silk” (v3.2)**: blur-free frosted glass tuned for 60fps scrolling, static sunset gradients, composited-only motion with iOS-like easing, native-app text selection (only the LaTeX source, request brief preview, email addresses and form fields can be selected/copied), 2 × 2 showcase tabs on phones, tighter small-phone spacing. **“Liquid Glass” (v3)**: fixed living aurora backdrop, transparent frosted surfaces, sliding nav pill, pointer-parallax hero, 3D paper tilt, card spotlights, animated FAQ accordion, floating back-to-top (hides over the footer), H.x.H signature everywhere, scroll reveals, gradient accents, button shine, custom sunset scrollbar, 320px → 4K fit, notch-safe insets, keyboard-accessible tabs, toast notifications, `prefers-reduced-motion`, JSON-LD `ProfessionalService`, Open Graph/Twitter tags. |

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
2. Update the hard-coded fallbacks too (for no-JS visitors, search engines and link previews): replace every `hellotypesettex.studio@gmail.com` in the eight `.html` files (header/mobile menu, footer, FAQ card, submission tip, request note, JSON-LD `"email"`, `mailto:` links). `intake.js` also carries the same address as its no-toolkit fallback.

### 4.2 Training mode — everything is free (current state)
The studio is in **training mode** right now, so the site charges nothing: every service and all three plans are shown as **Free** — no charges, no subscriptions, no payment details — in exchange for honest feedback on the formatted document. This is applied consistently across the site:

- `free.html` — the three plan cards say **Free / document**, **Free / paper**, **Free / project** with **Free in training mode** badges, the pricing note, the promise band (*free now · paid plans announced first · training requests stay free*), the training-mode FAQ and CTA.
- `index.html` — hero lead + trust list, the dark free band and **free pass** card, the quick-questions FAQ preview, header/footer labels (**Free**, **Start free**), and the JSON-LD `priceRange` (“Free during training mode”).
- `services.html` — every service card has a **Free in training mode** badge and free-request CTAs.
- `work.html`, `process.html`, `submission.html`, `faq.html` — process steps, submission pipeline, delivery package, FAQ answers and CTA bands all describe training mode as free; no payment is requested anywhere.
- `request.html` + `intake.js` — plan choices carry **Free** badges, the sidebar shows `Research paper — Free`, the brief subject/body read “Free typesetting request … (training mode)”, and the step-3 consent checkbox asks the visitor to confirm training mode is free and feedback is requested.
- Meta descriptions, Open Graph / Twitter descriptions and every page's JSON-LD `description` + `priceRange`.

When you later leave training mode and introduce paid plans:
1. Replace the **Free** labels in the three plan cards on `free.html` (`plan__amt plan__amt--text` + `plan__per`, card badges and the pricing note) with prices or “Custom”, and update the plan CTAs (`request.html?service=…&plan=quick|research|thesis`).
2. Update the **plan radios and their `Free` badges** in `request.html` (Step 1), the sidebar summary, `PLAN_LABELS` + `— free (training mode)` / consent wording in `intake.js`, and the request note at the bottom of Step 4.
3. Update the promise band on `free.html`, the training-mode sections on `index.html`, the **Free in training mode** badges on `services.html` / `work.html` / `process.html` / `submission.html`, and the FAQ items on `faq.html` (and the FAQ snippets / quick links repeated on `index.html` and `free.html`).
4. Update the hero/CTA copy across all eight pages, the header/footer **Free** / **Start free** labels if needed, and every page's meta description, Open Graph description + `og:title`/`twitter:title` and JSON-LD `description` / `priceRange`.
5. Republish. Keep the promise shown in the promise band: nothing requested during training mode is ever charged later, and paid plans are announced clearly in advance.

### 4.3 Turnaround times, promises and claims
These are illustrative and should reflect what you can actually deliver:

- Process step chips on `process.html` / `index.html`: **“Takes ~5 minutes”**, **“Typical: 1–3 working days”**, **“1–2 revision rounds”**.
- Submission pipeline chips (`submission.html`): **Day 0**, **Day 0–1**, **1–3 working days**, **+1–2 rounds**, **ready to submit**.
- FAQ answers (`faq.html`): **24–48 hours** for short documents, **2–4 working days** for research papers, thesis/book timelines, revision policy, confidentiality/NDA, templates supported, “we don't write or edit your research content”, etc.
- Request builder / help cards (`request.html`): **“About 3 minutes”**, **“We reply with scope & timeline, usually within one working day”**, **“Free in training mode — no charges, no payment details”**.
- Hero and checklist claims: **“0 errors · 0 warnings”** sample chip, **“NDA on request”**, **“Source files included”**, 12-point checklist card, **“12 practical checks”**.
- Showcase example stats on `work.html`: **6 pages**, **128 pages**, **184 pages**, **2 pages** for the demo documents.

### 4.4 Sample documents (illustrative)
The hero paper, four showcase papers and all LaTeX snippets use fictional examples (author “Aarav Sharma”, titles such as “Adaptive Graph Learning…”, Northfield Institute of Technology, etc.). They are design mock-ups, not real client work. You can edit the snippets, file names, engines and page counts in the `projects` object in `script.js`. The rendered paper previews are static HTML inside `work.html` (search for `panel-journal`, `panel-thesis`, `panel-book`, `panel-cv`); the home page's work teaser cards are CSS-only mock-ups in `index.html`.

### 4.5 Domain, social preview and SEO
- The site is live on GitHub Pages at **`https://typesettex-studio.github.io/`**, and every page has its own canonical URL plus **absolute** `og:url`, `og:image` and `twitter:image` tags pointing at `https://typesettex-studio.github.io/…` (also `"url"` in each page's JSON-LD). The repo is a user/org Pages site, so the repo name (`typesettex-studio.github.io`) and the org name (`typesettex-studio`) must stay unchanged for this URL to keep working. Page URLs: `index.html` (also served at `/`), `services.html`, `work.html`, `process.html`, `submission.html`, `free.html`, `faq.html`, `request.html`.
- If you later connect a **custom domain** (e.g. `typesettex.studio`): add the domain in the repo's Settings → Pages → Custom domain (a `CNAME` file gets committed), point DNS at GitHub Pages, then replace `https://typesettex-studio.github.io` in all eight HTML files (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`) and in this README / `submission.js` summary footer with the new domain. Optionally add `"sameAs"` (LinkedIn, GitHub, Google Scholar…) to the JSON-LD block in `<head>`.
- The social card image `assets/og-card.png` (1200 × 630) was rendered from an HTML mock-up; it's a PNG you can use as-is, or replace it with a screenshot/design made in Canva or Figma. Keep the same 1200 × 630 size.
- Old single-page anchors still work: `index.html#quote` → `request.html`, `#pricing` → `free.html`, `#faq` → `faq.html` (handled at the top of `script.js`).

---

## 5. How to customise

### Colours, fonts and spacing
Open `styles.css`. The file has six layers (each later layer overrides the one before):

1. **Structure & layout rules** (lines 1–4483): grid, spacing, type scale, responsive breakpoints and reduced-motion handling.
2. **Luminous theme (v2)** (starts at the `LUMINOUS THEME (v2)` banner, line ~4486): the bright “sunlit editorial” colour system — ivory paper, coral → rose → violet gradients, gradients on accent words, gradient checklist & featured plan, light footer, etc.
3. **Liquid Glass theme (v3)** (starts at `LIQUID GLASS (v3)`, line ~5818): transparent frosted-glass surfaces, a fixed living aurora backdrop (`body::before`), the sliding nav pill, glass cards/FAQ/forms, owner signature styles (`H.x.H`) and the motion hooks. Sections become transparent here so the aurora shows through every glass surface.
4. **Finish & Fit (v3.1)** (starts at `FINISH & FIT (v3.1)`, line ~6777): custom scrollbar (sunset pill thumb on a clear track, with a thin themed fallback for Firefox), safe-area padding for notched / rounded phones, light `color-scheme` + autofill styling, 16px mobile form text (stops iOS zoom on focus), larger touch targets, a compact / two-column mobile menu on short and landscape screens, the hero visual fix on small laptops (981–1280px) and a slightly wider container on 1700px+ / 4K displays.
5. **Silk (v3.2)** (starts at `SILK (v3.2)`, line ~7197): performance + feel pass — removes every `backdrop-filter` (compensating with slightly richer semi-opaque glass gradients), drops the noise blend pass, freezes animated gradient positions, swaps the aurora's rotate/scale drift for a slow translate, moves the button shine sweep and status-dot pulse onto transform/opacity only, softens reveal timing, throttles the card spotlight to one write per animation frame, adds `touch-action: manipulation` + `overscroll-behavior: contain`, locks text selection everywhere except the copy-worthy content (LaTeX code, request brief preview, email addresses, form fields), turns the phone tabs into a 2 × 2 grid, tightens phone spacing and adds `-webkit-tap-highlight-color` cleanup.
6. **Atelier (v3.4)** (starts at `ATELIER (v3.4)`, line ~7654, six parts): multi-page redesign layer — foundation tokens (`--h-*`), header fit rules for 941–1240px, nav-indicator transition control (`.nav.is-ready`), page hero with gradient glyph and chips, breadcrumbs, dark on-light helpers, CTA bands; home-hub sections (service preview, dark work teaser with CSS-only mini documents, process preview, free band/free pass, start cards, quick questions); services detail cards, work-page showcase head, explain cards; free-page fact cards / promise band / training steps; submission readiness checker (checkboxes, progress bar, conic-gradient score ring driven by `@property --p`); request wizard (stepper, choice cards, chips, dark brief preview, live summary sidebar); and the responsive layer for all of the above (≤1100, ≤980, ≤940, ≤760, ≤680, ≤600, ≤480, ≤390px) plus reduced-motion overrides.

The palette variables live at the top of the v2 block:

```css
--ink: #231a35;          /* deep plum — headings & primary text (no dark backgrounds) */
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

The v3.4 Atelier block adds its own tokens (indigo night surfaces, hairlines, soft shadows and the shared easing curve):

```css
--h-ink-soft: #463c59;      /* secondary text on glass */
--h-ink-mute: #7d738d;      /* meta / helper text */
--h-night: #17111f;         /* dark bands: promise, teaser, CTA, brief */
--h-hairline: rgba(35, 26, 53, 0.09);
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

Only the LaTeX code window (`.code-window`) stays dark as a deliberate contrast moment. Every section background is transparent over the fixed aurora; cards, nav, tabs, FAQ, form, footer, chips and toast keep the frosted-glass look with layered white gradients, hairline borders and inset highlights. The original `--glass-blur` token is still defined in the v3 block, but the Silk (v3.2) layer sets `backdrop-filter: none` on every surface — live background blur is what made scrolling feel heavy — so the glass now costs nothing extra per frame. Where a browser lacks `backdrop-filter`, the `@supports not` fallback still supplies near-opaque surfaces.

Animations & interactions:
- **CSS keyframes:** `auroraOne` / `auroraTwo` (drifting hero blobs), `auroraSoft` (slow translate-only drift of the full-page aurora), `orbitSpin` (dashed orbit), `cardFloat` (floating hero paper), `twinkle` (sparkles), `floatY` (chips), `marquee` (template strip), `panelIn` (tab panel swap), `dotPing` (composited status-dot pulse) and `drawUnderline` (hand-drawn line under “publish-ready.” and the signature swash). Everything that loops is transform/opacity only, so it runs on the compositor. The old `gradientFlow`, `gradientDrift`, `ambientDrift` and `pulseDot` keyframes still exist in earlier layers but are switched off in Silk (gradient words and the sunset panels use rich static blends instead).
- **Scroll reveals:** opacity + rise (`translate`) on a calm ease-out curve, triggered by `IntersectionObserver`, with halved stagger delays so content settles quickly.
- **Pointer effects (fine pointers only):** hero glows parallax, paper stack tilts in 3D (`--rx` / `--ry`), floating chips drift, and service / plan / svc / explain / fact cards get a light spotlight (`--mx` / `--my`) that follows the cursor, throttled to one style write per animation frame.
- **Components:** sliding gradient nav pill (page-active from markup, hover & keyboard-focus preview, returns to the active page once when the pointer leaves the nav — see `script.js`), height-animated FAQ accordion + hash deep links, request wizard (stepper, validation, autosave, live summary, brief preview), submission readiness ring/bar, floating back-to-top button with hide-on-footer, logo wiggle on hover, custom sunset scrollbar, mobile menu (one-frame delayed focus move so the menu can receive focus while fading in).
- **Text selection:** `html, body { user-select: none }` makes the site behave like a native app — headings, paragraphs, buttons, cards and menu items don’t highlight when tapped or dragged. Selection is switched back on only for `.code-window__pre` (the LaTeX source, with its own coral selection tint), `.brief-preview` (the generated request brief), `.js-email-text` (email addresses) and `input` / `textarea` / `select` / `[contenteditable]`. Copy buttons keep working as before.
- **Devices & browsers:** content fits every screen from 320px phones to 2560px+ desktops, in portrait and landscape (fit audit on all eight pages at 320, 340, 360, 375, 390, 414, 430, 480, 540, 600, 667×375, 720, 760, 820, 900, 941, 960, 1000, 1024, 1090, 1100, 1180, 1280, 1366, 1440, 1920 and 2560px). Safe-area insets (`env()`) keep the header, mobile menu, to-top button, toast and footer clear of notches and home indicators. Touch screens get 40px tap targets, no sticky hover lifts, 16px form fields (no iOS auto-zoom), a compact menu on short screens and a two-column menu in landscape. Phones (≤600px) see all four showcase tabs at once as a 2 × 2 grid, a 2 × 2 wizard stepper, single-column cards and a compact 42px back-to-top button (≤390px). `color-scheme: light` keeps native pickers, dropdowns and autofill consistent even when the device is in dark mode.
- **Reduced motion:** `prefers-reduced-motion: reduce` turns off reveals, pointer tilt/parallax/spotlight JS, aurora drift, FAQ height animation, wizard/checklist bar + ring transitions and looping CSS motion; the nav pill cross-fades via opacity only; glass surfaces and all content stay readable.

If you change fonts, update the Google Fonts `<link>` in **every HTML page** as well. To run fully offline (e.g., in a demo with no internet), download the font files and self-host them with `@font-face` rules instead of the Google Fonts link.

### Services
Service cards live in `services.html` (the home page keeps a preview grid in `index.html`). Each CTA links to the request builder with the service pre-selected via query string, for example:

```html
<a class="btn btn--primary btn--small" href="request.html?service=Research+paper">Start free</a>
```

The `service` value **must match** one of the service radio values in `request.html` (matching is case-insensitive and fuzzy, so `research` or `Thesis / dissertation` both work):

`Research paper`, `Thesis / dissertation`, `Conference paper`, `Book / report`, `CV / cover letter`, `Word/PDF to LaTeX conversion`, `Other / not sure yet`.

If you add a new service, add a matching radio choice in Step 1 of `request.html` (and the services list in every page footer) before linking to it.

### Plan buttons
Each plan CTA on `free.html` (and the home preview) links to the request builder with the service and plan pre-selected:

```html
<a … href="request.html?service=Research+paper&amp;plan=research">
```

The plan keys are `quick` (Quick typeset), `research` (Research paper) and `thesis` (Thesis & long-form); see `PLAN_LABELS` in `intake.js` and the Step 1 plan radios in `request.html`.

### FAQ
Edit/add/remove `<details class="faq-item">` blocks in `faq.html` (ids: `free`, `getting-started`, `files-scope`, `templates`, `conversion`, `scope`, `timing`, `revisions`, `confidential`). Home and free-page quick links point to `faq.html#free`, `faq.html#files-scope`, `faq.html#getting-started`, etc. — if you rename an id, update those links too. No JavaScript changes are needed for the accordion; with JS on the open/close height animates, and without JS (or with reduced motion) the native `<details>` toggle takes over.

### Owner name & signature (HAPPYLYZER.x.HACKSUN / H.x.H)
The site is signed by **HAPPYLYZER.x.HACKSUN**, short **H.x.H**. To change or localise it, search for `HAPPYLYZER` / `H.x.H` in:
- every `.html` page — `meta name="author"`, JSON-LD `founder` / `creator`, mobile menu credit (`.mobile-nav__credit`) and footer signature card (`.signature`), plus the footer credit line; on `index.html` also the hero scribble (`.hero__sign`).
- `assets/og-card.png` — social card (also shows the signature; regenerate or edit the image if you change the name).
- The signature font is `Mrs Saint Delafield` (Google Fonts); the cursive “typeset with love” note uses `Caveat`.

### Phone / WhatsApp
There is currently **no phone number or WhatsApp button** (I didn't want to invent one). If you want WhatsApp, add a link to `https://wa.me/91XXXXXXXXXX` in the hero actions, the request help card and the footer, and update the copy accordingly.

---

## 6. Making the request form send real emails

Right now the request builder (`request.html` + `intake.js`) is **100% static and privacy-friendly**:

- **Send free request** (Step 4) re-validates all four steps, updates the brief preview and sets `window.location.href` to a `mailto:` URL addressed to `STUDIO_EMAIL` with the subject and plain-text brief pre-filled — the visitor's own mail app opens and they press Send. If no mail app is configured, nothing is sent; that's why **Copy brief** exists (it copies “To / Subject / body” to the clipboard and tells the visitor to paste it into an email).
- Drafts live only in this browser (`localStorage` key `typesettex.request.v1`); **Start over** clears the draft. Nothing is transmitted to any server.
- Without JavaScript, the `<form action="mailto:…" method="post" enctype="text/plain">` posts the four fieldsets as a plain email (all four steps stay visible and the stepper/next buttons hide).

If you want submissions to arrive without the visitor opening their email app, connect a form service. The easiest options (all have free tiers):

1. **Formspree / Getform / Basin / Web3Forms** — create a form endpoint, then in `request.html` change the `<form id="requestForm">` tag to your endpoint (`action="https://…" method="POST"`) or, in `intake.js`, replace the `window.location.href = mailto;` line in the `form.addEventListener('submit', …)` handler with a `fetch('https://…', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })` call and show a success state. All fields already have `name` attributes.
2. **Netlify Forms** (if hosting on Netlify) — add `name="request" method="POST" data-netlify="true"` to `<form id="requestForm">`, include a hidden `<input type="hidden" name="form-name" value="request">`, and remove the `event.preventDefault()` submit handler so the browser posts normally.
3. **Your own endpoint** — any serverless function or PHP script that accepts a POST and emails you.

Whichever you choose, add a spam honeypot field and test it before launch. Keep the **Copy brief** button as a fallback.

> The submission checklist (`submission.html` + `submission.js`) never sends anything anywhere — it only saves ticked boxes in this browser (`typesettex.submission.v1`) so a visitor can return to it.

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
- **Any shared hosting / cPanel** — upload the eight `.html` files, `styles.css`, `script.js`, `intake.js`, `submission.js` and `assets/` into `public_html`.

After publishing: open the live URL on a real phone, click every nav link, try the request builder from a service/plan CTA, tick a few submission checks and reload, and run the home page URL through Google's Rich Results Test (for the JSON-LD) and a social preview debugger (LinkedIn Post Inspector / Facebook Sharing Debugger / opengraph.xyz) to confirm the preview image loads.

---

## 8. Notes for developers

- **No JavaScript?** All eight pages, their content, the layout and the FAQ accordion stay visible and usable (native `<details>` toggle), every link still works, the showcase shows the first (Journal) panel, and the H.x.H signature swash shows fully drawn. On `request.html` all four wizard steps stay visible, the clickable stepper and the next/back buttons hide, and the form still posts via `mailto:`. On `submission.html` the 12 checkboxes remain tickable but the score ring, saved progress and copy/reset buttons are inactive. The showcase tabs/code copy, mobile menu toggle, copy buttons, checklist and wizard enhancements need JavaScript. Reveal animations are opt-in via the `js` class on `<html>` (added by an inline script in `<head>`), so nothing stays hidden if JS fails or is disabled.
- **Accessibility:** skip link, landmarks (`header`, `main`, `footer`, `nav`), labelled form fields, `aria-selected` / `role="tab"` on showcase tabs, `aria-expanded` on the menu toggle, `aria-current="page"` on the active nav link, `role="status"` / `aria-live="polite"` on the toast, wizard status and checklist status (the live summary is intentionally not a live region, so screen readers aren't flooded while typing), visible `:focus-visible` rings, `prefers-reduced-motion` media query, decorative SVGs marked `aria-hidden`. Wizard steps use `aria-current="step"` on the stepper and `aria-invalid` + `aria-describedby` on fields that fail validation; the readiness ring exposes its value via `aria-valuenow` on `role="progressbar"`.
- **Clipboard:** uses the async Clipboard API on `https://` or `localhost`, with a `execCommand('copy')` fallback for `file://` and older browsers.
- **Fonts:** the Google Fonts URL loads Instrument Serif (display), Manrope (UI), JetBrains Mono (code/labels), STIX Two Text (paper previews), Caveat (handwritten note in the hero) and Mrs Saint Delafield (H.x.H signature).
- **Scrollbar:** in Chromium, Edge and Safari the page scrollbar is a rounded coral → rose → violet pill on a clear 12px track (`::-webkit-scrollbar` rules in the Finish & Fit layer); Firefox falls back to `scrollbar-width: thin; scrollbar-color`. On iOS/Android the native overlay scrollbar is used (nothing to style there) and the dark code window gets its own subtle light thumb.
- **Text selection:** global `user-select: none` lives in the Silk (v3.2) layer, with `user-select: text` re-enabled only for `.code-window__pre`, `.brief-preview`, `.js-email-text`, and form controls. Native inputs still select/edit normally; the JS clipboard fallback uses a temporary off-screen `<textarea>`, so it is unaffected.
- **Clipboard:** uses the async Clipboard API on `https://` or `localhost`, with a `execCommand('copy')` fallback for `file://` and older browsers.
- **Local data keys:** `typesettex.request.v1` (request-builder draft) and `typesettex.submission.v1` (ticked readiness items). Both are read/written in `try/catch`, so private mode or blocked storage degrades to "saves for this visit only". Query-prefilled wizard links (`request.html?service=…&plan=…&step=…`) are consumed once and stripped with `history.replaceState`, so a reload keeps the visitor's edited draft instead of re-applying the link. **Start over** on the wizard clears the draft without re-saving an empty one.
- **Testing done:** Chrome headless at 320–2560 px widths plus landscape phones and touch emulation (no horizontal overflow, no clipped text, no console errors, mobile menu fits without scrolling at every phone size), tab switching/keyboard navigation across all four showcase tabs, copy-code, service & plan pre-fill, form validation, copy-brief, mobile menu (open / Escape / link click), FAQ animated open/close, nav sliding pill, pointer tilt/spotlight, back-to-top, anchor offsets, scroll reveals, `file://` mode, no-JS mode and reduced-motion mode — all re-checked after the v3.2 Silk pass (email set to `hellotypesettex.studio@gmail.com`). The Silk checks additionally confirm: zero `backdrop-filter` / blend-mode surfaces, no looping `background-position` animations, computed `user-select: none` on headings/paragraphs/buttons and `text` on code, brief preview, email text and inputs, triple-click copy of every email address, drag/double-click selection in the code window, and the 2 × 2 phone tab layout at 320px. The v3.3 training-mode content update (all plans free, updated CTAs/hero/process/quote/request form/JSON-LD) was re-tested across desktop and phone widths with zero overflow and zero console errors.
- **v3.4 Atelier QA (multi-page):** all eight pages were checked with the sitegen `validate.js` (internal links, `#hash` targets, duplicate ids, missing assets, UTF-8, CSS brace balance: 386 links, 0 issues) and `audit-classes.js` (every class used in HTML exists in `styles.css`), plus a Playwright pass on 27 widths from 320 to 2560px per page (0 overflow, 0 header/nav collisions), console/network checks on every page (0 failed requests, 0 console errors), and interaction tests: nav indicator hidden on Home/Request, active + hover/focus preview + return-to-active on inner pages, `pointerleave` resets, reduced-motion cross-fade, mobile menu focus/escape/scroll-lock, legacy hash redirects (`#quote` → `request.html`, `#pricing` → `free.html`, `#faq` → `faq.html`), showcase deep links (`work.html#thesis` …) and arrow-key tabs, FAQ deep links, full wizard flow (validation, step navigation, draft autosave/restore, query prefill being stripped from the URL, Start over clearing the draft, brief copy, mailto link), readiness checklist (count, tiers, ring, bar, persistence, reset, copy summary), key pages in no-JS mode, and reduced-motion mode.

---

## 9. Quick launch checklist

- [x] ~~Replace `hello@typesettex.studio`~~ — set to `hellotypesettex.studio@gmail.com` in `script.js` (`STUDIO_EMAIL`) and `index.html` (9 occurrences, including JSON-LD).
- [x] ~~Review prices, plan features and `data-plan` strings in `#pricing`.~~ — all three plans are now **Free in training mode** (no prices; feedback requested in return), with matching CTAs, FAQ, quote section, meta tags and JSON-LD. When paid plans open later, follow §4.2.
- [ ] Review turnaround times and FAQ claims.
- [ ] Add phone/WhatsApp if you want it.
- [ ] Confirm the owner name & signature (`HAPPYLYZER.x.HACKSUN` / `H.x.H`) in `index.html`, JSON-LD and `assets/og-card.png`.
- [x] Deploy on GitHub Pages at `https://typesettex-studio.github.io/` with absolute canonical / Open Graph / Twitter image URLs and JSON-LD `url`.
- [ ] (Optional) Connect a custom domain or add `sameAs` social profile links to the JSON-LD.
- [ ] Test the request form on the live site (and connect a form backend if you don't want to rely on `mailto:`).
