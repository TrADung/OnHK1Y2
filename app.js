/* =========================================================
   ONHK1Y2 EDITORIAL ENGINE · MULTI-SUBJECT LOGIC
   ========================================================= */

(function () {
  const STORAGE_KEY = "onhk1y2_editorial_progress_v1";
  const THEME_KEY = "onhk1y2_editorial_theme";

  const subjects = window.STUDY_DATA?.subjects || [];
  if (!subjects.length) return;

  // Load saved progress
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Không thể đọc tiến độ từ localStorage:", e);
    }
    return { subjects: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn("Không thể lưu tiến độ:", e);
    }
  }

  function ensureSubjectProgress(subjectId) {
    if (!state.progress.subjects[subjectId]) {
      state.progress.subjects[subjectId] = {
        mcq: {}, // { [questionId]: { selected: number, isCorrect: boolean } }
        short: {}, // { [shortId]: 'hard' | 'medium' | 'easy' }
        essay: {} // { [essayId]: boolean }
      };
    }
    return state.progress.subjects[subjectId];
  }

  // Application State
  const state = {
    activeSubjectId: subjects[0].id,
    activeTab: "quiz",
    progress: loadProgress(),
    quiz: {
      chapter: "all",
      mode: "practice",
      wrongOnly: false,
      pool: [],
      currentIndex: 0,
      timerSeconds: 900,
      timerInterval: null
    }
  };

  // DOM References
  const dom = {
    themeToggle: document.getElementById("themeToggle"),
    navTabs: document.querySelectorAll(".nav-tab"),
    tabViews: document.querySelectorAll(".tab-view"),
    semesterProgressSummary: document.getElementById("semesterProgressSummary"),
    subjectGrid: document.getElementById("subjectGrid"),
    activeSubjectBanner: document.getElementById("activeSubjectBanner"),

    // Quiz
    quizChapterFilter: document.getElementById("quizChapterFilter"),
    quizModeSelect: document.getElementById("quizModeSelect"),
    wrongOnlyBtn: document.getElementById("wrongOnlyBtn"),
    wrongCountBadge: document.getElementById("wrongCountBadge"),
    shuffleQuizBtn: document.getElementById("shuffleQuizBtn"),
    hudQuestionIndex: document.getElementById("hudQuestionIndex"),
    hudScore: document.getElementById("hudScore"),
    hudTimerBox: document.getElementById("hudTimerBox"),
    hudTimer: document.getElementById("hudTimer"),
    quizContainer: document.getElementById("quizContainer"),

    // Short Answer
    shortSearchInput: document.getElementById("shortSearchInput"),
    shortMasteryFilter: document.getElementById("shortMasteryFilter"),
    shortContainer: document.getElementById("shortContainer"),

    // Essay
    essayContainer: document.getElementById("essayContainer"),

    // Stats
    statsContainer: document.getElementById("statsContainer"),
    resetProgressBtn: document.getElementById("resetProgressBtn")
  };

  // =========================================================
  // THEME MANAGEMENT
  // =========================================================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeIcon(saved);
  }

  function updateThemeIcon(theme) {
    const icon = dom.themeToggle.querySelector("i");
    icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
  }

  dom.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
  });

  // =========================================================
  // HELPERS
  // =========================================================
  function getActiveSubject() {
    return subjects.find((s) => s.id === state.activeSubjectId) || subjects[0];
  }

  function calculateSubjectMastery(sub) {
    const prog = ensureSubjectProgress(sub.id);
    const totalItems = sub.mcq.length + sub.shortAnswers.length + sub.essays.length;
    if (totalItems === 0) return 0;

    const mcqCorrect = sub.mcq.filter((q) => prog.mcq[q.id]?.isCorrect).length;
    const shortLearned = sub.shortAnswers.filter(
      (s) => prog.short[s.id] === "easy" || prog.short[s.id] === "medium"
    ).length;
    const essayDone = sub.essays.filter((e) => prog.essay[e.id]).length;

    return Math.round(((mcqCorrect + shortLearned + essayDone) / totalItems) * 100);
  }

  // =========================================================
  // RENDER SUBJECT BENTO GRID & BANNER
  // =========================================================
  function renderSubjectBentoGrid() {
    let totalPctSum = 0;

    dom.subjectGrid.innerHTML = subjects
      .map((sub) => {
        const pct = calculateSubjectMastery(sub);
        totalPctSum += pct;
        const isActive = sub.id === state.activeSubjectId;
        const totalQ = sub.mcq.length + sub.shortAnswers.length + sub.essays.length;

        return `
          <button class="subject-card ${isActive ? "active" : ""}" data-subject-id="${sub.id}">
            <div>
              <div class="subject-card-top">
                <span class="subject-code">${sub.code}</span>
                <span class="subject-pct">${pct}%</span>
              </div>
              <div class="subject-name">${sub.name}</div>
            </div>
            <div>
              <div class="subject-meta" style="margin-bottom: 6px;">
                ${sub.mcq.length} TN · ${sub.shortAnswers.length} Barem · ${sub.essays.length} Tự luận (${totalQ} mục)
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${pct}%;"></div>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    const avgPct = Math.round(totalPctSum / subjects.length);
    dom.semesterProgressSummary.textContent = `Tiến độ 4 môn: ${avgPct}%`;

    dom.subjectGrid.querySelectorAll(".subject-card").forEach((card) => {
      card.addEventListener("click", () => {
        selectSubject(card.dataset.subjectId);
      });
    });
  }

  function renderActiveSubjectBanner() {
    const sub = getActiveSubject();
    const prog = ensureSubjectProgress(sub.id);
    const mcqDone = Object.keys(prog.mcq).length;
    const mcqCorrect = Object.values(prog.mcq).filter((x) => x.isCorrect).length;

    dom.activeSubjectBanner.innerHTML = `
      <div class="active-subject-title-group">
        <span class="subject-code" style="display:inline-block; margin-bottom:6px;">${sub.code}</span>
        <h2>${sub.name}</h2>
        <p>${sub.subtitle}</p>
      </div>
      <div class="active-subject-badges">
        <span class="stat-pill"><i class="fas fa-check-circle"></i>Đúng TN: ${mcqCorrect}/${sub.mcq.length} (đã làm ${mcqDone})</span>
        <span class="stat-pill"><i class="fas fa-bolt"></i>Barem: ${sub.shortAnswers.length} câu</span>
        <span class="stat-pill"><i class="fas fa-feather-pointed"></i>Tự luận: ${sub.essays.length} chủ đề</span>
      </div>
    `;
  }

  function selectSubject(subjectId) {
    state.activeSubjectId = subjectId;
    state.quiz.chapter = "all";
    state.quiz.wrongOnly = false;
    dom.wrongOnlyBtn.classList.remove("active");
    dom.shortSearchInput.value = "";
    dom.shortMasteryFilter.value = "all";

    populateChapterFilter();
    rebuildQuizPool(false);
    renderAll();
  }

  // =========================================================
  // TAB NAVIGATION
  // =========================================================
  dom.navTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      dom.navTabs.forEach((b) => b.classList.toggle("active", b === btn));
      dom.tabViews.forEach((view) => {
        view.classList.toggle("active", view.id === `view-${state.activeTab}`);
      });

      if (state.activeTab === "stats") {
        renderStatsView();
      }
    });
  });

  // =========================================================
  // QUIZ ENGINE
  // =========================================================
  function populateChapterFilter() {
    const sub = getActiveSubject();
    const chapters = [...new Set(sub.mcq.map((q) => q.chapter))];
    dom.quizChapterFilter.innerHTML =
      `<option value="all">Tất cả chuyên đề (${sub.mcq.length} câu)</option>` +
      chapters.map((ch) => `<option value="${ch}">${ch}</option>`).join("");
  }

  function rebuildQuizPool(shuffle = false) {
    const sub = getActiveSubject();
    const prog = ensureSubjectProgress(sub.id);

    let list = [...sub.mcq];
    if (state.quiz.chapter !== "all") {
      list = list.filter((q) => q.chapter === state.quiz.chapter);
    }
    if (state.quiz.wrongOnly) {
      list = list.filter((q) => prog.mcq[q.id] && !prog.mcq[q.id].isCorrect);
    }

    if (shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }

    state.quiz.pool = list;
    state.quiz.currentIndex = 0;

    // Update wrong count badge
    const wrongCount = sub.mcq.filter((q) => prog.mcq[q.id] && !prog.mcq[q.id].isCorrect).length;
    dom.wrongCountBadge.textContent = wrongCount;
  }

  function startOrStopExamTimer() {
    if (state.quiz.timerInterval) {
      clearInterval(state.quiz.timerInterval);
      state.quiz.timerInterval = null;
    }

    if (state.quiz.mode === "exam") {
      dom.hudTimerBox.style.display = "flex";
      state.quiz.timerSeconds = 15 * 60;
      updateTimerDisplay();
      state.quiz.timerInterval = setInterval(() => {
        state.quiz.timerSeconds--;
        updateTimerDisplay();
        if (state.quiz.timerSeconds <= 0) {
          clearInterval(state.quiz.timerInterval);
          alert("Hết thời gian thi thử 15 phút! Hãy xem lại kết quả bên dưới.");
        }
      }, 1000);
    } else {
      dom.hudTimerBox.style.display = "none";
    }
  }

  function updateTimerDisplay() {
    const m = String(Math.floor(state.quiz.timerSeconds / 60)).padStart(2, "0");
    const s = String(state.quiz.timerSeconds % 60).padStart(2, "0");
    dom.hudTimer.textContent = `${m}:${s}`;
  }

  function renderQuizView() {
    const sub = getActiveSubject();
    const prog = ensureSubjectProgress(sub.id);
    const pool = state.quiz.pool;

    const wrongCount = sub.mcq.filter((q) => prog.mcq[q.id] && !prog.mcq[q.id].isCorrect).length;
    dom.wrongCountBadge.textContent = wrongCount;

    const answeredInPool = pool.filter((q) => prog.mcq[q.id]).length;
    const correctInPool = pool.filter((q) => prog.mcq[q.id]?.isCorrect).length;
    dom.hudScore.textContent = `${correctInPool} / ${answeredInPool}`;

    if (!pool.length) {
      dom.hudQuestionIndex.textContent = "0 / 0";
      dom.quizContainer.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-check-double" style="font-size:2rem; color:var(--accent-moss); margin-bottom:10px;"></i>
          <p><strong>Không có câu hỏi nào trong bộ lọc hiện tại.</strong></p>
          <p style="font-size:0.88rem; margin-top:4px;">Hãy tắt chế độ "Ôn câu sai" hoặc chọn tất cả chuyên đề.</p>
        </div>
      `;
      return;
    }

    if (state.quiz.currentIndex >= pool.length) {
      state.quiz.currentIndex = 0;
    }

    const q = pool[state.quiz.currentIndex];
    const userRecord = prog.mcq[q.id];
    const letters = ["A", "B", "C", "D"];

    dom.hudQuestionIndex.textContent = `${state.quiz.currentIndex + 1} / ${pool.length}`;

    dom.quizContainer.innerHTML = `
      <article class="quiz-card">
        <span class="quiz-chapter-tag">${q.chapter}</span>
        <div class="quiz-question-text">Câu ${state.quiz.currentIndex + 1}: ${q.question}</div>

        <div class="options-list">
          ${q.options
            .map((opt, idx) => {
              let cls = "option-btn";
              if (userRecord) {
                if (idx === q.answer) cls += " correct";
                else if (idx === userRecord.selected) cls += " wrong";
              }
              return `
                <button class="${cls}" data-opt-idx="${idx}">
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          userRecord
            ? `
          <div class="explanation-box">
            <strong><i class="fas fa-book-open"></i> Giải thích chi tiết:</strong>
            ${q.explanation}
          </div>
        `
            : ""
        }

        <div class="quiz-nav-footer">
          <button class="btn-outline" id="prevQuestionBtn" ${state.quiz.currentIndex === 0 ? "disabled" : ""}>
            <i class="fas fa-arrow-left"></i> Câu trước
          </button>

          ${
            userRecord
              ? `<button class="btn-outline" id="retrySingleBtn"><i class="fas fa-rotate-right"></i> Làm lại câu này</button>`
              : `<span></span>`
          }

          <button class="btn-primary" id="nextQuestionBtn" ${
            state.quiz.currentIndex === pool.length - 1 ? "disabled" : ""
          }>
            Câu tiếp <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </article>
    `;

    // Bind Option Clicks
    dom.quizContainer.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedIdx = Number(btn.dataset.optIdx);
        prog.mcq[q.id] = {
          selected: selectedIdx,
          isCorrect: selectedIdx === q.answer
        };
        saveProgress();
        renderSubjectBentoGrid();
        renderActiveSubjectBanner();
        renderQuizView();
      });
    });

    // Prev / Next / Retry
    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    const retryBtn = document.getElementById("retrySingleBtn");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.quiz.currentIndex > 0) {
          state.quiz.currentIndex--;
          renderQuizView();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.quiz.currentIndex < pool.length - 1) {
          state.quiz.currentIndex++;
          renderQuizView();
        }
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        delete prog.mcq[q.id];
        saveProgress();
        renderSubjectBentoGrid();
        renderActiveSubjectBanner();
        renderQuizView();
      });
    }
  }

  dom.quizChapterFilter.addEventListener("change", (e) => {
    state.quiz.chapter = e.target.value;
    rebuildQuizPool(false);
    renderQuizView();
  });

  dom.quizModeSelect.addEventListener("change", (e) => {
    state.quiz.mode = e.target.value;
    if (state.quiz.mode === "exam") {
      rebuildQuizPool(true);
    }
    startOrStopExamTimer();
    renderQuizView();
  });

  dom.wrongOnlyBtn.addEventListener("click", () => {
    state.quiz.wrongOnly = !state.quiz.wrongOnly;
    dom.wrongOnlyBtn.classList.toggle("active", state.quiz.wrongOnly);
    rebuildQuizPool(false);
    renderQuizView();
  });

  dom.shuffleQuizBtn.addEventListener("click", () => {
    rebuildQuizPool(true);
    renderQuizView();
  });

  // Keyboard shortcuts for Quiz tab
  document.addEventListener("keydown", (e) => {
    if (state.activeTab !== "quiz") return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;

    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const lower = e.key.toLowerCase();

    if (lower in keyMap) {
      const optBtns = dom.quizContainer.querySelectorAll(".option-btn");
      if (optBtns[keyMap[lower]]) optBtns[keyMap[lower]].click();
    } else if (e.key === "ArrowRight") {
      const nextBtn = document.getElementById("nextQuestionBtn");
      if (nextBtn && !nextBtn.disabled) nextBtn.click();
    } else if (e.key === "ArrowLeft") {
      const prevBtn = document.getElementById("prevQuestionBtn");
      if (prevBtn && !prevBtn.disabled) prevBtn.click();
    }
  });

  // =========================================================
  // SHORT ANSWER BAREM (ACTIVE RECALL)
  // =========================================================
  function renderShortView() {
    const sub = getActiveSubject();
    const prog = ensureSubjectProgress(sub.id);
    const keyword = dom.shortSearchInput.value.trim().toLowerCase();
    const filter = dom.shortMasteryFilter.value;

    const items = sub.shortAnswers.filter((item) => {
      const rating = prog.short[item.id] || "unrated";
      if (filter !== "all" && rating !== filter) return false;
      if (keyword) {
        const hay = `${item.question} ${item.answer} ${(item.keywords || []).join(" ")}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });

    if (!items.length) {
      dom.shortContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p>Không tìm thấy thẻ Barem phù hợp với bộ lọc.</p>
        </div>
      `;
      return;
    }

    dom.shortContainer.innerHTML = items
      .map((item) => {
        const rating = prog.short[item.id] || "";
        return `
          <article class="recall-card" data-short-id="${item.id}">
            <div>
              <span class="quiz-chapter-tag">${item.chapter}</span>
              <h3 class="recall-q">${item.question}</h3>
            </div>

            <div class="recall-answer-panel hidden" id="ans-${item.id}">
              <div>${item.answer}</div>
              ${
                item.keywords?.length
                  ? `<div class="recall-keywords">${item.keywords
                      .map((kw) => `<span class="keyword-chip"># ${kw}</span>`)
                      .join("")}</div>`
                  : ""
              }
            </div>

            <div class="recall-actions">
              <button class="btn-outline toggle-barem-btn" data-target="ans-${item.id}">
                <i class="fas fa-eye"></i> Hiện Barem
              </button>

              <div class="rating-pills">
                <button class="rate-btn ${rating === "hard" ? "active" : ""}" data-rate="hard">Chưa nhớ</button>
                <button class="rate-btn ${rating === "medium" ? "active" : ""}" data-rate="medium">Tạm ổn</button>
                <button class="rate-btn ${rating === "easy" ? "active" : ""}" data-rate="easy">Đã thuộc</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    dom.shortContainer.querySelectorAll(".toggle-barem-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.dataset.target);
        const isHidden = panel.classList.toggle("hidden");
        btn.innerHTML = isHidden
          ? `<i class="fas fa-eye"></i> Hiện Barem`
          : `<i class="fas fa-eye-slash"></i> Ẩn Barem`;
      });
    });

    dom.shortContainer.querySelectorAll(".rate-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".recall-card");
        const shortId = card.dataset.shortId;
        prog.short[shortId] = btn.dataset.rate;
        saveProgress();
        renderSubjectBentoGrid();
        renderShortView();
      });
    });
  }

  dom.shortSearchInput.addEventListener("input", renderShortView);
  dom.shortMasteryFilter.addEventListener("change", renderShortView);

  // =========================================================
  // ESSAY RUBRICS
  // =========================================================
  function renderEssayView() {
    const sub = getActiveSubject();
    const prog = ensureSubjectProgress(sub.id);

    dom.essayContainer.innerHTML = sub.essays
      .map((es, index) => {
        const isDone = Boolean(prog.essay[es.id]);
        return `
          <article class="essay-card">
            <div class="essay-header" data-essay-toggle="${es.id}">
              <div>
                <span class="quiz-chapter-tag">Câu tự luận ${index + 1}</span>
                <h3>${es.title}</h3>
              </div>
              <button class="btn-outline" type="button">
                <i class="fas fa-chevron-down"></i> Dàn ý chấm điểm
              </button>
            </div>

            <div class="essay-body hidden" id="essay-body-${es.id}">
              <ol class="rubric-list">
                ${es.rubric.map((point) => `<li>${point}</li>`).join("")}
              </ol>
              ${
                es.note
                  ? `<div class="explanation-box"><strong>Gợi ý mở rộng ăn điểm:</strong>${es.note}</div>`
                  : ""
              }
              <div style="margin-top: 14px; display: flex; justify-content: flex-end;">
                <button class="btn-primary mark-essay-btn" data-essay-id="${es.id}">
                  <i class="fas ${isDone ? "fa-circle-check" : "fa-check"}"></i>
                  ${isDone ? "Đã ôn xong câu này" : "Đánh dấu đã nắm dàn ý"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    dom.essayContainer.querySelectorAll("[data-essay-toggle]").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        const body = document.getElementById(`essay-body-${hdr.dataset.essayToggle}`);
        body.classList.toggle("hidden");
      });
    });

    dom.essayContainer.querySelectorAll(".mark-essay-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.essayId;
        prog.essay[id] = !prog.essay[id];
        saveProgress();
        renderSubjectBentoGrid();
        renderEssayView();
      });
    });
  }

  // =========================================================
  // STATS VIEW (ALL 4 SUBJECTS)
  // =========================================================
  function renderStatsView() {
    dom.statsContainer.innerHTML = subjects
      .map((sub) => {
        const prog = ensureSubjectProgress(sub.id);
        const pct = calculateSubjectMastery(sub);
        const mcqDone = Object.keys(prog.mcq).length;
        const mcqCorrect = Object.values(prog.mcq).filter((x) => x.isCorrect).length;
        const shortEasy = Object.values(prog.short).filter((r) => r === "easy").length;
        const shortHard = Object.values(prog.short).filter((r) => r === "hard").length;
        const essayDone = Object.values(prog.essay).filter(Boolean).length;

        return `
          <div class="stats-course-card">
            <div class="subject-card-top">
              <span class="subject-code">${sub.code}</span>
              <span class="subject-pct">${pct}% hoàn thành</span>
            </div>
            <h3>${sub.name}</h3>

            <div class="progress-track" style="margin-bottom: 14px;">
              <div class="progress-fill" style="width: ${pct}%;"></div>
            </div>

            <div class="stats-row">
              <span>Trắc nghiệm đã làm</span>
              <strong>${mcqDone} / ${sub.mcq.length}</strong>
            </div>
            <div class="stats-row">
              <span>Trắc nghiệm trả lời đúng</span>
              <strong style="color: var(--accent-moss);">${mcqCorrect} câu</strong>
            </div>
            <div class="stats-row">
              <span>Barem đã thuộc / Cần ôn</span>
              <strong>${shortEasy} thuộc · ${shortHard} chưa nhớ</strong>
            </div>
            <div class="stats-row">
              <span>Tự luận trọng tâm</span>
              <strong>${essayDone} / ${sub.essays.length} chủ đề</strong>
            </div>
          </div>
        `;
      })
      .join("");
  }

  dom.resetProgressBtn.addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập của cả 4 môn học?")) {
      state.progress = { subjects: {} };
      saveProgress();
      rebuildQuizPool(false);
      renderAll();
      renderStatsView();
    }
  });

  // =========================================================
  // INITIALIZE
  // =========================================================
  function renderAll() {
    renderSubjectBentoGrid();
    renderActiveSubjectBanner();
    renderQuizView();
    renderShortView();
    renderEssayView();
  }

  initTheme();
  populateChapterFilter();
  rebuildQuizPool(false);
  renderAll();
})();
