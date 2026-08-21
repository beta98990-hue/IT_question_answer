/* ============================================================
   DevQuiz — app.js — Complete Application Logic (Production Ready)
   ============================================================ */

'use strict';

// ============================================================
// HTML ESCAPING UTILITY
// ============================================================
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================
// TECHNOLOGY DATA
// ============================================================
const TECHNOLOGIES = {
  frontend: [
    { id: 'html',       name: 'HTML',        icon: '🌐', color: '#e34f26', bg: 'rgba(227,79,38,0.1)',   desc: 'HyperText Markup Language — web sahifalarning asosiy tuzilmasi' },
    { id: 'css',        name: 'CSS',          icon: '🎨', color: '#264de4', bg: 'rgba(38,77,228,0.1)',   desc: 'Cascading Style Sheets — web sahifalarni bezash va joylashish' },
    { id: 'javascript', name: 'JavaScript',   icon: '⚡', color: '#f7df1e', bg: 'rgba(247,223,30,0.1)',  desc: 'Dinamik web ilovalar uchun dunyoning eng mashhur tili' },
    { id: 'sass',       name: 'Sass',         icon: '💅', color: '#cc6699', bg: 'rgba(204,102,153,0.1)', desc: 'CSS preprocessor — kuchli o\'zgaruvchilar va mixinlar' },
    { id: 'scss',       name: 'SCSS',         icon: '🎯', color: '#c69', bg: 'rgba(204,102,153,0.08)',   desc: 'CSS-kabi sintaksis bilan Sass — zamonaviy CSS yozish usuli' },
    { id: 'less',       name: 'Less',         icon: '🔷', color: '#1d365d', bg: 'rgba(29,54,93,0.1)',    desc: 'JavaScript asosida ishlaydi — sodda va kuchli CSS preprocessor' },
    { id: 'react',      name: 'React',        icon: '⚛️', color: '#61dafb', bg: 'rgba(97,218,251,0.1)',  desc: 'Facebook\'ning component-based UI kutubxonasi' },
    { id: 'vue',        name: 'Vue',          icon: '💚', color: '#4fc08d', bg: 'rgba(79,192,141,0.1)',  desc: 'Progressive JavaScript framework — yengil va kuchli' },
    { id: 'angular',    name: 'Angular',      icon: '🔺', color: '#dd0031', bg: 'rgba(221,0,49,0.1)',    desc: 'Google\'ning enterprise-grade TypeScript web framework' },
    { id: 'tailwind',   name: 'Tailwind CSS', icon: '🌊', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)',  desc: 'Utility-first CSS framework — zamonaviy dizayn uchun' },
    { id: 'bootstrap',  name: 'Bootstrap',    icon: '🅱️', color: '#7952b3', bg: 'rgba(121,82,179,0.1)', desc: 'Eng mashhur responsive CSS framework — komponent to\'plami' },
  ],
  backend: [
    { id: 'python',  name: 'Python',  icon: '🐍', color: '#3776ab', bg: 'rgba(55,118,171,0.1)',   desc: 'Soddaligi va kuchliligi bilan mashhur universal dasturlash tili' },
    { id: 'java',    name: 'Java',    icon: '☕', color: '#ed8b00', bg: 'rgba(237,139,0,0.1)',    desc: 'Enterprise darajasida keng qo\'llaniluvchi OOP tili' },
    { id: 'php',     name: 'PHP',     icon: '🐘', color: '#777bb4', bg: 'rgba(119,123,180,0.1)', desc: 'Web dasturlashda 30 yillik tajribaga ega server-side tili' },
    { id: 'nodejs',  name: 'Node.js', icon: '🟢', color: '#339933', bg: 'rgba(51,153,51,0.1)',   desc: 'JavaScript runtime — fast, scalable server-side dasturlash' },
    { id: 'go',      name: 'Go',      icon: '🐹', color: '#00add8', bg: 'rgba(0,173,216,0.1)',   desc: 'Google\'ning tez va samarali compiled dasturlash tili' },
    { id: 'csharp',  name: 'C#',      icon: '💜', color: '#239120', bg: 'rgba(35,145,32,0.1)',   desc: 'Microsoft\'ning kuchli .NET ekosistemasi dasturlash tili' },
    { id: 'ruby',    name: 'Ruby',    icon: '💎', color: '#cc342d', bg: 'rgba(204,52,45,0.1)',   desc: 'Dasturchi baxtiga yo\'naltirilgan elegantlik va soddalik tili' },
    { id: 'rust',    name: 'Rust',    icon: '🦀', color: '#dea584', bg: 'rgba(222,165,132,0.1)', desc: 'Xotira xavfsizligi va yuqori samaradorlik — sistemalar tili' },
    { id: 'cpp',     name: 'C++',     icon: '⚙️', color: '#00599c', bg: 'rgba(0,89,156,0.1)',   desc: 'Tizim dasturlash va yuqori samarali ilovalar uchun til' },
    { id: 'c',       name: 'C',       icon: '🔧', color: '#a8b9cc', bg: 'rgba(168,185,204,0.1)', desc: 'Barcha zamonaviy tillarning otasi — tizim dasturlash asosi' },
    { id: 'kotlin',  name: 'Kotlin',  icon: '🟠', color: '#7f52ff', bg: 'rgba(127,82,255,0.1)', desc: 'JVM va Android uchun zamonaviy, concise dasturlash tili' },
    { id: 'swift',   name: 'Swift',   icon: '🦅', color: '#fa7343', bg: 'rgba(250,115,67,0.1)', desc: 'Apple platformalari uchun tez, xavfsiz va ifodali tili' },
    { id: 'scala',   name: 'Scala',   icon: '🔴', color: '#dc322f', bg: 'rgba(220,50,47,0.1)',  desc: 'Funksional va OOP — JVM da kuchli expressiveness' },
    { id: 'perl',    name: 'Perl',    icon: '🐪', color: '#39457e', bg: 'rgba(57,69,126,0.1)',  desc: 'Matn manipulyatsiyasi va tizim administratsiya uchun kuchli tili' },
    { id: 'r',       name: 'R',       icon: '📊', color: '#276dc3', bg: 'rgba(39,109,195,0.1)', desc: 'Statistik hisoblash va ma\'lumot vizualizatsiyasi uchun tili' },
    { id: 'haskell', name: 'Haskell', icon: 'λ',  color: '#5e5086', bg: 'rgba(94,80,134,0.1)',  desc: 'Sof funksional dasturlash — akademik va industrial kuchli tili' },
    { id: 'elixir',  name: 'Elixir',  icon: '💧', color: '#6e4a7e', bg: 'rgba(110,74,126,0.1)', desc: 'Erlang VM da — scalable va fault-tolerant ilovalar uchun' },
    { id: 'erlang',  name: 'Erlang',  icon: '📡', color: '#b83998', bg: 'rgba(184,57,152,0.1)', desc: 'Massiv concurrency va 9 nines availability uchun tili' },
    { id: 'clojure', name: 'Clojure', icon: '🔮', color: '#63b132', bg: 'rgba(99,177,50,0.1)',  desc: 'JVM da Lisp dialekti — immutable, funksional dasturlash' },
    { id: 'dart',    name: 'Dart',    icon: '🎯', color: '#0175c2', bg: 'rgba(1,117,194,0.1)',  desc: 'Google\'ning Flutter uchun zamonaviy, ixcham dasturlash tili' },
  ]
};

// ============================================================
// STATE
// ============================================================
const state = {
  theme: 'dark',
  currentCategory: null,
  currentTech: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  startTime: null,
  timerInterval: null,
  elapsedSeconds: 0,
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  addSVGDefs();
});

function addSVGDefs() {
  if (document.getElementById('scoreGradientDefs')) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'scoreGradientDefs';
  svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;');
  svg.innerHTML = `
    <defs>
      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#6366f1"/>
        <stop offset="100%" stop-color="#8b5cf6"/>
      </linearGradient>
    </defs>
  `;
  document.body.prepend(svg);
}

// ============================================================
// THEME
// ============================================================
function initTheme() {
  const saved = localStorage.getItem('devquiz-theme') || 'dark';
  setTheme(saved);
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('devquiz-theme', theme);
}

// ============================================================
// PAGE ROUTING
// ============================================================
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ============================================================
// CATEGORY SELECTION
// ============================================================
function selectCategory(category) {
  state.currentCategory = category;
  const badge = document.getElementById('category-badge');
  if (badge) badge.textContent = category === 'frontend' ? 'Frontend' : 'Backend';
  renderTechGrid(category);
  showPage('technologies');
}

// ============================================================
// RENDER TECH GRID
// ============================================================
function renderTechGrid(category) {
  const grid = document.getElementById('tech-grid');
  if (!grid) return;

  const techs = TECHNOLOGIES[category] || [];
  grid.innerHTML = '';

  techs.forEach((tech, i) => {
    const card = document.createElement('div');
    card.className = 'tech-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${tech.name} testini boshlash`);
    card.style.animation = 'pageFadeIn 0.35s ease both';
    card.style.animationDelay = `${i * 0.03}s`;

    card.innerHTML = `
      <div class="tech-card-top">
        <div class="tech-icon" style="background:${tech.bg}; font-size:1.8rem;" aria-hidden="true">
          ${tech.icon}
        </div>
        <div>
          <h3 class="tech-name">${escapeHTML(tech.name)}</h3>
          <span class="tech-category">${escapeHTML(category)}</span>
        </div>
      </div>
      <p class="tech-desc">${escapeHTML(tech.desc)}</p>
      <button class="start-quiz-btn" onclick="event.stopPropagation(); startQuiz('${tech.id}')">
        Testni boshlash →
      </button>
    `;

    card.addEventListener('click', () => startQuiz(tech.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startQuiz(tech.id); }
    });

    grid.appendChild(card);
  });
}

// ============================================================
// QUIZ START
// ============================================================
function startQuiz(techId) {
  const allTechs = [...TECHNOLOGIES.frontend, ...TECHNOLOGIES.backend];
  const tech = allTechs.find(t => t.id === techId);
  if (!tech) { showToast("Texnologiya topilmadi!"); return; }

  state.currentTech = tech;
  state.answers = {};
  state.currentIndex = 0;
  state.elapsedSeconds = 0;

  // Load from embedded QUIZ_DATA
  const data = window.QUIZ_DATA && window.QUIZ_DATA[techId];
  const questions = data && data.questions;

  if (!questions || questions.length === 0) {
    showToast(`"${tech.name}" uchun savollar yuklanmadi. Qayta urinib ko'ring.`);
    return;
  }

  state.questions = questions;
  stopTimer();
  showPage('quiz');
  setupQuizUI();
  startTimer();
}

// ============================================================
// QUIZ UI SETUP
// ============================================================
function setupQuizUI() {
  const tech = state.currentTech;
  const nameEl = document.getElementById('quiz-tech-name');
  if (nameEl) nameEl.textContent = tech ? tech.name : '';

  renderQuestionDots();
  renderQuestion(0);
}

function renderQuestionDots() {
  const container = document.getElementById('question-dots');
  if (!container) return;
  container.innerHTML = '';
  state.questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'q-dot';
    dot.setAttribute('title', `Savol ${i + 1}`);
    dot.setAttribute('aria-label', `Savol ${i + 1}`);
    dot.onclick = () => { renderQuestion(i); };
    container.appendChild(dot);
  });
  updateDots();
}

function updateDots() {
  const dots = document.querySelectorAll('.q-dot');
  dots.forEach((dot, i) => {
    dot.className = 'q-dot';
    if (i === state.currentIndex) {
      dot.classList.add('current');
    } else if (state.answers[i] !== undefined) {
      dot.classList.add('answered');
    }
  });
}

// ============================================================
// RENDER QUESTION (With Strict HTML Escaping for Code/Tags)
// ============================================================
function renderQuestion(index) {
  state.currentIndex = index;
  const q = state.questions[index];
  if (!q) return;

  const total = state.questions.length;
  const letters = ['A', 'B', 'C', 'D'];
  const level = q.level || 'easy';
  const levelLabels = { easy: 'Oson', medium: "O'rta", hard: 'Qiyin' };

  // ── Header count ───────────────────────────────────────────
  const countEl = document.getElementById('quiz-q-count');
  if (countEl) countEl.textContent = `Savol ${index + 1} / ${total}`;

  // ── Progress bar ───────────────────────────────────────────
  const answered = Object.keys(state.answers).length;
  const pct = Math.round((answered / total) * 100);
  const bar = document.getElementById('progress-bar');
  const pctEl = document.getElementById('progress-percent');
  if (bar) bar.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;

  // ── Build options HTML with escapeHTML ──────────────────────
  const optionsHTML = (q.options || []).map((opt, i) => {
    const selected = state.answers[index] === i ? ' selected' : '';
    const letterSel = selected ? ' style="background:var(--accent-primary);color:white;"' : '';
    const safeOpt = escapeHTML(opt);
    return `
      <button class="option-btn${selected}" onclick="selectAnswer(${index}, ${i})"
        aria-label="${letters[i]}: ${safeOpt}">
        <span class="option-letter"${letterSel}>${letters[i]}</span>
        <span class="option-text">${safeOpt}</span>
      </button>`;
  }).join('');

  // ── Rebuild question card with escapeHTML ──────────────────
  const card = document.getElementById('question-card');
  if (card) {
    card.innerHTML = `
      <div class="question-level-badge ${escapeHTML(level)}">${escapeHTML(levelLabels[level] || level)}</div>
      <h3 class="question-text">${escapeHTML(q.question)}</h3>
      <div class="options-grid">${optionsHTML}</div>
    `;
    card.style.animation = 'none';
    void card.offsetHeight;
    card.style.animation = 'questionSlide 0.25s ease';
  }

  // ── Navigation buttons ─────────────────────────────────────
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  if (prevBtn) prevBtn.disabled = (index === 0);
  if (nextBtn) nextBtn.style.display = (index === total - 1) ? 'none' : 'flex';

  updateDots();
}

function selectAnswer(questionIndex, optionIndex) {
  state.answers[questionIndex] = optionIndex;

  // Update button visual styles
  const options = document.querySelectorAll('.option-btn');
  options.forEach((btn, i) => {
    const isSelected = i === optionIndex;
    btn.classList.toggle('selected', isSelected);
    const letterEl = btn.querySelector('.option-letter');
    if (letterEl) {
      letterEl.style.background = isSelected ? 'var(--accent-primary)' : '';
      letterEl.style.color = isSelected ? 'white' : '';
    }
  });

  updateDots();
  updateProgress();
}

function updateProgress() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const pct = Math.round((answered / total) * 100);
  const bar = document.getElementById('progress-bar');
  const pctEl = document.getElementById('progress-percent');
  if (bar) bar.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateQuestion(dir) {
  const newIndex = state.currentIndex + dir;
  if (newIndex >= 0 && newIndex < state.questions.length) {
    renderQuestion(newIndex);
  }
}

function skipQuestion() {
  if (state.currentIndex === state.questions.length - 1) {
    confirmFinish();
  } else {
    navigateQuestion(1);
  }
}

// ============================================================
// TIMER
// ============================================================
function startTimer() {
  state.startTime = Date.now();
  state.elapsedSeconds = 0;
  clearInterval(state.timerInterval);

  state.timerInterval = setInterval(() => {
    state.elapsedSeconds++;
    const m = Math.floor(state.elapsedSeconds / 60).toString().padStart(2, '0');
    const s = (state.elapsedSeconds % 60).toString().padStart(2, '0');
    const el = document.getElementById('timer-display');
    if (el) el.textContent = `${m}:${s}`;
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

// ============================================================
// MODALS
// ============================================================
function confirmExit() {
  openModal('exit-modal');
}

function exitQuiz() {
  stopTimer();
  closeModal('exit-modal');
  showPage('technologies');
}

function confirmFinish() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const unanswered = total - answered;

  const textEl = document.getElementById('finish-modal-text');
  if (textEl) {
    if (unanswered > 0) {
      textEl.textContent = `${unanswered} ta savolga hali javob bermadingiz. Testni baribir yakunlaysizmi?`;
    } else {
      textEl.textContent = 'Barcha 50 ta savolga javob berdingiz. Testni yakunlashga tayyormisiz?';
    }
  }
  openModal('finish-modal');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    modal.querySelector('button')?.focus();
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav && mobileNav.classList.contains('open')) toggleMenu();
  }
});

// ============================================================
// FINISH QUIZ & CALCULATE RESULTS
// ============================================================
function finishQuiz() {
  closeModal('finish-modal');
  stopTimer();
  calculateResults();
  showPage('result');
}

function calculateResults() {
  const questions = state.questions;
  const answers = state.answers;
  const tech = state.currentTech;

  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  questions.forEach((q, i) => {
    if (answers[i] === undefined) {
      skipped++;
    } else if (answers[i] === q.answer) {
      correct++;
    } else {
      wrong++;
    }
  });

  const total = questions.length || 50;
  const pct = Math.round((correct / total) * 100);

  // Grade determination according to user requirements
  let grade, gradeClass, gradeIcon, gradeMsg;
  if (correct === 50) {
    grade = "A'lo"; gradeClass = 'grade-excellent'; gradeIcon = '🏆';
    gradeMsg = `Mukammal natija! Siz ${escapeHTML(tech.name)} ni 100% bilasiz!`;
    spawnConfetti();
  } else if (correct >= 30) {
    grade = 'Yaxshi'; gradeClass = 'grade-good'; gradeIcon = '⭐';
    gradeMsg = `Yaxshi natija! ${escapeHTML(tech.name)} bo'yicha bilimingiz mustahkam.`;
  } else if (correct >= 15) {
    grade = 'Qoniqarli'; gradeClass = 'grade-satisfactory'; gradeIcon = '📚';
    gradeMsg = `${escapeHTML(tech.name)} bo'yicha bilimingizni yanada chuqurlashtiring.`;
  } else {
    grade = "80% dan kam"; gradeClass = 'grade-poor'; gradeIcon = '💪';
    gradeMsg = `Tilni 80% dan kam bilasiz. Ko'proq mashq qiling!`;
  }

  // Update UI Elements
  const techBadge = document.getElementById('result-tech-badge');
  if (techBadge) techBadge.textContent = tech.name;

  const scoreEl = document.getElementById('result-score');
  if (scoreEl) scoreEl.textContent = correct;

  const percentEl = document.getElementById('result-percent');
  if (percentEl) percentEl.textContent = `${pct}%`;

  const resCorrect = document.getElementById('res-correct');
  if (resCorrect) resCorrect.textContent = correct;

  const resWrong = document.getElementById('res-wrong');
  if (resWrong) resWrong.textContent = wrong;

  const resSkipped = document.getElementById('res-skipped');
  if (resSkipped) resSkipped.textContent = skipped;

  // Format time
  const m = Math.floor(state.elapsedSeconds / 60);
  const s = state.elapsedSeconds % 60;
  const timeEl = document.getElementById('res-time');
  if (timeEl) timeEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;

  // Grade badge & text
  const gradeBadge = document.getElementById('grade-badge');
  if (gradeBadge) gradeBadge.className = `grade-badge ${gradeClass}`;

  const iconEl = document.getElementById('grade-icon');
  if (iconEl) iconEl.textContent = gradeIcon;

  const textEl = document.getElementById('grade-text');
  if (textEl) textEl.textContent = grade;

  const msgEl = document.getElementById('grade-message');
  if (msgEl) msgEl.textContent = gradeMsg;

  // Animate circular score progress
  setTimeout(() => {
    const circumference = 2 * Math.PI * 85; // r=85 => ~534.07
    const offset = circumference - (pct / 100) * circumference;
    const progressCircle = document.getElementById('score-progress');
    if (progressCircle) {
      progressCircle.style.strokeDasharray = `${circumference}`;
      progressCircle.style.strokeDashoffset = `${offset}`;
    }
  }, 200);

  // Submit formatted answers to backend if running
  submitToBackend(tech.id, answers, correct, wrong, skipped, pct, grade);
}

async function submitToBackend(techId, answers, correct, wrong, skipped, percentage, grade) {
  try {
    const formattedAnswers = Array.from({ length: 50 }, (_, i) => ({
      questionId: i + 1,
      selectedAnswer: answers[i] !== undefined ? answers[i] : -1
    }));

    await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        technology: techId,
        category: state.currentCategory || 'frontend',
        answers: formattedAnswers,
        timeTaken: state.elapsedSeconds,
        correct,
        wrong,
        skipped,
        percentage,
        grade
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch (e) {
    // Graceful offline behavior — quiz still functions fully in browser
  }
}

// ============================================================
// CONFETTI CELEBRATION
// ============================================================
function spawnConfetti() {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  container.innerHTML = '';

  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#f0f4ff'];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.width = `${Math.random() * 10 + 6}px`;
    piece.style.height = `${Math.random() * 10 + 4}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    const duration = Math.random() * 2.5 + 2;
    const delay = Math.random() * 1.5;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${delay}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);
  }

  setTimeout(() => { if (container) container.innerHTML = ''; }, 6000);
}

// ============================================================
// RETRY
// ============================================================
function retryQuiz() {
  if (state.currentTech) {
    startQuiz(state.currentTech.id);
  } else {
    showPage('technologies');
  }
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function showToast(msg, duration = 3500) {
  const toast = document.getElementById('toast');
  const textEl = document.getElementById('toast-text');
  if (!toast || !textEl) return;
  textEl.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ============================================================
// MOBILE MENU
// ============================================================
function toggleMenu() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  const isOpen = nav.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================
document.addEventListener('keydown', (e) => {
  const quizActive = document.getElementById('page-quiz')?.classList.contains('active');
  if (!quizActive) return;

  const keys = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3,
    'A': 0, 'B': 1, 'C': 2, 'D': 3 };

  if (keys[e.key] !== undefined && !e.ctrlKey && !e.altKey && !e.metaKey) {
    selectAnswer(state.currentIndex, keys[e.key]);
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigateQuestion(1);
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigateQuestion(-1);
  if (e.key === 'Enter' && e.ctrlKey) confirmFinish();
});
