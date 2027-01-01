/* ==========================================================================
   TypeSetTeX Studio — interactions
   --------------------------------------------------------------------------
   1. STUDIO_EMAIL below controls every email link and visible address.
      FORM_ENDPOINT + FORM_TOKEN connect the request form to the Google Apps
      Script relay in apps-script/Code.gs (setup steps: README section 6).
   2. Plans, copy and example documents live in index.html.
   ========================================================================== */

(function () {
  'use strict';

  const STUDIO_EMAIL = 'hellotypesettex.studio@gmail.com';
  const FORM_ENDPOINT = 'https://script.google.com/macros/s/REPLACE_WITH_DEPLOYMENT_ID/exec';
  const FORM_TOKEN = 'aea69fbeeabf4fce9646d1bc5f6bc25b4b83';
  const FORM_LIMITS = {
    files: 3,
    fileBytes: 10 * 1024 * 1024,
    totalBytes: 15 * 1024 * 1024
  };
  const FORM_ALLOWED_EXTENSIONS = [
    'pdf', 'doc', 'docx', 'odt', 'rtf', 'txt',
    'tex', 'bib', 'cls', 'sty',
    'zip', 'ppt', 'pptx', 'xls', 'xlsx',
    'png', 'jpg', 'jpeg'
  ];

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

  /* ---------- Email address + year ---------- */
  $$('a[href^="mailto:"]').forEach((link) => {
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

  /* ---------- Header, scroll progress & active nav ---------- */
  const header = $('#siteHeader');
  const scrollBar = $('#scrollBar');
  const nav = $('.nav');
  const navIndicator = $('.nav__indicator');
  const navLinks = $$('.nav__link');
  const toTop = $('#toTop');
  const heroGlyph = $('.hero__glyph');
  // Every section the scroll-spy watches, in page order. "quote" has no nav
  // link on purpose, so no item stays highlighted once you reach the form.
  const navSections = ['top', 'services', 'work', 'process', 'pricing', 'faq', 'quote']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollTicking = false;

  /* Keep aria-current="location" on the active desktop and mobile nav link */
  const ariaNavLinks = $$('.nav__link, .mobile-nav__links a');
  let markedNavHash = '';

  function markCurrentNav(hash) {
    if (hash === markedNavHash) return;
    markedNavHash = hash;
    ariaNavLinks.forEach((item) => {
      const isCurrent = Boolean(hash) && item.getAttribute('href') === `#${hash}`;
      if (isCurrent) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  }

  /* Mobile sticky CTA */
  const mobileCta = $('#mobileCta');
  const mobileCtaQuery = window.matchMedia('(max-width: 940px)');

  /* Sliding glass pill that follows the active or hovered nav link */
  let activeNavLink = null;
  let hoveredNavLink = null;

  /* While a nav link is clicked, the page smooth-scrolls past every section
     in between. Without a lock, the scroll-spy would light up each of those
     sections one by one and the pill would bounce across the menu before
     reaching the destination. Hold the pill on the clicked link until the
     scroll settles, then let the scroll-spy take over again. */
  let navLock = null;
  const NAV_LOCK_IDLE_MS = 240;
  const NAV_LOCK_MAX_MS = 4000;

  function releaseNavLock() {
    if (!navLock) return;
    window.clearTimeout(navLock.idleTimer);
    window.clearTimeout(navLock.maxTimer);
    window.removeEventListener('scroll', navLock.hold);
    navLock = null;
    requestScrollUpdate();
  }

  function holdNavLock() {
    if (!navLock) return;
    window.clearTimeout(navLock.idleTimer);
    navLock.idleTimer = window.setTimeout(releaseNavLock, NAV_LOCK_IDLE_MS);
  }

  function lockNavTo(link, target) {
    if (navLock) {
      window.clearTimeout(navLock.idleTimer);
      window.clearTimeout(navLock.maxTimer);
      window.removeEventListener('scroll', navLock.hold);
    }

    hoveredNavLink = null;
    activeNavLink = link || null;
    navLinks.forEach((item) => item.classList.toggle('is-active', item === link));
    moveNavIndicator(link || null);
    markCurrentNav(target && target.id ? target.id : '');

    navLock = {
      target: target || null,
      idleTimer: window.setTimeout(releaseNavLock, NAV_LOCK_IDLE_MS),
      maxTimer: window.setTimeout(releaseNavLock, NAV_LOCK_MAX_MS),
      hold: holdNavLock,
    };
    window.addEventListener('scroll', holdNavLock, { passive: true });
  }

  // Release the lock as soon as the target section has settled at the
  // scroll-padding line (or the page bottom), with the idle/max timers as a
  // fallback for instant scrolls and interrupted ones.
  function navLockArrived(viewportH) {
    if (!navLock || !navLock.target) return false;
    const padTop = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const targetTop = navLock.target.getBoundingClientRect().top;
    if (Math.abs(targetTop - padTop) <= 3) return true;
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - viewportH;
    // At the very bottom a short last section can stop a little below the
    // scroll-padding line — count that as arrived. A target still above the
    // line (for example clicking a footer link while already at the bottom)
    // has not arrived yet, so keep holding the lock while the page scrolls up.
    return maxScroll > 0 && y >= maxScroll - 2 && targetTop >= padTop - 3;
  }

  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => {
    window.addEventListener(type, releaseNavLock, { passive: true });
  });

  function moveNavIndicator(link) {
    if (!nav || !navIndicator) return;

    if (!link) {
      nav.classList.remove('has-indicator');
      navIndicator.classList.remove('is-visible');
      navLinks.forEach((item) => item.classList.remove('is-lit'));
      return;
    }

    nav.classList.add('has-indicator');
    navIndicator.style.width = `${link.offsetWidth}px`;
    navIndicator.style.height = `${link.offsetHeight}px`;
    navIndicator.style.top = `${link.offsetTop}px`;
    navIndicator.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
    navIndicator.classList.add('is-visible');
    navLinks.forEach((item) => item.classList.toggle('is-lit', item === link));
  }

  navLinks.forEach((link) => {
    link.addEventListener('pointerenter', () => {
      if (navLock) return;
      hoveredNavLink = link;
      moveNavIndicator(link);
    });

    link.addEventListener('pointerleave', () => {
      if (navLock) return;
      if (hoveredNavLink === link) {
        hoveredNavLink = null;
        moveNavIndicator(activeNavLink);
      }
    });

    link.addEventListener('focus', () => {
      if (navLock) return;
      hoveredNavLink = link;
      moveNavIndicator(link);
    });

    link.addEventListener('blur', () => {
      if (navLock) return;
      if (hoveredNavLink === link) {
        hoveredNavLink = null;
        moveNavIndicator(activeNavLink);
      }
    });
  });

  if (nav) {
    nav.addEventListener('pointerleave', () => {
      if (navLock) return;
      hoveredNavLink = null;
      moveNavIndicator(activeNavLink);
    });
  }

  // Any in-page anchor (header nav, brand, hero CTA, footer links) locks the
  // pill to its destination — or hides it when the target has no nav link.
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!anchor || event.defaultPrevented || event.button !== 0) return;

    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    const link = navLinks.find((item) => item.getAttribute('href') === hash) || null;
    lockNavTo(link, target);
  });

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset;
    const viewportH = window.innerHeight;
    const scrollable = document.documentElement.scrollHeight - viewportH;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;

    // Read all layout measurements first, then write - one clean pass per
    // frame, so scrolling never thrashes layout.
    let currentId = '';
    navSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= viewportH * 0.38) {
        currentId = section.id;
      }
    });

    if (navLock && navLockArrived(viewportH)) releaseNavLock();

    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);
    if (mobileCta) {
      // Show the sticky CTA on phones once the hero is behind you, but step
      // aside as soon as the request form starts entering the viewport.
      const quoteSection = document.getElementById('quote');
      const quoteTop = quoteSection ? quoteSection.getBoundingClientRect().top : Infinity;
      const showMobileCta = mobileCtaQuery.matches && y > 520 && quoteTop > viewportH - 24;
      mobileCta.classList.toggle('is-visible', showMobileCta);
      document.body.classList.toggle('mobile-cta-visible', showMobileCta);
    }
    if (scrollBar) scrollBar.style.transform = `scaleX(${progress})`;

    if (heroGlyph) {
      const drift = Math.min(y, viewportH) * 0.16;
      heroGlyph.style.translate = drift > 1 ? `0 ${(-drift).toFixed(1)}px` : '';
    }

    if (!navLock) {
      let nextActive = null;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) nextActive = link;
      });
      markCurrentNav(currentId);

      if (nextActive !== activeNavLink) {
        activeNavLink = nextActive;
        if (!hoveredNavLink) moveNavIndicator(activeNavLink);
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

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', () => {
    hoveredNavLink = null;
    moveNavIndicator(activeNavLink);
    requestScrollUpdate();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveNavIndicator(activeNavLink));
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
      if (firstLink) firstLink.focus({ preventScroll: true });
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

  /* ---------- Showcase: tabs, code highlighting, copy ---------- */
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
    tab.addEventListener('click', () => setProject(tab.dataset.project));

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

  if (codeBlock) setProject('journal');

  /* ---------- Copy email buttons ---------- */
  $$('[data-copy-email]').forEach((button) => {
    const label = $('span', button);
    const originalLabel = label ? label.textContent : 'Copy';
    let resetTimer;

    button.addEventListener('click', async () => {
      const copied = await copyText(STUDIO_EMAIL);

      if (copied) {
        showToast('Email address copied');
        if (label) {
          label.textContent = 'Copied';
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            label.textContent = originalLabel;
          }, 1800);
        }
      } else {
        showToast(`Email us at ${STUDIO_EMAIL}`);
      }
    });
  });

  /* ---------- Free request form: prefill, draft autosave & restore ---------- */
  const form = $('#quoteForm');
  const serviceSelect = $('#service');
  const planChip = $('#planChip');
  const deadlineInput = $('#deadline');
  const draftStatus = $('#draftStatus');
  const DRAFT_KEY = 'typesettex-brief-v1';

  let selectedPlan = '';
  let draftTimer;

  const draftFields = {
    name: $('#name'),
    email: $('#email'),
    service: serviceSelect,
    deadline: deadlineInput,
    template: $('#template'),
    link: $('#link'),
    details: $('#details')
  };

  function setDraftStatus(message) {
    if (draftStatus) draftStatus.textContent = message || '';
  }

  function readDraft() {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : null;
    } catch (error) {
      return null;
    }
  }

  function collectDraft() {
    const data = { plan: selectedPlan };
    Object.keys(draftFields).forEach((key) => {
      const field = draftFields[key];
      data[key] = field ? field.value : '';
    });
    return data;
  }

  function hasDraftContent(data) {
    if (!data) return false;
    if (data.plan) return true;
    return Object.keys(draftFields).some((key) => {
      const value = data[key];
      return typeof value === 'string' && value.trim() !== '';
    });
  }

  function storeDraft() {
    if (!form) return false;
    const data = collectDraft();
    const hasContent = hasDraftContent(data);
    try {
      if (hasContent) window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      else window.localStorage.removeItem(DRAFT_KEY);
    } catch (error) {
      /* Storage can be blocked (private mode) — the form still works. */
    }
    return hasContent;
  }

  function clearDraft() {
    window.clearTimeout(draftTimer);
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch (error) {
      /* ignore */
    }
  }

  function restoreDraft() {
    const data = readDraft();
    if (!hasDraftContent(data)) return;

    Object.keys(draftFields).forEach((key) => {
      const field = draftFields[key];
      const value = data[key];
      if (!field || typeof value !== 'string') return;

      if (field === serviceSelect) {
        const hasOption = Array.from(field.options).some(
          (option) => option.value === value && !option.disabled
        );
        if (hasOption) field.value = value;
        return;
      }

      if (field === deadlineInput) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(value) && (!field.min || value >= field.min)) {
          field.value = value;
        }
        return;
      }

      field.value = value;
    });

    if (typeof data.plan === 'string' && data.plan && planChip) {
      selectedPlan = data.plan;
      planChip.textContent = data.plan;
      planChip.hidden = false;
    }

    setDraftStatus('Draft restored from this device.');
  }

  function queueDraftSave() {
    if (!form) return;
    window.clearTimeout(draftTimer);
    draftTimer = window.setTimeout(() => {
      const hasContent = storeDraft();
      setDraftStatus(
        hasContent ? 'Draft saved on this device — only you can see it.' : ''
      );
    }, 350);
  }

  const prefillTimers = new WeakMap();
  function flashPrefill(element) {
    if (!element) return;
    window.clearTimeout(prefillTimers.get(element));
    element.classList.remove('is-prefilled');
    void element.offsetWidth;
    element.classList.add('is-prefilled');
    prefillTimers.set(
      element,
      window.setTimeout(() => element.classList.remove('is-prefilled'), 950)
    );
  }

  $$('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const service = link.dataset.service;
      let didPrefill = false;

      if (serviceSelect && service) {
        const hasOption = Array.from(serviceSelect.options).some(
          (option) => option.value === service
        );
        if (hasOption) {
          serviceSelect.value = service;
          flashPrefill(serviceSelect);
          didPrefill = true;
        }
      }

      if (planChip) {
        if (link.dataset.plan) {
          selectedPlan = link.dataset.plan;
          planChip.textContent = selectedPlan;
          planChip.hidden = false;
          flashPrefill(planChip);
          didPrefill = true;
        } else {
          selectedPlan = '';
          planChip.textContent = '';
          planChip.hidden = true;
        }
      }

      if (didPrefill) queueDraftSave();
    });
  });

  if (deadlineInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    deadlineInput.min = `${yyyy}-${mm}-${dd}`;
  }

  if (form) {
    restoreDraft();
    form.addEventListener('input', queueDraftSave);
    form.addEventListener('change', queueDraftSave);

    const formStatus = $('#formStatus');
    const copyBriefButton = $('#copyBrief');
    const submitButton = $('#submitBtn');
    const submitLabel = submitButton ? submitButton.querySelector('.btn__label') : null;
    const fileInput = $('#files');
    const fileList = $('#fileList');
    const fileField = $('#fileField');
    const formNoteText = $('#formNoteText');
    const honeypot = $('#website');
    // When FORM_ENDPOINT still holds the placeholder, the form stays usable
    // through the visitor's email app (mailto) and the file picker stays hidden.
    const endpointConfigured = Boolean(FORM_ENDPOINT) && FORM_ENDPOINT.indexOf('REPLACE_WITH') === -1;

    if (fileField) fileField.hidden = !endpointConfigured;
    if (formNoteText && !endpointConfigured) {
      formNoteText.textContent = 'This opens your email app with the brief pre-filled. Your draft stays private — NDA available on request. We never ask for payment details during training mode.';
    }

    let sending = false;

    function setFormStatus(message, state) {
      if (!formStatus) return;
      formStatus.classList.remove('is-success', 'is-error', 'is-pending');
      if (state === 'success') formStatus.classList.add('is-success');
      else if (state === 'error') formStatus.classList.add('is-error');
      else if (state === 'pending') formStatus.classList.add('is-pending');
      formStatus.textContent = message || '';
    }

    function setSendingState(isSending) {
      sending = isSending;
      if (!submitButton) return;
      submitButton.disabled = isSending;
      if (isSending) submitButton.setAttribute('aria-busy', 'true');
      else submitButton.removeAttribute('aria-busy');

      if (submitLabel) {
        submitLabel.textContent = isSending
          ? (getSelectedFiles().length ? 'Sending brief & files…' : 'Sending brief…')
          : 'Send free request';
      }
    }

    function formatBytes(bytes) {
      if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
      if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
      return `${bytes} B`;
    }

    function extensionOf(fileName) {
      const match = /\.([A-Za-z0-9]+)$/.exec(fileName || '');
      return match ? match[1].toLowerCase() : '';
    }

    function getSelectedFiles() {
      if (!fileInput || !fileInput.files) return [];
      return Array.from(fileInput.files);
    }

    function getServiceLabel() {
      if (!serviceSelect || serviceSelect.selectedIndex < 0) return '';
      return serviceSelect.options[serviceSelect.selectedIndex].text;
    }

    function validateFiles(files) {
      if (files.length > FORM_LIMITS.files) {
        return `Please attach up to ${FORM_LIMITS.files} files.`;
      }

      let totalBytes = 0;
      for (const file of files) {
        if (!FORM_ALLOWED_EXTENSIONS.includes(extensionOf(file.name))) {
          return `"${file.name}" is not a supported file type. Attach PDF, Word, LaTeX, PPT, XLS, ZIP or image files.`;
        }
        if (file.size === 0) {
          return `"${file.name}" is empty. Please choose another file.`;
        }
        if (file.size > FORM_LIMITS.fileBytes) {
          return `"${file.name}" is ${formatBytes(file.size)} — the limit is 10 MB per file.`;
        }
        totalBytes += file.size;
      }

      if (totalBytes > FORM_LIMITS.totalBytes) {
        return `The attachments total ${formatBytes(totalBytes)} — the limit is 15 MB in total. Please attach fewer or smaller files.`;
      }
      return '';
    }

    function renderFileList() {
      if (!fileList) return;
      const files = getSelectedFiles();
      fileList.textContent = '';
      files.forEach((file) => {
        const item = document.createElement('li');
        const name = document.createElement('span');
        name.className = 'quote-form__file-name';
        name.textContent = file.name;
        const size = document.createElement('span');
        size.className = 'quote-form__file-size';
        size.textContent = formatBytes(file.size);
        item.append(name, size);
        fileList.append(item);
      });
      fileList.hidden = files.length === 0;
    }

    function readFileAsBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = typeof reader.result === 'string' ? reader.result : '';
          const comma = result.indexOf(',');
          if (comma === -1) {
            reject(new Error(`The file "${file.name}" could not be read.`));
            return;
          }
          resolve({
            name: file.name,
            type: file.type || 'application/octet-stream',
            size: file.size,
            data: result.slice(comma + 1)
          });
        };
        reader.onerror = () => reject(new Error(`The file "${file.name}" could not be read.`));
        reader.readAsDataURL(file);
      });
    }

    function resetAfterSuccess(visitorEmail) {
      form.reset();
      if (fileInput) fileInput.value = '';
      renderFileList();
      selectedPlan = '';
      if (planChip) {
        planChip.textContent = '';
        planChip.hidden = true;
      }
      clearDraft();
      setDraftStatus('');
      setFormStatus(
        `Brief sent — it's in the studio inbox. We'll reply to ${visitorEmail} within one working day.`,
        'success'
      );
    }

    function formatDeadline(value) {
      if (!value) return 'Not specified';
      const date = new Date(`${value}T00:00:00`);
      if (Number.isNaN(date.getTime())) return value;
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }

    function buildBrief() {
      const files = getSelectedFiles();
      const data = {
        name: draftFields.name.value.trim(),
        email: draftFields.email.value.trim(),
        service: getServiceLabel(),
        deadline: deadlineInput ? deadlineInput.value : '',
        template: draftFields.template.value.trim(),
        link: draftFields.link.value.trim(),
        details: draftFields.details.value.trim()
      };

      const subject = `Free typesetting request — ${data.service || 'LaTeX project'}${data.name ? ` — ${data.name}` : ''}`;
      const fileLine = files.length
        ? `Files to attach: ${files.map((file) => `${file.name} (${formatBytes(file.size)})`).join(', ')}`
        : null;
      const lines = [
        'Hi TypeSetTeX Studio,',
        '',
        "I'd like to request free typesetting (training mode) for a LaTeX project.",
        '',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service: ${data.service}`,
        selectedPlan ? `Plan: ${selectedPlan}` : null,
        `Deadline: ${formatDeadline(data.deadline)}`,
        `Target journal / template: ${data.template || 'Not specified'}`,
        `Draft link: ${data.link || 'Not provided yet'}`,
        fileLine,
        '',
        'Project details:',
        data.details,
        '',
        'Thanks!'
      ].filter((line) => line !== null);

      return { subject, body: lines.join('\n') };
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        if (!endpointConfigured || sending) return;
        const files = getSelectedFiles();
        const fileError = validateFiles(files);
        if (fileError) {
          fileInput.value = '';
          renderFileList();
          setFormStatus(fileError, 'error');
          return;
        }
        renderFileList();
        if (formStatus && (formStatus.classList.contains('is-error') || formStatus.classList.contains('is-success'))) {
          setFormStatus('', '');
        }
      });
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (sending) return;

      if (!form.checkValidity()) {
        form.reportValidity();
        setFormStatus('Please complete the highlighted fields so we can prepare your free request.', 'error');
        return;
      }

      const files = getSelectedFiles();
      const fileError = validateFiles(files);
      if (fileError) {
        setFormStatus(fileError, 'error');
        if (fileInput) fileInput.focus();
        return;
      }

      const visitorEmail = draftFields.email.value.trim();

      // Honeypot: bots that fill the hidden field get a quiet success, no email.
      if (honeypot && honeypot.value.trim()) {
        resetAfterSuccess(visitorEmail);
        return;
      }

      if (!endpointConfigured) {
        // Relay not connected yet: keep the site usable by opening the visitor's
        // email app with the brief pre-filled (attachments can't ride along).
        const { subject, body } = buildBrief();
        const mailtoLink = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        clearDraft();
        setDraftStatus('');
        setFormStatus(
          `Opening your email app… If nothing happens, use “Copy brief instead” or email ${STUDIO_EMAIL}.`,
          'pending'
        );
        window.location.href = mailtoLink;
        return;
      }

      setSendingState(true);
      setFormStatus(
        files.length
          ? 'Uploading your brief and files to the studio inbox…'
          : 'Sending your brief to the studio inbox…',
        'pending'
      );

      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timeoutId = controller ? window.setTimeout(() => controller.abort(), 120000) : 0;

      try {
        const encodedFiles = await Promise.all(files.map(readFileAsBase64));
        const payload = {
          token: FORM_TOKEN,
          website: honeypot ? honeypot.value : '',
          name: draftFields.name.value.trim(),
          email: visitorEmail,
          service: getServiceLabel(),
          plan: selectedPlan,
          deadline: deadlineInput ? deadlineInput.value : '',
          template: draftFields.template.value.trim(),
          link: draftFields.link.value.trim(),
          details: draftFields.details.value.trim(),
          files: encodedFiles
        };

        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
          redirect: 'follow',
          signal: controller ? controller.signal : undefined
        });

        let result = null;
        try {
          result = await response.json();
        } catch (error) {
          result = null;
        }

        if (!response.ok || !result || result.ok !== true) {
          throw new Error(
            result && typeof result.error === 'string' && result.error
              ? result.error
              : "The studio inbox didn't confirm your brief. Please try again."
          );
        }

        resetAfterSuccess(visitorEmail);
        showToast('Brief sent to TypeSetTeX Studio');
      } catch (error) {
        let message = error && error.message ? error.message : '';
        if (error && error.name === 'AbortError') {
          message = 'The upload took too long and was stopped. Please try again with a smaller file or a better connection.';
        } else if (!message || /Failed to fetch|NetworkError|Load failed/i.test(message)) {
          message = "Couldn't reach the studio inbox. Check your internet connection and try again.";
        }
        setFormStatus(`${message} Your draft is still here — try again, or use “Copy brief instead”.`, 'error');
      } finally {
        if (timeoutId) window.clearTimeout(timeoutId);
        setSendingState(false);
      }
    });

    if (copyBriefButton) {
      copyBriefButton.addEventListener('click', async () => {
        if (!form.checkValidity()) {
          form.reportValidity();
          setFormStatus('Fill in the required fields first, then copy the brief.', 'error');
          return;
        }

        const { subject, body } = buildBrief();
        const fullBrief = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;
        const copied = await copyText(fullBrief);

        if (copied) {
          setFormStatus(`Brief copied! Paste it into an email to ${STUDIO_EMAIL} and attach your files.`, 'success');
          showToast('Project brief copied to clipboard');
        } else {
          setFormStatus(`Couldn't copy automatically — please email ${STUDIO_EMAIL} directly.`, 'error');
        }
      });
    }
  }

  /* ---------- Hero pointer parallax & 3D paper tilt ---------- */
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
    $$('.service-card, .plan').forEach((card) => {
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
})();
