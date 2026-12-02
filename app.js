// State Aplikasi CBT Mobile
const state = {
  name: "",
  studentClass: "",
  currentIndex: 0,
  answers: {},       // { [questionIndex]: 'A' | 'B' ... }
  doubtful: {},      // { [questionIndex]: true | false }
  timeRemaining: 0,  // seconds
  timerId: null,
  isFinished: false,
  startTime: null,
  endTime: null
};

// Web Audio API Sound Effects (Zero external file dependencies)
const soundEffects = {
  playTone(freq, type, duration) {
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtxClass) return;
      const audioCtx = new AudioCtxClass();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio fallback safe
    }
  },
  click() {
    this.playTone(600, 'sine', 0.05);
  },
  flag() {
    this.playTone(480, 'triangle', 0.08);
  },
  success() {
    this.playTone(523.25, 'triangle', 0.12);
    setTimeout(() => this.playTone(659.25, 'triangle', 0.15), 100);
    setTimeout(() => this.playTone(783.99, 'triangle', 0.25), 200);
  }
};

// Anti-cheat & auto-refresh state
const STORAGE_KEY_ACTIVE = "cbt_xi_exam_active";
const STORAGE_KEY_REASON = "cbt_xi_auto_refresh_reason";

let isAutoRefreshing = false;
let pendingAutoRefresh = false;
let antiCheatArmedAt = 0;
let blurCheckTimer = null;
let toastTimer = null;

function isExamActive() {
  return Boolean(
    state.startTime &&
    !state.isFinished &&
    !isAutoRefreshing &&
    Date.now() >= antiCheatArmedAt
  );
}

function showExamToast(message) {
  const toastEl = document.getElementById("exam-toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 3500);
}

function triggerAutoRefresh(reason) {
  if (isAutoRefreshing) return;
  isAutoRefreshing = true;
  pendingAutoRefresh = true;
  clearTimeout(blurCheckTimer);
  clearInterval(state.timerId);

  try {
    sessionStorage.setItem(
      STORAGE_KEY_REASON,
      reason || "Anda terdeteksi membuka tab baru, berpindah aplikasi, atau keluar dari halaman ujian."
    );
    sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
  } catch (err) {
    // sessionStorage fallback safe
  }

  // Kosongkan state agar beforeunload tidak menahan reload dan layar soal langsung tertutup
  state.answers = {};
  state.doubtful = {};
  state.startTime = null;

  const screenExam = document.getElementById("screen-exam");
  if (screenExam) {
    screenExam.style.display = "none";
    screenExam.classList.add("hidden");
  }

  window.location.reload();
}

// Peringatan Browser saat mencoba me-refresh/menutup halaman secara manual saat ujian aktif
window.addEventListener("beforeunload", (e) => {
  if (isAutoRefreshing) return;
  if (!state.isFinished && state.startTime) {
    e.preventDefault();
    e.returnValue = "Ujian sedang berlangsung! Jangan me-refresh halaman agar jawaban Anda tidak hilang.";
    return e.returnValue;
  }
});

// Auto-refresh saat siswa membuka tab baru, berpindah tab, atau minimize Chrome
document.addEventListener("visibilitychange", () => {
  if (document.hidden || document.visibilityState === "hidden") {
    if (isExamActive()) {
      triggerAutoRefresh(
        "Anda terdeteksi membuka tab baru, berpindah tab, atau meminimalkan Chrome saat ujian berlangsung."
      );
    }
  } else if (pendingAutoRefresh) {
    window.location.reload();
  }
});

// Auto-refresh saat siswa keluar dari fokus jendela Chrome / membuka aplikasi lain
window.addEventListener("blur", () => {
  if (!isExamActive()) return;
  clearTimeout(blurCheckTimer);
  blurCheckTimer = setTimeout(() => {
    if (isExamActive() && !document.hasFocus()) {
      triggerAutoRefresh(
        "Anda terdeteksi keluar dari fokus jendela Chrome atau berpindah ke aplikasi lain saat ujian berlangsung."
      );
    }
  }, 150);
});

window.addEventListener("focus", () => {
  clearTimeout(blurCheckTimer);
  if (pendingAutoRefresh) {
    window.location.reload();
  }
});

// Auto-refresh saat tab ditutup / navigasi keluar / bfcache / tombol Back
window.addEventListener("pagehide", () => {
  if (isExamActive()) {
    triggerAutoRefresh("Halaman ujian ditutup atau ditinggalkan saat pengerjaan berlangsung.");
  }
});

window.addEventListener("pageshow", (e) => {
  try {
    if (e.persisted && sessionStorage.getItem(STORAGE_KEY_ACTIVE) === "1") {
      sessionStorage.setItem(
        STORAGE_KEY_REASON,
        "Sesi ujian otomatis di-refresh karena halaman sempat ditutup atau ditinggalkan."
      );
      sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
      window.location.reload();
    }
  } catch (err) {}
});

window.addEventListener("popstate", () => {
  if (isExamActive()) {
    triggerAutoRefresh("Anda menekan tombol Kembali (Back) saat ujian berlangsung.");
  }
});

// Blokir tombol shortcut Refresh (F5 & Ctrl+R / Cmd+R) saat ujian berlangsung
window.addEventListener("keydown", (e) => {
  const isF5 = (e.which || e.keyCode) === 116;
  const isCtrlR = (e.ctrlKey || e.metaKey) && (e.which || e.keyCode) === 82;
  if (isF5 || isCtrlR) {
    if (!state.isFinished && state.startTime) {
      e.preventDefault();
      showExamToast("⚠️ Dilarang me-refresh halaman selama ujian berlangsung agar jawaban Anda tidak hilang!");
    } else if (state.isFinished) {
      // In score screen, remind about screenshot before reload
      const confirmReload = confirm("⚠️ PERINGATAN: Pastikan Anda sudah mengambil SCREENSHOT nilai untuk dikirimkan ke Guru Mapel (Adis Wibawa Budi Santosa) sebelum memuat ulang halaman. Lanjutkan?");
      if (!confirmReload) {
        e.preventDefault();
      }
    }
  }
});

// Start Exam - Robust & Bulletproof
function startExam(e) {
  if (e && typeof e.preventDefault === "function") {
    e.preventDefault();
  }

  const nameInput = document.getElementById("input-name");
  const classInput = document.getElementById("input-class");

  if (!nameInput || !classInput) {
    alert("Elemen formulir tidak ditemukan. Silakan muat ulang halaman.");
    return;
  }

  const nameVal = nameInput.value.trim();
  const classVal = classInput.value.trim();

  if (!nameVal) {
    alert("Silakan masukkan Nama Lengkap Anda terlebih dahulu!");
    nameInput.focus();
    return;
  }
  if (!classVal) {
    alert("Silakan masukkan Kelas / Jurusan Anda terlebih dahulu!");
    classInput.focus();
    return;
  }

  state.name = nameVal;
  state.studentClass = classVal;
  state.currentIndex = 0;
  state.answers = {};
  state.doubtful = {};
  state.startTime = new Date();
  state.timeRemaining = examConfig.durationMinutes * 60;
  state.isFinished = false;

  // Aktifkan proteksi anti-buka tab & anti-close setelah transisi selesai
  isAutoRefreshing = false;
  pendingAutoRefresh = false;
  antiCheatArmedAt = Date.now() + 600;
  try {
    sessionStorage.setItem(STORAGE_KEY_ACTIVE, "1");
    sessionStorage.removeItem(STORAGE_KEY_REASON);
  } catch (err) {}

  try {
    history.pushState({ cbtExamActive: true }, "", window.location.href);
  } catch (err) {}

  const autoAlert = document.getElementById("auto-refresh-alert");
  if (autoAlert) autoAlert.classList.add("hidden");

  // Header Displays
  const dispName = document.getElementById("display-student-name");
  const dispClass = document.getElementById("display-student-class");
  const totalQ = document.getElementById("total-q-num");

  if (dispName) dispName.textContent = state.name;
  if (dispClass) dispClass.textContent = state.studentClass;
  if (totalQ) totalQ.textContent = questionsData.length;

  // Screen Switch (Menggunakan style.display dan classList agar 100% pasti berganti)
  const screenLogin = document.getElementById("screen-login");
  const screenExam = document.getElementById("screen-exam");
  const screenResult = document.getElementById("screen-result");

  if (screenLogin) {
    screenLogin.style.display = "none";
    screenLogin.classList.add("hidden");
  }
  if (screenResult) {
    screenResult.style.display = "none";
    screenResult.classList.add("hidden");
  }
  if (screenExam) {
    screenExam.style.display = "flex";
    screenExam.classList.remove("hidden");
  }

  // Render Questions
  buildQuestionGrid();
  renderCurrentQuestion();
  startTimer();

  soundEffects.click();
}

// Build 60 Question Grid
function buildQuestionGrid() {
  const container = document.getElementById("question-grid-container");
  if (!container) return;
  container.innerHTML = "";

  questionsData.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-btn";
    btn.id = `q-nav-${idx}`;
    btn.textContent = idx + 1;
    btn.onclick = () => {
      soundEffects.click();
      jumpToQuestion(idx);
    };
    container.appendChild(btn);
  });

  updateGridStatus();
}

// Update Status Badges & Progress Bar
function updateGridStatus() {
  let answeredCount = 0;
  let doubtfulCount = 0;

  questionsData.forEach((_, idx) => {
    const btn = document.getElementById(`q-nav-${idx}`);
    if (!btn) return;

    btn.className = "q-btn";

    if (state.answers[idx]) {
      btn.classList.add("answered");
      answeredCount++;
    }
    if (state.doubtful[idx]) {
      btn.classList.remove("answered");
      btn.classList.add("doubtful");
      doubtfulCount++;
    }
    if (state.currentIndex === idx) {
      btn.classList.add("active-current");
    }
  });

  // Summary counts
  const statAns = document.getElementById("stat-answered");
  const statDoubt = document.getElementById("stat-doubtful");
  const statUnans = document.getElementById("stat-unanswered");

  if (statAns) statAns.textContent = answeredCount;
  if (statDoubt) statDoubt.textContent = doubtfulCount;
  if (statUnans) statUnans.textContent = questionsData.length - answeredCount;

  // Update top button counter & Progress Bar
  const total = questionsData.length;
  const counterEl = document.getElementById("grid-btn-counter");
  if (counterEl) {
    counterEl.textContent = `${state.currentIndex + 1}/${total}`;
  }

  const pct = Math.round((answeredCount / total) * 100);
  const progressBar = document.getElementById("exam-progress-bar");
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }
}

// Render Active Question
function renderCurrentQuestion() {
  const q = questionsData[state.currentIndex];
  if (!q) return;

  // Update Number & Category
  const qNum = document.getElementById("current-q-num");
  if (qNum) qNum.textContent = state.currentIndex + 1;

  const categoryTag = document.getElementById("q-category-tag");
  if (categoryTag) {
    categoryTag.textContent = q.category || "Informatika";
  }

  // Question Body
  const qBody = document.getElementById("question-body");
  if (qBody) qBody.innerHTML = q.question;

  // Options List
  const optionsContainer = document.getElementById("options-list");
  if (!optionsContainer) return;
  optionsContainer.innerHTML = "";

  const selectedAnswer = state.answers[state.currentIndex];

  Object.entries(q.options).forEach(([key, text]) => {
    const optDiv = document.createElement("div");
    optDiv.className = "relative";

    const isChecked = selectedAnswer === key;

    optDiv.innerHTML = `
      <input type="radio" name="cbt_option" id="opt-${key}" value="${key}" class="hidden option-radio" ${isChecked ? "checked" : ""}>
      <label for="opt-${key}" class="option-label">
        <div class="option-badge">${key}</div>
        <div class="text-slate-800 text-[14px] leading-snug flex-1 font-medium pt-0.5">${text}</div>
      </label>
    `;

    const input = optDiv.querySelector("input");
    input.addEventListener("change", () => {
      selectAnswer(key);
    });

    optionsContainer.appendChild(optDiv);
  });

  // Doubtful Button Styling
  const doubtBtn = document.getElementById("btn-doubt");
  if (doubtBtn) {
    const isDoubt = !!state.doubtful[state.currentIndex];
    if (isDoubt) {
      doubtBtn.className = "py-3 px-3 rounded-xl border border-amber-600 bg-amber-500 text-white font-extrabold text-xs transition flex items-center justify-center shadow-inner";
      doubtBtn.textContent = "✓ Ragu";
    } else {
      doubtBtn.className = "py-3 px-3 rounded-xl border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-800 font-extrabold text-xs transition flex items-center justify-center";
      doubtBtn.textContent = "Ragu";
    }
  }

  // Prev / Next button states
  const prevBtn = document.getElementById("btn-prev");
  if (prevBtn) prevBtn.disabled = state.currentIndex === 0;

  const nextBtn = document.getElementById("btn-next");
  const finishBtn = document.getElementById("btn-finish");

  if (state.currentIndex === questionsData.length - 1) {
    if (nextBtn) nextBtn.classList.add("hidden");
    if (finishBtn) finishBtn.classList.remove("hidden");
  } else {
    if (nextBtn) nextBtn.classList.remove("hidden");
    if (finishBtn) finishBtn.classList.add("hidden");
  }

  updateGridStatus();
}

function selectAnswer(letter) {
  state.answers[state.currentIndex] = letter;
  soundEffects.click();
  updateGridStatus();
}

function toggleDoubtful() {
  state.doubtful[state.currentIndex] = !state.doubtful[state.currentIndex];
  soundEffects.flag();
  renderCurrentQuestion();
}

function prevQuestion() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    soundEffects.click();
    renderCurrentQuestion();
  }
}

function nextQuestion() {
  if (state.currentIndex < questionsData.length - 1) {
    state.currentIndex++;
    soundEffects.click();
    renderCurrentQuestion();
  }
}

function jumpToQuestion(idx) {
  if (idx >= 0 && idx < questionsData.length) {
    state.currentIndex = idx;
    renderCurrentQuestion();
    closeGridDrawer();
  }
}

function openGridDrawer() {
  const drawer = document.getElementById("drawer-grid");
  if (drawer) {
    drawer.style.display = "flex";
    drawer.classList.remove("hidden");
  }
  updateGridStatus();
}

function closeGridDrawer() {
  const drawer = document.getElementById("drawer-grid");
  if (drawer) {
    drawer.style.display = "none";
    drawer.classList.add("hidden");
  }
}

// Timer
function startTimer() {
  clearInterval(state.timerId);
  updateTimerDisplay();

  state.timerId = setInterval(() => {
    state.timeRemaining--;
    updateTimerDisplay();

    if (state.timeRemaining <= 0) {
      clearInterval(state.timerId);
      submitExam();
      alert("Waktu ujian telah selesai! Seluruh lembar jawaban Anda otomatis dikumpulkan.");
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.timeRemaining / 60);
  const s = state.timeRemaining % 60;
  const timeFormatted = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  const timerEl = document.getElementById("timer-display");
  if (timerEl) {
    timerEl.textContent = timeFormatted;

    if (state.timeRemaining <= 300) {
      timerEl.classList.add("timer-warning");
    } else {
      timerEl.classList.remove("timer-warning");
    }
  }
}

// Modal Finish
function openFinishModal() {
  closeGridDrawer();

  let answeredCount = 0;
  let doubtfulCount = 0;

  questionsData.forEach((_, idx) => {
    if (state.answers[idx]) answeredCount++;
    if (state.doubtful[idx]) doubtfulCount++;
  });

  const unansweredCount = questionsData.length - answeredCount;

  const modalAns = document.getElementById("modal-answered");
  const modalDoubt = document.getElementById("modal-doubtful");
  const modalUnans = document.getElementById("modal-unanswered");

  if (modalAns) modalAns.textContent = answeredCount;
  if (modalDoubt) modalDoubt.textContent = doubtfulCount;
  if (modalUnans) modalUnans.textContent = unansweredCount;

  const warningDiv = document.getElementById("modal-warning-box");
  if (warningDiv) {
    if (unansweredCount > 0 || doubtfulCount > 0) {
      warningDiv.classList.remove("hidden");
      warningDiv.innerHTML = `
        <div class="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-[11px] leading-relaxed">
          ⚠️ Masih ada <strong>${unansweredCount} soal belum dijawab</strong> dan <strong>${doubtfulCount} soal ragu-ragu</strong>.
        </div>
      `;
    } else {
      warningDiv.classList.add("hidden");
    }
  }

  const modal = document.getElementById("modal-finish");
  if (modal) {
    modal.style.display = "flex";
    modal.classList.remove("hidden");
  }
}

function closeFinishModal() {
  const modal = document.getElementById("modal-finish");
  if (modal) {
    modal.style.display = "none";
    modal.classList.add("hidden");
  }
}

// Submit Exam & Score Calculation
function submitExam() {
  closeFinishModal();
  clearInterval(state.timerId);
  clearTimeout(blurCheckTimer);
  state.endTime = new Date();
  state.isFinished = true;

  try {
    sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
    sessionStorage.removeItem(STORAGE_KEY_REASON);
  } catch (err) {}

  soundEffects.success();

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  questionsData.forEach((q, idx) => {
    const studentAns = state.answers[idx];
    if (!studentAns) {
      unansweredCount++;
    } else if (studentAns === q.correctAnswer) {
      correctCount++;
    } else {
      wrongCount++;
    }
  });

  const totalQuestions = questionsData.length;
  const scoreValue = Math.round((correctCount / totalQuestions) * 100);
  const isPassed = scoreValue >= examConfig.passingGrade;

  // Duration
  const diffMs = state.endTime - state.startTime;
  const spentMinutes = Math.floor(diffMs / 60000);
  const spentSeconds = Math.floor((diffMs % 60000) / 1000);
  const durationText = `${spentMinutes} m ${spentSeconds} d`;

  // Populate Result Card
  const resName = document.getElementById("res-student-name");
  const resClass = document.getElementById("res-student-class");
  const resDur = document.getElementById("res-duration");
  const resScore = document.getElementById("res-score-number");
  const resCorr = document.getElementById("res-correct");
  const resWr = document.getElementById("res-wrong");
  const resUn = document.getElementById("res-unanswered");

  if (resName) resName.textContent = state.name;
  if (resClass) resClass.textContent = state.studentClass;
  if (resDur) resDur.textContent = durationText;
  if (resScore) resScore.textContent = scoreValue;
  if (resCorr) resCorr.textContent = correctCount;
  if (resWr) resWr.textContent = wrongCount;
  if (resUn) resUn.textContent = unansweredCount;

  // Badge Status
  const statusBadge = document.getElementById("res-status-badge");
  if (statusBadge) {
    if (isPassed) {
      statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300";
      statusBadge.innerHTML = `✓ LULUS / KOMPETEN (KKM: ${examConfig.passingGrade})`;
    } else {
      statusBadge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300";
      statusBadge.innerHTML = `✕ BELUM LULUS / REMEDIAL (KKM: ${examConfig.passingGrade})`;
    }
  }

  // Confetti
  if (isPassed && typeof confetti === 'function') {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.5 }
    });
  }

  // Render 60 Review Questions
  renderReviewSection();

  // Show Result Screen
  const screenLogin = document.getElementById("screen-login");
  const screenExam = document.getElementById("screen-exam");
  const screenResult = document.getElementById("screen-result");

  if (screenLogin) {
    screenLogin.style.display = "none";
    screenLogin.classList.add("hidden");
  }
  if (screenExam) {
    screenExam.style.display = "none";
    screenExam.classList.add("hidden");
  }
  if (screenResult) {
    screenResult.style.display = "flex";
    screenResult.classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Review Section with 60 questions & explanations
function renderReviewSection() {
  const container = document.getElementById("review-questions-container");
  if (!container) return;
  container.innerHTML = "";

  questionsData.forEach((q, idx) => {
    const studentAns = state.answers[idx];
    const isCorrect = studentAns === q.correctAnswer;
    const isUnanswered = !studentAns;

    let statusHeader = "";
    if (isUnanswered) {
      statusHeader = `<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-200 text-slate-700">Kosong</span>`;
    } else if (isCorrect) {
      statusHeader = `<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800">✓ Benar</span>`;
    } else {
      statusHeader = `<span class="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-100 text-rose-800">✕ Salah</span>`;
    }

    const itemCard = document.createElement("div");
    itemCard.className = `p-3.5 sm:p-4 rounded-xl border ${isCorrect ? 'border-emerald-200 bg-emerald-50/20' : isUnanswered ? 'border-slate-200 bg-white' : 'border-rose-200 bg-rose-50/20'}`;

    let optionsMarkup = "";
    Object.entries(q.options).forEach(([key, text]) => {
      let optClass = "p-2 rounded-lg border border-slate-200 bg-white text-slate-700 flex items-start text-xs";
      if (key === q.correctAnswer) {
        optClass = "p-2 rounded-lg border border-emerald-400 bg-emerald-100/70 font-semibold text-emerald-950 flex items-start text-xs";
      } else if (key === studentAns && !isCorrect) {
        optClass = "p-2 rounded-lg border border-rose-400 bg-rose-100/70 font-semibold text-rose-950 flex items-start text-xs";
      }

      optionsMarkup += `
        <div class="${optClass} mb-1.5">
          <span class="w-5 h-5 rounded-full flex items-center justify-center font-bold mr-2 text-[10px] flex-shrink-0 mt-0.5 ${key === q.correctAnswer ? 'bg-emerald-600 text-white' : (key === studentAns ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700')}">${key}</span>
          <span class="flex-1">${text}</span>
          ${key === q.correctAnswer ? '<span class="ml-1 text-[10px] font-bold text-emerald-700 flex-shrink-0">(Kunci)</span>' : ''}
          ${key === studentAns && !isCorrect ? '<span class="ml-1 text-[10px] font-bold text-rose-700 flex-shrink-0">(Dipilih)</span>' : ''}
        </div>
      `;
    });

    itemCard.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="font-bold text-xs text-slate-800">No. ${idx + 1} (${q.category || 'Informatika'})</span>
        ${statusHeader}
      </div>
      <div class="text-slate-900 text-xs sm:text-sm font-medium mb-3 leading-relaxed">${q.question}</div>
      <div class="mb-3">${optionsMarkup}</div>
      <div class="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-950 leading-relaxed">
        <strong class="block mb-0.5 text-blue-900">💡 Pembahasan:</strong>
        ${q.explanation || 'Pembahasan telah disesuaikan dengan kurikulum Informatika Kelas XI Fase F.'}
      </div>
    `;

    container.appendChild(itemCard);
  });
}

// Restart Exam
function restartExam() {
  if (confirm("Ulangi latihan ujian dari awal?")) {
    clearTimeout(blurCheckTimer);
    state.answers = {};
    state.doubtful = {};
    state.currentIndex = 0;
    state.isFinished = false;
    state.startTime = null;
    try {
      sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
      sessionStorage.removeItem(STORAGE_KEY_REASON);
    } catch (err) {}

    const screenLogin = document.getElementById("screen-login");
    const screenExam = document.getElementById("screen-exam");
    const screenResult = document.getElementById("screen-result");

    if (screenLogin) {
      screenLogin.style.display = "flex";
      screenLogin.classList.remove("hidden");
    }
    if (screenExam) {
      screenExam.style.display = "none";
      screenExam.classList.add("hidden");
    }
    if (screenResult) {
      screenResult.style.display = "none";
      screenResult.classList.add("hidden");
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Bind all interactive functions to window object so inline event handlers never fail
window.startExam = startExam;
window.prevQuestion = prevQuestion;
window.nextQuestion = nextQuestion;
window.toggleDoubtful = toggleDoubtful;
window.jumpToQuestion = jumpToQuestion;
window.openGridDrawer = openGridDrawer;
window.closeGridDrawer = closeGridDrawer;
window.openFinishModal = openFinishModal;
window.closeFinishModal = closeFinishModal;
window.submitExam = submitExam;
window.restartExam = restartExam;

// Self initialization
function initApp() {
  try {
    const refreshReason = sessionStorage.getItem(STORAGE_KEY_REASON);
    const wasActive = sessionStorage.getItem(STORAGE_KEY_ACTIVE) === "1";

    if (refreshReason || wasActive) {
      const alertBox = document.getElementById("auto-refresh-alert");
      const alertMsg = document.getElementById("auto-refresh-alert-msg");
      if (alertBox && alertMsg) {
        alertMsg.textContent =
          refreshReason ||
          "Halaman dimuat ulang saat ujian sedang berlangsung. Sesi ujian otomatis dimulai ulang dari awal.";
        alertBox.classList.remove("hidden");
      }
      sessionStorage.removeItem(STORAGE_KEY_REASON);
      sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
    }
  } catch (err) {}

  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      startExam(e);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
