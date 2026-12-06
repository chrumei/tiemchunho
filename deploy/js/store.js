/**
 * Tiệm Chữ Nhỏ — Local Browser Storage Store
 * Persists favorites, notes, completed lessons, learned flashcards, mistake bank,
 * reading preferences (Hanzi scale + tone colors), and quiz scores in localStorage.
 */
window.TCN = window.TCN || {};

(function () {
  const STORAGE_KEY = 'tiem_chu_nho_v1';

  const DEFAULT_SHOP = {
    name: 'Góc Tiệm Nhỏ',
    themeId: 'terracotta',
    ownedThemes: ['terracotta', 'bamboo', 'plum', 'porcelain', 'honey'],
    characterId: 'scholar',
    ownedCharacters: ['scholar', 'tea_lady', 'autumn', 'cat_keeper', 'panda_keeper'],
    petId: null,
    ownedPets: [],
    ownedItems: [],
    equippedItems: { light: null, tea: null, desk: null, shelf: null, plant: null, window: null },
    wallChar: '好',
    shopLevel: 1,
    coins: 50,
    totalEarned: 50,
    ordersServed: 0,
    ordersCorrect: 0,
    calligraphyDone: 0,
    writtenChars: [],
    passedLessons: [],          // Anti-cheat: ONLY lessons passed via test >= 70%
    dailyTestRewards: {},       // { "YYYY-MM-DD:testId": count } max 3/day/testId
    soundOn: true,
    claimedGiftIds: [],
    ownedSquishies: {},         // { [squishyId]: count }
    displaySquishies: [],       // up to 5 squishy IDs showcased on Home glass cabinet
    blindBoxPending: null,      // { id, date, title, scoreRequired } when prediction missed
    blindBoxStats: { opened: 0, predictedRight: 0 },
    dailyBlindBoxOpens: { date: '', count: 0 },
    dailyGameCoins: { date: '', coins: 0 },
    lastVisitAt: null,          // ISO timestamp of last visit/clean in Góc Tiệm Nhỏ
    lastCleanRewardAt: null,    // ISO timestamp (max 1 dust-clean +5 coin reward per 7 days)
    lastReminderDate: null,     // YYYY-MM-DD so gentle home reminder appears at most once/day
    customAvatar: { displayName: '', hairStyle: 'default', outfitColor: 'default' },
    activityDates: [],          // ['YYYY-MM-DD', ...] — Các ngày học sinh hoạt động trên web
    streakCount: 0,             // Chuỗi ngày học liên tiếp hiện tại
    longestStreak: 0,           // Kỷ lục chuỗi ngày dài nhất
    lastActiveDate: ''          // Ngày hoạt động gần nhất (YYYY-MM-DD)
  };

  const DEFAULT_STATE = {
    favorites: [],            // array of vocab IDs
    mistakes: [],             // [{ vocabId, count, lastWrongAt }] — Sổ từ hay sai
    notes: [],                // [{ id, title, content, tag, updatedAt }]
    completedLessons: [],     // array of lesson numbers (1..15)
    basicsDoneSections: [],   // array of basics section IDs (1..13)
    flashcardMastered: [],    // array of vocab IDs marked mastered
    testHistory: [],          // [{ id, testId, title, score, total, mode, date }]
    lastVisitedLesson: 1,
    localAssignments: [],     // fallback local storage for periodic assignments
    localSubmissions: {},     // { [assignmentId]: { score, total, percent, date } }
    writingPages: [],         // [{ id, title, gridType, chars, imageDataUrl, createdAt }]
    prefs: {
      hanziScale: 1,          // 1 | 1.15 | 1.3
      toneColors: false,      // boolean
      themeMode: 'light',     // 'light' | 'dark'
      pastelTheme: 'default', // 'default' | 'honey' | 'peach' | 'matcha' | 'sky' | 'lavender'
      hanziFont: 'kaiti',     // 'kaiti' | 'modern'
      seasonEffect: 'off'     // 'off' | 'sakura' | 'autumn' | 'snow'
    },
    shop: structuredClone(DEFAULT_SHOP)
  };

  function normalizeShop(rawShop) {
    const merged = Object.assign(structuredClone(DEFAULT_SHOP), rawShop || {});
    if (!Array.isArray(merged.ownedCharacters) || !merged.ownedCharacters.length) {
      merged.ownedCharacters = DEFAULT_SHOP.ownedCharacters.slice();
    } else {
      DEFAULT_SHOP.ownedCharacters.forEach(id => {
        if (!merged.ownedCharacters.includes(id)) merged.ownedCharacters.push(id);
      });
    }
    if (!Array.isArray(merged.ownedThemes) || !merged.ownedThemes.length) {
      merged.ownedThemes = DEFAULT_SHOP.ownedThemes.slice();
    } else {
      DEFAULT_SHOP.ownedThemes.forEach(id => {
        if (!merged.ownedThemes.includes(id)) merged.ownedThemes.push(id);
      });
    }
    if (!Array.isArray(merged.ownedPets)) merged.ownedPets = [];
    if (!Array.isArray(merged.ownedItems)) merged.ownedItems = [];
    merged.equippedItems = Object.assign(structuredClone(DEFAULT_SHOP.equippedItems), merged.equippedItems || {});
    if (!Array.isArray(merged.writtenChars)) merged.writtenChars = [];
    if (!Array.isArray(merged.passedLessons)) merged.passedLessons = [];
    if (!Array.isArray(merged.activityDates)) merged.activityDates = [];
    if (!merged.dailyTestRewards || typeof merged.dailyTestRewards !== 'object') merged.dailyTestRewards = {};
    if (!Array.isArray(merged.claimedGiftIds)) merged.claimedGiftIds = [];
    if (!merged.ownedSquishies || typeof merged.ownedSquishies !== 'object' || Array.isArray(merged.ownedSquishies)) {
      merged.ownedSquishies = {};
    }
    if (!Array.isArray(merged.displaySquishies)) {
      merged.displaySquishies = [];
    } else {
      merged.displaySquishies = merged.displaySquishies.slice(0, 5);
    }
    if (!merged.blindBoxStats || typeof merged.blindBoxStats !== 'object') {
      merged.blindBoxStats = { opened: 0, predictedRight: 0 };
    }
    if (!merged.dailyBlindBoxOpens || typeof merged.dailyBlindBoxOpens !== 'object') {
      merged.dailyBlindBoxOpens = { date: '', count: 0 };
    }
    if (!merged.dailyGameCoins || typeof merged.dailyGameCoins !== 'object') {
      merged.dailyGameCoins = { date: '', coins: 0 };
    }
    merged.shopLevel = Math.max(1, Math.min(5, Number(merged.shopLevel) || 1));
    merged.coins = Math.max(0, Number(merged.coins) || 0);
    merged.totalEarned = Math.max(merged.coins, Number(merged.totalEarned) || 0);
    merged.ordersServed = Math.max(0, Number(merged.ordersServed) || 0);
    merged.ordersCorrect = Math.max(0, Number(merged.ordersCorrect) || 0);
    merged.calligraphyDone = Math.max(0, Number(merged.calligraphyDone) || 0);
    merged.soundOn = merged.soundOn !== false;
    if (!merged.name || typeof merged.name !== 'string') merged.name = DEFAULT_SHOP.name;
    if (!merged.themeId) merged.themeId = DEFAULT_SHOP.themeId;
    if (!merged.wallChar) merged.wallChar = '好';
    return merged;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = Object.assign(structuredClone(DEFAULT_STATE), parsed);
      merged.prefs = Object.assign(structuredClone(DEFAULT_STATE.prefs), parsed.prefs || {});
      merged.shop = normalizeShop(parsed.shop || (parsed.prefs && parsed.prefs._shop));
      if (merged.prefs._shop) delete merged.prefs._shop;
      if (!Array.isArray(merged.mistakes)) merged.mistakes = [];
      return merged;
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let skipCloudSync = false;
  let activeUserId = null;

  function getWritingKey() {
    return 'tcn_writing_pages_' + (activeUserId || 'guest');
  }

  function setActiveStorageUser(uid) {
    activeUserId = uid ? String(uid) : null;
  }

  function save(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
    if (!skipCloudSync && window.TCN.auth && window.TCN.auth.isLoggedIn()) {
      window.TCN.auth.scheduleProgressSync(st);
    }
    return true;
  }

  function resetLocalState() {
    skipCloudSync = true;
    try {
      const keptPrefs = structuredClone(state.prefs || DEFAULT_STATE.prefs);
      state = structuredClone(DEFAULT_STATE);
      state.prefs = keptPrefs;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      applyPrefsToDOM();
    } catch (e) {
    } finally {
      skipCloudSync = false;
    }
    recordDailyActivity();
  }

  function hydrateFromCloud(cloudProg, cloudTests) {
    skipCloudSync = true;
    try {
      const fresh = structuredClone(DEFAULT_STATE);
      if (cloudProg) {
        fresh.completedLessons = Array.isArray(cloudProg.completed_lessons) ? cloudProg.completed_lessons : [];
        fresh.basicsDoneSections = Array.isArray(cloudProg.basics_done_sections) ? cloudProg.basics_done_sections : [];
        fresh.favorites = Array.isArray(cloudProg.favorites) ? cloudProg.favorites : [];
        fresh.mistakes = Array.isArray(cloudProg.mistakes) ? cloudProg.mistakes : [];
        fresh.notes = Array.isArray(cloudProg.notes) ? cloudProg.notes : [];
        fresh.flashcardMastered = Array.isArray(cloudProg.flashcard_mastered) ? cloudProg.flashcard_mastered : [];
        const rawPrefs = cloudProg.prefs || {};
        fresh.prefs = Object.assign(structuredClone(DEFAULT_STATE.prefs), {
          hanziScale: rawPrefs.hanziScale || 1,
          toneColors: Boolean(rawPrefs.toneColors),
          themeMode: rawPrefs.themeMode || 'light',
          pastelTheme: rawPrefs.pastelTheme || 'default',
          hanziFont: rawPrefs.hanziFont || 'kaiti',
          seasonEffect: rawPrefs.seasonEffect || 'off'
        });
        fresh.shop = normalizeShop(rawPrefs._shop || null);
        fresh.lastVisitedLesson = Number(cloudProg.last_visited_lesson) || 1;
      }
      if (Array.isArray(cloudTests) && cloudTests.length) {
        fresh.testHistory = cloudTests.map(t => ({
          id: t.id,
          testId: t.test_id,
          title: t.title,
          score: t.score,
          total: t.total,
          percent: t.percent,
          mode: t.mode || 'exam',
          date: t.created_at
        }));
      }
      state = fresh;
      save(state);
      applyPrefsToDOM();
    } finally {
      skipCloudSync = false;
    }
    recordDailyActivity();
  }

  let state = load();

  function getState() {
    return state;
  }

  function toggleFavorite(vocabId) {
    const idx = state.favorites.indexOf(vocabId);
    let added = false;
    if (idx === -1) {
      state.favorites.push(vocabId);
      added = true;
    } else {
      state.favorites.splice(idx, 1);
    }
    save(state);
    return added;
  }

  function isFavorite(vocabId) {
    return state.favorites.includes(vocabId);
  }

  /* === MISTAKE BANK (Sổ từ hay sai) === */
  function addMistake(vocabId) {
    if (!vocabId) return;
    const now = new Date().toISOString();
    const existing = state.mistakes.find(m => m.vocabId === vocabId);
    if (existing) {
      existing.count = (existing.count || 1) + 1;
      existing.lastWrongAt = now;
    } else {
      state.mistakes.unshift({ vocabId, count: 1, lastWrongAt: now });
    }
    save(state);
  }

  function removeMistake(vocabId) {
    const before = state.mistakes.length;
    state.mistakes = state.mistakes.filter(m => m.vocabId !== vocabId);
    if (state.mistakes.length !== before) save(state);
  }

  function toggleMistake(vocabId) {
    if (isMistake(vocabId)) {
      removeMistake(vocabId);
      return false;
    }
    addMistake(vocabId);
    return true;
  }

  function isMistake(vocabId) {
    return state.mistakes.some(m => m.vocabId === vocabId);
  }

  function getMistakeIds() {
    return state.mistakes.map(m => m.vocabId);
  }

  /* === READING PREFERENCES === */
  function getPrefs() {
    return state.prefs;
  }

  function setPref(key, value) {
    state.prefs[key] = value;
    save(state);
    applyPrefsToDOM();
  }

  function applyPrefsToDOM() {
    if (typeof document === 'undefined') return;
    const scale = Number(state.prefs.hanziScale) || 1;
    document.documentElement.style.setProperty('--hanzi-scale', String(scale));
    document.documentElement.setAttribute('data-theme', state.prefs.themeMode || 'light');
    document.documentElement.setAttribute('data-pastel', state.prefs.pastelTheme || 'default');
    document.documentElement.setAttribute('data-hanzi-font', state.prefs.hanziFont || 'kaiti');
    document.body.classList.toggle('tone-colors-on', Boolean(state.prefs.toneColors));
  }

  function toggleLessonComplete(lessonId) {
    // Manual reading checklist ONLY — grants 0 Xu Mực (anti-cheat: must pass Lesson Test >= 70% for Xu & Red Seal)
    const num = Number(lessonId);
    const idx = state.completedLessons.indexOf(num);
    let done = false;
    if (idx === -1) {
      state.completedLessons.push(num);
      done = true;
    } else {
      state.completedLessons.splice(idx, 1);
    }
    save(state);
    return done;
  }

  function isLessonComplete(lessonId) {
    return state.completedLessons.includes(Number(lessonId));
  }

  function setLastLesson(lessonId) {
    state.lastVisitedLesson = Number(lessonId) || 1;
    save(state);
  }

  function toggleBasicsSection(secId) {
    const num = Number(secId);
    const idx = state.basicsDoneSections.indexOf(num);
    if (idx === -1) state.basicsDoneSections.push(num);
    else state.basicsDoneSections.splice(idx, 1);
    save(state);
  }

  function saveNote({ id, title, content, tag }) {
    const now = new Date().toISOString();
    if (id) {
      const existing = state.notes.find(n => n.id === id);
      if (existing) {
        existing.title = title;
        existing.content = content;
        existing.tag = tag || 'Chung';
        existing.updatedAt = now;
        save(state);
        return existing;
      }
    }
    const note = {
      id: 'note_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      title: title || 'Ghi chú chưa đặt tên',
      content: content || '',
      tag: tag || 'Chung',
      updatedAt: now
    };
    state.notes.unshift(note);
    save(state);
    return note;
  }

  function deleteNote(id) {
    state.notes = state.notes.filter(n => n.id !== id);
    save(state);
  }

  function toggleMastered(vocabId) {
    const idx = state.flashcardMastered.indexOf(vocabId);
    let mastered = false;
    if (idx === -1) {
      state.flashcardMastered.push(vocabId);
      mastered = true;
    } else {
      state.flashcardMastered.splice(idx, 1);
    }
    save(state);
    return mastered;
  }

  function isMastered(vocabId) {
    return state.flashcardMastered.includes(vocabId);
  }

  function recordTestResult({ testId, title, score, total, mode }) {
    const entry = {
      id: 'res_' + Date.now(),
      testId,
      title,
      score,
      total,
      percent: total > 0 ? Math.round((score / total) * 100) : 0,
      mode: mode || 'exam',
      date: new Date().toISOString()
    };
    state.testHistory.unshift(entry);
    if (state.testHistory.length > 60) state.testHistory.length = 60;

    // Anti-cheat Xu Mực reward for genuine test/game performance
    let reward = 0;
    let unlockedSealLesson = null;
    if (!state.shop) state.shop = normalizeShop(null);
    const todayKey = new Date().toISOString().slice(0, 10);
    const tid = String(testId || 'custom');
    const dailyKey = `${todayKey}:${tid}`;
    const todayCount = Number(state.shop.dailyTestRewards[dailyKey]) || 0;

    const lessonMatch = tid.match(/^lesson_(\d+)$/);
    if (lessonMatch && entry.percent >= 70) {
      const lNum = Number(lessonMatch[1]);
      if (!state.shop.passedLessons.includes(lNum)) {
        // First time genuinely passing Lesson X (>= 70%) -> +40 Xu + Red Seal!
        state.shop.passedLessons.push(lNum);
        state.shop.passedLessons.sort((a, b) => a - b);
        reward = 40;
        unlockedSealLesson = lNum;
      } else if (todayCount < 3) {
        reward = 10;
        state.shop.dailyTestRewards[dailyKey] = todayCount + 1;
      }
    } else if (tid.startsWith('game_')) {
      if (entry.percent >= 60 && todayCount < 3) {
        reward = entry.percent >= 80 ? 15 : 10;
        state.shop.dailyTestRewards[dailyKey] = todayCount + 1;
      }
    } else if (entry.percent >= 60 && todayCount < 3) {
      reward = entry.percent >= 80 ? 25 : 15;
      state.shop.dailyTestRewards[dailyKey] = todayCount + 1;
    }

    if (reward > 0) {
      state.shop.coins += reward;
      state.shop.totalEarned += reward;
      if (window.TCN.toast && (!window.TCN.auth || !window.TCN.auth.isTutor())) {
        const sealTxt = unlockedSealLesson ? ` + Mở khóa Ấn triện đỏ Bài ${unlockedSealLesson}` : '';
        window.TCN.toast(`+${reward} 🪙 Xu Mực${sealTxt}!`);
      }
    }

    save(state);
    if (window.TCN.auth && window.TCN.auth.isLoggedIn()) {
      window.TCN.auth.pushTestResult(entry);
    }
    return reward;
  }

  /* === GÓC TIỆM NHỎ (TINY SHOP STATE & REWARDS) === */
  function getShop() {
    if (!state.shop) state.shop = normalizeShop(null);
    // Retroactively honor any Lesson Tests >= 70% already in testHistory
    let changed = false;
    (state.testHistory || []).forEach(t => {
      const m = String(t.testId || '').match(/^lesson_(\d+)$/);
      if (m && Number(t.percent) >= 70) {
        const lNum = Number(m[1]);
        if (!state.shop.passedLessons.includes(lNum)) {
          state.shop.passedLessons.push(lNum);
          state.shop.passedLessons.sort((a, b) => a - b);
          state.shop.coins += 40;
          state.shop.totalEarned += 40;
          changed = true;
        }
      }
    });
    if (changed) save(state);
    return state.shop;
  }

  function updateShop(mutator) {
    if (!state.shop) state.shop = normalizeShop(null);
    if (typeof mutator === 'function') {
      mutator(state.shop);
    }
    save(state);
    return state.shop;
  }

  function awardShopCoins(amount, reason) {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (!pts) return 0;
    if (!state.shop) state.shop = normalizeShop(null);
    state.shop.coins += pts;
    state.shop.totalEarned += pts;
    save(state);
    if (reason && window.TCN.toast) {
      window.TCN.toast(`+${pts} 🪙 Xu Mực (${reason})!`);
    }
    return pts;
  }

  function spendShopCoins(amount) {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (!state.shop) state.shop = normalizeShop(null);
    if (state.shop.coins < pts) return false;
    state.shop.coins -= pts;
    save(state);
    return true;
  }

  function deductShopCoinsUpTo(amount) {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (!state.shop) state.shop = normalizeShop(null);
    const actual = Math.min(state.shop.coins, pts);
    state.shop.coins -= actual;
    save(state);
    return actual;
  }

  function awardGameCoins(amount, reason) {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (!pts) return 0;
    if (!state.shop) state.shop = normalizeShop(null);
    const today = new Date().toISOString().slice(0, 10);
    if (!state.shop.dailyGameCoins || state.shop.dailyGameCoins.date !== today) {
      state.shop.dailyGameCoins = { date: today, coins: 0 };
    }
    const DAILY_CAP = 60;
    const room = Math.max(0, DAILY_CAP - (Number(state.shop.dailyGameCoins.coins) || 0));
    const granted = Math.min(pts, room);
    if (granted > 0) {
      state.shop.dailyGameCoins.coins += granted;
      state.shop.coins += granted;
      state.shop.totalEarned += granted;
      save(state);
      if (window.TCN.sfx) window.TCN.sfx.play('coin');
      if (reason && window.TCN.toast) {
        window.TCN.toast(`+${granted} 🪙 Xu Mực (${reason})`);
      }
    }
    return granted;
  }

  function getShopDustInfo() {
    const s = getShop();
    if (!s.lastVisitAt) {
      return { daysAway: 0, dustLevel: 0 };
    }
    const diffMs = Math.max(0, Date.now() - new Date(s.lastVisitAt).getTime());
    const daysAway = Math.floor(diffMs / 86400000);
    const dustLevel = daysAway >= 7 ? 2 : (daysAway >= 3 ? 1 : 0);
    return { daysAway, dustLevel };
  }

  function markShopVisited() {
    const s = getShop();
    const { dustLevel } = getShopDustInfo();
    // Only auto-refresh timestamp when shop is already clean (if dusty, student cleans it interactively!)
    if (dustLevel === 0) {
      s.lastVisitAt = new Date().toISOString();
      save(state);
    }
  }

  function cleanShopDust() {
    const s = getShop();
    const now = Date.now();
    let bonus = 0;
    const lastBonusMs = s.lastCleanRewardAt ? new Date(s.lastCleanRewardAt).getTime() : 0;
    if (!lastBonusMs || (now - lastBonusMs) >= 7 * 86400000) {
      bonus = 5;
      s.coins += bonus;
      s.totalEarned += bonus;
      s.lastCleanRewardAt = new Date(now).toISOString();
    }
    s.lastVisitAt = new Date(now).toISOString();
    save(state);
    return bonus;
  }

  function shouldShowGentleShopReminder() {
    const s = getShop();
    const { daysAway, dustLevel } = getShopDustInfo();
    if (dustLevel === 0) return null;
    const today = new Date().toISOString().slice(0, 10);
    if (s.lastReminderDate === today) return null;
    return { daysAway, dustLevel };
  }

  function dismissShopReminderToday() {
    const s = getShop();
    s.lastReminderDate = new Date().toISOString().slice(0, 10);
    save(state);
  }

  function claimTutorGift(gift) {
    if (!gift || !gift.id) return false;
    if (!state.shop) state.shop = normalizeShop(null);
    if (state.shop.claimedGiftIds.includes(gift.id)) return false;
    const pts = Math.max(0, Math.round(Number(gift.coins) || 0));
    state.shop.claimedGiftIds.push(gift.id);
    state.shop.coins += pts;
    state.shop.totalEarned += pts;
    save(state);
    return true;
  }

  function getBestScore(testId) {
    const list = state.testHistory.filter(r => r.testId === testId);
    if (!list.length) return null;
    return list.reduce((best, cur) => (cur.percent > best.percent ? cur : best), list[0]);
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      if (typeof parsed !== 'object' || !parsed) return false;
      state = Object.assign(structuredClone(DEFAULT_STATE), parsed);
      state.prefs = Object.assign(structuredClone(DEFAULT_STATE.prefs), parsed.prefs || {});
      state.shop = normalizeShop(parsed.shop || (parsed.prefs && parsed.prefs._shop));
      if (state.prefs._shop) delete state.prefs._shop;
      save(state);
      applyPrefsToDOM();
      return true;
    } catch (e) {
      return false;
    }
  }

  function getLocalAssignments() {
    if (!Array.isArray(state.localAssignments)) state.localAssignments = [];
    if (!state.localSubmissions || typeof state.localSubmissions !== 'object') state.localSubmissions = {};
    return state.localAssignments.map(a => ({
      ...a,
      submission: state.localSubmissions[a.id] || null
    }));
  }

  function saveLocalAssignment(item) {
    if (!Array.isArray(state.localAssignments)) state.localAssignments = [];
    const rec = Object.assign({ id: 'loc_' + Date.now(), created_at: new Date().toISOString() }, item);
    state.localAssignments.unshift(rec);
    save(state);
    return rec;
  }

  function deleteLocalAssignment(id) {
    if (!Array.isArray(state.localAssignments)) return;
    state.localAssignments = state.localAssignments.filter(a => a.id !== id);
    save(state);
  }

  function getLocalAssignment(id) {
    const a = (state.localAssignments || []).find(x => x.id === id) || null;
    const sub = (state.localSubmissions && state.localSubmissions[id]) || null;
    return { assignment: a, submission: sub };
  }

  function markLocalAssignmentDone(id, result) {
    if (!state.localSubmissions || typeof state.localSubmissions !== 'object') state.localSubmissions = {};
    if (state.localSubmissions[id]) return false;
    state.localSubmissions[id] = {
      score: result.score,
      total: result.total,
      percent: result.percent,
      duration_sec: result.durationSec || 0,
      created_at: new Date().toISOString()
    };
    save(state);
    return true;
  }

  function loadWritingPagesList() {
    try {
      const raw = localStorage.getItem(getWritingKey());
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveWritingPagesList(list) {
    try {
      localStorage.setItem(getWritingKey(), JSON.stringify(list));
    } catch (e) {}
  }

  function getWritingPages() {
    return loadWritingPagesList();
  }

  function saveWritingPage(page) {
    const list = loadWritingPagesList();
    const rec = {
      id: 'wp_' + Date.now(),
      ownerId: activeUserId || 'guest',
      title: page.title || 'Trang luyện viết',
      gridType: page.gridType || 'mizi',
      chars: Array.isArray(page.chars) ? page.chars : [],
      imageDataUrl: page.imageDataUrl || '',
      createdAt: new Date().toISOString()
    };
    list.unshift(rec);
    const trimmed = list.length > 20 ? list.slice(0, 20) : list;
    saveWritingPagesList(trimmed);
    return rec;
  }

  function deleteWritingPage(id) {
    const list = loadWritingPagesList().filter(p => p.id !== id);
    saveWritingPagesList(list);
  }

  function exportWritingPagesJSON() {
    return JSON.stringify({
      type: 'tcn_writing_pages_backup',
      ownerId: activeUserId || 'guest',
      exportedAt: new Date().toISOString(),
      pages: loadWritingPagesList()
    }, null, 2);
  }

  function importWritingPagesJSON(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      const incoming = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.pages) ? parsed.pages : null);
      if (!incoming) return { ok: false, error: 'Tệp không đúng định dạng sao lưu Vở viết.' };
      const current = loadWritingPagesList();
      const existingIds = new Set(current.map(p => p.id));
      let added = 0;
      incoming.forEach(p => {
        if (p && p.id && !existingIds.has(p.id)) {
          current.push(Object.assign({}, p, { ownerId: activeUserId || 'guest' }));
          existingIds.add(p.id);
          added++;
        }
      });
      current.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      saveWritingPagesList(current.slice(0, 20));
      return { ok: true, added, total: Math.min(20, current.length) };
    } catch (e) {
      return { ok: false, error: 'Không thể đọc tệp JSON.' };
    }
  }

  function getLegacyWritingPagesCount() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed && parsed.writingPages) ? parsed.writingPages.length : 0;
    } catch (e) {
      return 0;
    }
  }

  function migrateLegacyWritingPages() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      const legacy = Array.isArray(parsed && parsed.writingPages) ? parsed.writingPages : [];
      if (!legacy.length) return 0;
      const current = loadWritingPagesList();
      const existingIds = new Set(current.map(p => p.id));
      let added = 0;
      legacy.forEach(p => {
        if (p && p.id && !existingIds.has(p.id)) {
          current.push(Object.assign({}, p, { ownerId: activeUserId || 'guest' }));
          existingIds.add(p.id);
          added++;
        }
      });
      saveWritingPagesList(current.slice(0, 20));
      parsed.writingPages = [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      if (state && Array.isArray(state.writingPages)) state.writingPages = [];
      return added;
    } catch (e) {
      return 0;
    }
  }

  window.TCN.store = {
    getState,
    toggleFavorite,
    isFavorite,
    addMistake,
    removeMistake,
    toggleMistake,
    isMistake,
    getMistakeIds,
    getPrefs,
    setPref,
    applyPrefsToDOM,
    toggleLessonComplete,
    isLessonComplete,
    setLastLesson,
    toggleBasicsSection,
    saveNote,
    deleteNote,
    toggleMastered,
    isMastered,
    recordTestResult,
    getBestScore,
    getShop,
    updateShop,
    awardShopCoins,
    spendShopCoins,
    deductShopCoinsUpTo,
    awardGameCoins,
    getShopDustInfo,
    markShopVisited,
    cleanShopDust,
    shouldShowGentleShopReminder,
    dismissShopReminderToday,
    claimTutorGift,
    exportJSON,
    importJSON,
    hydrateFromCloud,
    resetLocalState,
    getLocalAssignments,
    saveLocalAssignment,
    deleteLocalAssignment,
    getLocalAssignment,
    markLocalAssignmentDone,
    getWritingPages,
    saveWritingPage,
    deleteWritingPage,
    setActiveStorageUser,
    exportWritingPagesJSON,
    importWritingPagesJSON,
    getLegacyWritingPagesCount,
    migrateLegacyWritingPages,
    recordDailyActivity,
    getActivityStats
  };

  function getLocalDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function computeStreakFromDates(dates) {
    const set = new Set(Array.isArray(dates) ? dates : []);
    if (!set.size) return 0;
    const today = new Date();
    const todayKey = getLocalDateKey(today);
    const yesterday = new Date(today.getTime() - 86400000);
    const yestKey = getLocalDateKey(yesterday);
    let cursor = set.has(todayKey) ? today : (set.has(yestKey) ? yesterday : null);
    if (!cursor) return 0;
    let streak = 0;
    while (set.has(getLocalDateKey(cursor))) {
      streak++;
      cursor = new Date(cursor.getTime() - 86400000);
    }
    return streak;
  }

  function recordDailyActivity() {
    const shop = getShop();
    const todayKey = getLocalDateKey();
    const dates = Array.isArray(shop.activityDates) ? shop.activityDates.slice() : [];
    let changed = false;
    if (!dates.includes(todayKey)) {
      dates.push(todayKey);
      changed = true;
    }
    const trimmed = dates.slice(-365);
    const streak = computeStreakFromDates(trimmed);
    const best = Math.max(Number(shop.longestStreak) || 0, streak);
    if (changed || shop.streakCount !== streak || shop.longestStreak !== best || shop.lastActiveDate !== todayKey) {
      shop.activityDates = trimmed;
      shop.streakCount = streak;
      shop.longestStreak = best;
      shop.lastActiveDate = todayKey;
      save();
    }
    if (window.TCN.refreshStreakBadge) window.TCN.refreshStreakBadge();
    return { streakCount: streak, longestStreak: best, totalDays: trimmed.length, lastActiveDate: todayKey };
  }

  function getActivityStats() {
    const shop = getShop();
    const dates = Array.isArray(shop.activityDates) ? shop.activityDates : [];
    const streak = computeStreakFromDates(dates);
    const best = Math.max(Number(shop.longestStreak) || 0, streak);
    return {
      streakCount: streak,
      longestStreak: best,
      totalDays: dates.length,
      lastActiveDate: shop.lastActiveDate || ''
    };
  }
})();
