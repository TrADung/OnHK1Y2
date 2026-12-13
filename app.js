// Configure PDF.js Worker
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const STORAGE_KEY = "onhk1y2_ai_workspace_v2";
const API_KEY_STORAGE = "onhk1y2_gemini_api_key";

// Default empty workspace structure (populated dynamically by AI PDF Agent)
function getDefaultWorkspace() {
  return {
    exams: [],       // [{ id, code, name, time, room, iso, tab }]
    roadmap: [],     // [{ date, phase, focus, sessions: [{ id, time, subject, title, targetTab, targetFilter }] }]
    subjects: {},    // { [tabId]: { id, code, name, meta, mcqs: [], short: [], essay: [] } }
    vocab: [],       // [{ subject, group, term, meaning, clue }]
    completedSessions: {},
    wrongIds: {}
  };
}

let workspace = loadWorkspace();
let selectedPdfFiles = [];

const uiState = {
  activeTab: workspace.exams.length > 0 ? "roadmap" : "upload",
  roadmapFilter: "ALL",
  subTabs: {},     // { [subjId]: "mcq" | "short" | "essay", vocab: "table" | "flashcard" }
  quizState: {},   // { [subjId]: { mode, module, search, userAns, submitted, subset } }
  vocabFilter: { subject: "ALL", search: "" }
};

function loadWorkspace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...getDefaultWorkspace(), ...parsed };
    }
  } catch (e) {
    console.error("Failed to parse workspace:", e);
  }
  return getDefaultWorkspace();
}

function saveWorkspace() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
  } catch (e) {
    alert("Cảnh báo: Bộ nhớ trình duyệt gần đầy. Hãy bấm 'Xuất JSON' để sao lưu dữ liệu!");
  }
}

function ensureSubjectState(subjId) {
  if (!uiState.subTabs[subjId]) uiState.subTabs[subjId] = "mcq";
  if (!uiState.quizState[subjId]) {
    uiState.quizState[subjId] = {
      mode: "study",
      module: "ALL",
      search: "",
      userAns: {},
      submitted: false,
      subset: null
    };
  }
  if (!workspace.wrongIds[subjId]) workspace.wrongIds[subjId] = [];
}

// ==========================================
// 1. INITIALIZE UPLOAD UI & DRAG-AND-DROP
// ==========================================
function initUploadUI() {
  const savedKey = localStorage.getItem(API_KEY_STORAGE) || "";
  const keyInput = document.getElementById("geminiApiKey");
  if (keyInput) keyInput.value = savedKey;

  const dateInput = document.getElementById("studyStartDate");
  if (dateInput && !dateInput.value) {
    const today = new Date();
    dateInput.value = today.toISOString().split("T")[0];
  }

  const dropzone = document.getElementById("pdfDropzone");
  const fileInput = document.getElementById("pdfFileInput");

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      addPdfFiles(Array.from(e.target.files));
      fileInput.value = "";
    });
  }

  if (dropzone) {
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
}

function addPdfFiles(files) {
  files.forEach(file => {
    if (!selectedPdfFiles.some(f => f.name === file.name && f.size === file.size)) {
      selectedPdfFiles.push(file);
    }
  });
  renderUploadedFileList();
}

window.removePdfFile = function(idx) {
  selectedPdfFiles.splice(idx, 1);
  renderUploadedFileList();
};

function renderUploadedFileList() {
  const container = document.getElementById("uploadedFileList");
  if (!container) return;
  if (selectedPdfFiles.length === 0) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = selectedPdfFiles.map((f, i) => `
    <div class="file-item">
      <div class="file-info">
        <i class="fa-solid fa-file-pdf"></i>
        <div style="min-width:0;">
          <div class="file-name">${escapeHtml(f.name)}</div>
          <div class="file-size">${(f.size / 1024 / 1024).toFixed(2)} MB</div>
        </div>
      </div>
      <button class="remove-file-btn" onclick="removePdfFile(${i})"><i class="fa-solid fa-xmark"></i></button>
    </div>
  `).join("");
}

window.toggleApiKeyVisibility = function() {
  const inp = document.getElementById("geminiApiKey");
  const btn = document.getElementById("toggleKeyBtn");
  if (inp.type === "password") {
    inp.type = "text";
    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
  } else {
    inp.type = "password";
    btn.innerHTML = '<i class="fa-solid fa-eye"></i>';
  }
};

// ==========================================
// 2. CLIENT-SIDE PDF EXTRACTION + GEMINI AI AGENT
// ==========================================
async function extractTextFromPdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = `
=== TÀI LIỆU: ${file.name} (Tổng ${pdf.numPages} trang) ===
`;
  const maxPages = Math.min(pdf.numPages, 80); // Cap at 80 pages per PDF for speed
  for (let pageNum = 1; pageNum <= maxPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += `[Trang ${pageNum}] ${strings.join(" ")}
`;
  }
  return fullText;
}

function setProgress(pct, status, detail) {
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
    alert("Vui lòng nhập Gemini API Key để Agent có thể phân tích tài liệu!");
    document.getElementById("geminiApiKey").focus();
    return;
  }
  if (selectedPdfFiles.length === 0) {
    alert("Vui lòng chọn ít nhất 1 file PDF tài liệu ôn thi!");
    return;
  }

  localStorage.setItem(API_KEY_STORAGE, apiKey);
  const startDate = document.getElementById("studyStartDate").value || new Date().toISOString().split("T")[0];
  const scheduleNote = document.getElementById("examScheduleNote").value.trim();
  const mode = document.getElementById("studyModeSelect").value;

  const btn = document.getElementById("analyzeBtn");
  btn.disabled = true;

  try {
    setProgress(12, "Đang trích xuất nội dung từ các file PDF...", `Đang đọc ${selectedPdfFiles.length} file tài liệu trên trình duyệt...`);
    let combinedDocsText = "";
    for (let i = 0; i < selectedPdfFiles.length; i++) {
      setProgress(12 + Math.round(((i + 1) / selectedPdfFiles.length) * 28), `Đang đọc file ${i + 1}/${selectedPdfFiles.length}...`, selectedPdfFiles[i].name);
      const docText = await extractTextFromPdf(selectedPdfFiles[i]);
      combinedDocsText += docText + "
";
    }

    // Trim if extremely huge (>180k chars) while keeping beginning & end intact
    if (combinedDocsText.length > 180000) {
      combinedDocsText = combinedDocsText.slice(0, 120000) + "
...[LƯỢC BỚT PHẦN GIỮA DO FILE QUÁ DÀI]...
" + combinedDocsText.slice(-55000);
    }

    setProgress(48, "AI Agent đang phân tích cấu trúc đề & lập lộ trình...", "Đang bóc tách câu hỏi trắc nghiệm, câu hỏi ngắn, tự luận, từ vựng và chia khung giờ ôn...");

    const prompt = buildAgentPrompt(combinedDocsText, startDate, scheduleNote);
    const aiResult = await callGeminiJsonApi(apiKey, prompt);

    setProgress(90, "Đang đồng bộ giao diện & lưu dữ liệu...", "Đang tạo các tab môn học, bộ đếm ngược và lịch ôn tập...");

    applyAiResultToWorkspace(aiResult, mode);
    saveWorkspace();

    setProgress(100, "Hoàn tất! Đã tạo xong lộ trình & ngân hàng ôn thi.", "Đang chuyển sang tab Lộ Trình & Lịch Thi...");
    setTimeout(() => {
      document.getElementById("agentProgressBox").hidden = true;
      btn.disabled = false;
      selectedPdfFiles = [];
      renderUploadedFileList();
      renderAll();
      switchTab("roadmap");
    }, 800);

  } catch (err) {
    console.error(err);
    btn.disabled = false;
    document.getElementById("agentStatusText").innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--danger)"></i> Lỗi phân tích`;
    document.getElementById("agentDetailText").textContent = err.message || "Không thể kết nối Gemini API. Kiểm tra lại API Key hoặc thử lại.";
    alert("Lỗi khi phân tích tài liệu: " + (err.message || err));
  }
};

function buildAgentPrompt(docsText, startDate, scheduleNote) {
  return `Bạn là một Chuyên gia Thiết kế Lộ trình Ôn thi Đại học & Trợ lý AI Phân tích Học liệu.
Nhiệm vụ của bạn là đọc toàn bộ nội dung văn bản trích xuất từ các file PDF tài liệu bên dưới, kết hợp với ngày bắt đầu ôn (${startDate}) và ghi chú lịch thi (${scheduleNote || "Tự nhận diện trong tài liệu; nếu tài liệu không ghi ngày thi cụ thể thì tự giả định các ca thi cách nhau 2-3 ngày bắt đầu sau ngày bắt đầu ôn 4 ngày"}), để xuất ra một đối tượng JSON duy nhất theo ĐÚNG cấu trúc sau:

{
  "exams": [
    {
      "id": "ma_mon_viet_lien_khong_dau",
      "code": "Mã môn (VD: DTE CS 231)",
      "name": "Tên môn học đầy đủ",
      "time": "HH:MM • DD/MM/YYYY",
      "room": "Phòng thi hoặc địa điểm (nếu không có ghi 'Tự cập nhật')",
      "iso": "YYYY-MM-DDTHH:MM:00+07:00",
      "tab": "trùng với id ở trên"
    }
  ],
  "subjects": {
    "ma_mon_viet_lien_khong_dau": {
      "id": "ma_mon_viet_lien_khong_dau",
      "code": "Mã môn",
      "name": "Tên môn học",
      "meta": "Tóm tắt thông tin ca thi & số lượng câu hỏi bóc tách được",
      "mcqs": [
        {
          "id": 1,
          "module": "Tên chương / chuyên đề",
          "q": "Nội dung câu hỏi đầy đủ (giữ nguyên ngôn ngữ gốc của đề thi)",
          "opts": [
            { "key": "A", "text": "Đáp án A" },
            { "key": "B", "text": "Đáp án B" },
            { "key": "C", "text": "Đáp án C" },
            { "key": "D", "text": "Đáp án D" }
          ],
          "ans": ["A"],
          "exp": "Giải thích ngắn gọn, súc tích bằng tiếng Việt tại sao đáp án này đúng và mẹo nhận diện."
        }
      ],
      "short": [
        {
          "id": 1,
          "q": "Câu hỏi trả lời ngắn / định nghĩa / công thức",
          "ans": "Đáp án chuẩn xác, trình bày gạch đầu dòng rõ ràng"
        }
      ],
      "essay": [
        {
          "id": 1,
          "title": "Tên bài tự luận / bài tập lớn",
          "body": "Đề bài chi tiết và lời giải từng bước rõ ràng"
        }
      ]
    }
  },
  "roadmap": [
    {
      "date": "Thứ ..., DD/MM/YYYY",
      "phase": "Giai đoạn X: Mô tả trọng tâm giai đoạn (nếu là ngày thi ghi rõ 'NGÀY THI: ...')",
      "focus": "Tóm tắt tỷ trọng các môn trong ngày",
      "sessions": [
        {
          "id": "d1-s1",
          "time": "08:30 – 11:00",
          "subject": "Mã môn (khớp với code trong exams)",
          "title": "Nội dung ôn tập chi tiết cho khung giờ này",
          "targetTab": "id của môn học trong subjects (hoặc 'vocab' nếu ôn từ vựng, 'roadmap' nếu ngày thi)",
          "targetFilter": "Tên module cụ thể, hoặc 'ALL', 'quiz', 'short', 'essay', hoặc tên mã môn nếu targetTab là 'vocab'"
        }
      ]
    }
  ],
  "vocab": [
    {
      "subject": "Mã môn",
      "group": "Nhóm chủ đề",
      "term": "Thuật ngữ chuyên ngành / Từ khóa cốt lõi",
      "meaning": "Nghĩa tiếng Việt ngắn gọn",
      "clue": "Từ khóa nhận diện nhanh trong đề thi & bẫy cần tránh"
    }
  ]
}

QUY TẮC BẮT BUỘC:
1. Bóc tách TỐI ĐA và CHÍNH XÁC toàn bộ câu hỏi trắc nghiệm (mcqs), câu hỏi ngắn (short), bài tự luận/tính toán (essay) có trong tài liệu PDF. Nếu tài liệu chỉ là slide lý thuyết chưa có sẵn câu hỏi, hãy tự biên soạn bộ câu hỏi trắc nghiệm, câu hỏi ngắn và tự luận bám sát 100% nội dung slide đó để sinh viên luyện tập.
2. Lộ trình (roadmap) phải chia theo từng ngày từ ngày bắt đầu (${startDate}) cho đến ngày thi cuối cùng, ưu tiên dồn lực cho môn thi trước, xen kẽ nhắc nhớ môn thi sau, và tôn trọng các khung giờ bận nếu người dùng có ghi chú.
3. Mỗi phiên học trong roadmap bắt buộc gắn đúng \`targetTab\` và \`targetFilter\` để khi bấm nút "Ôn ngay" trên web sẽ mở thẳng đúng chuyên đề hoặc chế độ luyện tập đó.
4. Trả về JSON hợp lệ 100%, không bọc markdown \`\`\`json hay thêm lời dẫn bên ngoài.

NỘI DUNG TÀI LIỆU PDF:
${docsText}`;
}

async function callGeminiJsonApi(apiKey, promptText) {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json"
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error("API không trả về nội dung.");

      // Clean potential markdown fences if any
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      return JSON.parse(cleaned);
    } catch (err) {
      lastError = err;
      console.warn(`Model ${model} failed:`, err);
    }
  }
  throw lastError;
}

function applyAiResultToWorkspace(aiResult, mode) {
  if (mode === "replace") {
    workspace = getDefaultWorkspace();
  }

  if (Array.isArray(aiResult.exams)) {
    aiResult.exams.forEach(ex => {
      const idx = workspace.exams.findIndex(e => e.id === ex.id);
      if (idx >= 0) workspace.exams[idx] = ex;
      else workspace.exams.push(ex);
    });
  }

  if (aiResult.subjects && typeof aiResult.subjects === "object") {
    Object.entries(aiResult.subjects).forEach(([key, subjObj]) => {
      workspace.subjects[key] = {
        id: subjObj.id || key,
        code: subjObj.code || key.toUpperCase(),
        name: subjObj.name || key,
        meta: subjObj.meta || "",
        mcqs: Array.isArray(subjObj.mcqs) ? subjObj.mcqs : [],
        short: Array.isArray(subjObj.short) ? subjObj.short : [],
        essay: Array.isArray(subjObj.essay) ? subjObj.essay : []
      };
      ensureSubjectState(key);
    });
  }

  if (Array.isArray(aiResult.roadmap)) {
    if (mode === "replace") {
      workspace.roadmap = aiResult.roadmap;
    } else {
      workspace.roadmap = [...workspace.roadmap, ...aiResult.roadmap];
    }
  }

  if (Array.isArray(aiResult.vocab)) {
    if (mode === "replace") {
      workspace.vocab = aiResult.vocab;
    } else {
      workspace.vocab = [...workspace.vocab, ...aiResult.vocab];
    }
  }
}

// ==========================================
// 3. EXPORT / IMPORT JSON (SYNC PC <-> PHONE)
// ==========================================
window.exportWorkspaceJSON = function() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(workspace, null, 2));
  const dlAnchor = document.createElement("a");
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", `OnHK1Y2_LoTrinh_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  dlAnchor.remove();
};

window.importWorkspaceJSON = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (!imported.subjects || !imported.roadmap) {
        throw new Error("File JSON không đúng định dạng OnHK1Y2.");
      }
      workspace = { ...getDefaultWorkspace(), ...imported };
      saveWorkspace();
      renderAll();
      switchTab("roadmap");
      alert("Đã nhập lộ trình & ngân hàng đề thành công!");
    } catch (err) {
      alert("Lỗi đọc file JSON: " + err.message);
    }
  };
  reader.readAsText(file);
  event.target.value = "";
};

window.clearAllWorkspaceData = function() {
  if (confirm("Xóa toàn bộ lộ trình và ngân hàng câu hỏi hiện tại để bắt đầu mới?")) {
    workspace = getDefaultWorkspace();
    saveWorkspace();
    renderAll();
    switchTab("upload");
  }
};

// ==========================================
// 4. DYNAMIC NAVIGATION & EXAM COUNTDOWN
// ==========================================
function renderDynamicNavAndPanels() {
  const tabsContainer = document.getElementById("dynamicSubjectTabs");
  const panelsContainer = document.getElementById("dynamicSubjectPanels");
  const subjKeys = Object.keys(workspace.subjects);

  tabsContainer.innerHTML = subjKeys.map(key => {
    const s = workspace.subjects[key];
    ensureSubjectState(key);
    const totalCount = (s.mcqs?.length || 0) + (s.short?.length || 0) + (s.essay?.length || 0);
    return `
      <button class="nav-btn ${uiState.activeTab === key ? 'active' : ''}" data-tab="${key}">
        <i class="fa-solid fa-book-open"></i> ${escapeHtml(s.code)} <span class="pill">${totalCount}</span>
      </button>
    `;
  }).join("");

  panelsContainer.innerHTML = subjKeys.map(key => {
    const s = workspace.subjects[key];
    return `
      <section class="tab-panel ${uiState.activeTab === key ? 'active' : ''}" id="tab-${key}">
        <div class="panel-header">
          <div>
            <h2><i class="fa-solid fa-book-open"></i> ${escapeHtml(s.code)} — ${escapeHtml(s.name)}</h2>
            <p class="muted">${escapeHtml(s.meta)}</p>
          </div>
          <div class="sub-tabs" id="subtabs-${key}">
            <button class="sub-btn active" data-sub="mcq">Trắc nghiệm (${s.mcqs.length})</button>
            <button class="sub-btn" data-sub="short">Câu hỏi ngắn (${s.short.length})</button>
            <button class="sub-btn" data-sub="essay">Tự luận (${s.essay.length})</button>
          </div>
        </div>
        <div id="content-${key}"></div>
      </section>
    `;
  }).join("");

  subjKeys.forEach(key => {
    const subContainer = document.getElementById(`subtabs-${key}`);
    if (subContainer) {
      subContainer.addEventListener("click", e => {
        const btn = e.target.closest(".sub-btn");
        if (!btn) return;
        uiState.subTabs[key] = btn.dataset.sub;
        renderSubject(key);
      });
    }
  });
}

function renderExamStrip() {
  const strip = document.getElementById("examStrip");
  if (!workspace.exams || workspace.exams.length === 0) {
    strip.innerHTML = "";
    return;
  }
  const now = new Date();
  strip.innerHTML = workspace.exams.map(ex => {
    const target = new Date(ex.iso);
    const diff = target - now;
    let cdText = "";
    if (isNaN(diff)) {
      cdText = `📅 ${escapeHtml(ex.time || "Chưa có giờ thi")}`;
    } else if (diff <= 0) {
      cdText = "✅ Đã hoàn thành ca thi";
    } else {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      cdText = `⏳ Còn ${d} ngày ${h} giờ ${m} phút`;
    }
    const targetTab = ex.tab && workspace.subjects[ex.tab] ? ex.tab : "roadmap";
    return `
      <div class="exam-card" onclick="switchTab('${targetTab}')" style="cursor:pointer">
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
  uiState.activeTab = tabId;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));

  if (tabId === "roadmap") renderRoadmap();
  else if (tabId === "vocab") renderVocab();
  else if (workspace.subjects[tabId]) renderSubject(tabId);
};

document.getElementById("mainNav").addEventListener("click", e => {
  const btn = e.target.closest(".nav-btn");
  if (btn) switchTab(btn.dataset.tab);
});

// ==========================================
// 5. ROADMAP RENDERER (VERSION 1 LOGIC)
// ==========================================
function renderRoadmap() {
  const grid = document.getElementById("roadmapGrid");
  const stats = document.getElementById("roadmapStats");
  const filterBar = document.getElementById("roadmapFilterBar");

  if (!workspace.roadmap || workspace.roadmap.length === 0) {
    stats.innerHTML = "";
    filterBar.innerHTML = "";
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-file-arrow-up"></i>
        <h3>Chưa có lộ trình ôn tập nào</h3>
        <p class="muted" style="margin-bottom:1rem;">Hãy qua tab <strong>Tải PDF &amp; Tạo Lộ Trình</strong> để tải file đề cương/tài liệu lên cho Agent phân tích nhé!</p>
        <button class="chip active" onclick="switchTab('upload')"><i class="fa-solid fa-plus"></i> Tải PDF ngay</button>
      </div>
    `;
    return;
  }

  let total = 0, done = 0;
  const subjSet = new Set();
  workspace.roadmap.forEach(day => (day.sessions || []).forEach(s => {
    total++;
    if (workspace.completedSessions[s.id]) done++;
    if (s.subject) subjSet.add(s.subject);
  }));

  const totalWrong = Object.values(workspace.wrongIds).reduce((acc, arr) => acc + (arr?.length || 0), 0);
  const pct = total ? Math.round((done / total) * 100) : 0;

  stats.innerHTML = `
    <div class="stat-box">Hoàn thành: <strong>${done}/${total}</strong> phiên (${pct}%)</div>
    <div class="stat-box">Câu sai cần ôn: <strong>${totalWrong}</strong></div>
  `;

  filterBar.innerHTML = `
    <button class="chip ${uiState.roadmapFilter === 'ALL' ? 'active' : ''}" onclick="setRoadmapFilter('ALL')">Tất cả ${workspace.roadmap.length} ngày</button>
    ${Array.from(subjSet).map(sub => `
      <button class="chip ${uiState.roadmapFilter === sub ? 'active' : ''}" onclick="setRoadmapFilter('${escapeAttr(sub)}')">Lọc ${escapeHtml(sub)}</button>
    `).join("")}
    <button class="chip danger-chip" onclick="resetRoadmapProgress()"><i class="fa-solid fa-rotate-left"></i> Đặt lại tiến độ</button>
  `;

  grid.innerHTML = workspace.roadmap.map(day => {
    const filteredSessions = (day.sessions || []).filter(s =>
      uiState.roadmapFilter === "ALL" || (s.subject && s.subject.includes(uiState.roadmapFilter))
    );
    if (!filteredSessions.length) return "";
    const isExamDay = (day.phase || "").toUpperCase().includes("NGÀY THI");
    return `
      <div class="day-card ${isExamDay ? 'exam-day' : ''}">
        <div class="day-header">
          <span class="day-title"><i class="fa-regular fa-calendar"></i> ${escapeHtml(day.date)}</span>
          <span class="day-phase">${escapeHtml(day.phase)}</span>
        </div>
        <div class="session-list">
          ${filteredSessions.map(s => {
            const isChecked = !!workspace.completedSessions[s.id];
            const canJump = s.targetTab && s.targetTab !== "roadmap" && (s.targetTab === "vocab" || workspace.subjects[s.targetTab]);
            return `
              <div class="session-item ${isChecked ? 'checked' : ''}">
                <div class="session-left">
                  <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSession('${escapeAttr(s.id)}')" />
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

window.setRoadmapFilter = function(f) {
  uiState.roadmapFilter = f;
  renderRoadmap();
};

window.toggleSession = function(id) {
  workspace.completedSessions[id] = !workspace.completedSessions[id];
  saveWorkspace();
  renderRoadmap();
};

window.resetRoadmapProgress = function() {
  if (confirm("Đặt lại toàn bộ dấu tick tiến độ lộ trình?")) {
    workspace.completedSessions = {};
    saveWorkspace();
    renderRoadmap();
  }
};

window.jumpToStudy = function(tab, filter) {
  if (tab === "vocab") {
    uiState.vocabFilter.subject = filter || "ALL";
    switchTab("vocab");
    return;
  }
  if (!workspace.subjects[tab]) {
    switchTab("roadmap");
    return;
  }
  ensureSubjectState(tab);
  if (filter === "essay" || filter === "short") {
    uiState.subTabs[tab] = filter;
  } else if (filter === "quiz") {
    uiState.subTabs[tab] = "mcq";
    uiState.quizState[tab].mode = "exam";
  } else {
    uiState.subTabs[tab] = "mcq";
    uiState.quizState[tab].module = filter || "ALL";
  }
  switchTab(tab);
};

// ==========================================
// 6. SUBJECT STUDY ENGINE (MCQ + SHORT + ESSAY)
// ==========================================
function renderSubject(subj) {
  ensureSubjectState(subj);
  const activeSub = uiState.subTabs[subj];
  document.querySelectorAll(`#subtabs-${subj} .sub-btn`).forEach(b => b.classList.toggle("active", b.dataset.sub === activeSub));
  const target = document.getElementById(`content-${subj}`);

  if (activeSub === "mcq") renderMcqSection(subj, target);
  else if (activeSub === "short") renderShortSection(subj, target);
  else if (activeSub === "essay") renderEssaySection(subj, target);
}

function renderMcqSection(subj, container) {
  const qs = uiState.quizState[subj];
  const allMcqs = workspace.subjects[subj].mcqs || [];
  const modules = ["ALL", ...new Set(allMcqs.map(q => q.module).filter(Boolean))];

  let list = allMcqs;
  if (qs.subset) {
    list = allMcqs.filter(q => qs.subset.includes(q.id));
  } else {
    if (qs.module !== "ALL") list = list.filter(q => q.module && q.module.includes(qs.module));
    if (qs.mode === "wrong") list = list.filter(q => (workspace.wrongIds[subj] || []).includes(q.id));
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
      <button class="chip ${qs.mode === 'wrong' ? 'active' : ''}" onclick="setQuizMode('${subj}', 'wrong')">Ôn câu sai (${(workspace.wrongIds[subj] || []).length})</button>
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
                } else if (picked.includes(o.key)) {
                  cls += " selected";
                }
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

window.setQuizMode = function(subj, mode) {
  uiState.quizState[subj].mode = mode;
  uiState.quizState[subj].subset = null;
  uiState.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.setQuizModule = function(subj, mod) {
  uiState.quizState[subj].module = mod;
  uiState.quizState[subj].subset = null;
  renderSubject(subj);
};
window.setQuizSearch = function(subj, val) {
  uiState.quizState[subj].search = val;
  renderSubject(subj);
};
window.startRandomMock = function(subj, count) {
  const pool = [...(workspace.subjects[subj].mcqs || [])].sort(() => Math.random() - 0.5).slice(0, count).map(q => q.id);
  uiState.quizState[subj].mode = "exam";
  uiState.quizState[subj].subset = pool;
  uiState.quizState[subj].userAns = {};
  uiState.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.resetQuiz = function(subj) {
  uiState.quizState[subj].userAns = {};
  uiState.quizState[subj].submitted = false;
  renderSubject(subj);
};
window.pickOption = function(subj, qid, key, isMulti) {
  const qs = uiState.quizState[subj];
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
  const qs = uiState.quizState[subj];
  const allMcqs = workspace.subjects[subj].mcqs || [];
  allMcqs.forEach(q => {
    if (qs.userAns[q.id]) {
      const picked = qs.userAns[q.id].slice().sort().join(",");
      const truth = (q.ans || []).slice().sort().join(",");
      if (picked !== truth) {
        if (!workspace.wrongIds[subj].includes(q.id)) workspace.wrongIds[subj].push(q.id);
      } else {
        workspace.wrongIds[subj] = workspace.wrongIds[subj].filter(id => id !== q.id);
      }
    }
  });
  saveWorkspace();
  qs.submitted = true;
  renderSubject(subj);
};

function renderShortSection(subj, container) {
  const list = workspace.subjects[subj].short || [];
  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state"><p class="muted">Môn này chưa có câu hỏi trả lời ngắn.</p></div>`;
    return;
  }
  container.innerHTML = `
    <p class="muted" style="margin-bottom:0.9rem;">Chạm vào từng thẻ để lật xem đáp án chuẩn.</p>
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
  const list = workspace.subjects[subj].essay || [];
  if (list.length === 0) {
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
// 7. VOCABULARY SECTION
// ==========================================
document.getElementById("subtabs-vocab").addEventListener("click", e => {
  const btn = e.target.closest(".sub-btn");
  if (!btn) return;
  uiState.subTabs.vocab = btn.dataset.sub;
  renderVocab();
});

function renderVocab() {
  const mode = uiState.subTabs.vocab || "table";
  document.querySelectorAll("#subtabs-vocab .sub-btn").forEach(b => b.classList.toggle("active", b.dataset.sub === mode));
  const container = document.getElementById("content-vocab");

  if (!workspace.vocab || workspace.vocab.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-language"></i>
        <h3>Chưa có danh sách từ vựng</h3>
        <p class="muted">Tải file PDF tài liệu lên để AI Agent tự động trích xuất từ khóa và thuật ngữ chuyên ngành.</p>
      </div>
    `;
    return;
  }

  const subjects = ["ALL", ...new Set(workspace.vocab.map(v => v.subject).filter(Boolean))];
  const { subject, search } = uiState.vocabFilter;
  const filtered = workspace.vocab.filter(v => {
    if (subject !== "ALL" && v.subject !== subject) return false;
    if (search.trim()) {
      const kw = search.toLowerCase();
      return (v.term || "").toLowerCase().includes(kw) || (v.meaning || "").toLowerCase().includes(kw) || (v.clue || "").toLowerCase().includes(kw);
    }
    return true;
  });

  const toolbar = `
    <div class="filter-bar">
      ${subjects.map(s => `
        <button class="chip ${subject === s ? 'active' : ''}" onclick="setVocabSubj('${escapeAttr(s)}')">
          ${s === 'ALL' ? `Tất cả (${workspace.vocab.length})` : escapeHtml(s)}
        </button>
      `).join("")}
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
            <div class="flash-back" hidden><strong>${escapeHtml(v.meaning || "")}</strong>
${escapeHtml(v.clue || "")}</div>
          </div>
        `).join("")}
      </div>
    `;
  }
}

window.setVocabSubj = function(s) { uiState.vocabFilter.subject = s; renderVocab(); };
window.setVocabSearch = function(val) { uiState.vocabFilter.search = val; renderVocab(); };

// ==========================================
// 8. UTILITIES & INIT
// ==========================================
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeAttr(str) {
  return String(str ?? "").replace(/'/g, "\'").replace(/"/g, "&quot;");
}

function renderAll() {
  renderDynamicNavAndPanels();
  renderExamStrip();
  renderRoadmap();
  renderVocab();
  if (workspace.subjects[uiState.activeTab]) {
    renderSubject(uiState.activeTab);
  }
}

initUploadUI();
renderAll();
switchTab(uiState.activeTab);
setInterval(renderExamStrip, 30000);
