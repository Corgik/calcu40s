/* ==========================================================================
   Application Controller (Bilingual, KaTeX, Vector Icons, Score Tracker, Labs)
   ========================================================================== */

(function () {
  const TOPIC_ICONS = [
    // 1. ODE / Resonance wave
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-8 8-8"/></svg>`,
    // 2. Laplace transform
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c3-14 7-14 10-4 2 6 5 2 6-6"/><circle cx="4" cy="20" r="1.5"/></svg>`,
    // 3. Series (Sigma)
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 5H6l6 7-6 7h12"/></svg>`,
    // 4. Polar coordinates
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="12" x2="21" y2="12"/><line x1="12" y1="12" x2="18.4" y2="5.6"/></svg>`,
    // 5. Area between curves
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18Q12 2 20 18Z"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    // 6. Vector Flux
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17a7 7 0 0 1 14 0"/><line x1="12" y1="10" x2="12" y2="3"/><polyline points="9 6 12 3 15 6"/></svg>`,
    // 7. 3D Line Integral
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 19c6-2 12-4 12-7s-12-4-12-7c0-1.5 3-2.5 8-3"/><circle cx="18" cy="12" r="1.5"/></svg>`,
    // 8. Fourier Series
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 16 7 16 7 8 12 8 12 16 17 16 17 8 22 8"/></svg>`
  ];

  const UI_ICONS = {
    hint: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`,
    sol: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    ans: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    lab: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
  };

  const state = {
    lang: "ru",
    activeTab: "zero",
    activeVariant: 1,
    activeLab: 0,
    checked: {},
    labValues: {},
    timerSec: 120 * 60,
    timerRunning: false,
    timerHandle: null
  };

  LAB_DEFS.forEach((lab) => {
    state.labValues[lab.id] = {};
    lab.sliders.forEach((s) => {
      state.labValues[lab.id][s.key] = s.val;
    });
  });

  function t(key) {
    return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || key;
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "timerStart" && state.timerRunning) {
        el.textContent = t("timerPause");
      } else {
        el.textContent = t(key);
      }
    });
    document.getElementById("lang-ru").classList.toggle("active", state.lang === "ru");
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
  }

  function currentVariantIdForScore() {
    return state.activeTab === "variants" ? state.activeVariant : 0;
  }

  function updateScoreDisplay() {
    const varId = currentVariantIdForScore();
    const variant = VARIANTS.find((v) => v.id === varId);
    let sum = 0;
    variant.problems.forEach((p) => {
      if (state.checked[`${varId}-${p.num}`]) sum += p.pts;
    });
    document.getElementById("score-raw").textContent = String(sum);
    document.getElementById("score-final").textContent = ((sum / 100) * 40).toFixed(1);

    renderGradingStrip(0, "zero-grading-strip");
    renderGradingStrip(state.activeVariant, "var-grading-strip");
  }

  function renderGradingStrip(varId, targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const variant = VARIANTS.find((v) => v.id === varId);
    let total = 0;
    const headers = variant.problems.map((p) => `<th>${p.num}</th>`).join("");
    const cells = variant.problems
      .map((p) => {
        const done = !!state.checked[`${varId}-${p.num}`];
        if (done) total += p.pts;
        return `<td class="${done ? "done-cell" : ""}">${done ? p.pts : p.pts}</td>`;
      })
      .join("");
    const scaled = ((total / 100) * 40).toFixed(1);
    el.innerHTML = `
      <table class="grading-table">
        <thead>
          <tr>${headers}<th>${t("totalRow")}</th></tr>
        </thead>
        <tbody>
          <tr>${cells}<td><strong>${scaled}/40</strong></td></tr>
        </tbody>
      </table>`;
  }

  function renderProblems(varId, containerId) {
    const container = document.getElementById(containerId);
    const variant = VARIANTS.find((v) => v.id === varId);
    if (!container || !variant) return;

    container.innerHTML = variant.problems
      .map((p) => {
        const key = `${varId}-${p.num}`;
        const isChecked = !!state.checked[key];
        const topic = TOPIC_NAMES[p.num - 1][state.lang];
        const ico = TOPIC_ICONS[p.num - 1] || "";
        const typoHtml = p.typoNote
          ? `<div class="typo-banner">${p.typoNote[state.lang]}</div>`
          : "";
        const stepsHtml = p.steps
          .map(
            (st) => `
          <div class="sol-step">
            <div class="sol-step-title">${st.title[state.lang]}</div>
            <div>${st.body[state.lang]}</div>
          </div>`
          )
          .join("");

        return `
        <article class="problem-card" data-var="${varId}" data-prob="${p.num}">
          <div class="problem-head">
            <div class="problem-id-group">
              <span class="topic-ico">${ico}</span>
              <span class="problem-num">${t("problemLabel")}${p.num}</span>
              <span class="problem-pts">${p.pts} ${t("ptsLabel")}</span>
              <span class="problem-topic-tag">${topic}</span>
            </div>
            <label class="problem-check-label">
              <input type="checkbox" class="prob-check" data-key="${key}" ${isChecked ? "checked" : ""} />
              <span>${t("solvedLabel")}</span>
            </label>
          </div>
          <div class="problem-body">
            ${typoHtml}
            <div class="problem-statement">${p.statement[state.lang]}</div>
            <div class="problem-actions">
              <button type="button" class="toggle-btn" data-panel="hint-${key}">${UI_ICONS.hint}${t("btnHint")}</button>
              <button type="button" class="toggle-btn" data-panel="sol-${key}">${UI_ICONS.sol}${t("btnSolution")}</button>
              <button type="button" class="toggle-btn" data-panel="ans-${key}">${UI_ICONS.ans}${t("btnAnswer")}</button>
              <button type="button" class="lab-jump-btn" data-jump-lab="${p.labIndex}">${UI_ICONS.lab}${t("btnOpenLab")}</button>
            </div>
            <div id="hint-${key}" class="reveal-panel hint-box">
              ${p.hint[state.lang]}
            </div>
            <div id="sol-${key}" class="reveal-panel">
              <div class="solution-steps">${stepsHtml}</div>
              <div class="answer-box">${t("answerPrefix")} ${p.answer}</div>
              <div class="trap-note"><strong>${t("trapPrefix")}</strong> ${p.trap[state.lang]}</div>
            </div>
            <div id="ans-${key}" class="reveal-panel">
              <div class="answer-box">${t("answerPrefix")} ${p.answer}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll(".prob-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checked[cb.dataset.key] = cb.checked;
        updateScoreDisplay();
      });
    });

    container.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.dataset.panel);
        if (!panel) return;
        const willOpen = !panel.classList.contains("open");
        panel.classList.toggle("open", willOpen);
        btn.classList.toggle("open", willOpen);
      });
    });

    container.querySelectorAll(".lab-jump-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLab = Number(btn.dataset.jumpLab);
        switchTab("labs");
      });
    });

    renderMath(container);
  }

  function renderVariantTabs() {
    const tabsEl = document.getElementById("variant-tabs");
    tabsEl.innerHTML = [1, 2, 3, 4, 5]
      .map(
        (id) =>
          `<button type="button" class="var-tab ${state.activeVariant === id ? "active" : ""}" data-var-id="${id}">${t("variantLabel")}${id}</button>`
      )
      .join("");
    tabsEl.querySelectorAll(".var-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeVariant = Number(btn.dataset.varId);
        renderVariantTabs();
        renderProblems(state.activeVariant, "var-problems");
        updateScoreDisplay();
      });
    });
  }

  function renderLabs() {
    const sel = document.getElementById("lab-selector");
    sel.innerHTML = LAB_DEFS.map(
      (lab) => `
      <button type="button" class="lab-pick-btn ${state.activeLab === lab.id ? "active" : ""}" data-lab-id="${lab.id}">
        <span class="lab-pick-ico">${TOPIC_ICONS[lab.id] || ""}</span>
        <span>${lab.title[state.lang]}</span>
      </button>`
    ).join("");

    sel.querySelectorAll(".lab-pick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLab = Number(btn.dataset.labId);
        renderLabs();
      });
    });

    const lab = LAB_DEFS[state.activeLab];
    const stage = document.getElementById("lab-stage");
    const vals = state.labValues[lab.id];

    const slidersHtml = lab.sliders
      .map(
        (s) => `
      <div class="slider-row">
        <div class="slider-label-row">
          <span>${s.label[state.lang]}</span>
          <span class="slider-val" id="val-${lab.id}-${s.key}">${vals[s.key]}</span>
        </div>
        <input type="range" id="rng-${lab.id}-${s.key}" min="${s.min}" max="${s.max}" step="${s.step}" value="${vals[s.key]}" />
      </div>`
      )
      .join("");

    stage.innerHTML = `
      <div class="lab-header">
        <h3 class="lab-title">${lab.title[state.lang]}</h3>
      </div>
      <div class="lab-grid">
        <div class="canvas-frame">
          <canvas id="active-lab-canvas"></canvas>
        </div>
        <div class="lab-controls">
          ${slidersHtml}
          <div class="lab-readout" id="active-lab-readout"></div>
        </div>
      </div>
      <div class="lab-theory">${lab.theory[state.lang]}</div>
    `;

    const canvas = document.getElementById("active-lab-canvas");
    const readout = document.getElementById("active-lab-readout");

    const redraw = () => {
      readout.innerHTML = renderLabCanvas(lab.id, canvas, state.labValues[lab.id], state.lang);
      renderMath(readout);
    };

    lab.sliders.forEach((s) => {
      const rng = document.getElementById(`rng-${lab.id}-${s.key}`);
      const valSpan = document.getElementById(`val-${lab.id}-${s.key}`);
      rng.addEventListener("input", () => {
        const num = Number(rng.value);
        state.labValues[lab.id][s.key] = num;
        valSpan.textContent = String(num);
        redraw();
      });
    });

    renderMath(stage);
    redraw();
  }

  function renderSyllabus() {
    const d = SYLLABUS_DATA[state.lang];
    const el = document.getElementById("syllabus-content");
    const examRows = d.examRows
      .map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
      .join("");
    const quizRows = d.quiz3Rows
      .map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
      .join("");
    const formulaCards = d.formulas
      .map((f) => `<div class="formula-card"><h4>${f.title}</h4>${f.body}</div>`)
      .join("");

    el.innerHTML = `
      <div class="mono-box" style="margin-bottom: 18px;">
        <h3>${d.formulasTitle}</h3>
        <div class="formula-card-grid">${formulaCards}</div>
      </div>
      <div class="syllabus-grid">
        <div class="mono-box">
          <h3>${d.examMapTitle}</h3>
          <table class="ref-table"><tbody>${examRows}</tbody></table>
        </div>
        <div class="mono-box">
          <h3>${d.quiz3Title}</h3>
          <table class="ref-table"><tbody>${quizRows}</tbody></table>
        </div>
      </div>
    `;
    renderMath(el);
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${tabName}`);
    });
    if (tabName === "labs") renderLabs();
    updateScoreDisplay();
  }

  function setAllSolutions(containerId, open) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll("[id^='sol-']").forEach((p) => p.classList.toggle("open", open));
    container.querySelectorAll(".toggle-btn[data-panel^='sol-']").forEach((b) => b.classList.toggle("open", open));
  }

  function updateTimerDisplay() {
    const m = Math.floor(state.timerSec / 60);
    const s = state.timerSec % 60;
    document.getElementById("exam-timer").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function init() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("lang-ru").addEventListener("click", () => {
      state.lang = "ru";
      renderAll();
    });
    document.getElementById("lang-en").addEventListener("click", () => {
      state.lang = "en";
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      document.body.classList.toggle("theme-dark");
      if (state.activeTab === "labs") renderLabs();
    });

    document.getElementById("zero-expand-all").addEventListener("click", () => setAllSolutions("zero-problems", true));
    document.getElementById("zero-collapse-all").addEventListener("click", () => setAllSolutions("zero-problems", false));
    document.getElementById("zero-reset-score").addEventListener("click", () => {
      for (let i = 1; i <= 8; i++) state.checked[`0-${i}`] = false;
      renderProblems(0, "zero-problems");
      updateScoreDisplay();
    });
    document.getElementById("var-expand-all").addEventListener("click", () => setAllSolutions("var-problems", true));
    document.getElementById("var-collapse-all").addEventListener("click", () => setAllSolutions("var-problems", false));

    document.getElementById("timer-toggle").addEventListener("click", (e) => {
      if (state.timerRunning) {
        clearInterval(state.timerHandle);
        state.timerRunning = false;
        e.target.textContent = t("timerStart");
      } else {
        state.timerRunning = true;
        e.target.textContent = t("timerPause");
        state.timerHandle = setInterval(() => {
          if (state.timerSec > 0) {
            state.timerSec--;
            updateTimerDisplay();
          }
        }, 1000);
      }
    });
    document.getElementById("timer-reset").addEventListener("click", () => {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
      state.timerSec = 120 * 60;
      document.getElementById("timer-toggle").textContent = t("timerStart");
      updateTimerDisplay();
    });

    renderAll();
  }

  function renderAll() {
    applyStaticI18n();
    renderProblems(0, "zero-problems");
    renderVariantTabs();
    renderProblems(state.activeVariant, "var-problems");
    renderLabs();
    renderSyllabus();
    updateScoreDisplay();
  }

  window.addEventListener("DOMContentLoaded", init);
})();
