/* ==========================================================================
   TypeSetTeX Studio — submission readiness check (04 · Submission guide)
   12-item interactive checklist with a live readiness score, saved progress
   in localStorage and a copyable summary.
   ========================================================================== */

(function () {
  'use strict';

  const boxes = Array.from(document.querySelectorAll('input[data-ready]'));
  if (!boxes.length) return;

  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const $ = (selector, scope = document) => scope.querySelector(selector);

  const toolkit = window.TSStudio || {};
  const showToast = toolkit.showToast || (() => {});
  const copyText = toolkit.copyText || (async () => false);

  const STORAGE_KEY = 'typesettex.submission.v1';
  const total = boxes.length;

  const countEl = $('#readyCount');
  const bar = $('#readyBar');
  const pctEl = $('#readyScore');
  const ring = $('#readyRing');
  const stateEl = $('#readyState');
  const hintEl = $('#readyHint');
  const statusEl = $('#readyStatus');
  const copyBtn = $('#readyCopy');
  const resetBtn = $('#readyReset');

  const TIERS = [
    {
      max: 0,
      state: 'Just getting started',
      hint: 'Work through the three groups — the score updates as you tick each item.'
    },
    {
      max: 4,
      state: 'Just getting started',
      hint: 'A solid start. Keep going through the manuscript, layout and final-file groups.'
    },
    {
      max: 8,
      state: 'Good progress',
      hint: 'You are past the halfway mark. References, blinding and supplementary files are often the last gaps.'
    },
    {
      max: 11,
      state: 'Almost there',
      hint: 'Only a couple of checks left before your manuscript is submission-ready.'
    },
    {
      max: 12,
      state: 'Ready to submit!',
      hint: 'Everything on the list is done. Send us the draft and we will take it from there.'
    }
  ];

  function tierFor(done) {
    return TIERS.find((tier) => done <= tier.max) || TIERS[TIERS.length - 1];
  }

  function readSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function writeSaved() {
    try {
      const values = boxes.filter((box) => box.checked).map((box) => box.value);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (error) {
      /* storage can be unavailable in private modes — the checklist still works */
    }
  }

  function syncLabelStates() {
    boxes.forEach((box) => {
      const label = box.closest('.ready-item');
      if (label) label.classList.toggle('is-checked', box.checked);
    });
  }

  function render(announce = false) {
    const checked = boxes.filter((box) => box.checked);
    const done = checked.length;
    const remaining = total - done;
    const pct = Math.round((done / total) * 100);
    const complete = done === total;
    const tier = tierFor(done);

    if (countEl) countEl.textContent = `${done} of ${total}`;
    if (bar) bar.style.transform = `scaleX(${done / total})`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (ring) {
      ring.style.setProperty('--p', String(pct));
      ring.classList.toggle('is-complete', complete);
      ring.setAttribute('aria-valuenow', String(done));
      ring.setAttribute('aria-valuetext', `${done} of ${total} checks done (${pct}%)`);
    }
    if (stateEl) stateEl.textContent = tier.state;
    if (hintEl) hintEl.textContent = tier.hint;

    if (statusEl && announce) {
      if (complete) {
        statusEl.textContent = 'All 12 checks complete — your manuscript looks ready. Start a free request when you are ready.';
      } else if (done === 0) {
        statusEl.textContent = 'Tick items as you complete them — your progress saves automatically.';
      } else {
        statusEl.textContent = `${done} of ${total} checks done — ${remaining} to go.`;
      }
      statusEl.classList.toggle('is-complete', complete);
    }

    syncLabelStates();
  }

  function buildSummary() {
    const checked = boxes.filter((box) => box.checked);
    const pending = boxes.filter((box) => !box.checked);
    const done = checked.length;
    const pct = Math.round((done / total) * 100);
    const tier = tierFor(done);
    const lines = [
      'TypeSetTeX Studio — Manuscript readiness check',
      `Score: ${done} of ${total} (${pct}%) — ${tier.state}`,
      '',
      `Done (${done}):`
    ];
    if (checked.length) {
      checked.forEach((box) => lines.push(`[x] ${box.value}`));
    } else {
      lines.push('(none yet)');
    }
    lines.push('', `Still to check (${pending.length}):`);
    if (pending.length) {
      pending.forEach((box) => lines.push(`[ ] ${box.value}`));
    } else {
      lines.push('(nothing left — ready to submit!)');
    }
    lines.push('', 'Free in training mode — feedback is the only fee.', 'https://typesettex-studio.github.io/#request');
    return lines.join('\n');
  }

  function save() {
    writeSaved();
  }

  /* ---------- Init ---------- */
  if (ring) {
    ring.setAttribute('role', 'progressbar');
    ring.setAttribute('aria-valuemin', '0');
    ring.setAttribute('aria-valuemax', String(total));
    ring.setAttribute('aria-label', 'Submission readiness');
  }
  const saved = readSaved();
  if (saved.length) {
    boxes.forEach((box) => {
      box.checked = saved.includes(box.value);
    });
  }
  render(false);

  boxes.forEach((box) => {
    box.addEventListener('change', () => {
      save();
      render(true);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = buildSummary();
      const copied = await copyText(text);
      if (copied) {
        copyBtn.classList.add('is-copied');
        showToast('Readiness summary copied to clipboard');
        window.setTimeout(() => copyBtn.classList.remove('is-copied'), 1800);
      } else {
        showToast('Could not copy — please select the checklist manually');
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((box) => {
        box.checked = false;
      });
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        /* ignore */
      }
      render(true);
      if (statusEl) statusEl.textContent = 'Checklist reset — tick items as you complete them.';
      showToast('Checklist reset');
    });
  }
})();
