
const EXAMS = [
  { code: "POS 351 (AI)", name: "Trí tuệ nhân tạo (Đã có web riêng)", time: "18:00 • 18/12/2026", room: "Tòa E - HK", iso: "2026-12-18T18:00:00+07:00", external: true },
  { code: "DTE CS 231", name: "Asia Community with IT", time: "18:00 • 22/12/2026", room: "254 NVL", iso: "2026-12-22T18:00:00+07:00", tab: "cs231" },
  { code: "CR 250", name: "Kiến trúc Máy tính & Hệ điều hành", time: "15:30 • 24/12/2026", room: "254 NVL", iso: "2026-12-24T15:30:00+07:00", tab: "cr250" },
  { code: "CMU-CS 376", name: "An toàn mạng & Mật mã học", time: "07:30 • 27/12/2026", room: "Tòa E - HK", iso: "2026-12-27T07:30:00+07:00", tab: "cs376" }
];

const state = {
  activeTab: "roadmap",
  roadmapFilter: "ALL",
  completedSessions: JSON.parse(localStorage.getItem("onhk1y2_sessions") || "{}"),
  wrongIds: JSON.parse(localStorage.getItem("onhk1y2_wrong") || '{"cs231":[],"cr250":[],"cs376":[]}'),
  subTabs: { cs231: "mcq", cr250: "mcq", cs376: "mcq", vocab: "table" },
  quizState: {
    cs231: { mode: "study", module: "ALL", search: "", userAns: {}, submitted: false, subset: null },
    cr250: { mode: "study", module: "ALL", search: "", userAns: {}, submitted: false, subset: null },
    cs376: { mode: "study", module: "ALL", search: "", userAns: {}, submitted: false, subset: null }
  },
  vocabFilter: { subject: "ALL", search: "" }
};

function saveProgress() {
  localStorage.setItem("onhk1y2_sessions", JSON.stringify(state.completedSessions));
  localStorage.setItem("onhk1y2_wrong", JSON.stringify(state.wrongIds));
}

// 1. RENDER EXAM STRIP & COUNTDOWN
function renderExamStrip() {
  const strip = document.getElementById("examStrip");
  const now = new Date();
  strip.innerHTML = EXAMS.map(ex => {
    const target = new Date(ex.iso);
    const diff = target - now;
    let cdText = "";
    if (diff <= 0) {
      cdText = "✅ Đã hoàn thành ca thi";
    } else {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      cdText = `⏳ Còn ${d} ngày ${h} giờ ${m} phút`;
    }
    return `
      <div class="exam-card ${ex.external ? 'done-sub' : ''}" ${ex.tab ? `onclick="switchTab('${ex.tab}')" style="cursor:pointer"` : ""}>
        <div class="exam-card-top">
          <span class="exam-code">${ex.code}</span>
          <span class="exam-room"><i class="fa-solid fa-location-dot"></i> ${ex.room}</span>
        </div>
        <div class="exam-name">${ex.name}</div>
        <div class="exam-time"><i class="fa-regular fa-clock"></i> ${ex.time}</div>
        <div class="countdown-badge">${cdText}</div>
      </div>
    `;
  }).join("");
}

// 2. TAB SWITCHING
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
  if (tabId === "roadmap") renderRoadmap();
  if (tabId === "cs231") renderSubject("cs231");
  if (tabId === "cr250") renderSubject("cr250");
  if (tabId === "cs376") renderSubject("cs376");
  if (tabId === "vocab") renderVocab();
}

document.getElementById("mainNav").addEventListener("click", e => {
  const btn = e.target.closest(".nav-btn");
  if (btn) switchTab(btn.dataset.tab);
});

// 3. ROADMAP RENDER
function renderRoadmap() {
  const grid = document.getElementById("roadmapGrid");
  const stats = document.getElementById("roadmapStats");
  let total = 0, done = 0;
  ROADMAP_DATA.forEach(day => day.sessions.forEach(s => {
    total++;
    if (state.completedSessions[s.id]) done++;
  }));
  const pct = total ? Math.round((done / total) * 100) : 0;
  stats.innerHTML = `
    <div class="stat-box">Hoàn thành: <strong>${done}/${total}</strong> phiên (${pct}%)</div>
    <div class="stat-box">Câu làm sai cần ôn: <strong>${state.wrongIds.cs231.length + state.wrongIds.cr250.length + state.wrongIds.cs376.length}</strong></div>
  `;

  grid.innerHTML = ROADMAP_DATA.map(day => {
    const filteredSessions = day.sessions.filter(s =>
      state.roadmapFilter === "ALL" || s.subject.includes(state.roadmapFilter)
    );
    if (!filteredSessions.length) return "";
    const isExamDay = day.phase.includes("NGÀY THI");
    return `
      <div class="day-card ${isExamDay ? 'exam-day' : ''}">
        <div class="day-header">
          <span class="day-title"><i class="fa-regular fa-calendar"></i> ${day.date}</span>
          <span class="day-phase">${day.phase}</span>
        </div>
        <div class="session-list">
          ${filteredSessions.map(s => {
            const isChecked = !!state.completedSessions[s.id];
            return `
              <div class="session-item ${isChecked ? 'checked' : ''}">
                <div class="session-left">
                  <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSession('${s.id}')" />
                  <div>
                    <div>
                      <span class="session-time">${s.time}</span>
                      <span class="subj-tag">${s.subject}</span>
                    </div>
                    <div class="session-desc">${s.title}</div>
                  </div>
                </div>
                ${s.targetTab !== 'roadmap' ? `<button class="jump-btn" onclick="jumpToStudy('${s.targetTab}', '${s.targetFilter}')">Ôn ngay <i class="fa-solid fa-arrow-right"></i></button>` : ''}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

window.toggleSession = function(id) {
  state.completedSessions[id] = !state.completedSessions[id];
  saveProgress();
  renderRoadmap();
};

window.jumpToStudy = function(tab, filter) {
  if (tab === "vocab") {
    state.vocabFilter.subject = filter;
    switchTab("vocab");
    return;
  }
  if (filter === "comp" || filter === "essay" || filter === "short") {
    state.subTabs[tab] = filter;
  } else if (filter === "quiz") {
    state.subTabs[tab] = "mcq";
    state.quizState[tab].mode = "exam";
  } else {
    state.subTabs[tab] = "mcq";
    state.quizState[tab].module = filter;
  }
  switchTab(tab);
};

document.querySelectorAll("[data-day-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-day-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.roadmapFilter = btn.dataset.dayFilter;
    renderRoadmap();
  });
});

document.getElementById("resetRoadmapBtn").addEventListener("click", () => {
  if (confirm("Đặt lại toàn bộ dấu tick tiến độ lộ trình?")) {
    state.completedSessions = {};
    saveProgress();
    renderRoadmap();
  }
});

// 4. SUBJECT RENDERER (MCQ + SHORT + ESSAY + COMP)
function setupSubTabs(subj) {
  const container = document.getElementById(`subtabs-${subj}`);
  if (!container) return;
  container.addEventListener("click", e => {
    const btn = e.target.closest(".sub-btn");
    if (!btn) return;
    state.subTabs[subj] = btn.dataset.sub;
    if (subj === "vocab") renderVocab();
    else renderSubject(subj);
  });
}
["cs231", "cr250", "cs376", "vocab"].forEach(setupSubTabs);

function renderSubject(subj) {
  const activeSub = state.subTabs[subj];
  document.querySelectorAll(`#subtabs-${subj} .sub-btn`).forEach(b => b.classList.toggle("active", b.dataset.sub === activeSub));
  const target = document.getElementById(`content-${subj}`);

  if (activeSub === "mcq") renderMcqSection(subj, target);
  else if (activeSub === "short") renderShortSection(subj, target);
  else if (activeSub === "essay") renderEssaySection(subj, target);
  else if (activeSub === "comp") renderComp231(target);
}

function renderMcqSection(subj, container) {
  const qs = state.quizState[subj];
  const allMcqs = EXAM_DATA[subj].mcqs;
  const modules = ["ALL", ...new Set(allMcqs.map(q => q.module))];

  let list = allMcqs;
  if (qs.subset) {
    list = allMcqs.filter(q => qs.subset.includes(q.id));
  } else {
    if (qs.module !== "ALL") list = list.filter(q => q.module.includes(qs.module));
    if (qs.mode === "wrong") list = list.filter(q => state.wrongIds[subj].includes(q.id));
    if (qs.search.trim()) {
      const kw = qs.search.toLowerCase();
      list = list.filter(q => q.q.toLowerCase().includes(kw) || q.opts.some(o => o.text.toLowerCase().includes(kw)));
    }
  }

  let scoreHtml = "";
  if (qs.submitted) {
    let correctCount = 0;
    list.forEach(q => {
      const picked = (qs.userAns[q.id] || []).slice().sort().join(",");
      const truth = q.ans.slice().sort().join(",");
      if (picked === truth) correctCount++;
    });
    scoreHtml = `
      <div class="score-banner">
        <div><strong><i class="fa-solid fa-award"></i> Kết quả bài làm: ${correctCount}/${list.length} câu đúng (${Math.round((correctCount / (list.length || 1)) * 100)}%)</strong></div>
        <button class="sub-btn active" onclick="resetQuiz('${subj}')"><i class="fa-solid fa-rotate"></i> Làm lại</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="quiz-toolbar">
      <button class="chip ${qs.mode === 'study' && !qs.subset ? 'active' : ''}" onclick="setQuizMode('${subj}', 'study')">Chế độ Học (Hiện đáp án)</button>
      <button class="chip ${qs.mode === 'exam' && !qs.subset ? 'active' : ''}" onclick="setQuizMode('${subj}', 'exam')">Chế độ Tự luyện</button>
      <button class="chip" onclick="startRandomMock('${subj}', 40)"><i class="fa-solid fa-shuffle"></i> Đề thi thử 40 câu ngẫu nhiên</button>
      <button class="chip ${qs.mode === 'wrong' ? 'active' : ''}" onclick="setQuizMode('${subj}', 'wrong')">Ôn câu sai (${state.wrongIds[subj].length})</button>
      <select onchange="setQuizModule('${subj}', this.value)">
        ${modules.map(m => `<option value="${m}" ${qs.module === m ? 'selected' : ''}>${m === 'ALL' ? 'Tất cả chuyên đề' : m}</option>`).join("")}
      </select>
      <input type="text" placeholder="Tìm từ khóa câu hỏi..." value="${qs.search}" oninput="setQuizSearch('${subj}', this.value)" />
    </div>
    ${scoreHtml}
    ${qs.mode !== 'study' && !qs.submitted && list.length > 0 ? `
      <div style="margin-bottom:1rem;">
        <button class="sub-btn active" onclick="submitQuiz('${subj}')"><i class="fa-solid fa-check-double"></i> Nộp bài &amp; Chấm điểm (${list.length} câu)</button>
      </div>
    ` : ''}
    <div class="q-list">
      ${list.length === 0 ? `<div class="q-card">Không có câu hỏi nào phù hợp bộ lọc hiện tại.</div>` : list.map(q => {
        const isMulti = q.ans.length > 1;
        const picked = qs.userAns[q.id] || [];
        const showTruth = qs.mode === "study" || qs.submitted;
        return `
          <div class="q-card">
            <div class="q-meta">
              <span class="q-num">Câu ${q.id}</span>
              <span>${q.module}</span>
              ${isMulti ? `<span class="multi-badge">Chọn ${q.ans.length} đáp án</span>` : ''}
            </div>
            <div class="q-text">${q.q}</div>
            <div class="opts-grid">
              ${q.opts.map(o => {
                let cls = "opt-btn";
                if (showTruth) {
                  if (q.ans.includes(o.key)) cls += " correct";
                  else if (picked.includes(o.key)) cls += " wrong";
                } else if (picked.includes(o.key)) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" onclick="pickOption('${subj}', ${q.id}, '${o.key}', ${isMulti})">
                    <span class="opt-key">${o.key}.</span>
                    <span>${o.text}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${showTruth && q.exp ? `<div class="q-exp"><strong>Giải thích:</strong> ${q.exp}</div>` : ''}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

window.setQuizMode = function(subj, mode) {
  state.quizState[subj].mode = mode;
  state.quizState[subj].subset = null;
  state.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.setQuizModule = function(subj, mod) {
  state.quizState[subj].module = mod;
  state.quizState[subj].subset = null;
  renderSubject(subj);
};
window.setQuizSearch = function(subj, val) {
  state.quizState[subj].search = val;
  renderSubject(subj);
};
window.startRandomMock = function(subj, count) {
  const pool = [...EXAM_DATA[subj].mcqs].sort(() => Math.random() - 0.5).slice(0, count).map(q => q.id);
  state.quizState[subj].mode = "exam";
  state.quizState[subj].subset = pool;
  state.quizState[subj].userAns = {};
  state.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.resetQuiz = function(subj) {
  state.quizState[subj].userAns = {};
  state.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.pickOption = function(subj, qid, key, isMulti) {
  const qs = state.quizState[subj];
  if (qs.mode === "study" || qs.submitted) return;
  const cur = qs.userAns[qid] || [];
  if (isMulti) {
    qs.userAns[qid] = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key];
  } else {
    qs.userAns[qid] = [key];
  }
  renderSubject(subj);
};
window.submitQuiz = function(subj) {
  const qs = state.quizState[subj];
  const allMcqs = EXAM_DATA[subj].mcqs;
  allMcqs.forEach(q => {
    if (qs.userAns[q.id]) {
      const picked = qs.userAns[q.id].slice().sort().join(",");
      const truth = q.ans.slice().sort().join(",");
      if (picked !== truth) {
        if (!state.wrongIds[subj].includes(q.id)) state.wrongIds[subj].push(q.id);
      } else {
        state.wrongIds[subj] = state.wrongIds[subj].filter(id => id !== q.id);
      }
    }
  });
  saveProgress();
  qs.submitted = true;
  renderSubject(subj);
};

// SHORT ANSWER FLASHCARDS
function renderShortSection(subj, container) {
  const list = EXAM_DATA[subj].short;
  container.innerHTML = `
    <p class="muted" style="margin-bottom:0.9rem;">Bấm vào từng thẻ để lật xem đáp án chuẩn.</p>
    <div class="flash-grid">
      ${list.map(item => `
        <div class="flash-card" onclick="this.querySelector('.flash-back').hidden = !this.querySelector('.flash-back').hidden">
          <div class="q-num">Câu ngắn #${item.id}</div>
          <div class="flash-front">${item.q}</div>
          <div class="flash-hint"><i class="fa-solid fa-hand-pointer"></i> Chạm để hiện/ẩn đáp án</div>
          <div class="flash-back" hidden>${item.ans}</div>
        </div>
      `).join("")}
    </div>
  `;
}

// ESSAY SECTION
function renderEssaySection(subj, container) {
  const list = EXAM_DATA[subj].essay;
  container.innerHTML = list.map(item => `
    <div class="essay-card">
      <div class="essay-title"><i class="fa-solid fa-pen-nib"></i> ${item.title}</div>
      <pre class="essay-body">${item.body}</pre>
    </div>
  `).join("");
}

// DTE CS 231 COMPUTATIONAL + INTERACTIVE CALCULATOR
function renderComp231(container) {
  const list = EXAM_DATA.cs231.comp;
  container.innerHTML = `
    <div class="calc-box">
      <div class="essay-title"><i class="fa-solid fa-calculator"></i> Công cụ Tính nhanh &amp; Luyện tập Confusion Matrix</div>
      <p class="muted">Nhập giá trị TP, FP, TN, FN (mặc định là đề thi giữa kỳ Prof. Hong: TP=30, FP=10, TN=20, FN=40) hoặc bấm Sinh đề ngẫu nhiên để tự tính nháp trước khi đối chiếu:</p>
      <div class="calc-grid">
        <div><label class="muted">True Positive (TP)</label><input type="number" id="cm-tp" value="30" oninput="updateCmCalc()" /></div>
        <div><label class="muted">False Positive (FP)</label><input type="number" id="cm-fp" value="10" oninput="updateCmCalc()" /></div>
        <div><label class="muted">True Negative (TN)</label><input type="number" id="cm-tn" value="20" oninput="updateCmCalc()" /></div>
        <div><label class="muted">False Negative (FN)</label><input type="number" id="cm-fn" value="40" oninput="updateCmCalc()" /></div>
      </div>
      <button class="chip active" onclick="randomCmCase()"><i class="fa-solid fa-dice"></i> Sinh số liệu luyện tập mới</button>
      <div class="calc-results" id="cmCalcOut"></div>
    </div>
    ${list.map(item => `
      <div class="essay-card">
        <div class="essay-title">Question ${item.id}: ${item.q}</div>
        <pre class="essay-body">${item.ans}</pre>
      </div>
    `).join("")}
  `;
  updateCmCalc();
}

window.updateCmCalc = function() {
  const tp = Number(document.getElementById("cm-tp").value) || 0;
  const fp = Number(document.getElementById("cm-fp").value) || 0;
  const tn = Number(document.getElementById("cm-tn").value) || 0;
  const fn = Number(document.getElementById("cm-fn").value) || 0;
  const n = tp + fp + tn + fn;
  const prec = (tp + fp) ? tp / (tp + fp) : 0;
  const rec = (tp + fn) ? tp / (tp + fn) : 0;
  const acc = n ? (tp + tn) / n : 0;
  const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;
  document.getElementById("cmCalcOut").innerHTML = `
    <div class="metric-tile"><span>Precision = TP/(TP+FP)</span><strong>${(prec*100).toFixed(2)}% (${prec.toFixed(4)})</strong></div>
    <div class="metric-tile"><span>Recall = TP/(TP+FN)</span><strong>${(rec*100).toFixed(2)}% (${rec.toFixed(4)})</strong></div>
    <div class="metric-tile"><span>Accuracy = (TP+TN)/N</span><strong>${(acc*100).toFixed(2)}% (${acc.toFixed(4)})</strong></div>
    <div class="metric-tile"><span>F1-Score</span><strong>${(f1*100).toFixed(2)}% (${f1.toFixed(4)})</strong></div>
  `;
};

window.randomCmCase = function() {
  document.getElementById("cm-tp").value = Math.floor(Math.random() * 40) + 20;
  document.getElementById("cm-fp").value = Math.floor(Math.random() * 20) + 5;
  document.getElementById("cm-tn").value = Math.floor(Math.random() * 40) + 15;
  document.getElementById("cm-fn").value = Math.floor(Math.random() * 25) + 5;
  updateCmCalc();
};

// 5. VOCABULARY SECTION
function renderVocab() {
  const mode = state.subTabs.vocab;
  document.querySelectorAll("#subtabs-vocab .sub-btn").forEach(b => b.classList.toggle("active", b.dataset.sub === mode));
  const container = document.getElementById("content-vocab");
  const { subject, search } = state.vocabFilter;
  const filtered = VOCAB_DATA.filter(v => {
    if (subject !== "ALL" && v.subject !== subject) return false;
    if (search.trim()) {
      const kw = search.toLowerCase();
      return v.term.toLowerCase().includes(kw) || v.meaning.toLowerCase().includes(kw) || v.clue.toLowerCase().includes(kw);
    }
    return true;
  });

  const toolbar = `
    <div class="filter-bar">
      <button class="chip ${subject === 'ALL' ? 'active' : ''}" onclick="setVocabSubj('ALL')">Tất cả (${VOCAB_DATA.length} thuật ngữ)</button>
      <button class="chip ${subject === 'DTE CS 231' ? 'active' : ''}" onclick="setVocabSubj('DTE CS 231')">DTE CS 231 (AI &amp; Asian Community)</button>
      <button class="chip ${subject === 'CMU-CS 376' ? 'active' : ''}" onclick="setVocabSubj('CMU-CS 376')">CMU-CS 376 (Cryptography &amp; Cisco)</button>
      <input type="text" placeholder="Tra thuật ngữ tiếng Anh / nghĩa..." value="${search}" oninput="setVocabSearch(this.value)" />
    </div>
  `;

  if (mode === "table") {
    container.innerHTML = toolbar + `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Môn &amp; Nhóm chủ đề</th>
              <th>Thuật ngữ Tiếng Anh</th>
              <th>Nghĩa Tiếng Việt</th>
              <th>Từ khóa nhận diện &amp; Mẹo thi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(v => `
              <tr>
                <td><span class="subj-tag">${v.subject}</span><div class="muted" style="font-size:0.76rem;margin-top:0.25rem;">${v.group}</div></td>
                <td><strong>${v.term}</strong></td>
                <td>${v.meaning}</td>
                <td style="text-align:justify;">${v.clue}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  } else {
    container.innerHTML = toolbar + `
      <div class="flash-grid">
        ${filtered.map(v => `
          <div class="flash-card" onclick="this.querySelector('.flash-back').hidden = !this.querySelector('.flash-back').hidden">
            <span class="subj-tag">${v.subject}</span>
            <div class="flash-front" style="margin-top:0.45rem;">${v.term}</div>
            <div class="flash-hint"><i class="fa-solid fa-rotate"></i> Chạm để xem nghĩa &amp; mẹo thi</div>
            <div class="flash-back" hidden><strong>${v.meaning}</strong>
${v.clue}</div>
          </div>
        `).join("")}
      </div>
    `;
  }
}

window.setVocabSubj = function(s) { state.vocabFilter.subject = s; renderVocab(); };
window.setVocabSearch = function(val) { state.vocabFilter.search = val; renderVocab(); };

// INIT
renderExamStrip();
setInterval(renderExamStrip, 30000);
renderRoadmap();
