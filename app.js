(() => {
  const STORAGE_KEY = "cs445_w12_trainer_v1";
  const FINAL_MCQ_BANK = MASTER_MCQ_BANK; // 84 questions from the full Ch 5–11 PDF
  const QUESTION_MAP = new Map(FINAL_MCQ_BANK.map(q => [q.id, q]));

  const saved = loadState();

  const state = {
    activeTab: "all-mcqs",
    // Tab 1: All MCQs
    allMode: "practice",
    allChapter: "all",
    allFinalSource: "all",
    allSearch: "",
    allShuffleSeed: 0,
    allSelections: {}, // id -> Set(optionIndex in displayed order)
    allChecked: Object.fromEntries(Object.entries(saved.allChecked || {}).filter(([id]) => saved.keyRevision === 3 || !["m10-5", "m11-2", "m11-6", "m11-10", "m11-13", "m5-11"].includes(id))), // id -> { correct: bool }
    allOrders: {}, // id -> array of original option indices

    // Tab 3: Exam Simulator
    simBlueprint: "2026",
    simInvert: true,
    simTimed: false,
    simQuestions: [], // rendered instances
    simSelections: {}, // idx -> Set(displayIdx)
    simSubmitted: false,
    simTimerId: null,
    simSecondsLeft: 600,

    // Past final exam MCQs (separate from the older 12th-week papers)
    finalPaper: "2025-UG",
    finalSelections: {},
    finalSubmitted: false,

    // Tab 4: Give an Example
    exTier: "all",
    exChapter: "all",
    exSearch: "",
    exHidden: {}, // id -> bool
    exAllHidden: false,
    exMastered: saved.exMastered || {}
  };

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          keyRevision: 3,
          allChecked: state.allChecked,
          exMastered: state.exMastered
        })
      );
    } catch {
      // ignore storage errors
    }
    updateGlobalProgress();
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setsEqual(setA, arrB) {
    if (!setA || setA.size !== arrB.length) return false;
    for (const v of arrB) {
      if (!setA.has(v)) return false;
    }
    return true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateGlobalProgress() {
    const masteredMcqs = Object.values(state.allChecked).filter((r) => r && r.correct).length;
    const masteredEx = Object.values(state.exMastered).filter(Boolean).length;
    const el = document.getElementById("globalProgressText");
    if (el) {
      el.textContent = `${masteredMcqs} / ${FINAL_MCQ_BANK.length} Final MCQs · ${masteredEx} / ${PROFESSOR_EXAMPLES.length} Examples`;
    }
  }

  // ==================== NAVIGATION ====================
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      state.activeTab = tab;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b.dataset.tab === tab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".panel").forEach((p) => {
        p.classList.toggle("active", p.id === `panel-${tab}`);
      });
    });
  });

  // ==================== SHARED QUESTION RENDERER ====================
  function buildQuestionCard({
    index,
    stem,
    options,
    correctIndices,
    chapter,
    exams,
    sourceId,
    answerSource,
    ref,
    isInverted,
    selectedSet,
    revealed,
    showInvertedTag,
    onSelectOption,
    onCheckMulti
  }) {
    const isMulti = correctIndices.length > 1;
    const card = document.createElement("article");
    card.className = "q-card";

    let isCorrect = false;
    if (revealed && selectedSet && selectedSet.size > 0) {
      isCorrect = setsEqual(selectedSet, correctIndices);
      card.classList.add(isCorrect ? "is-correct" : "is-wrong");
    }

    const tags = [];
    if (sourceId) tags.push(`<span class="tag tag-id">${escapeHtml(sourceId)}</span>`);
    tags.push(`<span class="tag tag-ch">Ch. ${escapeHtml(chapter)}</span>`);
    if (isMulti) {
      tags.push(`<span class="tag tag-multi">Select ${correctIndices.length}</span>`);
    }
    const examTags = (exams || []).map(ex => typeof ex === "string"
      ? `<span class="tag tag-exam">${escapeHtml(ex)}</span>`
      : `<span class="tag ${ex.paper.endsWith("UG") ? "tag-ug" : "tag-pg"}">${escapeHtml(ex.label)} · Q${ex.number}${ex.variant ? " · variant" : ""}</span>`);
    if (showInvertedTag && isInverted) {
      tags.push(`<span class="tag tag-inv">Inverted Stem</span>`);
    }

    const letters = ["a", "b", "c", "d", "e", "f"];
    const optsHtml = options
      .map((optText, idx) => {
        const isSel = selectedSet && selectedSet.has(idx);
        const isAns = correctIndices.includes(idx);
        const classes = ["opt-btn"];
        if (isMulti) classes.push("multi");
        if (revealed) {
          if (isAns) classes.push("correct");
          else if (isSel && !isAns) classes.push("wrong");
        } else if (isSel) {
          classes.push("selected");
        }
        const mark = revealed
          ? isAns
            ? "✓"
            : isSel
            ? "×"
            : ""
          : isSel
          ? "✓"
          : "";
        return `
          <button type="button" class="${classes.join(" ")}" data-opt="${idx}" ${revealed ? "disabled" : ""}>
            <span class="opt-indicator">${mark}</span>
            <span><strong>${letters[idx]}.</strong> ${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    let footerHtml = "";
    if (!revealed && isMulti && onCheckMulti) {
      footerHtml = `
        <div class="q-actions">
          <span class="q-note">Checkbox question: select all correct options (${correctIndices.length}) then check.</span>
          <button type="button" class="btn-primary check-multi-btn" ${!selectedSet || selectedSet.size === 0 ? "disabled" : ""}>Check Answer</button>
        </div>
      `;
    } else if (revealed) {
      const fbText =
        selectedSet && selectedSet.size > 0
          ? isCorrect
            ? "Correct"
            : `Incorrect — correct: ${correctIndices.map((i) => letters[i].toUpperCase()).join(", ")}`
          : `Answer: ${correctIndices.map((i) => letters[i].toUpperCase()).join(", ")}`;
      const fbCls = selectedSet && selectedSet.size > 0 ? (isCorrect ? "ok" : "err") : "";
      footerHtml = `
        <div class="q-actions">
          <span class="q-feedback ${fbCls}">${fbText}</span>
          <span class="q-note">${escapeHtml(answerSource ? `${answerSource} · ${ref || ""}` : ref || "")}</span>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="q-top">
        <div class="q-tags">${tags.join("")}</div>
        <p class="q-stem"><span class="q-num">${index}.</span>${escapeHtml(stem)}</p>
        ${examTags.length ? `<div class="past-refs"><span class="source-label">Past final:</span> ${examTags.join("")}</div>` : ""}
      </div>
      <div class="q-options">${optsHtml}</div>
      ${footerHtml}
    `;

    if (!revealed && onSelectOption) {
      card.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => onSelectOption(Number(btn.dataset.opt), isMulti));
      });
    }
    const checkBtn = card.querySelector(".check-multi-btn");
    if (checkBtn && onCheckMulti) {
      checkBtn.addEventListener("click", onCheckMulti);
    }

    return card;
  }

  // ==================== TAB 1: ALL MCQs ====================
  // Choices such as "b and c" refer to the original letters. Never shuffle them.
  function canShuffle(options) {
    return !options.some(t => /^(?:both\s+)?[a-f](?:\s*,|\s+and\s+|\s*,\s*and\s+)/i.test(t) || /all of the above|none of the above/i.test(t));
  }
  function initAllOrders(shuffle) {
    FINAL_MCQ_BANK.forEach((q) => {
      const base = q.options.map((_, i) => i);
      state.allOrders[q.id] = shuffle && canShuffle(q.options) ? shuffleArray(base) : base;
    });
  }
  initAllOrders(false);

  function renderAllMcqs() {
    const list = document.getElementById("allMcqList");
    const strip = document.getElementById("allMcqScoreStrip");
    const search = state.allSearch.trim().toLowerCase();

    const filtered = FINAL_MCQ_BANK.filter((q) => {
      if (state.allChapter !== "all" && q.chapter !== state.allChapter) return false;
      const refs = q.finalRefs || [];
      const source = state.allFinalSource;
      if (source === "past" && !refs.length) return false;
      if (source === "none" && refs.length) return false;
      if (source === "UG" || source === "PG") {
        if (!refs.some(r => r.paper.endsWith(source))) return false;
      } else if (!["all","past","none"].includes(source) && !refs.some(r => r.paper === source)) return false;
      if (search) {
        const hay = `${q.stem} ${q.options.join(" ")} ${(q.finalAppearances || []).join(" ")}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const answeredCount = Object.keys(state.allChecked).length;
    const correctCount = Object.values(state.allChecked).filter((r) => r.correct).length;
    if (state.allMode === "practice") {
      strip.innerHTML = `
        <span>Showing <strong>${filtered.length}</strong> of ${FINAL_MCQ_BANK.length} final-scope MCQs</span>
        <span>Practice Score: <strong>${correctCount} / ${answeredCount}</strong> answered</span>
      `;
    } else {
      strip.innerHTML = `
        <span>Study Key Mode &mdash; Showing <strong>${filtered.length}</strong> of ${FINAL_MCQ_BANK.length} MCQs (source-key discrepancies flagged)</span>
        <span>Switch to <strong>Practice</strong> to test yourself</span>
      `;
    }

    list.innerHTML = "";
    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">No MCQs match these filters. Use Clear Filters to show the full bank.</div>`;
      return;
    }

    filtered.forEach((q, idx) => {
      const order = state.allOrders[q.id] || q.options.map((_, i) => i);
      const displayedOpts = order.map((origIdx) => q.options[origIdx]);
      const displayedCorrect = q.answers.map((origAns) => order.indexOf(origAns)).sort((a, b) => a - b);
      const sel = state.allSelections[q.id] || new Set();
      const isRevealed = state.allMode === "study" || Boolean(state.allChecked[q.id]);

      const card = buildQuestionCard({
        index: q.id.split("-")[1],
        sourceId: "PDF Q" + q.id.split("-")[1],
        stem: q.stem,
        options: displayedOpts,
        correctIndices: displayedCorrect,
        chapter: q.chapter,
        exams: q.finalRefs || [],
        answerSource: "PDF red-marked answer",
        ref: q.keyNote ? `${q.ref} | KEY CAUTION: ${q.keyNote}` : q.ref,
        isInverted: false,
        selectedSet: sel,
        revealed: isRevealed,
        showInvertedTag: false,
        onSelectOption: (optIdx, isMulti) => {
          if (state.allMode === "study" || state.allChecked[q.id]) return;
          if (!state.allSelections[q.id]) state.allSelections[q.id] = new Set();
          if (isMulti) {
            if (state.allSelections[q.id].has(optIdx)) state.allSelections[q.id].delete(optIdx);
            else state.allSelections[q.id].add(optIdx);
          } else {
            state.allSelections[q.id] = new Set([optIdx]);
            const ok = setsEqual(state.allSelections[q.id], displayedCorrect);
            state.allChecked[q.id] = { correct: ok };
            persistState();
          }
          renderAllMcqs();
        },
        onCheckMulti: () => {
          const cur = state.allSelections[q.id] || new Set();
          if (cur.size === 0) return;
          state.allChecked[q.id] = { correct: setsEqual(cur, displayedCorrect) };
          persistState();
          renderAllMcqs();
        }
      });
      list.appendChild(card);
    });
  }

  document.querySelectorAll("[data-all-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.allMode = btn.dataset.allMode;
      document.querySelectorAll("[data-all-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      renderAllMcqs();
    });
  });

  document.querySelectorAll("#chapterFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.allChapter = chip.dataset.ch;
      document.querySelectorAll("#chapterFilters .chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderAllMcqs();
    });
  });

  const finalSourceFilter = document.getElementById("finalSourceFilter");
  // Populate exact paper options and counts from actual data, not hard-coded labels.
  for (const [key,paper] of Object.entries(FINAL_EXAM_MCQ_PAPERS)) {
    finalSourceFilter.add(new Option(`${paper.name} (${paper.questions.length})`, key));
  }
  for (const option of finalSourceFilter.options) {
    const count = FINAL_MCQ_BANK.filter(q => option.value === "all" ||
      (option.value === "past" && q.finalRefs.length) ||
      (option.value === "none" && !q.finalRefs.length) ||
      (["UG","PG"].includes(option.value) && q.finalRefs.some(r=>r.paper.endsWith(option.value)))).length;
    if (["all","past","none","UG","PG"].includes(option.value)) option.textContent += ` (${count})`;
  }
  finalSourceFilter.addEventListener("change", e => {
    state.allFinalSource = e.target.value;
    renderAllMcqs();
  });
  document.getElementById("clearMcqFilters").addEventListener("click", () => {
    state.allFinalSource = "all"; state.allChapter = "all"; state.allSearch = "";
    finalSourceFilter.value = "all"; document.getElementById("mcqSearch").value = "";
    document.querySelectorAll("#chapterFilters .chip").forEach(c => c.classList.toggle("active",c.dataset.ch==="all"));
    renderAllMcqs();
  });

  document.getElementById("mcqSearch").addEventListener("input", (e) => {
    state.allSearch = e.target.value;
    renderAllMcqs();
  });

  document.getElementById("shuffleAllBtn").addEventListener("click", () => {
    initAllOrders(true);
    state.allSelections = {};
    state.allChecked = {};
    persistState();
    renderAllMcqs();
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    initAllOrders(false);
    state.allSelections = {};
    state.allChecked = {};
    persistState();
    renderAllMcqs();
  });

  // ==================== TAB 3: EXAM SIMULATOR (RANDOMIZED & INVERTED) ====================
  function stopSimTimer() {
    if (state.simTimerId) {
      clearInterval(state.simTimerId);
      state.simTimerId = null;
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById("simTimerDisplay");
    if (!state.simTimed) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    const m = Math.floor(state.simSecondsLeft / 60);
    const s = state.simSecondsLeft % 60;
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("urgent", state.simSecondsLeft <= 60);
  }

  function startSimTimer() {
    stopSimTimer();
    if (!state.simTimed) {
      updateTimerDisplay();
      return;
    }
    state.simSecondsLeft = 600;
    updateTimerDisplay();
    state.simTimerId = setInterval(() => {
      if (state.simSubmitted) {
        stopSimTimer();
        return;
      }
      state.simSecondsLeft--;
      updateTimerDisplay();
      if (state.simSecondsLeft <= 0) {
        stopSimTimer();
        state.simSubmitted = true;
        renderSim();
      }
    }, 1000);
  }

  function pickFromChapter(ch, count) {
    const pool = shuffleArray(FINAL_MCQ_BANK.filter((q) => q.chapter === ch));
    return pool.slice(0, count);
  }

  function generateSimExam() {
    let picked = [];
    if (state.simBlueprint === "2026") {
      // December 29 final blueprint: 10 MCQs, one mark each, all Ch. 5–11.
      picked = shuffleArray(FINAL_MCQ_BANK).slice(0, 10);
    } else if (state.simBlueprint === "balanced") {
      picked = [
        ...pickFromChapter("5", 1),
        ...pickFromChapter("6", 2),
        ...pickFromChapter("7", 1),
        ...pickFromChapter("8", 1),
        ...pickFromChapter("9", 2),
        ...pickFromChapter("10", 1),
        ...pickFromChapter("11", 2)
      ];
      picked = shuffleArray(picked);

    } else {
      picked = shuffleArray(FINAL_MCQ_BANK).slice(0, 15);
    }

    // Build randomized & optionally inverted instances
    state.simQuestions = picked.map((q) => {
      const canInvert = Boolean(q.invertedStem);
      const shouldInvert = state.simInvert && canInvert && Math.random() < 0.5;
      const baseCorrect = shouldInvert
        ? q.options.map((_, i) => i).filter((i) => !q.answers.includes(i))
        : q.answers.slice();

      const baseOrder = q.options.map((_, i) => i);
      const order = canShuffle(q.options) ? shuffleArray(baseOrder) : baseOrder;
      const shuffledOpts = order.map((origIdx) => q.options[origIdx]);
      const shuffledCorrect = baseCorrect.map((origAns) => order.indexOf(origAns)).sort((a, b) => a - b);

      return {
        sourceId: q.id,
        chapter: q.chapter,
        stem: shouldInvert ? q.invertedStem : q.stem,
        options: shuffledOpts,
        answers: shuffledCorrect,
        isInverted: shouldInvert,
        ref: q.keyNote ? `${q.ref} | KEY CAUTION: ${q.keyNote}` : q.ref
      };
    });

    // Guarantee at least 2 inverted stems if inversion is enabled and enough invertible Qs exist
    if (state.simInvert) {
      const currentInverted = state.simQuestions.filter((x) => x.isInverted).length;
      if (currentInverted < 2) {
        let needed = 2 - currentInverted;
        for (let i = 0; i < state.simQuestions.length && needed > 0; i++) {
          const item = state.simQuestions[i];
          const orig = QUESTION_MAP.get(item.sourceId);
          if (!item.isInverted && orig && orig.invertedStem) {
            const complement = item.options.map((_, idx) => idx).filter((idx) => !item.answers.includes(idx));
            item.stem = orig.invertedStem;
            item.answers = complement;
            item.isInverted = true;
            needed--;
          }
        }
      }
    }

    state.simSelections = {};
    state.simSubmitted = false;
    startSimTimer();
    renderSim();
  }

  function renderSim() {
    const status = document.getElementById("simStatus");
    const list = document.getElementById("simList");
    const footer = document.getElementById("simFooter");
    const items = state.simQuestions;
    const invCount = items.filter((q) => q.isInverted).length;

    if (state.simSubmitted) {
      let correct = 0;
      items.forEach((q, idx) => {
        if (setsEqual(state.simSelections[idx] || new Set(), q.answers)) correct++;
      });
      const marks = correct.toFixed(1);
      const maxMarks = items.length.toFixed(1);
      status.className = `sim-status result-banner ${correct === items.length ? "perfect" : ""}`;
      status.innerHTML = `
        <span><strong>Simulation Graded</strong> &middot; ${invCount} inverted stem${invCount === 1 ? "" : "s"} in this run</span>
        <span><strong>${correct} / ${items.length}</strong> correct &middot; <strong>${marks} / ${maxMarks} marks</strong></span>
      `;
    } else {
      const answered = items.filter((_, idx) => state.simSelections[idx] && state.simSelections[idx].size > 0).length;
      status.className = "sim-status";
      status.innerHTML = `
        <span>Eligible answer options shuffled &middot; ${state.simInvert ? "Stem inversion active (read every word!)" : "Original stems only"}</span>
        <span><strong>${answered} / ${items.length}</strong> answered</span>
      `;
    }

    list.innerHTML = "";
    items.forEach((q, idx) => {
      const sel = state.simSelections[idx] || new Set();
      const card = buildQuestionCard({
        index: idx + 1,
        stem: q.stem,
        options: q.options,
        correctIndices: q.answers,
        chapter: q.chapter,
        exams: [],
        ref: q.ref,
        isInverted: q.isInverted,
        selectedSet: sel,
        revealed: state.simSubmitted,
        showInvertedTag: state.simSubmitted,
        onSelectOption: (optIdx, isMulti) => {
          if (state.simSubmitted) return;
          if (!state.simSelections[idx]) state.simSelections[idx] = new Set();
          if (isMulti) {
            if (state.simSelections[idx].has(optIdx)) state.simSelections[idx].delete(optIdx);
            else state.simSelections[idx].add(optIdx);
          } else {
            state.simSelections[idx] = new Set([optIdx]);
          }
          renderSim();
        }
      });
      list.appendChild(card);
    });

    if (!state.simSubmitted) {
      footer.innerHTML = `
        <span class="q-note">Watch for <strong>Select 2 / Select 3</strong> badges — inverting a single-answer "NOT" question turns it into a multi-select!</span>
        <button type="button" class="btn-primary" id="submitSimBtn">Submit Simulation</button>
      `;
      document.getElementById("submitSimBtn").addEventListener("click", () => {
        stopSimTimer();
        state.simSubmitted = true;
        renderSim();
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } else {
      footer.innerHTML = `
        <span class="q-note">Inverted stems are now marked in red so you can see where flips occurred.</span>
        <button type="button" class="btn-primary" id="againSimBtn">Generate Another Exam</button>
      `;
      document.getElementById("againSimBtn").addEventListener("click", () => {
        generateSimExam();
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  document.getElementById("newSimBtn").addEventListener("click", generateSimExam);
  document.getElementById("simBlueprint").addEventListener("change", (e) => {
    state.simBlueprint = e.target.value;
    generateSimExam();
  });
  document.getElementById("simInvertToggle").addEventListener("change", (e) => {
    state.simInvert = e.target.checked;
    generateSimExam();
  });
  document.getElementById("simTimerToggle").addEventListener("change", (e) => {
    state.simTimed = e.target.checked;
    startSimTimer();
  });

  // ==================== PAST FINAL EXAMS (2014–2025) ====================
  function getFinalQuestions() {
    if (state.finalPaper === "all") {
      return Object.values(FINAL_EXAM_MCQ_PAPERS).flatMap(p => p.questions);
    }
    return FINAL_EXAM_MCQ_PAPERS[state.finalPaper].questions;
  }

  function renderFinalExams() {
    const list = document.getElementById("finalExamMcqList");
    const status = document.getElementById("finalExamMcqStatus");
    if (!list || !status) return;
    const questions = getFinalQuestions();
    let correct = 0;
    let attempted = 0;
    for (const q of questions) {
      const selected = state.finalSelections[q.id];
      if (selected && selected.size > 0) {
        attempted++;
        if (setsEqual(selected, q.answers)) correct++;
      }
    }
    const examName = state.finalPaper === "all" ? "All available in-scope finals" : FINAL_EXAM_MCQ_PAPERS[state.finalPaper].name;
    status.textContent = state.finalSubmitted
      ? `${examName} · Score: ${correct}/${questions.length} (1 mark each; checkboxes all-or-nothing)`
      : `${examName} · ${attempted}/${questions.length} answered · ${questions.length} verified in-scope appearances`;
    list.innerHTML = "";
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const selected = state.finalSelections[q.id] || new Set();
      const card = buildQuestionCard({
        index: q.number,
        stem: q.stem,
        options: q.options,
        correctIndices: q.answers,
        chapter: q.chapter,
        exams: [`${q.paper} · Q${q.number}`],
        answerSource: q.answerSource,
        ref: q.keyNote ? `${q.ref} | KEY CAUTION: ${q.keyNote}` : q.ref,
        isInverted: false,
        selectedSet: selected,
        revealed: state.finalSubmitted,
        showInvertedTag: false,
        onSelectOption: (idx, multi) => {
          if (state.finalSubmitted) return;
          if (!state.finalSelections[q.id]) state.finalSelections[q.id] = new Set();
          if (multi) {
            if (state.finalSelections[q.id].has(idx)) state.finalSelections[q.id].delete(idx);
            else state.finalSelections[q.id].add(idx);
          } else {
            state.finalSelections[q.id] = new Set([idx]);
          }
          renderFinalExams();
        },
        onCheckMulti: null
      });
      list.appendChild(card);
    }
  }

  document.getElementById("finalPaperSelector")?.addEventListener("change", e => {
    state.finalPaper = e.target.value;
    state.finalSubmitted = false;
    state.finalSelections = {};
    renderFinalExams();
  });
  document.getElementById("submitFinalMcqs")?.addEventListener("click", () => {
    state.finalSubmitted = true;
    renderFinalExams();
  });
  document.getElementById("resetFinalMcqs")?.addEventListener("click", () => {
    state.finalSelections = {};
    state.finalSubmitted = false;
    renderFinalExams();
  });

  // ==================== TAB 4: GIVE AN EXAMPLE ====================
  function renderGiveExamples() {
    const list = document.getElementById("exampleList");
    const filtered = PROFESSOR_EXAMPLES.filter(ex => {
      const tier=state.exTier, cat=ex.category;
      const matchesTier=tier==="all" || (tier==="ug" && cat==="Undergraduate final") ||
        (tier==="pg" && cat==="Postgraduate final only") || (tier==="theory" && cat==="Related final theory") ||
        (tier==="2" && ex.tier===2) || (tier==="3" && ex.tier===3);
      return matchesTier && (state.exChapter==="all" || ex.chapters.includes(state.exChapter)) &&
        `${ex.heading} ${ex.ref} ${ex.category}`.toLowerCase().includes(state.exSearch.trim().toLowerCase());
    });
    document.getElementById("exampleScoreStrip").textContent = `Showing ${filtered.length} of ${PROFESSOR_EXAMPLES.length} examples`;
    list.innerHTML = filtered.length ? "" : '<div class="empty-state">No examples match these filters. Clear filters to see every topic.</div>';
    filtered.forEach((ex) => {
      const hidden = Boolean(state.exHidden[ex.id]);
      const mastered = Boolean(state.exMastered[ex.id]);
      const tierCls = ex.category==="Undergraduate final" ? "tag-ug" : ex.category==="Postgraduate final only" ? "tag-pg" : ex.tier===2 ? "tag-multi" : "tag-exam";
      const evidence = ex.examRefs.map(r => `<span class="tag ${r.level==="UG"?"tag-ug":"tag-pg"}">${escapeHtml(r.year+" "+r.month+" "+r.level+" "+r.question)}${r.kind==="theory"?" · theory":""}</span>`);
      if (ex.lectureFlag) evidence.push('<span class="tag tag-multi">Lecture evidence</span>');
      if (ex.otherExamFlag) evidence.push('<span class="tag tag-exam">Non-final exam evidence</span>');

      const card = document.createElement("article");
      card.className = `ex-card ${mastered ? "mastered" : ""}`;
      card.innerHTML = `
        <div class="ex-head">
          <div>
            <div class="ex-meta"><span class="ex-id">${escapeHtml(ex.id)} · Ch. ${escapeHtml(ex.chapters.join(" / "))}</span><span class="tag ${tierCls}">${escapeHtml(ex.category)}</span></div>
            <p class="ex-prompt">${escapeHtml(ex.heading || ex.prompt)}</p>
            <div class="past-refs">${evidence.join("")}</div>
            <details class="ex-sources"><summary>View exact sources and answer evidence</summary><p>${escapeHtml(ex.ref)}</p><p>${escapeHtml(ex.sourceConfidence || "")}</p></details>
          </div>
        </div>
        <div class="ex-body" ${hidden ? "hidden" : ""}>
          <pre class="ex-code"><code>${escapeHtml(ex.code)}</code></pre>
          <p class="ex-answer"><strong>Why it works:</strong> ${escapeHtml(ex.answer)}</p>
        </div>
        <div class="ex-foot">
          <button type="button" class="btn-secondary toggle-ex-btn">${hidden ? "Reveal Answer" : "Hide Answer"}</button>
          <label class="mastery-check">
            <input type="checkbox" ${mastered ? "checked" : ""} />
            <span>${mastered ? "Mastered" : "Mark as mastered"}</span>
          </label>
        </div>
      `;

      card.querySelector(".toggle-ex-btn").addEventListener("click", () => {
        state.exHidden[ex.id] = !state.exHidden[ex.id];
        renderGiveExamples();
      });

      card.querySelector(".mastery-check input").addEventListener("change", (e) => {
        state.exMastered[ex.id] = e.target.checked;
        persistState();
        renderGiveExamples();
      });

      list.appendChild(card);
    });
  }

  document.querySelectorAll("#tierFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.exTier = chip.dataset.tier;
      document.querySelectorAll("#tierFilters .chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderGiveExamples();
    });
  });

  const exampleChapter = document.getElementById("exampleChapter");
  const exampleSearch = document.getElementById("exampleSearch");
  exampleChapter.addEventListener("change", e => {state.exChapter=e.target.value;renderGiveExamples();});
  exampleSearch.addEventListener("input", e => {state.exSearch=e.target.value;renderGiveExamples();});
  document.getElementById("clearExampleFilters").addEventListener("click", () => {
    state.exTier="all";state.exChapter="all";state.exSearch="";
    exampleChapter.value="all";exampleSearch.value="";
    document.querySelectorAll("#tierFilters .chip").forEach(c=>c.classList.toggle("active",c.dataset.tier==="all"));
    renderGiveExamples();
  });
  document.getElementById("toggleAllExamplesBtn").addEventListener("click", (e) => {
    state.exAllHidden = !state.exAllHidden;
    PROFESSOR_EXAMPLES.forEach((ex) => {
      state.exHidden[ex.id] = state.exAllHidden;
    });
    e.target.textContent = state.exAllHidden ? "Reveal All Answers" : "Hide All Answers";
    renderGiveExamples();
  });

  document.getElementById("resetExamplesBtn").addEventListener("click", () => {
    state.exMastered = {};
    persistState();
    renderGiveExamples();
  });

  // Initial render
  updateGlobalProgress();
  renderAllMcqs();
  renderFinalExams();
  generateSimExam();
  renderGiveExamples();
})();

