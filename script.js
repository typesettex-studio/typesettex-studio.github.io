/* ==========================================================================
   TypeSetTeX Studio — shared interactions (single-page site)
   --------------------------------------------------------------------------
   1. Change STUDIO_EMAIL below to update every email link, visible address
      and generated request brief across the site.
   2. Page copy lives in index.html (single page, chapters 01–07).
   3. index.html also loads intake.js (request builder) and submission.js
      (manuscript readiness check). The old multi-page URLs are redirect stubs.
   ========================================================================== */

(function () {
  'use strict';

  const STUDIO_EMAIL = 'hellotypesettex.studio@gmail.com';

  /* ---------- Small helpers ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const toast = $('#toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall through to the legacy method */
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-1000px';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      const copied = document.execCommand('copy');
      helper.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  // Expose a tiny shared toolkit for page scripts (intake.js, submission.js)
  window.TSStudio = { STUDIO_EMAIL, showToast, copyText };

  /* ---------- Legacy anchor aliases (old single-page bookmarks) ---------- */
  // #quote and #pricing were the v3.3 ids for the request and free sections.
  // location.replace only changes the hash here (same document), so the
  // browser jumps to the aliased section natively without reloading.
  const legacyHashes = {
    '#quote': '#request',
    '#pricing': '#free'
  };
  if (legacyHashes[window.location.hash]) {
    window.location.replace(legacyHashes[window.location.hash]);
  }

  /* ---------- Email address + year ---------- */
  $$('a.js-email-link').forEach((link) => {
    link.setAttribute('href', `mailto:${STUDIO_EMAIL}`);
  });

  $$('.js-email-text').forEach((element) => {
    element.textContent = STUDIO_EMAIL;
  });

  const yearElement = $('#year');
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  /* ---------- Motion preferences ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- Header, scroll progress & sliding nav pill ---------- */
  const header = $('#siteHeader');
  const scrollBar = $('#scrollBar');
  const nav = $('.nav');
  const navIndicator = $('.nav__indicator');
  const navLinks = $$('.nav__link');
  const toTop = $('#toTop');
  const heroGlyph = $('.hero__glyph');

  // Every section the scroll-spy watches, in page order. "request" has no nav
  // link on purpose, so no item stays highlighted once you reach the builder.
  const navSections = ['top', 'services', 'work', 'process', 'submission', 'free', 'faq', 'request']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // Scroll-spy drives the active link; hover / focus temporarily override it.
  let activeNavLink = null;
  let hoveredNavLink = null;
  let indicatorReady = false;
  let navClickLock = null;
  let navClickLockTimer = 0;

  function setLit(target) {
    navLinks.forEach((item) => item.classList.toggle('is-lit', item === target));
  }

  function placeIndicator(target) {
    if (!nav || !navIndicator) return;

    if (!target || !nav.contains(target) || !target.offsetParent) {
      nav.classList.remove('has-indicator');
      navIndicator.classList.remove('is-visible');
      setLit(null);
      return;
    }

    // Measure both boxes in the same frame, relative to the nav's border box.
    const navRect = nav.getBoundingClientRect();
    const linkRect = target.getBoundingClientRect();
    const x = linkRect.left - navRect.left - nav.clientLeft;
    const y = linkRect.top - navRect.top - nav.clientTop;

    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.height = `${linkRect.height}px`;
    navIndicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    navIndicator.classList.add('is-visible');
    nav.classList.add('has-indicator');
    setLit(target);

    if (!indicatorReady) {
      // Snap the very first placement into position, then enable motion.
      void navIndicator.offsetWidth;
      window.requestAnimationFrame(() => nav.classList.add('is-ready'));
      indicatorReady = true;
    }
  }

  function paintNav() {
    placeIndicator(hoveredNavLink || activeNavLink);
  }

  function commitNavClick(link) {
    activeNavLink = link;
    hoveredNavLink = null;

    // Keep the clicked item highlighted while the smooth scroll travels to its
    // section, then hand control back to the scroll-spy once it arrives (or
    // after a short fallback for interrupted / instant jumps).
    const targetId = (link.getAttribute('href') || '').replace(/^#/, '');
    navClickLock = targetId || null;
    window.clearTimeout(navClickLockTimer);
    if (navClickLock) {
      navClickLockTimer = window.setTimeout(() => {
        navClickLock = null;
        requestScrollUpdate();
      }, 1100);
    }

    navLinks.forEach((item) => {
      const on = item === link;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'location');
      else if (item.hasAttribute('aria-current')) item.removeAttribute('aria-current');
    });
    paintNav();
  }

  navLinks.forEach((link) => {
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hoveredNavLink = link;
      paintNav();
    });

    link.addEventListener('focus', () => {
      hoveredNavLink = link;
      paintNav();
    });

    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      commitNavClick(link);
    });
  });

  if (nav) {
    // Leaving the whole pill returns the indicator to the active page once.
    nav.addEventListener('pointerleave', () => {
      hoveredNavLink = null;
      paintNav();
    });

    // Tabbing out of the nav restores the active page pill.
    nav.addEventListener('focusout', (event) => {
      if (!event.relatedTarget || !nav.contains(event.relatedTarget)) {
        hoveredNavLink = null;
        paintNav();
      }
    });
  }

  let scrollTicking = false;

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    const viewportH = window.innerHeight;
    const scrollable = document.documentElement.scrollHeight - viewportH;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;

    // Which watched section owns the reading line at 38% of the viewport?
    let currentId = '';
    navSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= viewportH * 0.38) {
        currentId = section.id;
      }
    });

    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);
    if (scrollBar) scrollBar.style.transform = `scaleX(${progress})`;

    if (heroGlyph) {
      const drift = Math.min(y, viewportH) * 0.16;
      heroGlyph.style.translate = drift > 1 ? `0 ${(-drift).toFixed(1)}px` : '';
    }

    if (navClickLock && currentId === navClickLock) {
      navClickLock = null;
      window.clearTimeout(navClickLockTimer);
    }

    if (!navClickLock) {
      let nextActive = null;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          nextActive = link;
          link.setAttribute('aria-current', 'location');
        } else if (link.hasAttribute('aria-current')) {
          link.removeAttribute('aria-current');
        }
      });

      if (nextActive !== activeNavLink) {
        activeNavLink = nextActive;
        paintNav();
      }
    }

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  function refreshNav() {
    hoveredNavLink = null;
    paintNav();
    requestScrollUpdate();
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', refreshNav);
  window.addEventListener('pageshow', refreshNav);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      indicatorReady = false;
      nav?.classList.remove('is-ready');
      paintNav();
    });
  }

  if (nav && 'ResizeObserver' in window) {
    const navObserver = new ResizeObserver(() => paintNav());
    navObserver.observe(nav);
  }

  // Hide the floating back-to-top button while the footer (with its own link) is on screen
  const siteFooter = $('.site-footer');
  if (toTop && siteFooter && 'IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          toTop.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { rootMargin: '0px 0px -48px 0px' }
    );
    footerObserver.observe(siteFooter);
  }

  updateOnScroll();
  paintNav();

  /* ---------- Mobile navigation ---------- */
  const navToggle = $('#navToggle');
  const mobileNav = $('#mobileNav');

  function setMenu(open, restoreFocus = true) {
    if (!navToggle || !mobileNav) return;

    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);

    if (open) {
      const firstLink = $('a', mobileNav);
      if (firstLink) {
        // Wait one frame so the menu's visibility flips before we move focus into it
        window.requestAnimationFrame(() => {
          if (mobileNav.classList.contains('is-open')) firstLink.focus({ preventScroll: true });
        });
      }
    } else if (restoreFocus) {
      navToggle.focus({ preventScroll: true });
    }
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      setMenu(!mobileNav.classList.contains('is-open'));
    });

    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 940 && mobileNav.classList.contains('is-open')) {
        setMenu(false, false);
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealElements = $$('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  /* ---------- Showcase (02 · Work): tabs, code highlighting, copy ---------- */
  const projects = {
    journal: {
      file: 'manuscript.tex',
      engine: 'pdfLaTeX · compiled cleanly',
      meta: '6 pages',
      code: String.raw`% manuscript.tex — compiled with pdfLaTeX
\documentclass[journal]{IEEEtran}
\usepackage{amsmath, graphicx, cite}
\title{Adaptive Graph Learning for\\Low-Resource Scientific Retrieval}
\author{A.\ Sharma, R.\ Iyer, and M.\ Chen}
\begin{document}
\maketitle
\begin{abstract}
  We introduce a lightweight, graph-aware framework
  for scientific retrieval under limited supervision.
\end{abstract}
\begin{IEEEkeywords}
  Graph learning, retrieval, low-resource NLP
\end{IEEEkeywords}
\section{Introduction}
Scientific search engines rely on dense retrieval models...
\begin{equation}
  \mathcal{L} = -\sum_{i=1}^{N} \log p_\theta(y_i \mid x_i)
  + \lambda \lVert \theta \rVert_2^2
\end{equation}
\bibliographystyle{IEEEtran}
\bibliography{refs}
\end{document}`
    },
    thesis: {
      file: 'thesis.tex',
      engine: 'pdfLaTeX + BibTeX · compiled cleanly',
      meta: '128 pages',
      code: String.raw`% thesis.tex — report class, 12pt, twoside
\documentclass[12pt,a4paper,twoside]{report}
\usepackage[margin=1in]{geometry}
\usepackage{setspace, amsthm, booktabs}
\newtheorem{theorem}{Theorem}[chapter]
\title{Adaptive Graph Learning for\\Scientific Discovery}
\author{Aarav Sharma}
\begin{document}
\maketitle
\tableofcontents
\listoffigures
\listoftables
\chapter{Methodology}
\section{Research Design}
This chapter presents the proposed framework...
\begin{theorem}
Let $G=(V,E)$ be a connected citation graph...
\end{theorem}
\begin{table}[htbp]
  \centering
  \caption{Evaluation datasets and sizes.}
  \input{tables/datasets.tex}
\end{table}
\end{document}`
    },
    book: {
      file: 'book.tex',
      engine: 'XeLaTeX · compiled cleanly',
      meta: '184 pages',
      code: String.raw`% book.tex — 6 × 9 in trade format, XeLaTeX
\documentclass[11pt,twoside,openright]{book}
\usepackage[paperwidth=6in,paperheight=9in]{geometry}
\usepackage{fontspec, microtype, fancyhdr}
\setmainfont{EB Garamond}
\title{Designing Calm Systems}
\author{Aarav Sharma}
\begin{document}
\frontmatter
\maketitle
\tableofcontents
\mainmatter
\chapter{The Quiet Architecture}
Good systems do not shout. They arrange themselves
quietly around the people who use them...
\begin{quote}
  Order is not the absence of complexity,
  but the presence of clarity.
\end{quote}
\section{Margins as messengers}
Generous white space signals that the content matters.
\backmatter
\bibliography{references}
\end{document}`
    },
    cv: {
      file: 'cv.tex',
      engine: 'pdfLaTeX · compiled cleanly',
      meta: '2 pages',
      code: String.raw`% cv.tex — one-column academic CV
\documentclass[11pt]{article}
\usepackage[margin=0.9in]{geometry}
\usepackage{enumitem, hyperref}
\pagestyle{empty}
\begin{document}
\begin{center}
  {\LARGE\scshape Aarav Sharma}\\[4pt]
  Ph.D. Candidate, Computer Science\\
  \href{mailto:aarav@example.edu}{aarav@example.edu}
\end{center}
\section*{Education}
\textbf{Ph.D. in Computer Science} \hfill 2022--2026\\
Northfield Institute of Technology
\section*{Research Experience}
\begin{itemize}[leftmargin=1.2em, itemsep=2pt]
  \item Designed a graph-aware retriever for scientific search.
  \item Built reproducible evaluation pipelines in Python.
\end{itemize}
\section*{Selected Publications}
A.\ Sharma, R.\ Iyer, and M.\ Chen, Adaptive Graph Learning,
\textit{IEEE Trans. Data Science}, 2026.
\end{document}`
    }
  };

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightLatex(source) {
    return source
      .split('\n')
      .map((line) => {
        const escaped = escapeHtml(line);
        const highlighted = escaped.replace(
          /%.*$|(\$[^$]*\$)|(\\[a-zA-Z@]+\*?(?:\[[^\]]*\])?|\\\\)|([{}])/g,
          (match, math, command, brace) => {
            if (match.charAt(0) === '%') {
              return `<span class="tok-comment">${match}</span>`;
            }
            if (math) {
              return `<span class="tok-math">${math}</span>`;
            }
            if (command) {
              const withOptions = command.replace(
                /\[([^\]]*)\]/g,
                '<span class="tok-opt">[$1]</span>'
              );
              return `<span class="tok-cmd">${withOptions}</span>`;
            }
            if (brace) {
              return `<span class="tok-brace">${brace}</span>`;
            }
            return match;
          }
        );
        return `<span class="code-line">${highlighted || ' '}</span>`;
      })
      .join('');
  }

  const tabs = $$('.showcase-tab');
  const panels = $$('.project-panel');
  const codeBlock = $('#codeBlock');
  const codePre = $('.code-window__pre');
  const codeFile = $('#codeFile');
  const codeEngine = $('#codeEngine');
  const codeMeta = $('#codeMeta');
  const copyCodeButton = $('#copyCode');
  const PROJECT_KEYS = Object.keys(projects);

  let currentProject = 'journal';
  let copyCodeTimer;

  function setProject(key) {
    const project = projects[key];
    if (!project || !codeBlock) return;

    currentProject = key;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.project === key;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel.id === `panel-${key}`;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    codeBlock.innerHTML = highlightLatex(project.code);
    if (codeFile) codeFile.textContent = project.file;
    if (codeEngine) codeEngine.textContent = project.engine;
    if (codeMeta) codeMeta.textContent = project.meta;

    if (codePre) {
      codePre.scrollTop = 0;
      codePre.scrollLeft = 0;
    }

    if (copyCodeButton) {
      window.clearTimeout(copyCodeTimer);
      copyCodeButton.classList.remove('is-copied');
      const label = $('span', copyCodeButton);
      if (label) label.textContent = 'Copy';
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      setProject(tab.dataset.project);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#${tab.dataset.project}`);
      }
    });

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;

      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        setProject(tabs[nextIndex].dataset.project);
      }
    });
  });

  if (copyCodeButton) {
    copyCodeButton.addEventListener('click', async () => {
      const project = projects[currentProject];
      if (!project) return;

      const copied = await copyText(project.code);
      const label = $('span', copyCodeButton);

      if (copied) {
        copyCodeButton.classList.add('is-copied');
        if (label) label.textContent = 'Copied!';
        showToast('LaTeX source copied to clipboard');
      } else {
        showToast('Could not copy — please select the code manually');
      }

      window.clearTimeout(copyCodeTimer);
      copyCodeTimer = window.setTimeout(() => {
        copyCodeButton.classList.remove('is-copied');
        if (label) label.textContent = 'Copy';
      }, 1900);
    });
  }

  function scrollToWork() {
    const anchor = $('#work');
    if (anchor) anchor.scrollIntoView({ block: 'start' });
  }

  if (codeBlock) {
    const hashKey = (window.location.hash || '').replace('#', '').toLowerCase();
    const hasProjectHash = PROJECT_KEYS.includes(hashKey);
    setProject(hasProjectHash ? hashKey : 'journal');

    if (hasProjectHash) {
      window.requestAnimationFrame(scrollToWork);

      // Web fonts can reflow the sections above the showcase after the first
      // scroll lands, so re-align once the fonts are ready — unless the
      // visitor has already started scrolling on their own.
      if (document.fonts && document.fonts.ready) {
        let userScrolled = false;
        const cancel = () => { userScrolled = true; };
        const cancelEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
        cancelEvents.forEach((name) => window.addEventListener(name, cancel, { passive: true, once: true }));
        document.fonts.ready.then(() => {
          cancelEvents.forEach((name) => window.removeEventListener(name, cancel));
          if (!userScrolled) scrollToWork();
        });
      }
    }

    // "See a sample" buttons on the service cards jump to the matching tab.
    $$('a[data-project][href="#work"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const key = link.dataset.project;
        if (!PROJECT_KEYS.includes(key)) return;
        event.preventDefault();
        setProject(key);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', `#${key}`);
        }
        scrollToWork();
      });
    });

    // Keep the tabs in sync if the hash is edited or a project link is followed.
    window.addEventListener('hashchange', () => {
      const key = (window.location.hash || '').replace('#', '').toLowerCase();
      if (PROJECT_KEYS.includes(key)) setProject(key);
    });
  }

  /* ---------- Copy email buttons ---------- */
  $$('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      const copied = await copyText(STUDIO_EMAIL);
      const label = $('span', button);

      if (copied) {
        showToast('Email address copied');
        if (label) {
          label.textContent = 'Copied';
          window.setTimeout(() => {
            label.textContent = 'Copy';
          }, 1800);
        }
      } else {
        showToast(`Email us at ${STUDIO_EMAIL}`);
      }
    });
  });

  /* ---------- Hero pointer parallax & 3D paper tilt (home only) ---------- */
  const hero = $('.hero');
  const heroVisual = $('.hero__visual');
  const docStack = $('.doc-stack');
  const heroGlows = $$('.hero__glow');
  const floatChips = $$('.float-chip');
  const heroScribble = $('.hero__scribble');

  if (hero && finePointer.matches && !reduceMotion.matches) {
    const motion = { x: 0, y: 0, vx: 0, vy: 0, raf: 0 };

    function renderHeroMotion() {
      motion.raf = 0;

      heroGlows.forEach((glow, index) => {
        const dir = index === 0 ? -1 : 1;
        glow.style.translate = `${(motion.x * 34 * dir).toFixed(1)}px ${(motion.y * 26 * dir).toFixed(1)}px`;
      });

      if (docStack) {
        docStack.style.setProperty('--rx', `${(-motion.vy * 6.5).toFixed(2)}deg`);
        docStack.style.setProperty('--ry', `${(motion.vx * 8.5).toFixed(2)}deg`);
      }

      floatChips.forEach((chip, index) => {
        const depth = index === 1 ? -1.15 : 0.85;
        chip.style.translate = `${(motion.vx * 16 * depth).toFixed(1)}px ${(motion.vy * 12 * depth).toFixed(1)}px`;
      });

      if (heroScribble) {
        heroScribble.style.translate = `${(-motion.vx * 12).toFixed(1)}px ${(-motion.vy * 9).toFixed(1)}px`;
      }
    }

    function scheduleHeroMotion() {
      if (!motion.raf) motion.raf = window.requestAnimationFrame(renderHeroMotion);
    }

    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      motion.x = (event.clientX - rect.left) / rect.width - 0.5;
      motion.y = (event.clientY - rect.top) / rect.height - 0.5;
      scheduleHeroMotion();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      motion.x = 0;
      motion.y = 0;
      scheduleHeroMotion();
    });

    if (heroVisual) {
      heroVisual.addEventListener('pointermove', (event) => {
        const rect = heroVisual.getBoundingClientRect();
        motion.vx = (event.clientX - rect.left) / rect.width - 0.5;
        motion.vy = (event.clientY - rect.top) / rect.height - 0.5;
        scheduleHeroMotion();
      }, { passive: true });

      heroVisual.addEventListener('pointerleave', () => {
        motion.vx = 0;
        motion.vy = 0;
        scheduleHeroMotion();
      });
    }
  }

  /* ---------- Glass spotlight that follows the pointer on cards ---------- */
  if (finePointer.matches && !reduceMotion.matches) {
    $$('.service-card, .plan, .svc-card, .fact-card, .explain-card').forEach((card) => {
      if (card.classList.contains('plan--featured')) return;

      let spotRaf = 0;
      let spotX = 0;
      let spotY = 0;

      // One write per animation frame keeps the spotlight glued to the cursor
      // without repainting the card on every raw pointermove event.
      const paintSpotlight = () => {
        spotRaf = 0;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        card.style.setProperty('--mx', `${(((spotX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(((spotY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      };

      card.addEventListener('pointermove', (event) => {
        spotX = event.clientX;
        spotY = event.clientY;
        if (!spotRaf) spotRaf = window.requestAnimationFrame(paintSpotlight);
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        if (spotRaf) {
          window.cancelAnimationFrame(spotRaf);
          spotRaf = 0;
        }
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      });
    });
  }

  /* ---------- FAQ: buttery height-animated accordion ---------- */
  $$('.faq-item').forEach((item) => {
    const summary = $('summary', item);
    const body = $('.faq-item__body', item);
    if (!summary || !body) return;

    let animating = false;
    let safetyTimer;

    function settle() {
      window.clearTimeout(safetyTimer);
      body.classList.remove('is-animating');
      body.style.height = '';
      body.style.paddingBottom = '';
      body.style.opacity = '';
      animating = false;
    }

    function animate(toOpen) {
      animating = true;
      body.classList.add('is-animating');

      if (toOpen) {
        item.open = true;
        body.style.height = '';
        body.style.paddingBottom = '';
        const target = body.offsetHeight;
        body.style.height = '0px';
        body.style.paddingBottom = '0px';
        body.style.opacity = '0';
        void body.offsetHeight;
        body.style.height = `${target}px`;
        body.style.paddingBottom = '';
        body.style.opacity = '1';
      } else {
        body.style.height = `${body.offsetHeight}px`;
        body.style.paddingBottom = '';
        body.style.opacity = '1';
        void body.offsetHeight;
        body.style.height = '0px';
        body.style.paddingBottom = '0px';
        body.style.opacity = '0';
      }

      const onEnd = (event) => {
        if (event.target !== body || event.propertyName !== 'height') return;
        body.removeEventListener('transitionend', onEnd);
        if (!toOpen) item.open = false;
        settle();
      };

      body.addEventListener('transitionend', onEnd);
      safetyTimer = window.setTimeout(() => {
        body.removeEventListener('transitionend', onEnd);
        if (!toOpen) item.open = false;
        settle();
      }, 540);
    }

    summary.addEventListener('click', (event) => {
      if (reduceMotion.matches) return; // let the browser toggle natively
      event.preventDefault();
      if (animating) return;
      animate(!item.open);
    });
  });

  /* ---------- FAQ deep links: open an item if the hash points to one ---------- */
  // Opening a deep-linked answer can collapse the first answer above it (which
  // shifts the target upward), and on a fresh load the browser's own fragment
  // jump races with this script. So we snap instantly to the item and re-assert
  // the position once layout has settled — unless the visitor has started
  // scrolling on their own in the meantime.
  function openFaqFromHash() {
    const id = (window.location.hash || '').replace('#', '');
    if (!id) return;
    const item = document.getElementById(id);
    if (!item || !item.matches('.faq-item')) return;

    if (!item.open) {
      $$('.faq-item').forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
      item.open = true;
    }

    const root = document.documentElement;
    let userScrolled = false;
    const cancel = () => { userScrolled = true; };
    const cancelEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    cancelEvents.forEach((name) => window.addEventListener(name, cancel, { passive: true, once: true }));

    const snap = () => {
      if (userScrolled) return;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      item.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = previous;
    };

    snap();
    window.requestAnimationFrame(snap);
    window.setTimeout(snap, 140);
    window.setTimeout(() => {
      snap();
      cancelEvents.forEach((name) => window.removeEventListener(name, cancel));
    }, 560);
  }

  window.addEventListener('hashchange', openFaqFromHash);
  openFaqFromHash();
})();
