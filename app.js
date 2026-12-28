(function () {
  'use strict';

  const STORAGE_KEY = 'zth_pwa_state_v1';
  const DATA = window.ZTH_DATA;
  if (!DATA || !Array.isArray(DATA.chapters)) return;

  const defaultState = {
    activeChapterId: DATA.chapters[0].id,
    activeTab: 'notes', // 'notes' | 'exam'
    completed: {},      // { [chapterId]: true }
    scores: {},         // { [chapterId]: { best: number, total: number } }
    theme: 'light',
    fontScale: 1,
    sidebarCollapsed: false
  };

  let state = loadState();
  let currentUser = null;
  let firebaseDb = null;
  let firebaseAuth = null;

  const el = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
    syncToCloud();
  }

  function getActiveChapter() {
    return DATA.chapters.find((c) => c.id === state.activeChapterId) || DATA.chapters[0];
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    el('themeToggleBtn').textContent = state.theme === 'dark' ? '☀️ ብርሃን' : '🌙 ጨለማ';
  }

  function applyFontScale() {
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
  }

  function isMobileViewport() {
    return window.matchMedia('(max-width: 860px)').matches;
  }

  function applySidebarState() {
    const shell = el('appShell');
    const sidebar = el('sidebar');
    const backdrop = el('sidebarBackdrop');
    const toggleBtn = el('sidebarToggleBtn');

    if (isMobileViewport()) {
      shell.classList.remove('sidebar-collapsed');
      const isOpen = sidebar.classList.contains('open');
      backdrop.classList.toggle('open', isOpen);
      backdrop.setAttribute('aria-hidden', String(!isOpen));
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    } else {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      const collapsed = !!state.sidebarCollapsed;
      shell.classList.toggle('sidebar-collapsed', collapsed);
      toggleBtn.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function closeMobileSidebar() {
    el('sidebar').classList.remove('open');
    applySidebarState();
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      el('sidebar').classList.toggle('open');
      applySidebarState();
    } else {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      applySidebarState();
      saveState();
    }
  }

  function updateProgress() {
    const studyChapters = DATA.chapters.filter((c) => c.id !== 'final-exam');
    const doneCount = studyChapters.filter((c) => state.completed[c.id]).length;
    const pct = Math.round((doneCount / studyChapters.length) * 100);
    el('progressText').textContent = `${pct}% (${doneCount}/${studyChapters.length})`;
    el('progressFill').style.width = `${pct}%`;
  }

  function renderNav(filterText = '') {
    const nav = el('chapterNav');
    const q = filterText.trim().toLowerCase();
    nav.innerHTML = '';

    DATA.chapters.forEach((ch) => {
      const match =
        !q ||
        ch.shortTitle.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q);
      if (!match) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      const isDone = !!state.completed[ch.id];
      btn.className = `nav-item${ch.id === state.activeChapterId ? ' active' : ''}${isDone ? ' done' : ''}`;

      const scoreInfo = state.scores[ch.id];
      const badgeText = isDone
        ? '✓'
        : scoreInfo
        ? `${scoreInfo.best}/${scoreInfo.total}`
        : `${ch.exam.length} ጥያቄ`;

      btn.innerHTML = `<span>${ch.shortTitle}</span><span class="badge">${badgeText}</span>`;
      btn.addEventListener('click', () => {
        state.activeChapterId = ch.id;
        saveState();
        renderAll();
        if (isMobileViewport()) {
          closeMobileSidebar();
        }
      });
      nav.appendChild(btn);
    });
  }

  function renderTabs() {
    const isNotes = state.activeTab === 'notes';
    el('tabNotes').classList.toggle('active', isNotes);
    el('tabNotes').setAttribute('aria-selected', String(isNotes));
    el('tabExam').classList.toggle('active', !isNotes);
    el('tabExam').setAttribute('aria-selected', String(!isNotes));
    el('notesPanel').hidden = !isNotes;
    el('examPanel').hidden = isNotes;
  }

  function renderChapter() {
    const ch = getActiveChapter();
    el('chapterKicker').textContent = ch.id === 'final-exam' ? 'ማጠቃለያ' : 'Zero to Hero • Build-less PWA';
    el('chapterTitle').textContent = ch.title;
    el('chapterSubtitle').textContent = ch.subtitle;
    el('notesContent').innerHTML = ch.notesHtml;

    const done = !!state.completed[ch.id];
    el('markDoneBtn').textContent = done ? '✓ ተጠናቋል (ለማንሳት ጫን)' : '✓ ይህን ምዕራፍ አጠናቅቄያለሁ';

    renderExam(ch);
  }

  function renderExam(ch) {
    el('examTitle').textContent = `${ch.shortTitle} — ፈተና (${ch.exam.length} ጥያቄዎች)`;
    const best = state.scores[ch.id];
    el('examBestScore').textContent = best
      ? `ምርጥ ውጤት: ${best.best}/${best.total} (${Math.round((best.best / best.total) * 100)}%)`
      : 'ምርጥ ውጤት: —';
    el('examCurrentScore').textContent = '';

    const form = el('examForm');
    form.innerHTML = '';

    ch.exam.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.dataset.index = String(idx);

      const optsHtml = item.options
        .map(
          (opt, oIdx) => `
          <label class="option-label" data-opt="${oIdx}">
            <input type="radio" name="q_${ch.id}_${idx}" value="${oIdx}" />
            <span>${opt}</span>
          </label>`
        )
        .join('');

      card.innerHTML = `
        <div class="q-meta">
          <span class="q-tag">${item.type}</span>
          <span style="font-size:0.78rem; color: var(--text-muted);">ጥያቄ ${idx + 1} / ${ch.exam.length}</span>
        </div>
        <p class="q-text">${item.q}</p>
        <div class="options">${optsHtml}</div>
        <div class="explanation" hidden></div>
      `;
      form.appendChild(card);
    });
  }

  function submitExam() {
    const ch = getActiveChapter();
    let score = 0;

    ch.exam.forEach((item, idx) => {
      const card = el('examForm').querySelector(`.question-card[data-index="${idx}"]`);
      if (!card) return;
      const selected = card.querySelector('input[type="radio"]:checked');
      const labels = card.querySelectorAll('.option-label');
      labels.forEach((lbl) => lbl.classList.remove('correct', 'wrong'));

      const correctLbl = card.querySelector(`.option-label[data-opt="${item.answer}"]`);
      if (correctLbl) correctLbl.classList.add('correct');

      if (selected) {
        const chosen = Number(selected.value);
        if (chosen === item.answer) {
          score++;
        } else {
          const wrongLbl = card.querySelector(`.option-label[data-opt="${chosen}"]`);
          if (wrongLbl) wrongLbl.classList.add('wrong');
        }
      }

      const exp = card.querySelector('.explanation');
      exp.hidden = false;
      exp.textContent = `ማብራሪያ: ${item.explanation}`;
    });

    const total = ch.exam.length;
    const pct = Math.round((score / total) * 100);
    el('examCurrentScore').textContent = `ውጤት: ${score}/${total} (${pct}%)`;

    const prev = state.scores[ch.id];
    if (!prev || score >= prev.best) {
      state.scores[ch.id] = { best: score, total };
    }
    if (pct >= 70 && ch.id !== 'final-exam') {
      state.completed[ch.id] = true;
    }
    saveState();
    updateProgress();
    renderNav(el('searchInput').value);
    el('examBestScore').textContent = `ምርጥ ውጤት: ${state.scores[ch.id].best}/${total} (${Math.round((state.scores[ch.id].best / total) * 100)}%)`;
  }

  function renderAll() {
    applyTheme();
    applyFontScale();
    applySidebarState();
    updateProgress();
    renderNav(el('searchInput').value);
    renderTabs();
    renderChapter();
  }

  function updateSyncBadge() {
    const dot = el('syncDot');
    const txt = el('syncStatus');
    if (currentUser && navigator.onLine) {
      dot.classList.add('online');
      txt.textContent = `Cloud Sync ንቁ (${currentUser.email})`;
    } else if (navigator.onLine) {
      dot.classList.remove('online');
      txt.textContent = 'Local Storage (ለ Sync ይግቡ)';
    } else {
      dot.classList.remove('online');
      txt.textContent = 'ከመስመር ውጭ (Offline Mode)';
    }
  }

  function isFirebaseConfigured() {
    const cfg = window.__FIREBASE_CONFIG__;
    return !!(cfg && cfg.apiKey && cfg.apiKey !== 'YOUR_API_KEY' && cfg.projectId && cfg.projectId !== 'YOUR_PROJECT_ID');
  }

  async function initFirebaseOptional() {
    if (!isFirebaseConfigured()) {
      updateSyncBadge();
      return;
    }
    try {
      const [{ initializeApp }, { getAuth, onAuthStateChanged }, { getFirestore }] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js')
      ]);
      const app = initializeApp(window.__FIREBASE_CONFIG__);
      firebaseAuth = getAuth(app);
      firebaseDb = getFirestore(app);
      onAuthStateChanged(firebaseAuth, async (user) => {
        currentUser = user;
        updateAuthModalUI();
        updateSyncBadge();
        if (user) await pullFromCloud();
      });
    } catch (_) {
      updateSyncBadge();
    }
  }

  async function syncToCloud() {
    if (!currentUser || !firebaseDb || !navigator.onLine) return;
    try {
      const { doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');
      await setDoc(doc(firebaseDb, 'users', currentUser.uid, 'progress', 'zth_pwa'), {
        completed: state.completed,
        scores: state.scores,
        updatedAt: Date.now()
      }, { merge: true });
    } catch (_) {
      // Keep localStorage intact when offline/unpermitted
    }
  }

  async function pullFromCloud() {
    if (!currentUser || !firebaseDb || !navigator.onLine) return;
    try {
      const { doc, getDoc } = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');
      const snap = await getDoc(doc(firebaseDb, 'users', currentUser.uid, 'progress', 'zth_pwa'));
      if (snap.exists()) {
        const remote = snap.data();
        state.completed = { ...state.completed, ...(remote.completed || {}) };
        state.scores = { ...state.scores, ...(remote.scores || {}) };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderAll();
      }
    } catch (_) {
      // Ignore transient errors
    }
  }

  function updateAuthModalUI() {
    const info = el('authUserInfo');
    const fields = el('authFormFields');
    const loginBtn = el('loginBtn');
    const signupBtn = el('signupBtn');
    const logoutBtn = el('logoutBtn');

    if (currentUser) {
      info.hidden = false;
      info.textContent = `ገብተዋል: ${currentUser.email}`;
      fields.hidden = true;
      loginBtn.hidden = true;
      signupBtn.hidden = true;
      logoutBtn.hidden = false;
      el('authBtn').textContent = '👤 መለያ';
    } else {
      info.hidden = true;
      fields.hidden = false;
      loginBtn.hidden = false;
      signupBtn.hidden = false;
      logoutBtn.hidden = true;
      el('authBtn').textContent = '🔐 ግባ / ተመዝገብ';
    }
  }

  async function handleAuth(mode) {
    const msg = el('authMsg');
    if (!isFirebaseConfigured() || !firebaseAuth) {
      msg.textContent = 'Firebase ቁልፎች (window.__FIREBASE_CONFIG__) ገና አልተቀናበሩም። አሁን ሁሉም ውሂብ በ Local Storage ይቀመጣል።';
      return;
    }
    const email = el('authEmail').value.trim();
    const password = el('authPassword').value;
    if (!email || password.length < 6) {
      msg.textContent = 'ትክክለኛ ኢሜይል እና ቢያንስ 6 ቁምፊ የይለፍ ቃል ያስገቡ።';
      return;
    }
    try {
      const authMod = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js');
      if (mode === 'login') {
        await authMod.signInWithEmailAndPassword(firebaseAuth, email, password);
        msg.textContent = 'በተሳካ ሁኔታ ገብተዋል!';
      } else {
        await authMod.createUserWithEmailAndPassword(firebaseAuth, email, password);
        msg.textContent = 'መለያዎ በተሳካ ሁኔታ ተፈጥሯል!';
      }
    } catch (err) {
      msg.textContent = `ስህተት: ${err.code || err.message}`;
    }
  }

  // Event Bindings
  el('searchInput').addEventListener('input', (e) => renderNav(e.target.value));
  el('tabNotes').addEventListener('click', () => {
    state.activeTab = 'notes';
    saveState();
    renderTabs();
  });
  el('tabExam').addEventListener('click', () => {
    state.activeTab = 'exam';
    saveState();
    renderTabs();
  });
  el('goToExamBtn').addEventListener('click', () => {
    state.activeTab = 'exam';
    saveState();
    renderTabs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  el('markDoneBtn').addEventListener('click', () => {
    const ch = getActiveChapter();
    state.completed[ch.id] = !state.completed[ch.id];
    saveState();
    updateProgress();
    renderNav(el('searchInput').value);
    renderChapter();
  });
  el('submitExamBtn').addEventListener('click', submitExam);
  el('resetExamBtn').addEventListener('click', () => renderExam(getActiveChapter()));

  el('fontDownBtn').addEventListener('click', () => {
    state.fontScale = Math.max(0.85, Number((state.fontScale - 0.1).toFixed(2)));
    applyFontScale();
    saveState();
  });
  el('fontResetBtn').addEventListener('click', () => {
    state.fontScale = 1;
    applyFontScale();
    saveState();
  });
  el('fontUpBtn').addEventListener('click', () => {
    state.fontScale = Math.min(1.4, Number((state.fontScale + 0.1).toFixed(2)));
    applyFontScale();
    saveState();
  });

  el('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });
  el('printBtn').addEventListener('click', () => window.print());
  el('sidebarToggleBtn').addEventListener('click', toggleSidebar);
  el('sidebarBackdrop').addEventListener('click', closeMobileSidebar);
  window.addEventListener('resize', applySidebarState);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (el('sidebar').classList.contains('open')) {
        closeMobileSidebar();
      } else if (!isMobileViewport() && !state.sidebarCollapsed) {
        state.sidebarCollapsed = true;
        applySidebarState();
        saveState();
      }
    }
  });

  el('authBtn').addEventListener('click', () => {
    el('authMsg').textContent = '';
    el('authModal').classList.add('open');
  });
  el('closeAuthBtn').addEventListener('click', () => el('authModal').classList.remove('open'));
  el('loginBtn').addEventListener('click', () => handleAuth('login'));
  el('signupBtn').addEventListener('click', () => handleAuth('signup'));
  el('logoutBtn').addEventListener('click', async () => {
    if (!firebaseAuth) return;
    const authMod = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js');
    await authMod.signOut(firebaseAuth);
    el('authMsg').textContent = 'ወጥተዋል።';
  });

  window.addEventListener('online', () => {
    updateSyncBadge();
    syncToCloud();
  });
  window.addEventListener('offline', updateSyncBadge);

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  renderAll();
  updateSyncBadge();
  initFirebaseOptional();
})();
