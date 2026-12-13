if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const STORAGE_KEY = "onhk1y2_v2_original_ui_state";
const API_KEY_STORAGE = "onhk1y2_gemini_api_key";

function getEmptyData() {
  return {
    exams: [],
    roadmap: [],
    subjects: {},
    vocab: [],
    completedSessions: {},
    wrongIds: {}
  };
}

let appData = loadAppData();
let selectedPdfFiles = [];

const state = {
  activeTab: "roadmap",
  roadmapFilter: "ALL",
  subTabs: { vocab: "table" },
  quizState: {},
  vocabFilter: { subject: "ALL", search: "" }
};

function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...getEmptyData(), ...JSON.parse(raw) };
  } catch (e) {
    console.error(e);
  }
  return getEmptyData();
}

function saveAppData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

function ensureSubjectState(subjId) {
  if (!state.subTabs[subjId]) state.subTabs[subjId] = "mcq";
  if (!state.quizState[subjId]) {
    state.quizState[subjId] = { mode: "study", module: "ALL", search: "", userAns: {}, submitted: false, subset: null };
  }
  if (!appData.wrongIds[subjId]) appData.wrongIds[subjId] = [];
}

// ==========================================
// 1. MODAL & PDF UPLOAD HANDLERS
// ==========================================
window.openPdfModal = function() {
  const modal = document.getElementById("pdfModalBackdrop");
  modal.hidden = false;
  const keyInput = document.getElementById("geminiApiKey");
  if (keyInput && !keyInput.value) {
    keyInput.value = localStorage.getItem(API_KEY_STORAGE) || "";
  }
  const dateInput = document.getElementById("studyStartDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }
};

window.closePdfModal = function() {
  document.getElementById("pdfModalBackdrop").hidden = true;
};

function initDropzone() {
  const dropzone = document.getElementById("pdfDropzone");
  const fileInput = document.getElementById("pdfFileInput");

  fileInput.addEventListener("change", (e) => {
    addPdfFiles(Array.from(e.target.files));
    fileInput.value = "";
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const files = Array.from(e.dataTransfer.files).filter(f => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
    addPdfFiles(files);
  });
}

function addPdfFiles(files) {
  files.forEach(f => {
    if (!selectedPdfFiles.some(x => x.name === f.name && x.size === f.size)) {
      selectedPdfFiles.push(f);
    }
  });
  renderFileList();
}

window.removePdfFile = function(i) {
  selectedPdfFiles.splice(i, 1);
  renderFileList();
};

function renderFileList() {
  const el = document.getElementById("uploadedFileList");
  if (!selectedPdfFiles.length) {
    el.innerHTML = "";
    return;
  }
  el.innerHTML = selectedPdfFiles.map((f, i) => `
    <div class="file-item">
      <span class="file-name"><i class="fa-solid fa-file-pdf" style="color:#f87171;margin-right:6px;"></i>${escapeHtml(f.name)}</span>
      <button type="button" class="remove-file-btn" onclick="removePdfFile(${i})"><i class="fa-solid fa-xmark"></i></button>
    </div>
  `).join("");
}

// ==========================================
// 2. EXTRACT PDF & GENERATE V1 DATA VIA GEMINI
// ==========================================
async function extractTextFromPdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = `\n=== FILE: ${file.name} (${pdf.numPages} trang) ===\n`;
  const maxPages = Math.min(pdf.numPages, 80);
  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    text += `[Trang ${p}] ` + content.items.map(it => it.str).join(" ") + "\n";
  }
  return text;
}

function updateProgress(pct, status, detail) {
  const box = document.getElementById("agentProgressBox");
  box.hidden = false;
  document.getElementById("agentProgressFill").style.width = `${pct}%`;
  document.getElementById("agentPercentText").textContent = `${pct}%`;
  document.getElementById("agentStatusText").innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${status}`;
  document.getElementById("agentDetailText").textContent = detail;
}

window.runAiPdfPipeline = async function() {
  const apiKey = document.getElementById("geminiApiKey").value.trim();
  if (!apiKey) {
    alert("Vui lòng nhập Gemini API Key!");
    return;
  }
  if (!selectedPdfFiles.length) {
    alert("Vui lòng chọn ít nhất 1 file PDF!");
    return;
  }

  localStorage.setItem(API_KEY_STORAGE, apiKey);
  const startDate = document.getElementById("studyStartDate").value || new Date().toISOString().split("T")[0];
  const scheduleNote = document.getElementById("examScheduleNote").value.trim();
  const mode = document.getElementById("studyModeSelect").value;
  const btn = document.getElementById("analyzeBtn");
  btn.disabled = true;

  try {
    updateProgress(10, "Kiểm tra kết nối Gemini AI...", "Đang tìm model khả dụng cho API Key của bạn...");
    const activeModels = await getAvailableGeminiModels(apiKey);

    if (mode === "replace") appData = getEmptyData();

    const extractedSummaries = [];
    const totalFiles = selectedPdfFiles.length;

    for (let i = 0; i < totalFiles; i++) {
      const file = selectedPdfFiles[i];
      const basePct = 15 + Math.round((i / totalFiles) * 65);
      updateProgress(basePct, `Đang đọc file ${i + 1}/${totalFiles}...`, file.name);

      let pdfText = await extractTextFromPdf(file);
      if (pdfText.length > 140000) {
        pdfText = pdfText.slice(0, 95000) + "\n...[LƯỢC BỚT PHẦN GIỮA]...\n" + pdfText.slice(-40000);
      }

      updateProgress(basePct + Math.round(30 / totalFiles), `AI đang bóc tách môn ${i + 1}/${totalFiles}...`, `Phân tích câu hỏi & từ vựng từ ${file.name}`);

      const subjectPrompt = `Bạn là trợ lý học tập đại học. Hãy đọc nội dung file PDF "${file.name}" và đối chiếu với ghi chú lịch thi (${scheduleNote || "Tự nhận diện trong PDF nếu có"}), trả về DUY NHẤT một JSON hợp lệ theo schema sau:

{
  "exam": {
    "id": "ma_mon_viet_thuong_khong_dau",
    "code": "Mã môn (VD: DTE CS 231)",
    "name": "Tên môn học đầy đủ",
    "time": "HH:MM • DD/MM/YYYY (nếu có trong ghi chú hoặc PDF)",
    "room": "Phòng thi (nếu có trong ghi chú hoặc PDF, không có ghi 'Tự cập nhật')",
    "iso": "YYYY-MM-DDTHH:MM:00+07:00",
    "tab": "ma_mon_viet_thuong_khong_dau"
  },
  "subject": {
    "id": "ma_mon_viet_thuong_khong_dau",
    "code": "Mã môn",
    "name": "Tên môn học đầy đủ",
    "meta": "Ca thi & số lượng câu hỏi đã bóc tách",
    "mcqs": [
      {
        "id": 1,
        "module": "Tên chương / chuyên đề",
        "q": "Câu hỏi trắc nghiệm (giữ nguyên ngôn ngữ gốc của đề)",
        "opts": [
          { "key": "A", "text": "Lựa chọn A" },
          { "key": "B", "text": "Lựa chọn B" },
          { "key": "C", "text": "Lựa chọn C" },
          { "key": "D", "text": "Lựa chọn D" }
        ],
        "ans": ["A"],
        "exp": "Giải thích ngắn gọn bằng tiếng Việt"
      }
    ],
    "short": [
      { "id": 1, "q": "Câu hỏi trả lời ngắn", "ans": "Đáp án chuẩn" }
    ],
    "essay": [
      { "id": 1, "title": "Tiêu đề câu tự luận", "body": "Đề bài & hướng dẫn giải chi tiết" }
    ]
  },
  "vocab": [
    {
      "subject": "Mã môn",
      "group": "Nhóm chủ đề",
      "term": "Thuật ngữ / Từ khóa",
      "meaning": "Nghĩa tiếng Việt",
      "clue": "Từ khóa nhận diện & mẹo thi"
    }
  ]
}

QUY TẮC:
- Trích xuất tối đa toàn bộ câu hỏi trắc nghiệm, câu hỏi ngắn, tự luận có trong file PDF này. Nếu file là slide lý thuyết chưa có câu hỏi, hãy tự biên soạn bộ câu hỏi trắc nghiệm, câu hỏi ngắn và tự luận bám sát nội dung file.
- Bóc tách thêm 10-20 thuật ngữ/từ khóa quan trọng nhất của môn vào mảng "vocab".
- Chỉ trả về JSON thuần, không bọc markdown.

NỘI DUNG PDF:
${pdfText}`;

      const resJson = await callGeminiApi(apiKey, subjectPrompt, activeModels);

      if (resJson.exam && resJson.exam.id) {
        const idx = appData.exams.findIndex(e => e.id === resJson.exam.id);
        if (idx >= 0) appData.exams[idx] = resJson.exam;
        else appData.exams.push(resJson.exam);
      }

      if (resJson.subject && resJson.subject.id) {
        const k = resJson.subject.id;
        appData.subjects[k] = {
          id: k,
          code: resJson.subject.code || k.toUpperCase(),
          name: resJson.subject.name || k,
          meta: resJson.subject.meta || "",
          mcqs: Array.isArray(resJson.subject.mcqs) ? resJson.subject.mcqs : [],
          short: Array.isArray(resJson.subject.short) ? resJson.subject.short : [],
          essay: Array.isArray(resJson.subject.essay) ? resJson.subject.essay : []
        };
        ensureSubjectState(k);

        const modules = [...new Set(appData.subjects[k].mcqs.map(m => m.module).filter(Boolean))];
        extractedSummaries.push({
          id: k,
          code: appData.subjects[k].code,
          name: appData.subjects[k].name,
          examTime: resJson.exam?.time || "",
          mcqCount: appData.subjects[k].mcqs.length,
          shortCount: appData.subjects[k].short.length,
          essayCount: appData.subjects[k].essay.length,
          modules
        });
      }

      if (Array.isArray(resJson.vocab)) {
        appData.vocab.push(...resJson.vocab);
      }
    }

    updateProgress(85, "AI đang lập lộ trình ôn tập tổng hợp...", "Sắp xếp lịch ôn từng ngày theo ngày thi & khung giờ rảnh...");

    const roadmapPrompt = `Bạn là chuyên gia lập kế hoạch ôn thi đại học. Dựa vào danh sách các môn học đã bóc tách bên dưới, ngày bắt đầu ôn (${startDate}), và lịch thi / khung giờ bận (${scheduleNote || "Tự chia lịch hợp lý"}), hãy tạo lộ trình ôn tập chi tiết từng ngày từ ${startDate} đến ngày thi cuối cùng.

DANH SÁCH MÔN & LỊCH THI:
${JSON.stringify(extractedSummaries, null, 2)}

Trả về DUY NHẤT JSON theo format:
{
  "roadmap": [
    {
      "date": "Thứ ..., DD/MM/YYYY",
      "phase": "Giai đoạn X: Trọng tâm ôn tập (hoặc 'NGÀY THI: [Mã môn]')",
      "focus": "Tỷ trọng ôn trong ngày",
      "sessions": [
        {
          "id": "d1-s1",
          "time": "08:30 – 11:00",
          "subject": "Mã môn (VD: POS 351)",
          "title": "Nội dung ôn tập cụ thể",
          "targetTab": "id của môn trong danh sách trên (hoặc 'vocab')",
          "targetFilter": "Tên module cụ thể hoặc 'ALL', 'quiz', 'short', 'essay'"
        }
      ]
    }
  ]
}
Chỉ trả về JSON thuần.`;

    const roadmapJson = await callGeminiApi(apiKey, roadmapPrompt, activeModels);
    if (Array.isArray(roadmapJson.roadmap)) {
      appData.roadmap = roadmapJson.roadmap;
    }

    updateProgress(98, "Hoàn tất!", "Đang mở giao diện ôn tập...");
    saveAppData();
    selectedPdfFiles = [];
    renderFileList();
    document.getElementById("agentProgressBox").hidden = true;
    btn.disabled = false;
    closePdfModal();
    renderAll();
    switchTab("roadmap");
  } catch (err) {
    console.error(err);
    btn.disabled = false;
    document.getElementById("agentStatusText").innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--danger)"></i> Lỗi`;
    document.getElementById("agentDetailText").textContent = err.message || "Lỗi kết nối Gemini API.";
    alert("Lỗi: " + (err.message || err));
  }
};

async function getAvailableGeminiModels(apiKey) {
  const preferred = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-pro"];
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
    if (!res.ok) return preferred;
    const data = await res.json();
    const available = (data.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes("generateContent"))
      .map(m => m.name.replace(/^models\//, ""))
      .filter(name => !name.includes("2.0-flash") && !name.includes("1.5") && !name.includes("embedding") && !name.includes("vision"));

    const ordered = preferred.filter(p => available.includes(p));
    const others = available.filter(a => a.includes("flash") && !ordered.includes(a));
    const combined = [...ordered, ...others];
    return combined.length ? combined : preferred;
  } catch (e) {
    return preferred;
  }
}

async function callGeminiApi(apiKey, promptText, modelsList) {
  const models = modelsList && modelsList.length ? modelsList : ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.8-flash"];
  const errors = [];
  for (const model of models) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
        })
      });
      if (!res.ok) {
        const errObj = await res.json().catch(() => ({}));
        throw new Error(`[${model}] ${errObj.error?.message || `HTTP ${res.status}`}`);
      }
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error(`[${model}] Không nhận được phản hồi từ AI.`);
      return JSON.parse(text.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim());
    } catch (e) {
      errors.push(e.message || String(e));
    }
  }
  throw new Error(errors.join(" | "));
}

window.clearAllWorkspaceData = function() {
  if (confirm("Xóa toàn bộ lộ trình và ngân hàng câu hỏi hiện tại?")) {
    appData = getEmptyData();
    saveAppData();
    closePdfModal();
    renderAll();
    switchTab("roadmap");
  }
};

// ==========================================
// 3. NAVIGATION & EXAM COUNTDOWN (BẢN 1)
// ==========================================
function renderDynamicSubjects() {
  const tabsWrap = document.getElementById("dynamicSubjectTabs");
  const panelsWrap = document.getElementById("dynamicSubjectPanels");
  const keys = Object.keys(appData.subjects);

  tabsWrap.innerHTML = keys.map(k => {
    const s = appData.subjects[k];
    ensureSubjectState(k);
    const count = (s.mcqs?.length || 0) + (s.short?.length || 0) + (s.essay?.length || 0);
    return `<button class="nav-btn ${state.activeTab === k ? 'active' : ''}" data-tab="${k}"><i class="fa-solid fa-book-open"></i> ${escapeHtml(s.code)} <span class="pill">${count}</span></button>`;
  }).join("");

  panelsWrap.innerHTML = keys.map(k => {
    const s = appData.subjects[k];
    return `
      <section class="tab-panel ${state.activeTab === k ? 'active' : ''}" id="tab-${k}">
        <div class="panel-header">
          <div>
            <h2><i class="fa-solid fa-book-open"></i> ${escapeHtml(s.code)} — ${escapeHtml(s.name)}</h2>
            <p class="muted">${escapeHtml(s.meta)}</p>
          </div>
          <div class="sub-tabs" id="subtabs-${k}">
            <button class="sub-btn active" data-sub="mcq">Trắc nghiệm (${s.mcqs.length})</button>
            <button class="sub-btn" data-sub="short">Câu hỏi ngắn (${s.short.length})</button>
            <button class="sub-btn" data-sub="essay">Tự luận (${s.essay.length})</button>
          </div>
        </div>
        <div id="content-${k}"></div>
      </section>
    `;
  }).join("");

  keys.forEach(k => {
    const subEl = document.getElementById(`subtabs-${k}`);
    if (subEl) {
      subEl.addEventListener("click", e => {
        const btn = e.target.closest(".sub-btn");
        if (!btn) return;
        state.subTabs[k] = btn.dataset.sub;
        renderSubject(k);
      });
    }
  });
}

function renderExamStrip() {
  const strip = document.getElementById("examStrip");
  if (!appData.exams.length) {
    strip.innerHTML = "";
    return;
  }
  const now = new Date();
  strip.innerHTML = appData.exams.map(ex => {
    const target = new Date(ex.iso);
    const diff = target - now;
    let cdText = "";
    if (isNaN(diff)) cdText = `📅 ${escapeHtml(ex.time || "")}`;
    else if (diff <= 0) cdText = "✅ Đã hoàn thành ca thi";
    else {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      cdText = `⏳ Còn ${d} ngày ${h} giờ ${m} phút`;
    }
    const tabTarget = ex.tab && appData.subjects[ex.tab] ? ex.tab : "roadmap";
    return `
      <div class="exam-card" onclick="switchTab('${tabTarget}')" style="cursor:pointer">
        <div class="exam-card-top">
          <span class="exam-code">${escapeHtml(ex.code)}</span>
          <span class="exam-room"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(ex.room || "Phòng thi")}</span>
        </div>
        <div class="exam-name">${escapeHtml(ex.name)}</div>
        <div class="exam-time"><i class="fa-regular fa-clock"></i> ${escapeHtml(ex.time)}</div>
        <div class="countdown-badge">${cdText}</div>
      </div>
    `;
  }).join("");
}

window.switchTab = function(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll(".nav-btn").forEach(b => {
    if (b.dataset.tab) b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));

  if (tabId === "roadmap") renderRoadmap();
  else if (tabId === "vocab") renderVocab();
  else if (appData.subjects[tabId]) renderSubject(tabId);
};

document.getElementById("mainNav").addEventListener("click", e => {
  const btn = e.target.closest(".nav-btn");
  if (btn && btn.dataset.tab) switchTab(btn.dataset.tab);
});

// ==========================================
// 4. ROADMAP (GIỮ NGUYÊN LOGIC BẢN 1)
// ==========================================
function renderRoadmap() {
  const grid = document.getElementById("roadmapGrid");
  const stats = document.getElementById("roadmapStats");
  const filterBar = document.getElementById("roadmapFilterBar");

  if (!appData.roadmap.length) {
    stats.innerHTML = "";
    filterBar.innerHTML = "";
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <i class="fa-solid fa-file-pdf"></i>
        <h3>Chưa có dữ liệu ôn thi</h3>
        <p class="muted" style="margin-bottom:1rem;">Bấm nút <strong>Tải PDF (AI)</strong> trên thanh menu để tải đề cương/ngân hàng câu hỏi lên và tự động tạo lộ trình.</p>
        <button class="chip active" onclick="openPdfModal()"><i class="fa-solid fa-plus"></i> Tải tài liệu PDF ngay</button>
      </div>
    `;
    return;
  }

  let total = 0, done = 0;
  const subjectsSet = new Set();
  appData.roadmap.forEach(day => (day.sessions || []).forEach(s => {
    total++;
    if (appData.completedSessions[s.id]) done++;
    if (s.subject) subjectsSet.add(s.subject);
  }));

  const totalWrong = Object.values(appData.wrongIds).reduce((acc, a) => acc + (a?.length || 0), 0);
  const pct = total ? Math.round((done / total) * 100) : 0;

  stats.innerHTML = `
    <div class="stat-box">Hoàn thành: <strong>${done}/${total}</strong> phiên (${pct}%)</div>
    <div class="stat-box">Câu sai cần ôn: <strong>${totalWrong}</strong></div>
  `;

  filterBar.innerHTML = `
    <button class="chip ${state.roadmapFilter === 'ALL' ? 'active' : ''}" onclick="setRoadmapFilter('ALL')">Tất cả ${appData.roadmap.length} ngày</button>
    ${Array.from(subjectsSet).map(sub => `
      <button class="chip ${state.roadmapFilter === sub ? 'active' : ''}" onclick="setRoadmapFilter('${escapeAttr(sub)}')">Lọc ${escapeHtml(sub)}</button>
    `).join("")}
    <button class="chip danger-chip" onclick="resetRoadmapProgress()"><i class="fa-solid fa-rotate-left"></i> Đặt lại tiến độ</button>
  `;

  grid.innerHTML = appData.roadmap.map(day => {
    const filtered = (day.sessions || []).filter(s => state.roadmapFilter === "ALL" || (s.subject && s.subject.includes(state.roadmapFilter)));
    if (!filtered.length) return "";
    const isExamDay = (day.phase || "").toUpperCase().includes("NGÀY THI");
    return `
      <div class="day-card ${isExamDay ? 'exam-day' : ''}">
        <div class="day-header">
          <span class="day-title"><i class="fa-regular fa-calendar"></i> ${escapeHtml(day.date)}</span>
          <span class="day-phase">${escapeHtml(day.phase)}</span>
        </div>
        <div class="session-list">
          ${filtered.map(s => {
            const checked = !!appData.completedSessions[s.id];
            const canJump = s.targetTab && s.targetTab !== "roadmap" && (s.targetTab === "vocab" || appData.subjects[s.targetTab]);
            return `
              <div class="session-item ${checked ? 'checked' : ''}">
                <div class="session-left">
                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleSession('${escapeAttr(s.id)}')" />
                  <div>
                    <div>
                      <span class="session-time">${escapeHtml(s.time)}</span>
                      <span class="subj-tag">${escapeHtml(s.subject)}</span>
                    </div>
                    <div class="session-desc">${escapeHtml(s.title)}</div>
                  </div>
                </div>
                ${canJump ? `<button class="jump-btn" onclick="jumpToStudy('${escapeAttr(s.targetTab)}', '${escapeAttr(s.targetFilter || 'ALL')}')">Ôn ngay <i class="fa-solid fa-arrow-right"></i></button>` : ''}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

window.setRoadmapFilter = function(f) { state.roadmapFilter = f; renderRoadmap(); };
window.toggleSession = function(id) { appData.completedSessions[id] = !appData.completedSessions[id]; saveAppData(); renderRoadmap(); };
window.resetRoadmapProgress = function() {
  if (confirm("Đặt lại toàn bộ dấu tick tiến độ lộ trình?")) {
    appData.completedSessions = {};
    saveAppData();
    renderRoadmap();
  }
};
window.jumpToStudy = function(tab, filter) {
  if (tab === "vocab") {
    state.vocabFilter.subject = filter || "ALL";
    switchTab("vocab");
    return;
  }
  if (!appData.subjects[tab]) return;
  ensureSubjectState(tab);
  if (filter === "essay" || filter === "short") state.subTabs[tab] = filter;
  else if (filter === "quiz") {
    state.subTabs[tab] = "mcq";
    state.quizState[tab].mode = "exam";
  } else {
    state.subTabs[tab] = "mcq";
    state.quizState[tab].module = filter || "ALL";
  }
  switchTab(tab);
};

// ==========================================
// 5. SUBJECTS: MCQ + SHORT + ESSAY (BẢN 1)
// ==========================================
function renderSubject(subj) {
  ensureSubjectState(subj);
  const activeSub = state.subTabs[subj];
  document.querySelectorAll(`#subtabs-${subj} .sub-btn`).forEach(b => b.classList.toggle("active", b.dataset.sub === activeSub));
  const target = document.getElementById(`content-${subj}`);

  if (activeSub === "mcq") renderMcqSection(subj, target);
  else if (activeSub === "short") renderShortSection(subj, target);
  else if (activeSub === "essay") renderEssaySection(subj, target);
}

function renderMcqSection(subj, container) {
  const qs = state.quizState[subj];
  const allMcqs = appData.subjects[subj].mcqs || [];
  const modules = ["ALL", ...new Set(allMcqs.map(q => q.module).filter(Boolean))];

  let list = allMcqs;
  if (qs.subset) list = allMcqs.filter(q => qs.subset.includes(q.id));
  else {
    if (qs.module !== "ALL") list = list.filter(q => q.module && q.module.includes(qs.module));
    if (qs.mode === "wrong") list = list.filter(q => (appData.wrongIds[subj] || []).includes(q.id));
    if (qs.search.trim()) {
      const kw = qs.search.toLowerCase();
      list = list.filter(q => q.q.toLowerCase().includes(kw) || (q.opts || []).some(o => o.text.toLowerCase().includes(kw)));
    }
  }

  let scoreHtml = "";
  if (qs.submitted) {
    let correctCount = 0;
    list.forEach(q => {
      const picked = (qs.userAns[q.id] || []).slice().sort().join(",");
      const truth = (q.ans || []).slice().sort().join(",");
      if (picked === truth) correctCount++;
    });
    scoreHtml = `
      <div class="score-banner">
        <div><strong><i class="fa-solid fa-award"></i> Kết quả bài làm: ${correctCount}/${list.length} câu đúng (${Math.round((correctCount / (list.length || 1)) * 100)}%)</strong></div>
        <button class="sub-btn active" onclick="resetQuiz('${subj}')"><i class="fa-solid fa-rotate"></i> Làm lại</button>
      </div>
    `;
  }

  const mockCount = Math.min(40, allMcqs.length);

  container.innerHTML = `
    <div class="quiz-toolbar">
      <button class="chip ${qs.mode === 'study' && !qs.subset ? 'active' : ''}" onclick="setQuizMode('${subj}', 'study')">Chế độ Học (Hiện đáp án)</button>
      <button class="chip ${qs.mode === 'exam' && !qs.subset ? 'active' : ''}" onclick="setQuizMode('${subj}', 'exam')">Chế độ Tự luyện</button>
      ${mockCount > 0 ? `<button class="chip" onclick="startRandomMock('${subj}', ${mockCount})"><i class="fa-solid fa-shuffle"></i> Thi thử ${mockCount} câu ngẫu nhiên</button>` : ''}
      <button class="chip ${qs.mode === 'wrong' ? 'active' : ''}" onclick="setQuizMode('${subj}', 'wrong')">Ôn câu sai (${(appData.wrongIds[subj] || []).length})</button>
      <select onchange="setQuizModule('${subj}', this.value)">
        ${modules.map(m => `<option value="${escapeAttr(m)}" ${qs.module === m ? 'selected' : ''}>${m === 'ALL' ? 'Tất cả chuyên đề' : escapeHtml(m)}</option>`).join("")}
      </select>
      <input type="text" placeholder="Tìm từ khóa câu hỏi..." value="${escapeAttr(qs.search)}" oninput="setQuizSearch('${subj}', this.value)" />
    </div>
    ${scoreHtml}
    ${qs.mode !== 'study' && !qs.submitted && list.length > 0 ? `
      <div style="margin-bottom:1rem;">
        <button class="sub-btn active" onclick="submitQuiz('${subj}')"><i class="fa-solid fa-check-double"></i> Nộp bài &amp; Chấm điểm (${list.length} câu)</button>
      </div>
    ` : ''}
    <div class="q-list">
      ${list.length === 0 ? `<div class="q-card">Không có câu hỏi nào phù hợp bộ lọc hiện tại.</div>` : list.map(q => {
        const isMulti = (q.ans || []).length > 1;
        const picked = qs.userAns[q.id] || [];
        const showTruth = qs.mode === "study" || qs.submitted;
        return `
          <div class="q-card">
            <div class="q-meta">
              <span class="q-num">Câu ${q.id}</span>
              <span>${escapeHtml(q.module || "")}</span>
              ${isMulti ? `<span class="multi-badge">Chọn ${q.ans.length} đáp án</span>` : ''}
            </div>
            <div class="q-text">${escapeHtml(q.q)}</div>
            <div class="opts-grid">
              ${(q.opts || []).map(o => {
                let cls = "opt-btn";
                if (showTruth) {
                  if ((q.ans || []).includes(o.key)) cls += " correct";
                  else if (picked.includes(o.key)) cls += " wrong";
                } else if (picked.includes(o.key)) cls += " selected";
                return `
                  <button class="${cls}" onclick="pickOption('${subj}', ${q.id}, '${escapeAttr(o.key)}', ${isMulti})">
                    <span class="opt-key">${escapeHtml(o.key)}.</span>
                    <span>${escapeHtml(o.text)}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${showTruth && q.exp ? `<div class="q-exp"><strong>Giải thích:</strong> ${escapeHtml(q.exp)}</div>` : ''}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

window.setQuizMode = function(subj, mode) { state.quizState[subj].mode = mode; state.quizState[subj].subset = null; state.quizState[subj].submitted = false; renderSubject(subj); };
window.setQuizModule = function(subj, mod) { state.quizState[subj].module = mod; state.quizState[subj].subset = null; renderSubject(subj); };
window.setQuizSearch = function(subj, val) { state.quizState[subj].search = val; renderSubject(subj); };
window.startRandomMock = function(subj, count) {
  const pool = [...(appData.subjects[subj].mcqs || [])].sort(() => Math.random() - 0.5).slice(0, count).map(q => q.id);
  state.quizState[subj].mode = "exam";
  state.quizState[subj].subset = pool;
  state.quizState[subj].userAns = {};
  state.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.resetQuiz = function(subj) { state.quizState[subj].userAns = {}; state.quizState[subj].submitted = false; renderSubject(subj); };
window.pickOption = function(subj, qid, key, isMulti) {
  const qs = state.quizState[subj];
  if (qs.mode === "study" || qs.submitted) return;
  const cur = qs.userAns[qid] || [];
  qs.userAns[qid] = isMulti ? (cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key]) : [key];
  renderSubject(subj);
};
window.submitQuiz = function(subj) {
  const qs = state.quizState[subj];
  (appData.subjects[subj].mcqs || []).forEach(q => {
    if (qs.userAns[q.id]) {
      const picked = qs.userAns[q.id].slice().sort().join(",");
      const truth = (q.ans || []).slice().sort().join(",");
      if (picked !== truth) {
        if (!appData.wrongIds[subj].includes(q.id)) appData.wrongIds[subj].push(q.id);
      } else {
        appData.wrongIds[subj] = appData.wrongIds[subj].filter(id => id !== q.id);
      }
    }
  });
  saveAppData();
  qs.submitted = true;
  renderSubject(subj);
};

function renderShortSection(subj, container) {
  const list = appData.subjects[subj].short || [];
  if (!list.length) {
    container.innerHTML = `<div class="empty-state"><p class="muted">Môn này chưa có câu hỏi trả lời ngắn.</p></div>`;
    return;
  }
  container.innerHTML = `
    <p class="muted" style="margin-bottom:0.9rem;">Bấm vào từng thẻ để lật xem đáp án chuẩn.</p>
    <div class="flash-grid">
      ${list.map(item => `
        <div class="flash-card" onclick="this.querySelector('.flash-back').hidden = !this.querySelector('.flash-back').hidden">
          <div class="q-num">Câu ngắn #${item.id}</div>
          <div class="flash-front">${escapeHtml(item.q)}</div>
          <div class="flash-hint"><i class="fa-solid fa-hand-pointer"></i> Chạm để hiện/ẩn đáp án</div>
          <div class="flash-back" hidden>${escapeHtml(item.ans)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderEssaySection(subj, container) {
  const list = appData.subjects[subj].essay || [];
  if (!list.length) {
    container.innerHTML = `<div class="empty-state"><p class="muted">Môn này chưa có bài tập tự luận.</p></div>`;
    return;
  }
  container.innerHTML = list.map(item => `
    <div class="essay-card">
      <div class="essay-title"><i class="fa-solid fa-pen-nib"></i> ${escapeHtml(item.title)}</div>
      <pre class="essay-body">${escapeHtml(item.body)}</pre>
    </div>
  `).join("");
}

// ==========================================
// 6. VOCABULARY SECTION (BẢN 1)
// ==========================================
document.getElementById("subtabs-vocab").addEventListener("click", e => {
  const btn = e.target.closest(".sub-btn");
  if (!btn) return;
  state.subTabs.vocab = btn.dataset.sub;
  renderVocab();
});

function renderVocab() {
  const mode = state.subTabs.vocab || "table";
  document.querySelectorAll("#subtabs-vocab .sub-btn").forEach(b => b.classList.toggle("active", b.dataset.sub === mode));
  const container = document.getElementById("content-vocab");

  if (!appData.vocab.length) {
    container.innerHTML = `<div class="empty-state"><p class="muted">Chưa có từ vựng. Hãy tải file PDF lên để AI tự động trích xuất.</p></div>`;
    return;
  }

  const subjects = ["ALL", ...new Set(appData.vocab.map(v => v.subject).filter(Boolean))];
  const { subject, search } = state.vocabFilter;
  const filtered = appData.vocab.filter(v => {
    if (subject !== "ALL" && v.subject !== subject) return false;
    if (search.trim()) {
      const kw = search.toLowerCase();
      return (v.term || "").toLowerCase().includes(kw) || (v.meaning || "").toLowerCase().includes(kw) || (v.clue || "").toLowerCase().includes(kw);
    }
    return true;
  });

  const toolbar = `
    <div class="filter-bar">
      ${subjects.map(s => `<button class="chip ${subject === s ? 'active' : ''}" onclick="setVocabSubj('${escapeAttr(s)}')">${s === 'ALL' ? `Tất cả (${appData.vocab.length})` : escapeHtml(s)}</button>`).join("")}
      <input type="text" placeholder="Tra thuật ngữ / nghĩa..." value="${escapeAttr(search)}" oninput="setVocabSearch(this.value)" />
    </div>
  `;

  if (mode === "table") {
    container.innerHTML = toolbar + `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Môn &amp; Nhóm chủ đề</th>
              <th>Thuật ngữ / Khái niệm</th>
              <th>Nghĩa Tiếng Việt</th>
              <th>Từ khóa nhận diện &amp; Mẹo thi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(v => `
              <tr>
                <td><span class="subj-tag">${escapeHtml(v.subject || "")}</span><div class="muted" style="font-size:0.75rem;margin-top:0.25rem;">${escapeHtml(v.group || "")}</div></td>
                <td><strong>${escapeHtml(v.term || "")}</strong></td>
                <td>${escapeHtml(v.meaning || "")}</td>
                <td style="text-align:justify;">${escapeHtml(v.clue || "")}</td>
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
            <span class="subj-tag">${escapeHtml(v.subject || "")}</span>
            <div class="flash-front" style="margin-top:0.45rem;">${escapeHtml(v.term || "")}</div>
            <div class="flash-hint"><i class="fa-solid fa-rotate"></i> Chạm để xem nghĩa &amp; mẹo thi</div>
            <div class="flash-back" hidden><strong>${escapeHtml(v.meaning || "")}</strong>\n${escapeHtml(v.clue || "")}</div>
          </div>
        `).join("")}
      </div>
    `;
  }
}

window.setVocabSubj = function(s) { state.vocabFilter.subject = s; renderVocab(); };
window.setVocabSearch = function(val) { state.vocabFilter.search = val; renderVocab(); };

// ==========================================
// 7. HELPERS & INIT
// ==========================================
function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escapeAttr(str) {
  return String(str ?? "").replace(/'/g, "\'").replace(/"/g, "&quot;");
}

function renderAll() {
  renderDynamicSubjects();
  renderExamStrip();
  renderRoadmap();
  renderVocab();
  if (appData.subjects[state.activeTab]) renderSubject(state.activeTab);
}

initDropzone();
renderAll();
setInterval(renderExamStrip, 30000);
