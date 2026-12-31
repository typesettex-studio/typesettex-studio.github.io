# TypeSetTeX Studio — business website

**Live site:** [https://typesettex-studio.github.io/](https://typesettex-studio.github.io/) (GitHub Pages, source repo: `typesettex-studio/typesettex-studio.github.io`)

A complete, responsive one-page website for **TypeSetTeX Studio**, a LaTeX typesetting and academic formatting studio (research papers, theses, conference papers, books, reports, academic CVs, Word/PDF → LaTeX conversion).

It is a **static site**: plain HTML, CSS and JavaScript with no build step, no framework and no dependencies to install. Fonts are loaded from Google Fonts; everything else is local.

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
├── index.html            All page content: hero, services, showcase, included, process, pricing (free), FAQ, request form, footer
├── styles.css            Complete design system + responsive styles + reduced-motion support
├── script.js             All interactivity (edit STUDIO_EMAIL and the LaTeX examples here)
├── README.md             This file
└── assets/
    ├── logo-mark.svg     Orange rounded tile mark used in the header, menu and footer
    ├── favicon.svg       Browser tab icon
    └── og-card.png       1200 × 630 social sharing / link-preview card
```

External requests: only Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`). No analytics, no trackers, no cookies.

---

## 3. What's on the page

| Section | What it does |
|---|---|
| Sticky header | Logo, glass section nav with a **sliding gradient pill** that follows the active section (and glides to whichever link you hover or focus), six links (**Services, Work, Included, Process, Free, FAQ**), **Start free** button, scroll-progress bar. The pill locks to the clicked destination while smooth-scrolling, then hands over to the scroll-spy on arrival; the active link also gets `aria-current="location"`. Collapses to a full-screen frosted-glass menu on mobile with seven numbered links (01–07) and the owner credit. |
| Hero (`#top`) | Headline, intro, two CTAs, trust points, frosted paper mock-up with glass chips that tilt in 3D and parallax with the pointer, a handwritten “typeset with love ♥ **H.x.H**” note, and an animated template marquee (IEEEtran, Elsevier, Springer, ACM, Taylor & Francis, Wiley, MDPI, APA 7, Chicago…). |
| Services (`#services`) | Six frosted glass cards with a light spotlight that follows the cursor: research papers, theses, conference papers, books/reports, academic CVs & cover letters, Word/PDF → LaTeX & equations. Each **Start free** CTA jumps to the request form and pre-selects that service. |
| Showcase (`#work`) | Interactive glass tabs (Journal paper / Thesis / Book / Academic CV). Each tab swaps highlighted LaTeX source, file name, engine, page count and a rendered paper preview on a frosted stage. Includes a **Copy** button with a working fallback for non-secure contexts. |
| Included (`#included`) | “Every delivery, complete.” — a mock delivery folder (`manuscript.pdf`, `manuscript.tex`, `references.bib`, `figures/`, `README.txt`) plus three promise cards (template-match, privacy/NDA, 1–2 revision rounds) and a four-stat strip (**100% free**, **0 charges/payment details**, **12-point check**, **1–2 revision rounds**). Glass cards are blur-free and transparent-section, matching the aurora. |
| Process (`#process`) | Four steps with glass time chips + a sticky sunset-gradient card with the 12-point “publish-ready” checklist. |
| Pricing / free (`#pricing`) | Three plans (Quick typeset, Research paper, Thesis & long-form) — all **Free in training mode** (no charges, no subscriptions, no payment details; honest feedback requested in return) — two frosted glass cards with pointer spotlight, one frosted sunset-gradient featured card. Plan buttons pre-fill the request form and add the chosen plan to the brief. |
| FAQ (`#faq`) | Twelve native `<details>` accordion items (each its own glass card); the first one, open by default, explains the free training mode. The three newest cover sharing large files/theses, journal revisions & resubmissions, and file ownership after delivery. A copy-email button sits beside the email card. With JavaScript on, open/close animates smoothly via height; with JavaScript off, the browser's native accordion still works. The matching `FAQPage` JSON-LD in `<head>` (`#faqSchema`) lists all twelve Q&As. |
| Quote / contact (`#quote`) | Frosted glass free-request form over a refracted gradient halo, with three assurance chips (reply in 1 working day · free in training mode · NDA on request). Validates input, builds a free typesetting request brief, opens the visitor's email app (`mailto:`) or copies the brief to the clipboard. Service/plan links pre-fill the form with a short flash highlight. The form **autosaves a draft in this browser** (`localStorage` key `typesettex-brief-v1`) and restores it on the next visit, showing “Draft saved / restored” status; clearing the fields or sending a valid request removes it. Also has copy-email buttons. |
| Footer | Glass footer with brand, section links (including What's included), service links, format chips, email + copy button, a signed **H.x.H — HAPPYLYZER.x.HACKSUN** signature card, owner credit, dynamic year and back-to-top link. On phones (≤940px) a sticky **Start free** bar appears after the hero and steps aside when the request form is in view or the menu is open. |
| Extras | **“Aurora Polish” (v3.3+)**: the Included section, three extra FAQs + `FAQPage` JSON-LD, copy-email buttons in FAQ and footer, form draft autosave/restore + pre-fill flash, assurance chips, mobile sticky CTA, `aria-current` on nav links, and the nav-lock arrival fix. **“Training mode” (v3.3)**: all prices and payment wording removed — every service and plan is shown as **Free in training mode** (no charges, no subscriptions, no payment details; honest feedback requested in return), with CTAs, process, FAQ, request form, meta/OG tags and JSON-LD `priceRange` updated to match. **“Silk” (v3.2) polish**: blur-free frosted glass tuned for 60fps scrolling, static sunset gradients instead of repainting animations, composited-only motion with iOS-like easing, native-app text selection (only the LaTeX source, email addresses and form fields can be selected/copied — everything else is locked like an app), 2 × 2 showcase tabs on phones, tighter small-phone spacing and a smaller back-to-top button. **“Liquid Glass” (v3) theme**: fixed living aurora backdrop, transparent frosted-glass sections/cards/nav/form/footer, sliding nav pill, pointer-parallax hero glows, 3D tilt on the paper stack, spotlights on cards, animated FAQ accordion, floating glass back-to-top button (hides over the footer), owner signature **HAPPYLYZER.x.HACKSUN / H.x.H** in the hero, mobile menu, footer, page metadata and social card, blur-rise scroll reveals, drifting aurora blobs, drawn headline underline, gradient text accents, button shine sweep, hover lifts, custom sunset scrollbar, fits every screen from 320px phones to 4K in portrait & landscape, notch-safe insets, touch-friendly tap targets and a compact / two-column mobile menu on short screens, skip-to-content link, keyboard-accessible tabs (arrow keys, Home/End), toast notifications, `prefers-reduced-motion` support, JSON-LD `ProfessionalService` schema with founder, Open Graph/Twitter meta tags. |

---

## 4. ⚠️ Replace before going live (placeholders)

Everything below is a **placeholder** written to make the site look complete. Check each one and replace it with your real details before launch.

### 4.1 Email address
The studio email is already set to **`hellotypesettex.studio@gmail.com`** everywhere (JSON-LD `email`, mobile menu, FAQ contact card + copy button, quote section, footer + copy button, `mailto:` links and `script.js`).

To change it later:
1. Open `script.js` and change line ~12 (and the fallbacks in `index.html` so the no-JS address matches):
   ```js
   const STUDIO_EMAIL = 'hellotypesettex.studio@gmail.com';
   ```
   All email links, visible addresses, the copy-email buttons and the form submission update automatically from this constant (when JS is enabled).
2. Update the hard-coded fallbacks too (for no-JS visitors, search engines and link previews): replace every `hellotypesettex.studio@gmail.com` in `index.html` (search for it — it appears in the mobile menu, FAQ contact card, quote section, footer, `mailto:` links and the JSON-LD `"email"` field).

### 4.2 Training mode — everything is free (current state)
The studio is in **training mode** right now, so the site charges nothing: every service and all three plans are shown as **Free** — no charges, no subscriptions, no payment details — in exchange for honest feedback on the formatted document. This is applied consistently across the site:

- `index.html` → `#pricing`: the three plan cards say **Free / document**, **Free / paper** and **Free / project**, with badge “Start here”, the pricing note, and the new FAQ item **“Is everything really free?”** (open by default). The hero lead + trust list, process steps, `#quote` section, and header/footer nav labels (**Free**, **Start free**) match.
- Meta description, Open Graph / Twitter descriptions, and JSON-LD `description` + `priceRange` (“Free during training mode”).
- `script.js`: the request brief subject/body (“Free typesetting request…”) and the form validation message.

When you later leave training mode and introduce paid plans:
1. Replace the **Free** labels in the three plan cards (`plan__amt plan__amt--text` + `plan__per`) with prices or “Custom”, and update the three `data-plan="… free (training mode)"` attributes plus the pricing heading/intro/note.
2. Update the FAQ answer **“Is everything really free?”**, the hero/process/quote copy that mentions free training mode, and the header/footer CTA labels if needed.
3. Update the meta/OG descriptions and JSON-LD `description` / `priceRange`.
4. Update the request-brief wording in `script.js` (`buildBrief()`).

### 4.3 Turnaround times, promises and claims
These are illustrative and should reflect what you can actually deliver:

- Process step chips: **“Takes ~5 minutes”**, **“Typical: 1–3 working days”**, **“1–2 revision rounds”** (`#process`).
- FAQ answers: **24–48 hours** for short documents, **2–4 working days** for research papers, thesis/book timelines, revision policy, confidentiality/NDA, templates supported, “we don't write or edit your research content”, cloud links for large drafts, revision/resubmission scope (formatting the manuscript and files; response letters are outside typesetting), file ownership, “no watermarks and no lock-in”, and deletion on request (`#faq`).
- Included section (`#included`): the mock delivery folder contents (**manuscript.pdf, manuscript.tex, references.bib, figures/, README.txt**), the “followed to the letter” template promise, “Private by default” (NDA, delete after delivery, never shared), “Revisions until it's right” (**1–2 revision rounds**), and the stats strip (**100% free, 0 charges or payment details, 12 points checked, 1–2 revision rounds**). Make sure each promise matches what you actually offer.
- Quote section: **“usually within one working day”** reply time, **“Reply in 1 working day”**, **“Free in training mode”**, **“NDA on request”** assurance chips, **“Free in training mode. No payment, no subscription.”**, and the three-step summary (send brief → confirm plan → review & receive + feedback).
- Hero and checklist claims: **“0 errors · 0 warnings”** sample chip, **“NDA on request”**, **“Source files included”**, 12-point checklist card.
- Showcase example stats: **6 pages**, **128 pages**, **184 pages**, **2 pages** for the demo documents.

### 4.4 Sample documents (illustrative)
The hero paper, four showcase papers and all LaTeX snippets use fictional examples (author “Aarav Sharma”, titles such as “Adaptive Graph Learning…”, Northfield Institute of Technology, etc.). They are design mock-ups, not real client work. You can edit the snippets, file names, engines and page counts in the `projects` object near the top of the showcase code in `script.js`. The rendered paper previews are static HTML inside `index.html` (search for `panel-journal`, `panel-thesis`, `panel-book`, `panel-cv`).

### 4.5 Domain, social preview and SEO
- The site is live on GitHub Pages at **`https://typesettex-studio.github.io/`**, and the page already has a canonical URL plus **absolute** `og:url`, `og:image` and `twitter:image` tags pointing at `https://typesettex-studio.github.io/…` (also added `"url"` in the JSON-LD). The site is a project-free user/org Pages site, so the repo name (`typesettex-studio.github.io`) and the org name (`typesettex-studio`) must stay unchanged for this URL to keep working.
- If you later connect a **custom domain** (e.g. `typesettex.studio`): add the domain in the repo's Settings → Pages → Custom domain (a `CNAME` file gets committed), point DNS at GitHub Pages, then replace `https://typesettex-studio.github.io` in `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`) and in this README with the new domain. Optionally add `"sameAs"` (LinkedIn, GitHub, Google Scholar…) to the JSON-LD block in `<head>`.
- The social card image `assets/og-card.png` (1200 × 630) was rendered from an HTML mock-up; it's a PNG you can use as-is, or replace it with a screenshot/design made in Canva or Figma. Keep the same 1200 × 630 size.

---

## 5. How to customise

### Colours, fonts and spacing
Open `styles.css`. The file has six layers (each later layer overrides the one before):

1. **Structure & layout rules** (lines 1–4483): grid, spacing, type scale, responsive breakpoints and reduced-motion handling.
2. **Luminous theme (v2)** (starts at the `LUMINOUS THEME (v2)` banner, line ~4486): the bright “sunlit editorial” colour system — ivory paper, coral → rose → violet gradients, gradients on accent words, gradient checklist & featured plan, light footer, etc.
3. **Liquid Glass theme (v3)** (starts at `LIQUID GLASS (v3)`, line ~5818): transparent frosted-glass surfaces, a fixed living aurora backdrop (`body::before`), the sliding nav pill, glass cards/FAQ/forms, owner signature styles (`H.x.H`) and the motion hooks. Sections become transparent here so the aurora shows through every glass surface.
4. **Finish & Fit (v3.1)** (starts at `FINISH & FIT (v3.1)`, line ~6777): custom scrollbar (sunset pill thumb on a clear track, with a thin themed fallback for Firefox), safe-area padding for notched / rounded phones, light `color-scheme` + autofill styling, 16px mobile form text (stops iOS zoom on focus), larger touch targets, a compact / two-column mobile menu on short and landscape screens, the hero visual fix on small laptops (981–1280px) and a slightly wider container on 1700px+ / 4K displays.
5. **Silk (v3.2)** (starts at `SILK (v3.2)`, line ~7197): performance + feel pass — removes every `backdrop-filter` (compensating with slightly richer semi-opaque glass gradients), drops the noise blend pass, freezes animated gradient positions, swaps the aurora's rotate/scale drift for a slow translate, moves the button shine sweep and status-dot pulse onto transform/opacity only, softens reveal timing, throttles the card spotlight to one write per animation frame, adds `touch-action: manipulation` + `overscroll-behavior: contain`, locks text selection everywhere except the copy-worthy content (LaTeX code, email addresses, form fields), turns the phone tabs into a 2 × 2 grid, tightens phone spacing and adds `-webkit-tap-highlight-color` cleanup.
6. **Aurora Polish (v3.3+)** (starts at `AURORA POLISH (v3.3+)`, line ~7653, appended at the very end): styles for the new `#included` section (`.included`, `.pkg`, `.included-card`, `.included__stats`), FAQ/footer copy-email buttons, quote-form assurance chips and draft status, pre-fill flash keyframes, the mobile sticky CTA (`.mobile-cta`), a 941–1120px header fit tweak for the six-link nav, and their responsive/reduced-motion rules. All new glass surfaces are blur-free (`backdrop-filter` is never added), so the Silk performance rules still hold. The original v3.3 layout is unchanged above this layer.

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
- **Pointer effects (fine pointers only):** hero glows parallax, paper stack tilts in 3D (`--rx` / `--ry`), floating chips drift, and service/pricing cards get a light spotlight (`--mx` / `--my`) that follows the cursor, throttled to one style write per animation frame.
- **Components:** sliding gradient nav pill (follows active section, hover & keyboard focus), height-animated FAQ accordion, floating back-to-top button with hide-on-footer, logo wiggle on hover, custom sunset scrollbar.
- **Text selection:** `html, body { user-select: none }` makes the site behave like a native app — headings, paragraphs, buttons, cards and menu items don’t highlight when tapped or dragged. Selection is switched back on only for `.code-window__pre` (the LaTeX source, with its own coral selection tint), `.js-email-text` (email addresses) and `input` / `textarea` / `select` / `[contenteditable]`. Copy buttons keep working as before.
- **Devices & browsers:** content fits every screen from 320px phones to 2560px+ desktops, in portrait and landscape (tested on 320, 360, 375, 390, 414, 430, 480, 600, 768, 820, 1024, 1180, 1280, 1366, 1440, 1920 and 2560px wide viewports, plus 667×375 / 844×390 / 932×430 landscape phones). Safe-area insets (`env()`) keep the header, mobile menu, to-top button, toast and footer clear of notches and home indicators. Touch screens get 40px tap targets, no sticky hover lifts, 16px form fields (no iOS auto-zoom), a compact menu on short screens and a two-column menu in landscape. Phones (≤600px) see all four showcase tabs at once as a 2 × 2 grid, calmer section spacing and a compact 42px back-to-top button (≤390px). `color-scheme: light` keeps native pickers, dropdowns and autofill consistent even when the device is in dark mode.
- **Reduced motion:** `prefers-reduced-motion: reduce` turns off reveals, pointer tilt/parallax/spotlight JS, aurora drift, FAQ height animation and looping CSS motion, while keeping glass surfaces and all content readable.

If you change fonts, update the Google Fonts `<link>` in `index.html` as well. To run fully offline (e.g., in a demo with no internet), download the font files and self-host them with `@font-face` rules instead of the Google Fonts link.

### Services
Service cards live in `index.html` under `<section … id="services">`. Each CTA looks like:

```html
<a class="service-card__link" href="#quote" data-service="Research paper">
```

The `data-service` value **must exactly match** one of the `<option>` values in the form's `#service` select:

`Research paper`, `Thesis / dissertation`, `Conference paper`, `Book / report`, `CV / cover letter`, `Word/PDF to LaTeX conversion`, `Other / not sure yet`.

If you add a new service, add a matching `<option>` first, then use the same text in `data-service`.

### Pricing buttons
Each plan CTA has `data-service` (which service to pre-select) and `data-plan` (the text shown in the chip on the form and included in the brief):

```html
<a … href="#quote" data-service="Research paper" data-plan="Research paper — free (training mode)">
```

### FAQ
Edit/add/remove `<details class="faq-item">` blocks in `#faq`. No JavaScript changes needed for the accordion — with JS enabled the open/close height is animated, and without JS (or with reduced motion) the native `<details>` toggle takes over.

**Keep the FAQ schema in sync:** the `<script type="application/ld+json" id="faqSchema">` block in `<head>` is a `FAQPage` copy of the twelve visible Q&As (generated from the same text). If you edit a question or answer, either update the matching `name` / `acceptedAnswer.text` there too, or delete the `#faqSchema` block until you regenerate it. Google's FAQ rich results require the structured data to match the visible content.

### Section numbers
Kickers are numbered in page order: Services 01, Work 02, Included 03, Process 04, Training mode/Free 05, FAQ 06, Start a project/Quote 07. Mobile menu links are numbered 01–07 (Services, Work, Included, Process, Free, FAQ, Start free). If you add or remove a section, update the `<span>` numbers in the kickers and the mobile menu as well as the nav links and `navSections` array in `script.js`.

### Form draft autosave
The request form saves its fields (plus the selected plan) to `localStorage` under the key `typesettex-brief-v1` a moment after the visitor types, and restores them on the next visit. It is stored only on the visitor's device and is cleared when they clear the form or send a valid request. To change the key or disable the feature, edit `DRAFT_KEY` and the draft helpers in `script.js` (§ “Free request form: prefill, draft autosave & restore”). To reset a saved draft in a browser during testing, run `localStorage.removeItem('typesettex-brief-v1')` in the console.

### Owner name & signature (HAPPYLYZER.x.HACKSUN / H.x.H)
The site is signed by **HAPPYLYZER.x.HACKSUN**, short **H.x.H**. To change or localise it, search for `HAPPYLYZER` / `H.x.H` in:
- `index.html` — `meta name="author"`, JSON-LD `founder` / `creator`, hero scribble (`.hero__sign`), mobile menu credit (`.mobile-nav__credit`), footer signature card (`.signature`), footer credit line.
- `assets/og-card.png` — social card (also shows the signature; regenerate or edit the image if you change the name).
- The signature font is `Mrs Saint Delafield` (Google Fonts, loaded in `index.html`); the cursive “typeset with love” note uses `Caveat`.

### Phone / WhatsApp
There is currently **no phone number or WhatsApp button** (I didn't want to invent one). If you want WhatsApp, add a link to `https://wa.me/91XXXXXXXXXX` in the hero actions / quote section / footer and update the copy accordingly.

---

## 6. Making the request form send real emails

Right now the form is **100% static and privacy-friendly**:

- **Send free request** validates the fields, builds a formatted brief and opens the visitor's default email app with the recipient, subject and body pre-filled. The visitor must press Send in their own mail app. If they don't have one configured, nothing is sent — that's why the **Copy brief instead** button exists (it copies “To / Subject / body” to the clipboard and tells them to paste it into an email).
- No data is transmitted to any server by this website. While the visitor types, the form keeps a draft in their own browser's `localStorage` (`typesettex-brief-v1`) so a refresh or accidental close doesn't lose the brief; it is cleared after a valid submit and never leaves the device. If you switch to a form backend below, keep or remove the `clearDraft()` call in the submit handler to match your preference.

If you want submissions to arrive without the visitor opening their email app, connect a form service. The easiest options (all have free tiers):

1. **Formspree / Getform / Basin / Web3Forms** — create a form endpoint, then in `script.js` replace the `window.location.href = mailtoLink;` line inside the `form.addEventListener('submit', …)` handler with a `fetch('https://…', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })` call, and show the success state on OK. Remember to add `name="..."` attributes to the fields.
2. **Netlify Forms** (if hosting on Netlify) — add `name="quote" method="POST" data-netlify="true"` to `<form id="quoteForm">`, include a hidden `<input type="hidden" name="form-name" value="quote">`, and remove the `e.preventDefault()` submit handler so the browser posts normally.
3. **Your own endpoint** — any serverless function or PHP script that accepts a POST and emails you.

Whichever you choose, add a spam honeypot field and test it before launch. Keep the **Copy brief** button as a fallback.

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
- **Any shared hosting / cPanel** — upload `index.html`, `styles.css`, `script.js` and `assets/` into `public_html`.

After publishing: open the live URL on a real phone, click every link, submit the form, and run the URL through Google's Rich Results Test (for the JSON-LD) and a social preview debugger (LinkedIn Post Inspector / Facebook Sharing Debugger / opengraph.xyz) to confirm the preview image loads.

---

## 8. Notes for developers

- **No JavaScript?** All content, the layout and the FAQ accordion stay visible and usable (native `<details>` toggle), every anchor link still jumps to its section, and the H.x.H signature swash shows fully drawn. The showcase tabs/code window, mobile menu toggle, copy buttons and the request form need JavaScript. Reveal animations are opt-in via the `js` class on `<html>` (added by an inline script in `<head>`), so nothing stays hidden if JS fails or is disabled.
- **Accessibility:** skip link, landmarks (`header`, `main`, `footer`, `nav`), labelled form fields, `aria-selected` / `role="tab"` on showcase tabs, `aria-expanded` on the menu toggle, `aria-current="location"` on the active desktop/mobile nav link, live regions on the form/draft status and toast, visible `:focus-visible` rings, `prefers-reduced-motion` media query (new pre-fill flash and mobile CTA transitions are disabled or reduced), decorative SVGs marked `aria-hidden`. The mobile sticky CTA is hidden with `visibility: hidden` + `pointer-events: none` (so it is not focusable) when off-screen, and hides while the mobile menu or request form is in view.
- **Nav lock:** while a nav/anchor click is smooth-scrolling, `lockNavTo()` holds the sliding pill on the destination link (or hides it for `#top`/`#quote`) and `releaseNavLock()` hands control back once the section settles at the scroll-padding line, on genuine user input (wheel/touch/key/pointer), or after an idle/max timeout. `navLockArrived()` only treats the page bottom as arrival when the target is at or below the line — so clicking a footer link while already at the bottom keeps the lock while the page scrolls back up.
- **Structured data:** `ProfessionalService` JSON-LD plus the `FAQPage` JSON-LD (`#faqSchema`) generated from the visible FAQ items.
- **Clipboard:** uses the async Clipboard API on `https://` or `localhost`, with a `execCommand('copy')` fallback for `file://` and older browsers.
- **Fonts:** the Google Fonts URL loads Instrument Serif (display), Manrope (UI), JetBrains Mono (code/labels), STIX Two Text (paper previews), Caveat (handwritten note in the hero) and Mrs Saint Delafield (H.x.H signature).
- **Scrollbar:** in Chromium, Edge and Safari the page scrollbar is a rounded coral → rose → violet pill on a clear 12px track (`::-webkit-scrollbar` rules in the Finish & Fit layer); Firefox falls back to `scrollbar-width: thin; scrollbar-color`. On iOS/Android the native overlay scrollbar is used (nothing to style there) and the dark code window gets its own subtle light thumb.
- **Text selection:** global `user-select: none` lives in the Silk (v3.2) layer, with `user-select: text` re-enabled only for `.code-window__pre`, `.js-email-text`, and form controls. Native inputs still select/edit normally; the JS clipboard fallback uses a temporary off-screen `<textarea>`, so it is unaffected.
- **Testing done:** Chrome headless at 320–2560 px widths plus landscape phones and touch emulation (no horizontal overflow, no clipped text, no console errors, mobile menu fits without scrolling at every phone size), tab switching/keyboard navigation across all four showcase tabs, copy-code, service & plan pre-fill, form validation, copy-brief, mobile menu (open / Escape / link click), FAQ animated open/close, nav sliding pill, pointer tilt/spotlight, back-to-top, anchor offsets, scroll reveals, `file://` mode, no-JS mode and reduced-motion mode — all re-checked after the v3.2 Silk pass (email set to `hellotypesettex.studio@gmail.com`). The Silk checks additionally confirm: zero `backdrop-filter` / blend-mode surfaces, no looping `background-position` animations, computed `user-select: none` on headings/paragraphs/buttons and `text` on code, email text and inputs, triple-click copy of every email address, drag/double-click selection in the code window, and the 2 × 2 phone tab layout at 320px. The v3.3 training-mode content update (all plans free, new “Is everything really free?” FAQ, updated CTAs/hero/process/quote/request form/JSON-LD) was re-tested across desktop and phone widths with zero overflow and zero console errors. The v3.3+ Aurora Polish pass was checked with a 54-point Playwright suite (desktop 1440, laptop 1024, phone 390, reduced motion): section order and kicker numbering, six-link header + seven-link mobile menu fit at 22 widths from 320–1920px with no overlap/overflow, Included nav landing at the scroll line with active pill + `aria-current`, Included cards blur-free and stacked 2×2 stats on mobile, all 12 FAQ items + matching `FAQPage` JSON-LD, accordion on the new items, FAQ/footer copy-email clipboard + label reset + toast, exact email consistency, service/plan pre-fill flash, draft autosave → reload restore → copy-brief → clear → submit clears, corrupt-draft tolerance, mobile CTA show/hide/menu-hide/scroll-to-quote + to-top offset, and reduced-motion behaviour with zero console/page errors. The 48-check nav regression suite passes on the updated page.

---

## 9. Quick launch checklist

- [x] ~~Replace `hello@typesettex.studio`~~ — set to `hellotypesettex.studio@gmail.com` in `script.js` (`STUDIO_EMAIL`) and `index.html` (9 occurrences, including JSON-LD).
- [x] ~~Review prices, plan features and `data-plan` strings in `#pricing`.~~ — all three plans are now **Free in training mode** (no prices; feedback requested in return), with matching CTAs, FAQ, quote section, meta tags and JSON-LD. When paid plans open later, follow §4.2.
- [ ] Review turnaround times, FAQ claims and the new Included promises (template match, privacy/NDA, 1–2 revision rounds, file ownership, “no watermarks and no lock-in”, cloud links for large files, revision/resubmission scope).
- [ ] Add phone/WhatsApp if you want it.
- [ ] Confirm the owner name & signature (`HAPPYLYZER.x.HACKSUN` / `H.x.H`) in `index.html`, JSON-LD and `assets/og-card.png`.
- [x] Deploy on GitHub Pages at `https://typesettex-studio.github.io/` with absolute canonical / Open Graph / Twitter image URLs and JSON-LD `url`.
- [ ] (Optional) Connect a custom domain or add `sameAs` social profile links to the JSON-LD.
- [ ] Test the request form on the live site (and connect a form backend if you don't want to rely on `mailto:`).
