/* ==========================================================================
   TypeSetTeX Studio — request builder (single-page #request section)
   Four-step document brief: service & plan, document details, files & scope,
   review & send. Drafts persist in localStorage; query params and the
   data-request-* buttons across the page prefill the service and plan.
   ========================================================================== */

(function () {
  'use strict';

  const form = document.getElementById('requestForm');
  if (!form) return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const toolkit = window.TSStudio || {};
  const STUDIO_EMAIL = toolkit.STUDIO_EMAIL || 'hellotypesettex.studio@gmail.com';
  const showToast = toolkit.showToast || (() => {});
  const copyText = toolkit.copyText || (async () => false);

  const STORAGE_KEY = 'typesettex.request.v1';
  const PLAN_LABELS = {
    quick: 'Quick typeset',
    research: 'Research paper',
    thesis: 'Thesis & long-form'
  };

  const wizard = $('#requestWizard');
  const steps = $$('.wizard-step', form);
  const stepButtons = $$('.wizard-stepbtn');
  const progressBar = $('#wizardProgress');
  const statusEl = $('#requestStatus');
  const preview = $('#briefPreview');
  const linkInput = $('#link');
  const noLinkBox = $('#noLink');
  const deadlineInput = $('#deadline');
  const draftState = $('#draftState');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const summaryEls = {
    service: $('#summaryService'),
    plan: $('#summaryPlan'),
    doc: $('#summaryDoc'),
    elements: $('#summaryElements'),
    deadline: $('#summaryDeadline'),
    contact: $('#summaryContact'),
    pct: $('#summaryPct'),
    bar: $('#summaryBar')
  };

  let currentStep = 1;
  let saveTimer;

  /* ---------- State <-> form ---------- */
  function getState() {
    const checkedService = $('input[name="service"]:checked', form);
    const checkedPlan = $('input[name="plan"]:checked', form);
    return {
      service: checkedService ? checkedService.value : '',
      plan: checkedPlan ? checkedPlan.value : '',
      docTitle: $('#docTitle').value,
      venue: $('#venue').value,
      docType: $('#docType').value,
      format: $('#format').value,
      pages: $('#pages').value,
      citation: $('#citation').value,
      elements: $$('input[name="elements"]:checked', form).map((input) => input.value),
      notes: $('#notes').value,
      link: linkInput.value,
      noLink: noLinkBox.checked,
      deadline: deadlineInput.value,
      urgency: $('#urgency').value,
      agreeFree: $('#agreeFree').checked,
      agreeShare: $('#agreeShare').checked,
      nda: $('#nda').checked,
      name: $('#name').value,
      email: $('#email').value,
      institution: $('#institution').value,
      lastStep: currentStep
    };
  }

  function applyState(state) {
    if (!state || typeof state !== 'object') return;

    $$('input[name="service"]', form).forEach((radio) => {
      radio.checked = radio.value === state.service;
    });
    $$('input[name="plan"]', form).forEach((radio) => {
      radio.checked = radio.value === state.plan;
    });

    const textFields = {
      docTitle: '#docTitle',
      venue: '#venue',
      pages: '#pages',
      notes: '#notes',
      link: '#link',
      deadline: '#deadline',
      name: '#name',
      email: '#email',
      institution: '#institution'
    };
    Object.keys(textFields).forEach((key) => {
      const input = $(textFields[key], form);
      if (input && typeof state[key] === 'string') input.value = state[key];
    });

    const selectFields = {
      docType: '#docType',
      format: '#format',
      citation: '#citation',
      urgency: '#urgency'
    };
    Object.keys(selectFields).forEach((key) => {
      const select = $(selectFields[key], form);
      if (!select) return;
      const wanted = typeof state[key] === 'string' ? state[key] : '';
      const hasOption = Array.from(select.options).some((option) => option.value === wanted && wanted !== '');
      if (hasOption) select.value = wanted;
    });

    const elements = Array.isArray(state.elements) ? state.elements : [];
    $$('input[name="elements"]', form).forEach((box) => {
      box.checked = elements.includes(box.value);
    });

    noLinkBox.checked = !!state.noLink;
    $('#agreeFree').checked = !!state.agreeFree;
    $('#agreeShare').checked = !!state.agreeShare;
    $('#nda').checked = !!state.nda;

    syncNoLink();
  }

  function syncNoLink() {
    const disabled = noLinkBox.checked;
    linkInput.disabled = disabled;
    linkInput.closest('.field')?.classList.toggle('is-disabled', disabled);
  }

  /* ---------- Brief text ---------- */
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

  function buildBrief(state) {
    const s = state || getState();
    const planLabel = PLAN_LABELS[s.plan] || 'Not specified';
    const subject = `Free typesetting request — ${s.service || 'LaTeX project'}${s.name ? ` — ${s.name}` : ''}`;
    const draftLink = s.noLink
      ? 'No link yet — will share files over email'
      : s.link.trim() || 'Not provided yet';

    const lines = [
      'Hi TypeSetTeX Studio,',
      '',
      "I'd like to request free typesetting (training mode) for a LaTeX project.",
      '',
      `Name: ${s.name.trim() || '—'}`,
      `Email: ${s.email.trim() || '—'}`,
      s.institution.trim() ? `Institution: ${s.institution.trim()}` : null,
      `Service: ${s.service || '—'}`,
      `Plan: ${planLabel} — free (training mode)`,
      '',
      '— Document —',
      `Title: ${s.docTitle.trim() || '—'}`,
      `Document type: ${s.docType || '—'}`,
      s.venue.trim() ? `Target journal / venue: ${s.venue.trim()}` : null,
      `Current format: ${s.format || '—'}`,
      s.pages ? `Approx. pages: ${s.pages}` : null,
      s.citation ? `Citation style: ${s.citation}` : null,
      `Includes: ${s.elements.length ? s.elements.join(', ') : 'Not specified'}`,
      '',
      '— Files & timeline —',
      `Draft link: ${draftLink}`,
      `Deadline: ${formatDeadline(s.deadline)}`,
      s.urgency ? `Timeline: ${s.urgency}` : null,
      `NDA requested: ${s.nda ? 'Yes — please send an NDA before sharing files' : 'No'}`,
      '',
      '— Notes —',
      s.notes.trim() || 'None',
      '',
      'I understand this request is free in training mode and honest feedback is requested after delivery.',
      '',
      'Thanks!'
    ].filter((line) => line !== null);

    return { subject, body: lines.join('\n') };
  }

  function updatePreview() {
    if (!preview) return;
    const { subject, body } = buildBrief();
    preview.textContent = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;
  }

  /* ---------- Live summary + completeness ---------- */
  function updateSummary() {
    const s = getState();
    if (summaryEls.service) summaryEls.service.textContent = s.service || 'Not chosen yet';
    if (summaryEls.plan) {
      summaryEls.plan.textContent = s.plan ? `${PLAN_LABELS[s.plan] || s.plan} — Free` : 'Not chosen yet';
    }
    if (summaryEls.doc) summaryEls.doc.textContent = s.docTitle.trim() || '—';
    if (summaryEls.elements) {
      summaryEls.elements.textContent = s.elements.length ? `${s.elements.length} selected` : 'None selected';
    }
    if (summaryEls.deadline) {
      summaryEls.deadline.textContent = s.deadline ? formatDeadline(s.deadline) : (s.urgency || 'Flexible');
    }
    if (summaryEls.contact) {
      summaryEls.contact.textContent = s.name.trim() || (s.email.trim() ? s.email.trim() : '—');
    }

    const checks = [
      !!s.service,
      !!s.plan,
      !!s.docTitle.trim(),
      !!s.docType,
      !!s.format,
      !!(s.link.trim() || s.noLink),
      s.agreeFree,
      s.agreeShare,
      !!s.name.trim(),
      !!s.email.trim()
    ];
    const done = checks.filter(Boolean).length;
    const pct = Math.round((done / checks.length) * 100);
    if (summaryEls.pct) summaryEls.pct.textContent = `${pct}%`;
    if (summaryEls.bar) summaryEls.bar.style.transform = `scaleX(${pct / 100})`;
  }

  function refreshUI() {
    updateSummary();
    updatePreview();
  }

  /* ---------- Draft persistence ---------- */
  function writeDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(getState()));
      if (draftState) {
        const now = new Date();
        const time = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        draftState.textContent = `Draft saved in this browser at ${time}.`;
      }
    } catch (error) {
      if (draftState) draftState.textContent = 'Draft saving is unavailable in this browser — it will stay while this tab is open.';
    }
  }

  function queueSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(writeDraft, 350);
  }

  function readDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function clearDraft() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      /* ignore */
    }
  }

  /* ---------- Validation ---------- */
  function errorBox(step) {
    const box = steps[step - 1] ? steps[step - 1].querySelector('[data-step-error]') : null;
    if (box && !box.id) box.id = `wizardError${step}`;
    return box;
  }

  function clearStepError(step) {
    const box = errorBox(step);
    if (!box) return;
    box.hidden = true;
    box.textContent = '';
    const panel = steps[step - 1];
    if (!panel) return;
    panel.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
      el.removeAttribute('aria-invalid');
      if (el.getAttribute('aria-describedby') === box.id) el.removeAttribute('aria-describedby');
    });
  }

  function setStepError(step, message, focusTarget) {
    const box = errorBox(step);
    if (box) {
      box.textContent = message;
      box.hidden = false;
    }
    if (focusTarget && typeof focusTarget.focus === 'function') {
      if (box && typeof focusTarget.setAttribute === 'function') {
        focusTarget.setAttribute('aria-invalid', 'true');
        focusTarget.setAttribute('aria-describedby', box.id);
      }
      focusTarget.focus({ preventScroll: true });
    }
  }

  function validateStep(step) {
    clearStepError(step);
    const s = getState();

    if (step === 1) {
      if (!s.service) {
        setStepError(1, 'Choose what you need typeset so we can route your request.', $('input[name="service"]', form));
        return false;
      }
      if (!s.plan) {
        setStepError(1, 'Choose the scope that fits best — every plan is free in training mode.', $('input[name="plan"]', form));
        return false;
      }
      return true;
    }

    if (step === 2) {
      const title = $('#docTitle');
      const type = $('#docType');
      const format = $('#format');
      const pages = $('#pages');

      if (!title.value.trim()) {
        setStepError(2, 'Add a title or working title for the document.', title);
        title.reportValidity();
        return false;
      }
      if (!type.value) {
        setStepError(2, 'Choose the document type.', type);
        type.reportValidity();
        return false;
      }
      if (!format.value) {
        setStepError(2, 'Tell us what format your draft is in today.', format);
        format.reportValidity();
        return false;
      }
      if (pages.value && !pages.checkValidity()) {
        setStepError(2, 'Approximate pages should be a whole number between 1 and 2000.', pages);
        pages.reportValidity();
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!noLinkBox.checked) {
        if (!linkInput.value.trim()) {
          setStepError(
            3,
            'Add a draft link, or tick “I don’t have a link yet” to share the files over email.',
            linkInput
          );
          return false;
        }
        if (!linkInput.checkValidity()) {
          setStepError(3, 'That draft link doesn’t look like a full URL — include https:// at the start.', linkInput);
          linkInput.reportValidity();
          return false;
        }
      }
      const agreeFree = $('#agreeFree');
      const agreeShare = $('#agreeShare');
      if (!agreeFree.checked) {
        setStepError(3, 'Please confirm you understand training mode is free and feedback is requested after delivery.', agreeFree);
        return false;
      }
      if (!agreeShare.checked) {
        setStepError(3, 'Please confirm you have the right to share this document and its files for typesetting.', agreeShare);
        return false;
      }
      return true;
    }

    if (step === 4) {
      const name = $('#name');
      const email = $('#email');
      if (!name.value.trim()) {
        setStepError(4, 'Add your name so we know who to reply to.', name);
        name.reportValidity();
        return false;
      }
      if (!email.value.trim() || !email.checkValidity()) {
        setStepError(4, 'Add a valid email address so we can reply with scope and timeline.', email);
        email.reportValidity();
        return false;
      }
      return true;
    }

    return true;
  }

  function validateAllFrom(startStep) {
    for (let step = startStep; step <= steps.length; step += 1) {
      if (!validateStep(step)) {
        if (step !== currentStep) goToStep(step, { focus: false });
        return false;
      }
    }
    return true;
  }

  /* ---------- Step navigation ---------- */
  function focusFirstField(panel) {
    const target = panel.querySelector(
      'input:not([type="hidden"]):not(:disabled):not([type="checkbox"]):not([type="radio"]), select, textarea, input[type="radio"], input[type="checkbox"]'
    );
    if (target) target.focus({ preventScroll: true });
  }

  function goToStep(step, options = {}) {
    const total = steps.length;
    const next = Math.min(total, Math.max(1, step));
    currentStep = next;

    steps.forEach((panel) => {
      const on = Number(panel.dataset.step) === next;
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
    });

    stepButtons.forEach((button) => {
      const n = Number(button.dataset.stepTarget);
      button.classList.toggle('is-active', n === next);
      button.classList.toggle('is-done', n < next);
      if (n === next) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });

    if (progressBar) progressBar.style.width = `${(next / total) * 100}%`;

    if (next === 4) updatePreview();
    refreshUI();

    if (options.focus !== false) {
      const panel = steps[next - 1];
      if (wizard) {
        wizard.scrollIntoView({
          behavior: reduceMotion.matches ? 'auto' : 'smooth',
          block: 'start'
        });
      }
      if (panel) focusFirstField(panel);
    }

    if (options.save !== false) queueSave();
  }

  function nextStep() {
    if (!validateStep(currentStep)) return;
    if (currentStep < steps.length) goToStep(currentStep + 1);
  }

  function prevStep() {
    if (currentStep > 1) goToStep(currentStep - 1);
  }

  /* ---------- Prefill from query params ---------- */
  function matchService(value) {
    if (!value) return null;
    const norm = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim();
    const radios = $$('input[name="service"]', form);
    const wanted = norm(value);
    return (
      radios.find((radio) => norm(radio.value) === wanted) ||
      radios.find((radio) => norm(radio.value).includes(wanted) || wanted.includes(norm(radio.value))) ||
      null
    );
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const planParam = params.get('plan');
    const stepParam = Number.parseInt(params.get('step') || '', 10);

    if (serviceParam) {
      const match = matchService(serviceParam);
      if (match) match.checked = true;
    }
    if (planParam) {
      $$('input[name="plan"]', form).forEach((radio) => {
        if (radio.value === planParam.toLowerCase()) radio.checked = true;
      });
    }

    // Query params are an entry point only: once they are applied to the form
    // (and saved as a draft), strip them so a reload respects later edits.
    if ((serviceParam || planParam || params.get('step')) && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    }

    return Number.isFinite(stepParam) && stepParam >= 1 && stepParam <= steps.length ? stepParam : null;
  }

  /* ---------- Prefill buttons across the single page ---------- */
  // Any link carrying data-request-service / data-request-plan (hero, service
  // cards, plans, checklist CTA...) presets step 1, saves the draft and glides
  // down to the builder without reloading the page.
  function applyPrefill(service, plan) {
    if (service) {
      const match = matchService(service);
      if (match) match.checked = true;
    }
    if (plan) {
      const wantedPlan = plan.toLowerCase();
      $$('input[name="plan"]', form).forEach((radio) => {
        if (radio.value === wantedPlan) radio.checked = true;
      });
    }
  }

  function scrollToBuilder() {
    const target = wizard || document.getElementById('request');
    if (target) {
      target.scrollIntoView({
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  function handlePrefillClick(event) {
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

    const target = event.target instanceof Element
      ? event.target.closest('a[data-request-service], a[data-request-plan]')
      : null;
    if (!target) return;

    const service = target.getAttribute('data-request-service');
    const plan = target.getAttribute('data-request-plan');
    if (!service && !plan) return;

    event.preventDefault();
    applyPrefill(service, plan);
    clearStepError(1);
    if (statusEl) statusEl.textContent = '';
    goToStep(1, { focus: false, save: false });
    refreshUI();
    writeDraft();

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#request');
    }
    scrollToBuilder();
    showToast('Request prefilled — finish the brief below');
  }

  document.addEventListener('click', handlePrefillClick);

  /* ---------- Summary copy + email send ---------- */
  async function copyBrief() {
    if (!validateAllFrom(1)) return;
    updatePreview();
    const { subject, body } = buildBrief();
    const fullBrief = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`;
    const copied = await copyText(fullBrief);

    if (statusEl) {
      if (copied) {
        statusEl.classList.add('is-success');
        statusEl.textContent = `Brief copied! Paste it into an email to ${STUDIO_EMAIL} and attach your files.`;
      } else {
        statusEl.classList.remove('is-success');
        statusEl.textContent = `Couldn't copy automatically — please email ${STUDIO_EMAIL} directly.`;
      }
    }
    if (copied) showToast('Request brief copied to clipboard');
  }

  /* ---------- Events ---------- */
  stepButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = Number(button.dataset.stepTarget);
      if (!target) return;
      if (target <= currentStep) {
        goToStep(target);
        return;
      }
      if (validateAllFrom(currentStep)) goToStep(target);
    });
  });

  $$('[data-next]', form).forEach((button) => button.addEventListener('click', nextStep));
  $$('[data-prev]', form).forEach((button) => button.addEventListener('click', prevStep));

  form.addEventListener('input', (event) => {
    if (event.target === noLinkBox) syncNoLink();
    clearStepError(currentStep);
    if (statusEl) statusEl.textContent = '';
    refreshUI();
    queueSave();
  });

  form.addEventListener('change', (event) => {
    if (event.target === noLinkBox) {
      syncNoLink();
      clearStepError(currentStep);
    }
    refreshUI();
    queueSave();
  });

  form.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])')) return;
    event.preventDefault();
    if (currentStep < steps.length) {
      nextStep();
    } else if (typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    for (let step = 1; step <= steps.length; step += 1) {
      if (!validateStep(step)) {
        if (step !== currentStep) goToStep(step, { focus: false });
        return;
      }
    }

    refreshUI();
    writeDraft();
    const { subject, body } = buildBrief();
    const mailto = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (statusEl) {
      statusEl.classList.remove('is-success');
      statusEl.textContent = `Opening your email app… If nothing happens, use “Copy brief” or email ${STUDIO_EMAIL}.`;
    }

    window.location.href = mailto;
  });

  const copyBriefButton = $('#copyBriefRequest');
  if (copyBriefButton) copyBriefButton.addEventListener('click', copyBrief);

  const resetButton = $('#resetDraft');
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      form.reset();
      clearDraft();
      window.clearTimeout(saveTimer);
      $$('[data-step-error]', form).forEach((box) => {
        box.hidden = true;
        box.textContent = '';
      });
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success');
      }
      syncNoLink();
      currentStep = 1;
      goToStep(1, { save: false });
      if (draftState) draftState.textContent = 'Draft cleared — starting fresh.';
      showToast('Draft cleared — starting fresh');
    });
  }

  /* ---------- Deadline floor ---------- */
  if (deadlineInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    deadlineInput.min = `${yyyy}-${mm}-${dd}`;
  }

  /* ---------- Init ---------- */
  const savedDraft = readDraft();
  const params = new URLSearchParams(window.location.search);
  const hadQuery = params.has('service') || params.has('plan') || params.has('step');
  let restored = false;
  if (savedDraft) {
    applyState(savedDraft);
    restored = true;
  } else {
    syncNoLink();
  }

  const queryStep = applyQueryParams();
  refreshUI();

  if (restored) {
    const savedStep = Number(savedDraft.lastStep);
    const resumeStep = queryStep || (Number.isFinite(savedStep) && savedStep >= 1 && savedStep <= steps.length ? savedStep : 1);
    goToStep(resumeStep, {
      focus: false,
      save: false
    });
    showToast('Draft restored from this browser');
  } else {
    goToStep(queryStep || 1, { focus: false, save: false });
  }

  // Query-param prefill should survive a reload, so persist it straight away.
  if (hadQuery) writeDraft();
})();
