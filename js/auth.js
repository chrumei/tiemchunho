/**
 * Tiệm Chữ Nhỏ — Cloud Auth, Role Guard (Student / Tutor) & Cross-Device Sync (Supabase)
 * Works seamlessly in Dual Mode:
 * - When Supabase keys are configured: Real Email/Password Auth, Server-side RLS privacy,
 *   Cloud Sync across devices, Strict Tutor-only lock on #tutor, and Live Student Tracking Dashboard.
 * - When Supabase keys are empty: Runs cleanly in Local Browser Mode with clear setup instructions.
 */
window.TCN = window.TCN || {};

(function () {
  let client = null;
  let currentUser = null;
  let currentProfile = null; // { id, full_name, email, role: 'student' | 'tutor' }
  let syncTimer = null;
  let initialized = false;
  const listeners = new Set();

  const TUTOR_PIN_KEY = 'tcn_tutor_pin_unlock_v1';

  function isLocalEnv() {
    const h = (typeof window !== 'undefined' && window.location && window.location.hostname) || '';
    const p = (typeof window !== 'undefined' && window.location && window.location.protocol) || '';
    return p === 'file:' || h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
  }

  function isStudyOnlyMode() {
    const cfg = window.TCN.config || {};
    return cfg.REQUIRE_LOGIN === false;
  }

  function getConfiguredTutorPin() {
    const cfg = window.TCN.config || {};
    return String(cfg.TUTOR_PIN || '').trim();
  }

  function isPinUnlocked() {
    const pin = getConfiguredTutorPin();
    if (!pin) return false;
    try {
      return localStorage.getItem(TUTOR_PIN_KEY) === ('ok_' + pin);
    } catch (e) {
      return false;
    }
  }

  function unlockTutorWithPin(inputPin) {
    const pin = getConfiguredTutorPin();
    if (!pin || String(inputPin || '').trim() !== pin) return false;
    try {
      localStorage.setItem(TUTOR_PIN_KEY, 'ok_' + pin);
    } catch (e) {}
    notify();
    return true;
  }

  function lockTutorPin() {
    try {
      localStorage.removeItem(TUTOR_PIN_KEY);
    } catch (e) {}
    notify();
  }

  function isConfigured() {
    const cfg = window.TCN.config || {};
    if (cfg.REQUIRE_LOGIN === false) return false;
    return Boolean(
      cfg.SUPABASE_URL &&
      cfg.SUPABASE_ANON_KEY &&
      cfg.SUPABASE_URL.startsWith('http') &&
      typeof window.supabase !== 'undefined'
    );
  }

  function isLoggedIn() {
    return Boolean(currentUser && currentProfile);
  }

  function isTutor() {
    return Boolean(currentProfile && currentProfile.role === 'tutor');
  }

  function canAccessTutor() {
    if (isConfigured()) return isTutor();
    if (isStudyOnlyMode()) return isLocalEnv() || isPinUnlocked();
    return true;
  }

  function getProfile() {
    return currentProfile;
  }

  function getUser() {
    return currentUser;
  }

  function onAuthChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function notify() {
    updateHeaderAccountUI();
    updateAuthGateUI();
    listeners.forEach(fn => {
      try { fn({ user: currentUser, profile: currentProfile }); } catch (e) {}
    });
  }

  async function loadProfileAndCloudData(user) {
    if (!client || !user) return;
    currentUser = user;

    // 1. Fetch profile (role comes strictly from database, never client-editable!)
    const { data: prof, error: profErr } = await client
      .from('profiles')
      .select('id, full_name, email, role, created_at')
      .eq('id', user.id)
      .maybeSingle();

    if (profErr) {
      console.error('[TCN Auth] Lỗi đọc bảng profiles:', profErr);
      if (window.TCN.toast) {
        window.TCN.toast('Lỗi đọc quyền tài khoản từ Supabase: ' + profErr.message);
      }
    }

    currentProfile = prof || {
      id: user.id,
      full_name: (user.user_metadata && user.user_metadata.full_name) || (user.email || '').split('@')[0],
      email: user.email || '',
      role: 'student'
    };

    // 2. Fetch cloud progress & recent test history for THIS user only (RLS-enforced)
    const [{ data: prog }, { data: tests }] = await Promise.all([
      client.from('user_progress').select('*').eq('user_id', user.id).maybeSingle(),
      client.from('test_results').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(60)
    ]);

    if (window.TCN.store && typeof window.TCN.store.setActiveStorageUser === 'function') {
      window.TCN.store.setActiveStorageUser(user.id);
    }
    if (window.TCN.store && typeof window.TCN.store.hydrateFromCloud === 'function') {
      window.TCN.store.hydrateFromCloud(prog || null, tests || []);
    }

    notify();
  }

  async function init() {
    if (initialized) return;
    initialized = true;

    if (!isConfigured()) {
      updateHeaderAccountUI();
      updateAuthGateUI();
      return;
    }

    try {
      const clientOpts = window.location.protocol === 'file:'
        ? { auth: { lock: (name, acquireTimeout, fn) => fn() } }
        : {};
      client = window.supabase.createClient(
        window.TCN.config.SUPABASE_URL,
        window.TCN.config.SUPABASE_ANON_KEY,
        clientOpts
      );

      const { data } = await client.auth.getSession();
      if (data && data.session && data.session.user) {
        await loadProfileAndCloudData(data.session.user);
      } else {
        updateHeaderAccountUI();
        updateAuthGateUI();
      }

      // IMPORTANT: Never await Supabase queries synchronously inside onAuthStateChange
      // (prevents GoTrueClient auth lock deadlock during signInWithPassword).
      client.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session && session.user) {
          const u = session.user;
          setTimeout(() => {
            if (!currentProfile || currentProfile.id !== u.id) {
              loadProfileAndCloudData(u);
            }
          }, 0);
        } else if (event === 'SIGNED_OUT') {
          currentUser = null;
          currentProfile = null;
          notify();
        }
      });
    } catch (e) {
      console.error('[TCN Auth] Lỗi khởi tạo Supabase:', e);
      updateHeaderAccountUI();
      updateAuthGateUI();
    }
  }

  async function signUp({ fullName, email, password }) {
    if (!client) return { error: { message: 'Chưa kết nối máy chủ Supabase.' } };
    const { data, error } = await client.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() }
      }
    });
    if (!error && data && data.session && data.user) {
      await loadProfileAndCloudData(data.user);
      // Push any existing local progress up to the new account
      syncProgressNow(window.TCN.store.getState());
    }
    return { data, error };
  }

  async function signIn({ email, password }) {
    if (!client) return { error: { message: 'Chưa kết nối máy chủ Supabase.' } };
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (!error && data && data.user) {
      await loadProfileAndCloudData(data.user);
    }
    return { data, error };
  }

  async function signOut() {
    if (client && currentUser) {
      await syncProgressNow(window.TCN.store.getState());
      await client.auth.signOut();
    }
    currentUser = null;
    currentProfile = null;
    if (window.TCN.store && typeof window.TCN.store.setActiveStorageUser === 'function') {
      window.TCN.store.setActiveStorageUser(null);
    }
    if (window.TCN.store && typeof window.TCN.store.resetLocalState === 'function') {
      window.TCN.store.resetLocalState();
    }
    notify();
    if (window.TCN.toast) window.TCN.toast('Đã đăng xuất và làm sạch phiên làm việc trên máy này.');
  }

  /* Debounced cloud sync for user_progress */
  function scheduleProgressSync(stateSnapshot) {
    if (!client || !currentUser) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      syncProgressNow(stateSnapshot);
    }, 650);
  }

  async function syncProgressNow(st) {
    if (!client || !currentUser || !st) return;
    try {
      const prefsPayload = Object.assign(
        { hanziScale: 1, toneColors: false },
        st.prefs || {},
        { _shop: st.shop || null }
      );
      await client.from('user_progress').upsert({
        user_id: currentUser.id,
        completed_lessons: st.completedLessons || [],
        basics_done_sections: st.basicsDoneSections || [],
        favorites: st.favorites || [],
        mistakes: st.mistakes || [],
        notes: st.notes || [],
        flashcard_mastered: st.flashcardMastered || [],
        prefs: prefsPayload,
        last_visited_lesson: st.lastVisitedLesson || 1,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
    } catch (e) {
      // Silent retry on next action; localStorage still holds the source safely
    }
  }

  async function pushTestResult(entry) {
    if (!client || !currentUser || !entry) return;
    try {
      await client.from('test_results').insert({
        user_id: currentUser.id,
        test_id: entry.testId || 'custom',
        title: entry.title || 'Bài kiểm tra',
        score: Number(entry.score) || 0,
        total: Number(entry.total) || 0,
        percent: Number(entry.percent) || 0,
        mode: entry.mode || 'exam'
      });
    } catch (e) {}
  }

  /**
   * Tutor-only query: Fetches all students' profiles, progress, and recent test results.
   * Protected at the PostgreSQL RLS layer by public.is_tutor().
   */
  async function fetchAllStudentsForTutor() {
    if (!client || !isTutor()) {
      return { error: 'Chỉ tài khoản Gia sư đã đăng nhập mới có quyền xem tiến độ học sinh.' };
    }
    const [pRes, uRes, tRes] = await Promise.all([
      client.from('profiles').select('id, full_name, email, role, created_at').eq('role', 'student').order('created_at', { ascending: false }),
      client.from('user_progress').select('*'),
      client.from('test_results').select('*').order('created_at', { ascending: false }).limit(300)
    ]);

    if (pRes.error) return { error: pRes.error.message };
    const progressByUser = {};
    (uRes.data || []).forEach(r => { progressByUser[r.user_id] = r; });
    const testsByUser = {};
    (tRes.data || []).forEach(t => {
      if (!testsByUser[t.user_id]) testsByUser[t.user_id] = [];
      testsByUser[t.user_id].push(t);
    });

    const students = (pRes.data || []).map(p => ({
      profile: p,
      progress: progressByUser[p.id] || null,
      tests: testsByUser[p.id] || []
    }));
    return { students };
  }

  /* === HEADER ACCOUNT BUTTON + AUTH MODAL UI === */
  function updateHeaderAccountUI() {
    const btn = document.getElementById('account-btn');
    if (btn) {
      if (isLoggedIn()) {
        const p = currentProfile;
        const roleIcon = p.role === 'tutor' ? '🎓' : '👤';
        const shortName = (p.full_name || 'Tài khoản').split(' ').slice(-1)[0];
        btn.innerHTML = `<span aria-hidden="true">${roleIcon}</span><span class="tool-label">${shortName}</span>`;
        btn.title = `${p.full_name} (${p.role === 'tutor' ? 'Gia sư' : 'Học sinh'}) — Đã đồng bộ đám mây`;
        btn.classList.add('account-signed-in');
      } else if (isStudyOnlyMode()) {
        const tutorOpen = canAccessTutor();
        btn.innerHTML = `<span aria-hidden="true">${tutorOpen ? '🎓' : '📖'}</span><span class="tool-label">${tutorOpen ? 'Dạy học' : 'Tự học'}</span>`;
        btn.title = tutorOpen
          ? 'Chế độ dạy học (Góc gia sư đã mở)'
          : 'Chế độ tự học & ôn bài trực tiếp (lưu trên trình duyệt này)';
        btn.classList.remove('account-signed-in');
      } else {
        btn.innerHTML = `<span aria-hidden="true">👤</span><span class="tool-label">${isConfigured() ? 'Đăng nhập' : 'Tài khoản'}</span>`;
        btn.title = isConfigured() ? 'Đăng nhập / Đăng ký để đồng bộ tiến độ' : 'Chế độ cục bộ (chưa kết nối máy chủ Supabase)';
        btn.classList.remove('account-signed-in');
      }
    }

    // Hide Tutor Corner for non-tutors (and on public web during temporary study-only mode)
    const hideTutorNav = !canAccessTutor();
    document.querySelectorAll('.nav-link[data-route="tutor"], .drawer-link[data-route="tutor"], .footer-tutor-link').forEach(el => {
      el.hidden = hideTutorNav;
    });
    const hideShopNav = isTutor();
    document.querySelectorAll('.nav-shop-glow, .drawer-shop-glow').forEach(el => {
      el.hidden = hideShopNav;
    });
  }

  /* === TUTOR -> STUDENT XU MỰC GIFTS === */
  async function sendTutorGift({ studentId, coins, message }) {
    if (!client || !isTutor()) {
      return { error: 'Chỉ tài khoản Gia sư mới có quyền tặng thưởng Xu Mực.' };
    }
    const amt = Math.max(5, Math.min(500, Math.round(Number(coins) || 0)));
    const { data, error } = await client.from('tutor_gifts').insert({
      student_id: studentId,
      tutor_id: currentUser.id,
      coins: amt,
      message: (message || 'Gia sư tặng thưởng tinh thần chăm học!').trim().slice(0, 180)
    }).select().single();
    if (error) {
      return { error: error.message };
    }
    return { gift: data };
  }

  async function fetchPendingGifts() {
    if (!client || !currentUser || isTutor()) return [];
    try {
      const { data, error } = await client
        .from('tutor_gifts')
        .select('id, coins, message, claimed, created_at')
        .eq('student_id', currentUser.id)
        .eq('claimed', false)
        .order('created_at', { ascending: true });
      if (error || !Array.isArray(data)) return [];
      return data;
    } catch (e) {
      return [];
    }
  }

  async function markGiftClaimed(giftId) {
    if (!client || !currentUser || !giftId) return false;
    try {
      const { error } = await client
        .from('tutor_gifts')
        .update({ claimed: true })
        .eq('id', giftId)
        .eq('student_id', currentUser.id);
      return !error;
    } catch (e) {
      return false;
    }
  }

  function formatAuthError(msg) {
    const raw = String(msg || '');
    if (/invalid login credentials/i.test(raw)) return 'Email hoặc mật khẩu chưa đúng. Bạn kiểm tra lại nhé!';
    if (/user already registered/i.test(raw)) return 'Email này đã có tài khoản rồi. Bạn chuyển sang tab Đăng nhập nhé!';
    if (/email not confirmed/i.test(raw)) return 'Email chưa được xác nhận. Hãy mở hộp thư bấm link xác nhận trước khi đăng nhập.';
    if (/password should be at least/i.test(raw)) return 'Mật khẩu cần tối thiểu 6 ký tự.';
    return raw || 'Không thể đăng nhập. Hãy kiểm tra lại email hoặc mật khẩu.';
  }

  function mountAuthForm(container, { defaultTab = 'login', introHtml = '', onSuccess = null } = {}) {
    if (!container) return;
    let tab = defaultTab;

    function render() {
      container.innerHTML = `
        ${introHtml}
        <div class="tabs-bar" style="margin-bottom:1rem;">
          <button type="button" class="tab-btn ${tab === 'login' ? 'active' : ''}" data-atab="login">Đăng nhập</button>
          <button type="button" class="tab-btn ${tab === 'register' ? 'active' : ''}" data-atab="register">Tạo tài khoản mới</button>
        </div>

        <form class="auth-form-el" style="display:grid;gap:0.85rem;">
          ${tab === 'register' ? `
            <div>
              <label class="small-muted" style="display:block;margin-bottom:0.25rem;">Họ và tên</label>
              <input type="text" class="input" style="width:100%;" data-field="fullname" required placeholder="Ví dụ: Nguyễn Minh Anh">
            </div>
          ` : ''}
          <div>
            <label class="small-muted" style="display:block;margin-bottom:0.25rem;">Email</label>
            <input type="email" class="input" style="width:100%;" data-field="email" required placeholder="tenban@gmail.com">
          </div>
          <div>
            <label class="small-muted" style="display:block;margin-bottom:0.25rem;">Mật khẩu (tối thiểu 6 ký tự)</label>
            <div class="auth-pass-wrap">
              <input type="password" class="input" style="width:100%;" data-field="password" required minlength="6" placeholder="••••••••">
              <button type="button" class="auth-pass-toggle" aria-label="Hiện hoặc ẩn mật khẩu" title="Hiện/ẩn mật khẩu">👁</button>
            </div>
          </div>
          <div class="feedback-banner err auth-err-box" hidden style="margin-top:0;"></div>
          <button type="submit" class="btn btn-primary auth-submit-btn">
            ${tab === 'login' ? 'Đăng nhập vào Tiệm Chữ Nhỏ →' : 'Tạo tài khoản & Vào học →'}
          </button>
        </form>
        <p class="small-muted mt-md" style="margin-bottom:0;font-size:0.82rem;">
          🔒 Bảo mật: Tài khoản học sinh chỉ thấy tiến độ của chính mình. Khu vực <strong>Góc gia sư</strong> chỉ mở cho tài khoản Gia sư.
        </p>
      `;

      container.querySelectorAll('[data-atab]').forEach(btn => {
        btn.addEventListener('click', () => {
          tab = btn.getAttribute('data-atab');
          render();
        });
      });

      const passInput = container.querySelector('[data-field="password"]');
      const passToggle = container.querySelector('.auth-pass-toggle');
      if (passInput && passToggle) {
        passToggle.addEventListener('click', () => {
          const showing = passInput.type === 'text';
          passInput.type = showing ? 'password' : 'text';
          passToggle.textContent = showing ? '👁' : '🙈';
        });
      }

      container.querySelector('.auth-form-el').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = container.querySelector('.auth-err-box');
        const submitBtn = container.querySelector('.auth-submit-btn');
        errBox.hidden = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang xử lý...';

        const email = container.querySelector('[data-field="email"]').value;
        const password = container.querySelector('[data-field="password"]').value;

        let res;
        if (tab === 'register') {
          const fullName = container.querySelector('[data-field="fullname"]').value;
          res = await signUp({ fullName, email, password });
          if (!res.error && (!res.data || !res.data.session)) {
            errBox.className = 'feedback-banner ok auth-err-box';
            errBox.textContent = 'Đăng ký thành công! Nếu hệ thống yêu cầu xác nhận email, hãy mở hộp thư bấm xác nhận rồi đăng nhập nhé.';
            errBox.hidden = false;
            submitBtn.disabled = false;
            submitBtn.textContent = 'Tạo tài khoản & Vào học →';
            return;
          }
        } else {
          res = await signIn({ email, password });
        }

        if (res.error) {
          errBox.className = 'feedback-banner err auth-err-box';
          errBox.textContent = formatAuthError(res.error.message);
          errBox.hidden = false;
          submitBtn.disabled = false;
          submitBtn.textContent = tab === 'login' ? 'Đăng nhập vào Tiệm Chữ Nhỏ →' : 'Tạo tài khoản & Vào học →';
          return;
        }

        if (window.TCN.toast) {
          window.TCN.toast(`Đăng nhập thành công! Chào ${currentProfile ? currentProfile.full_name : ''}.`);
        }
        if (typeof onSuccess === 'function') onSuccess();
      });
    }

    render();
  }

  function updateAuthGateUI() {
    const gate = document.getElementById('auth-gate');
    const gateBody = document.getElementById('auth-gate-body');
    if (!gate || !gateBody) return;

    if (!isConfigured() || isLoggedIn()) {
      document.body.classList.remove('tcn-auth-locked');
      gate.hidden = true;
      return;
    }

    document.body.classList.add('tcn-auth-locked');
    gate.hidden = false;

    if (!gateBody.querySelector('.auth-form-el')) {
      mountAuthForm(gateBody, {
        defaultTab: 'login',
        introHtml: '<p class="small-muted" style="margin:0 0 1rem;">Vui lòng đăng nhập hoặc tạo tài khoản học sinh trước khi vào học để lưu tiến độ và làm bài kiểm tra.</p>',
        onSuccess: () => {
          updateAuthGateUI();
          if (window.TCN.refreshView) window.TCN.refreshView();
        }
      });
    }
  }

  function openAuthModal(defaultTab = 'login') {
    const backdrop = document.getElementById('auth-modal-backdrop');
    const body = document.getElementById('auth-modal-body');
    if (!backdrop || !body) return;

    let tab = defaultTab;

    function renderModal() {
      if (!isConfigured()) {
        if (isStudyOnlyMode()) {
          const st = window.TCN.store.getState();
          const localTutor = isLocalEnv();
          const pinOpen = isPinUnlocked();
          const tutorOpen = localTutor || pinOpen;
          body.innerHTML = `
            <span class="tag ${tutorOpen ? 'tag-curriculum' : 'tag-extended'}">${localTutor ? '🎓 CHẾ ĐỘ DẠY HỌC (LOCAL)' : (pinOpen ? '🎓 ĐÃ MỞ KHÓA GIA SƯ (PIN)' : '📖 CHẾ ĐỘ TỰ HỌC TRỰC TIẾP')}</span>
            <h2 class="serif" style="margin:0.5rem 0 0.35rem;">Ôn bài &amp; giảng dạy không cần đăng nhập</h2>
            <p class="small-muted">
              Hệ thống đồng bộ đám mây đang tạm nghỉ, website đã mở sẵn để học sinh vào học và ôn bài ngay mà không cần tài khoản. Tiến độ học và Xu Mực được lưu tạm trên trình duyệt của máy này.
            </p>
            <div class="grid-3 mt-md mb-md">
              <div class="card card-sand text-center" style="padding:0.75rem;">
                <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.completedLessons.length}/15</strong>
                <div class="small-muted">Bài đã học</div>
              </div>
              <div class="card card-sand text-center" style="padding:0.75rem;">
                <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.mistakes.length}</strong>
                <div class="small-muted">Từ hay sai</div>
              </div>
              <div class="card card-sand text-center" style="padding:0.75rem;">
                <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.testHistory.length}</strong>
                <div class="small-muted">Bài kiểm tra</div>
              </div>
            </div>
            <p class="small-muted" style="margin-bottom:0.85rem;font-size:0.84rem;">
              ${localTutor
                ? '💻 Bạn đang mở bản nội bộ trên máy cá nhân nên <strong>Góc gia sư</strong> và <strong>Slide giảng dạy 1-1</strong> đã được mở sẵn. Trên web công khai, Góc gia sư được khóa bằng mã PIN.'
                : (pinOpen
                  ? '🔓 Thiết bị này đã mở khóa <strong>Góc gia sư</strong> bằng mã PIN để dạy học.'
                  : '💡 Khi máy chủ đồng bộ mở lại, bạn có thể đăng nhập lại tài khoản của mình để tiếp tục lưu tiến độ lên đám mây.')}
            </p>
            <div class="flex flex-wrap gap-sm justify-between items-center">
              ${tutorOpen
                ? `<a href="#tutor" class="btn btn-primary btn-sm" id="study-goto-tutor">🎓 Mở Góc gia sư</a>
                   ${pinOpen && !localTutor ? '<button type="button" class="btn btn-outline btn-sm" id="study-lock-tutor">🔒 Khóa lại Góc gia sư</button>' : ''}`
                : `<a href="#tutor" class="btn btn-soft btn-xs" id="study-goto-tutor" style="opacity:0.8;">🎓 Dành cho Gia sư →</a>`}
            </div>
          `;
          const gotoTutorBtn = body.querySelector('#study-goto-tutor');
          if (gotoTutorBtn) gotoTutorBtn.addEventListener('click', closeAuthModal);
          const lockBtn = body.querySelector('#study-lock-tutor');
          if (lockBtn) {
            lockBtn.addEventListener('click', () => {
              lockTutorPin();
              closeAuthModal();
              if (window.TCN.toast) window.TCN.toast('🔒 Đã khóa lại Góc gia sư trên thiết bị này.');
              if (window.TCN.refreshView) window.TCN.refreshView();
            });
          }
          return;
        }
        body.innerHTML = `
          <span class="tag tag-foundation">CHƯA KẾT NỐI MÁY CHỦ SUPABASE</span>
          <h2 class="serif" style="margin:0.5rem 0 0.35rem;">Bật hệ thống Tài khoản &amp; Đồng bộ đám mây</h2>
          <p class="small-muted">
            Hệ thống tài khoản (Học sinh / Gia sư), bảo mật tách biệt tiến độ từng học sinh (Row Level Security) và khóa <strong>Góc gia sư</strong> đã được lập trình sẵn!
          </p>
          <div class="card card-sand mt-md" style="font-size:0.9rem;">
            <strong>Chỉ cần 3 bước thiết lập miễn phí (~5 phút):</strong>
            <ol style="margin:0.5rem 0 0;padding-left:1.25rem;display:grid;gap:0.35rem;">
              <li>Tạo dự án miễn phí tại <strong>supabase.com</strong> và chạy tệp <code>supabase/schema.sql</code> trong SQL Editor.</li>
              <li>Dán <code>SUPABASE_URL</code> và <code>SUPABASE_ANON_KEY</code> vào tệp <code>js/supabase-config.js</code>.</li>
              <li>Đăng ký tài khoản của bạn rồi chạy 1 dòng SQL cấp quyền <code>role = 'tutor'</code> (xem chi tiết trong <code>HUONG_DAN_SUPABASE.md</code>).</li>
            </ol>
          </div>
          <p class="small-muted mt-md">Trong lúc chưa kết nối máy chủ, website vẫn hoạt động bình thường với bộ nhớ cục bộ trên trình duyệt.</p>
        `;
        return;
      }

      if (isLoggedIn()) {
        const p = currentProfile;
        const st = window.TCN.store.getState();
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
            <span class="tag ${p.role === 'tutor' ? 'tag-curriculum' : 'tag-extended'}">
              ${p.role === 'tutor' ? '🎓 TÀI KHOẢN GIA SƯ' : '👤 TÀI KHOẢN HỌC SINH'}
            </span>
            <span class="lesson-done-pill">☁ Đang đồng bộ tự động</span>
          </div>
          <h2 class="serif" style="margin:0 0 0.25rem;">Xin chào, ${p.full_name}</h2>
          <p class="small-muted" style="margin:0 0 1rem;">${p.email}</p>

          <div class="grid-3 mb-md">
            <div class="card card-sand text-center" style="padding:0.75rem;">
              <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.completedLessons.length}/15</strong>
              <div class="small-muted">Bài đã học</div>
            </div>
            <div class="card card-sand text-center" style="padding:0.75rem;">
              <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.mistakes.length}</strong>
              <div class="small-muted">Từ hay sai</div>
            </div>
            <div class="card card-sand text-center" style="padding:0.75rem;">
              <strong style="font-size:1.3rem;font-family:var(--font-serif);">${st.testHistory.length}</strong>
              <div class="small-muted">Bài kiểm tra</div>
            </div>
          </div>

          <p class="small-muted mb-md">
            ${p.role === 'tutor'
              ? 'Bạn có toàn quyền truy cập <strong>Góc gia sư</strong> và bảng <strong>Theo dõi tiến độ học sinh</strong>.'
              : `Tiến độ học và bài kiểm tra của bạn được lưu riêng tư trên máy chủ (các học sinh khác không thể xem dữ liệu của bạn).${window.TCN.store && window.TCN.store.getActivityStats ? (() => { const a = window.TCN.store.getActivityStats(); return `<br><strong style="color:var(--terracotta);">🔥 Chuỗi học liên tiếp: ${a.streakCount} ngày</strong> · 📅 Tổng ${a.totalDays} ngày đã học (Kỷ lục: ${a.longestStreak} ngày)`; })() : ''}`}
          </p>

          <div class="flex flex-wrap gap-sm justify-between">
            ${p.role === 'tutor' ? '<a href="#tutor/students" class="btn btn-primary btn-sm" id="auth-goto-students">📊 Mở bảng theo dõi học sinh</a>' : '<a href="#tools" class="btn btn-outline btn-sm" id="auth-goto-tools">Mở Công cụ học tập</a>'}
            <div class="flex gap-sm">
              <button type="button" class="btn btn-outline btn-sm" id="auth-sync-now">☁ Đồng bộ ngay</button>
              <button type="button" class="btn btn-danger btn-sm" id="auth-signout-btn">Đăng xuất</button>
            </div>
          </div>
        `;

        const gotoStudents = body.querySelector('#auth-goto-students');
        if (gotoStudents) gotoStudents.addEventListener('click', closeAuthModal);
        const gotoTools = body.querySelector('#auth-goto-tools');
        if (gotoTools) gotoTools.addEventListener('click', closeAuthModal);
        body.querySelector('#auth-sync-now').addEventListener('click', async () => {
          await syncProgressNow(window.TCN.store.getState());
          window.TCN.toast('Đã đồng bộ toàn bộ tiến độ lên máy chủ ☁');
        });
        body.querySelector('#auth-signout-btn').addEventListener('click', async () => {
          await signOut();
          closeAuthModal();
          if (window.TCN.refreshView) window.TCN.refreshView();
        });
        return;
      }

      // Login / Register Form
      mountAuthForm(body, {
        defaultTab: tab,
        onSuccess: () => {
          closeAuthModal();
          if (window.TCN.refreshView) window.TCN.refreshView();
        }
      });
    }

    renderModal();
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAuthModal() {
    const backdrop = document.getElementById('auth-modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  async function createAssignment(payload) {
    if (client && isTutor() && currentUser) {
      try {
        const row = {
          tutor_id: currentUser.id,
          target_student_id: payload.targetStudentId || null,
          title: payload.title,
          lessons: payload.lessons || [1],
          categories: payload.categories || ['vocab', 'grammar'],
          difficulty: payload.difficulty || 'all',
          question_count: Number(payload.questionCount) || 10,
          time_limit_minutes: Number(payload.timeLimitMinutes) || 0,
          due_date: payload.dueDate || null,
          questions_json: payload.questions || []
        };
        const { data, error } = await client.from('tutor_assignments').insert(row).select().single();
        if (!error && data) return { ok: true, data };
        if (error && row.due_date && String(row.due_date).includes('T')) {
          row.due_date = String(row.due_date).slice(0, 10);
          const retry = await client.from('tutor_assignments').insert(row).select().single();
          if (!retry.error && retry.data) return { ok: true, data: retry.data };
        }
      } catch (e) {}
    }
    const localRec = window.TCN.store.saveLocalAssignment({
      target_student_id: payload.targetStudentId || null,
      title: payload.title,
      lessons: payload.lessons || [1],
      categories: payload.categories || ['vocab', 'grammar'],
      difficulty: payload.difficulty || 'all',
      question_count: Number(payload.questionCount) || 10,
      time_limit_minutes: Number(payload.timeLimitMinutes) || 0,
      due_date: payload.dueDate || null,
      questions_json: payload.questions || []
    });
    return { ok: true, data: localRec, localOnly: true };
  }

  const ASSIGNMENT_SUMMARY_COLS = 'id, tutor_id, target_student_id, title, lessons, categories, difficulty, question_count, time_limit_minutes, due_date, created_at';
  const SUBMISSION_SUMMARY_COLS = 'id, assignment_id, student_id, score, total, percent, duration_sec, grading_status, tutor_feedback, created_at';

  async function fetchStudentProfilesForTutor() {
    if (!client || !isTutor()) return [];
    try {
      const { data, error } = await client
        .from('profiles')
        .select('id, full_name, email, role, created_at')
        .eq('role', 'student')
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    } catch (e) {}
    return [];
  }

  async function fetchAssignmentsForTutor() {
    if (client && isTutor()) {
      try {
        const [{ data: list, error }, { data: subs }] = await Promise.all([
          client
            .from('tutor_assignments')
            .select(ASSIGNMENT_SUMMARY_COLS)
            .order('created_at', { ascending: false }),
          client
            .from('assignment_submissions')
            .select(SUBMISSION_SUMMARY_COLS)
        ]);
        if (!error && Array.isArray(list)) {
          return list.map(a => ({
            ...a,
            submissions: (subs || []).filter(s => s.assignment_id === a.id)
          }));
        }
      } catch (e) {}
    }
    return window.TCN.store.getLocalAssignments().map(a => ({
      ...a,
      submissions: a.submission ? [{ ...a.submission, student_id: 'local' }] : []
    }));
  }

  async function fetchAssignmentQuestions(assignmentId) {
    if (client && isLoggedIn() && assignmentId && !String(assignmentId).startsWith('loc_')) {
      try {
        const { data, error } = await client
          .from('tutor_assignments')
          .select('id, questions_json')
          .eq('id', assignmentId)
          .maybeSingle();
        if (!error && data && Array.isArray(data.questions_json)) {
          return data.questions_json;
        }
      } catch (e) {}
    }
    const localRes = window.TCN.store.getLocalAssignment(assignmentId);
    return localRes && localRes.assignment ? (localRes.assignment.questions_json || []) : [];
  }

  async function fetchSubmissionDetail(submissionId) {
    if (client && isTutor() && submissionId && !String(submissionId).startsWith('loc_')) {
      try {
        const { data, error } = await client
          .from('assignment_submissions')
          .select('id, answers_json, tutor_feedback')
          .eq('id', submissionId)
          .maybeSingle();
        if (!error && data) return data;
      } catch (e) {}
    }
    return null;
  }

  async function fetchTutorNotifications() {
    if (!isTutor()) return [];
    try {
      let list = [];
      let subs = [];
      let studentsMap = {};
      if (client) {
        const [aRes, sRes, pRes] = await Promise.all([
          client.from('tutor_assignments').select('id, title, created_at').order('created_at', { ascending: false }),
          client.from('assignment_submissions').select('id, assignment_id, student_id, score, total, percent, grading_status, created_at'),
          client.from('profiles').select('id, full_name, email')
        ]);
        list = (!aRes.error && Array.isArray(aRes.data)) ? aRes.data : [];
        subs = (!sRes.error && Array.isArray(sRes.data)) ? sRes.data : [];
        if (Array.isArray(pRes.data)) {
          pRes.data.forEach(p => { studentsMap[p.id] = p.full_name || p.email || 'Học sinh'; });
        }
      } else {
        list = await fetchAssignmentsForTutor();
        (list || []).forEach(a => {
          (a.submissions || []).forEach(s => subs.push(s));
        });
      }
      const asgMap = {};
      list.forEach(a => { asgMap[a.id] = a; });
      const flat = [];
      subs.forEach(s => {
        const a = asgMap[s.assignment_id];
        if (!a) return;
        flat.push({
          submissionId: s.id,
          assignmentId: a.id,
          assignmentTitle: a.title,
          studentId: s.student_id,
          studentName: studentsMap[s.student_id] || 'Học sinh',
          score: s.score,
          total: s.total,
          percent: s.percent,
          gradingStatus: s.grading_status || 'graded',
          createdAt: s.created_at || a.created_at || ''
        });
      });
      flat.sort((x, y) => String(y.createdAt).localeCompare(String(x.createdAt)));
      return flat;
    } catch (e) {
      return [];
    }
  }

  async function deleteAssignment(id) {
    if (client && isTutor()) {
      try {
        await client.from('tutor_assignments').delete().eq('id', id);
      } catch (e) {}
    }
    window.TCN.store.deleteLocalAssignment(id);
  }

  async function fetchMyAssignments() {
    if (isTutor()) return [];
    if (client && isLoggedIn()) {
      try {
        const [{ data: list, error }, { data: subs }] = await Promise.all([
          client
            .from('tutor_assignments')
            .select(ASSIGNMENT_SUMMARY_COLS)
            .order('created_at', { ascending: false }),
          client
            .from('assignment_submissions')
            .select(SUBMISSION_SUMMARY_COLS)
            .eq('student_id', currentUser.id)
        ]);
        if (!error && Array.isArray(list)) {
          return list.map(a => ({
            ...a,
            submission: (subs || []).find(s => s.assignment_id === a.id) || null
          }));
        }
      } catch (e) {}
    }
    if (isLoggedIn()) return [];
    return window.TCN.store.getLocalAssignments();
  }

  async function fetchAssignmentById(id) {
    if (client && isLoggedIn() && !String(id).startsWith('loc_')) {
      try {
        const { data: a, error } = await client
          .from('tutor_assignments')
          .select('*')
          .eq('id', id)
          .single();
        if (!error && a) {
          const { data: sub } = await client
            .from('assignment_submissions')
            .select('*')
            .eq('assignment_id', id)
            .eq('student_id', currentUser.id)
            .maybeSingle();
          return { assignment: a, submission: sub || null };
        }
      } catch (e) {}
    }
    return window.TCN.store.getLocalAssignment(id);
  }

  async function submitAssignmentResult(assignmentId, result) {
    if (client && isLoggedIn() && !String(assignmentId).startsWith('loc_')) {
      try {
        const fullRow = {
          assignment_id: assignmentId,
          student_id: currentUser.id,
          score: result.score,
          total: result.total,
          percent: result.percent,
          duration_sec: result.durationSec || 0,
          answers_json: result.answers || [],
          grading_status: result.gradingStatus || 'graded',
          tutor_feedback: ''
        };
        const { error } = await client.from('assignment_submissions').insert(fullRow);
        if (!error) return true;
        // Fallback nếu chưa chạy SQL Mục 10
        const { error: err2 } = await client.from('assignment_submissions').insert({
          assignment_id: assignmentId,
          student_id: currentUser.id,
          score: result.score,
          total: result.total,
          percent: result.percent,
          duration_sec: result.durationSec || 0
        });
        if (!err2) return true;
      } catch (e) {}
    }
    return window.TCN.store.markLocalAssignmentDone(assignmentId, result);
  }

  async function gradeAssignmentSubmission(submissionId, payload) {
    if (client && isTutor() && submissionId && !String(submissionId).startsWith('loc_')) {
      try {
        const { data, error } = await client
          .from('assignment_submissions')
          .update({
            score: Number(payload.score) || 0,
            total: Number(payload.total) || 1,
            percent: Number(payload.percent) || 0,
            answers_json: payload.answersJson || [],
            grading_status: 'graded',
            tutor_feedback: payload.tutorFeedback || ''
          })
          .eq('id', submissionId)
          .select()
          .single();
        if (!error && data) return { ok: true, data };
        return { ok: false, error: error ? error.message : 'Không cập nhật được' };
      } catch (e) {
        return { ok: false, error: e.message };
      }
    }
    return { ok: false, error: 'Chưa kết nối Supabase' };
  }

  window.TCN.auth = {
    init,
    isConfigured,
    isStudyOnlyMode,
    canAccessTutor,
    isPinUnlocked,
    unlockTutorWithPin,
    lockTutorPin,
    isLoggedIn,
    isTutor,
    getProfile,
    getUser,
    onAuthChange,
    signIn,
    signUp,
    signOut,
    scheduleProgressSync,
    syncProgressNow,
    pushTestResult,
    fetchAllStudentsForTutor,
    fetchStudentProfilesForTutor,
    sendTutorGift,
    fetchPendingGifts,
    markGiftClaimed,
    createAssignment,
    fetchAssignmentsForTutor,
    fetchAssignmentQuestions,
    fetchSubmissionDetail,
    fetchTutorNotifications,
    deleteAssignment,
    fetchMyAssignments,
    fetchAssignmentById,
    submitAssignmentResult,
    gradeAssignmentSubmission,
    openAuthModal,
    closeAuthModal
  };
})();
