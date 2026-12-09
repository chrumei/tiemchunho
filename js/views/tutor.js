/**
 * VIEW 7: GÓC GIA SƯ (#tutor)
 * Dedicated teaching toolkit (strictly NO group activities):
 * A. Khởi động đầu buổi (Warm-up)
 * B. Hỏi nhanh kiến thức học sinh đã học (strict scope enforcement — NEVER pulls unlearned lessons!)
 * C. Tạo câu hỏi ngẫu nhiên
 * D. Tạo bài kiểm tra ngắn (interactive or printable with toggleable Answer Key)
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.tutor = function renderTutor(mount, params, query) {
  const reg = window.TCN.registry;
  const auth = window.TCN.auth;

  // STRICT ROLE LOCK: Cloud mode requires server-verified tutor role; study-only mode locks #tutor on public web (local teaching only)
  const canOpenTutor = auth && typeof auth.canAccessTutor === 'function'
    ? auth.canAccessTutor()
    : (!auth || !auth.isConfigured() || auth.isTutor());
  if (!canOpenTutor) {
    const loggedIn = Boolean(auth && auth.isLoggedIn());
    const prof = auth && auth.getProfile ? auth.getProfile() : null;
    const isPausedAuth = Boolean(auth && auth.isStudyOnlyMode && auth.isStudyOnlyMode());
    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <span class="tag tag-curriculum">🔒 KHU VỰC ĐƯỢC BẢO VỆ</span>
          <h1>Góc gia sư</h1>
          <p class="page-lead">Khu vực này chỉ mở cho tài khoản được cấp quyền <strong>Gia sư</strong> nhằm bảo vệ đáp án, công cụ soạn đề và bảo mật tiến độ học tập của từng học sinh.</p>
        </div>
      </section>
      <section class="page-section">
        <div class="container">
          <div class="card tutor-lock-card text-center" style="max-width:560px;margin:0 auto;padding:2.25rem 1.75rem;">
            <div style="font-size:2.6rem;margin-bottom:0.5rem;">🔒</div>
            <h2 class="serif" style="margin:0 0 0.45rem;">
              ${isPausedAuth
                ? 'Khu vực này chỉ dành riêng cho Gia sư'
                : (loggedIn ? 'Tài khoản học sinh không có quyền truy cập mục này' : 'Vui lòng đăng nhập tài khoản Gia sư')}
            </h2>
            <p class="small-muted" style="margin:0 0 1.25rem;">
              ${isPausedAuth
                ? 'Hệ thống đang mở chế độ tự ôn bài cho học viên. Em hãy vào Học theo giáo trình, Vui học hoặc Ôn tập &amp; kiểm tra để tiếp tục ôn bài nhé!'
                : (loggedIn
                  ? `Bạn đang đăng nhập với tài khoản học sinh <strong>${prof.full_name}</strong> (${prof.email}). Hãy tiếp tục tự học trong Giáo trình HSK 1, Vui học hoặc Ôn tập &amp; kiểm tra nhé!`
                  : 'Nếu bạn là gia sư giảng dạy, hãy đăng nhập bằng tài khoản Gia sư đã được cấp quyền trên hệ thống.')}
            </p>
            <div class="flex flex-wrap gap-sm" style="justify-content:center;">
              ${(loggedIn || isPausedAuth)
                ? `<a href="#curriculum" class="btn btn-primary btn-sm">Quay lại Học theo giáo trình</a>
                   ${isPausedAuth ? '<a href="#home" class="btn btn-outline btn-sm">Về Trang chủ</a>' : '<button type="button" class="btn btn-outline btn-sm" id="tutor-switch-account">Chuyển tài khoản</button>'}`
                : `<button type="button" class="btn btn-primary" id="tutor-login-open">🔑 Đăng nhập tài khoản Gia sư</button>
                   <a href="#home" class="btn btn-outline">Về Trang chủ</a>`}
            </div>
            ${isPausedAuth ? `
              <div style="margin-top:1.5rem;padding-top:1.15rem;border-top:1px dashed var(--border);">
                <p class="small-muted" style="margin:0 0 0.65rem;font-size:0.86rem;">
                  👩‍🏫 <strong>Bạn là Gia sư đang dạy trên iPad / thiết bị khác?</strong><br>
                  Nhập mã PIN gia sư để mở khóa khu vực này trên máy hiện tại:
                </p>
                <form id="tutor-pin-form" class="flex flex-wrap gap-xs" style="justify-content:center;align-items:center;">
                  <input type="password" inputmode="numeric" autocomplete="off" class="input" id="tutor-pin-input" placeholder="Nhập mã PIN..." style="max-width:170px;text-align:center;" required>
                  <button type="submit" class="btn btn-secondary btn-sm">🔓 Mở Góc gia sư</button>
                </form>
                <div class="feedback-banner err mt-sm" id="tutor-pin-err" hidden style="margin-bottom:0;"></div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;
    const loginBtn = mount.querySelector('#tutor-login-open');
    if (loginBtn && auth) loginBtn.addEventListener('click', () => auth.openAuthModal('login'));
    const switchBtn = mount.querySelector('#tutor-switch-account');
    if (switchBtn && auth) switchBtn.addEventListener('click', () => auth.openAuthModal('login'));
    const pinForm = mount.querySelector('#tutor-pin-form');
    if (pinForm && auth && typeof auth.unlockTutorWithPin === 'function') {
      pinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = mount.querySelector('#tutor-pin-input');
        const errEl = mount.querySelector('#tutor-pin-err');
        const ok = auth.unlockTutorWithPin(inp ? inp.value : '');
        if (ok) {
          if (window.TCN.sfx) window.TCN.sfx.play('win');
          if (window.TCN.toast) window.TCN.toast('🔓 Đã mở khóa Góc gia sư trên thiết bị này!');
          if (window.TCN.refreshView) window.TCN.refreshView();
        } else {
          if (errEl) {
            errEl.textContent = 'Mã PIN chưa đúng. Bạn kiểm tra lại nhé!';
            errEl.hidden = false;
          }
          if (inp) inp.focus();
        }
      });
    }
    return;
  }

  let activeTab = (params && params[0]) || 'assignments';
  const validTabs = ['assignments', 'students', 'slides', 'warmup', 'quick-ask', 'random', 'mini-test', 'speed-paper'];
  if (!validTabs.includes(activeTab)) activeTab = 'assignments';

  // Shared Tutor Scope State: strictly restricts all generated questions to learned lessons
  let selectedLessons = [1, 2, 3];
  if (query && query.assignLesson) {
    const al = Number(query.assignLesson);
    if (al >= 1 && al <= 15) {
      selectedLessons = [al];
      activeTab = 'assignments';
    }
  }
  let selectedCats = ['vocab', 'pinyin', 'grammar', 'radical', 'structure', 'listening'];
  let questionCount = 8;
  let quickFormat = 'oral'; // 'oral' | 'choice'

  function getSortedSelected() {
    return Array.from(new Set(selectedLessons)).sort((a, b) => a - b);
  }

  function renderLessonSelectorHTML(prefix) {
    const sorted = getSortedSelected();
    return `
      <div class="card card-sand mb-md">
        <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
          <div>
            <strong>Phạm vi bài học sinh ĐÃ HỌC (Bắt buộc giới hạn)</strong>
            <span class="small-muted" style="display:block;">Chỉ lấy câu hỏi trong các bài đã chọn.</span>
          </div>
          <div class="flex flex-wrap gap-sm items-center">
            <label class="small-muted">Chọn nhanh từ Bài 1 đến:</label>
            <select class="select" id="${prefix}-upto" style="padding:0.35rem 0.65rem;font-size:0.85rem;">
              <option value="">-- Chọn mốc --</option>
              ${reg.allLessons.map(l => `<option value="${l.id}">Bài 1 → Bài ${l.id}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="flex flex-wrap gap-sm">
          ${reg.allLessons.map(l => {
            const on = sorted.includes(l.id);
            return `
              <label class="btn btn-xs ${on ? 'btn-secondary' : 'btn-outline'}" style="cursor:pointer;">
                <input type="checkbox" class="tutor-lesson-cb" value="${l.id}" ${on ? 'checked' : ''} style="margin-right:4px;">
                Bài ${l.id}
              </label>
            `;
          }).join('')}
        </div>
        <p class="small-muted mt-sm" style="margin-bottom:0;">
          Đang chọn: <strong>${sorted.length ? sorted.map(n => 'Bài ' + n).join(', ') : 'Chưa chọn bài nào'}</strong>
          (${reg.getVocabByLessons(sorted).length} từ vựng trong phạm vi).
        </p>
      </div>
    `;
  }

  function bindLessonSelector(panel, prefix, onChange) {
    panel.querySelectorAll('.tutor-lesson-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const val = Number(cb.value);
        if (cb.checked) {
          if (!selectedLessons.includes(val)) selectedLessons.push(val);
        } else {
          selectedLessons = selectedLessons.filter(x => x !== val);
        }
        onChange();
      });
    });

    const upto = panel.querySelector(`#${prefix}-upto`);
    if (upto) {
      upto.addEventListener('change', () => {
        const n = Number(upto.value);
        if (n >= 1) {
          selectedLessons = Array.from({ length: n }, (_, i) => i + 1);
          onChange();
        }
      });
    }
  }

  function renderShell() {
    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap items-center justify-between gap-sm">
            <div>
              <div class="flex flex-wrap gap-sm items-center">
                <span class="tag tag-curriculum">CÔNG CỤ GIẢNG DẠY · GÓC GIA SƯ</span>
                <span class="tag tag-pos">Kiểm soát nghiêm ngặt phạm vi bài đã học</span>
              </div>
              <h1>Góc gia sư</h1>
              <p class="page-lead">Tạo đề 5 kỹ năng (PDF / giao bài), chấm điểm, theo dõi tiến độ và dạy trực tiếp.</p>
            </div>
            <div class="flex flex-wrap gap-sm">
              <a href="#explore/expansion" class="btn btn-outline btn-sm no-print">🌟 Mở rộng 30p cuối buổi</a>
              <a href="#shop/preview" class="btn btn-outline btn-sm no-print">👁️ Xem thử Góc Tiệm Nhỏ (học sinh)</a>
            </div>
          </div>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="tabs-bar no-print">
            <button type="button" class="tab-btn ${activeTab === 'assignments' ? 'active' : ''}" data-ttab="assignments">📋 Giao đề &amp; Chấm bài</button>
            <button type="button" class="tab-btn ${activeTab === 'students' ? 'active' : ''}" data-ttab="students">📊 Theo dõi học sinh</button>
            <button type="button" class="tab-btn ${activeTab === 'slides' ? 'active' : ''}" data-ttab="slides">🎞️ Bài giảng Slide</button>
            <button type="button" class="tab-btn ${activeTab === 'warmup' ? 'active' : ''}" data-ttab="warmup">☀️ Khởi động</button>
            <button type="button" class="tab-btn ${activeTab === 'quick-ask' ? 'active' : ''}" data-ttab="quick-ask">⚡ Hỏi nhanh</button>
            <button type="button" class="tab-btn ${activeTab === 'random' ? 'active' : ''}" data-ttab="random">🎲 Câu ngẫu nhiên</button>
            <button type="button" class="tab-btn ${activeTab === 'mini-test' ? 'active' : ''}" data-ttab="mini-test">📝 Đề trắc nghiệm nhanh</button>
            <button type="button" class="tab-btn ${activeTab === 'speed-paper' ? 'active' : ''}" data-ttab="speed-paper">⏱ Viết ra giấy</button>
          </div>
          ${auth && !auth.isConfigured() ? `
            <div class="card card-sand mb-md no-print flex flex-wrap items-center justify-between gap-sm" style="padding:0.75rem 1rem;font-size:0.86rem;">
              <span>${auth.isStudyOnlyMode && auth.isStudyOnlyMode()
                ? (auth.isPinUnlocked && auth.isPinUnlocked()
                  ? '🔓 <strong>Đã mở khóa Gia sư bằng mã PIN:</strong> Thiết bị này đang mở Góc gia sư &amp; Slide 1-1 để dạy học; học sinh trên máy khác vẫn bị khóa 🔒.'
                  : '🔓 <strong>Chế độ giảng dạy nội bộ (Local):</strong> Góc gia sư &amp; Slide 1-1 đang mở trên máy của bạn để dạy học; trên web công khai mục này vẫn tự động khóa 🔒 đối với học sinh.')
                : '🔓 <strong>Chế độ cục bộ:</strong> Sau khi kết nối Supabase (<code>HUONG_DAN_SUPABASE.md</code>), Góc gia sư sẽ <strong>tự động khóa 🔒</strong> đối với học sinh và bật bảng theo dõi tiến độ trực tuyến.'}</span>
              <div class="flex flex-wrap gap-xs">
                ${auth.isPinUnlocked && auth.isPinUnlocked() ? '<button type="button" class="btn btn-soft btn-xs" id="tutor-pin-lock-btn">🔒 Khóa lại</button>' : ''}
                <button type="button" class="btn btn-outline btn-xs" id="tutor-setup-guide-btn">${auth.isStudyOnlyMode && auth.isStudyOnlyMode() ? 'Xem thông tin chế độ' : 'Xem hướng dẫn bật máy chủ'}</button>
              </div>
            </div>
          ` : ''}
          <div id="tutor-panel"></div>
        </div>
      </section>
    `;

    const guideBtn = mount.querySelector('#tutor-setup-guide-btn');
    if (guideBtn) guideBtn.addEventListener('click', () => auth.openAuthModal('login'));
    const pinLockBtn = mount.querySelector('#tutor-pin-lock-btn');
    if (pinLockBtn && auth && typeof auth.lockTutorPin === 'function') {
      pinLockBtn.addEventListener('click', () => {
        auth.lockTutorPin();
        if (window.TCN.toast) window.TCN.toast('🔒 Đã khóa lại Góc gia sư trên thiết bị này.');
        if (window.TCN.refreshView) window.TCN.refreshView();
      });
    }

    mount.querySelectorAll('[data-ttab]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.TCN.speedTest) window.TCN.speedTest.cleanup();
        activeTab = btn.getAttribute('data-ttab');
        window.history.replaceState(null, '', `#tutor/${activeTab}`);
        renderShell();
      });
    });

    const panel = mount.querySelector('#tutor-panel');
    if (activeTab === 'warmup') renderWarmup(panel);
    else if (activeTab === 'quick-ask') renderQuickAsk(panel);
    else if (activeTab === 'random') renderRandomQ(panel);
    else if (activeTab === 'mini-test') renderMiniTest(panel);
    else if (activeTab === 'speed-paper') {
      const sorted = getSortedSelected();
      window.TCN.speedTest.mount(panel, {
        scopeType: sorted.length ? 'multi' : 'all',
        lessons: sorted.length ? sorted : [1, 2, 3]
      });
    } else if (activeTab === 'students') {
      renderStudentsTracker(panel);
    } else if (activeTab === 'slides') {
      if (window.TCN.tutorSlides) {
        window.TCN.tutorSlides.mount(panel, {
          lessonId: 1,
          onAssignLesson: (lid) => {
            selectedLessons = [lid];
            activeTab = 'assignments';
            window.history.replaceState(null, '', '#tutor/assignments');
            renderShell();
          }
        });
      }
    } else if (activeTab === 'assignments') {
      renderAssignmentsTab(panel);
    }
  }

  /* === F. THEO DÕI TIẾN ĐỘ HỌC SINH (SUPABASE TUTOR DASHBOARD) === */
  async function renderStudentsTracker(panel) {
    if (!auth || !auth.isConfigured()) {
      panel.innerHTML = `
        <div class="card card-sand">
          <span class="tag tag-foundation">CHƯA KẾT NỐI MÁY CHỦ</span>
          <h2 class="serif" style="margin:0.45rem 0 0.35rem;">📊 Bảng theo dõi tiến độ học sinh trực tuyến</h2>
          <p class="small-muted">
            Khi bạn dán khóa Supabase vào <code>js/supabase-config.js</code> và chạy <code>supabase/schema.sql</code>, mục này sẽ tự động hiển thị danh sách toàn bộ học sinh của bạn kèm:
          </p>
          <ul style="padding-left:1.25rem;font-size:0.92rem;display:grid;gap:0.35rem;">
            <li>Tiến độ hoàn thành 15 bài HSK 1 (3.0) của từng học sinh theo thời gian thực.</li>
            <li>Danh sách <strong>Sổ từ hay sai</strong> của riêng học sinh đó để bạn biết cần kèm lại từ nào.</li>
            <li>Lịch sử tất cả bài kiểm tra và Speed Test học sinh đã nộp tại nhà (kèm ngày giờ &amp; điểm số).</li>
            <li>Bảo mật tuyệt đối bằng <strong>PostgreSQL Row Level Security</strong>: học sinh chỉ thấy bài của mình, chỉ tài khoản Gia sư mới mở được bảng này.</li>
          </ul>
          <button type="button" class="btn btn-primary btn-sm mt-sm" id="st-open-setup">Xem 3 bước kích hoạt (~5 phút)</button>
        </div>
      `;
      panel.querySelector('#st-open-setup').addEventListener('click', () => auth.openAuthModal('login'));
      return;
    }

    panel.innerHTML = `<div class="card text-center"><p class="small-muted">Đang tải dữ liệu học sinh từ máy chủ Supabase...</p></div>`;
    const res = await auth.fetchAllStudentsForTutor();
    if (res.error) {
      panel.innerHTML = `<div class="feedback-banner err">Không thể tải dữ liệu học sinh: ${res.error}</div>`;
      return;
    }

    const students = res.students || [];
    let searchStudent = '';

    function drawList() {
      const q = reg.stripTone(searchStudent.trim());
      const filtered = students.filter(s => !q || reg.stripTone(`${s.profile.full_name} ${s.profile.email}`).includes(q));
      const totalTests = students.reduce((sum, s) => sum + s.tests.length, 0);

      panel.innerHTML = `
        <div class="grid-3 mb-md">
          <div class="card card-sand">
            <strong style="font-size:1.6rem;font-family:var(--font-serif);">${students.length}</strong>
            <div class="small-muted">Học sinh đã tạo tài khoản</div>
          </div>
          <div class="card card-sand">
            <strong style="font-size:1.6rem;font-family:var(--font-serif);">${totalTests}</strong>
            <div class="small-muted">Tổng lượt kiểm tra đã nộp</div>
          </div>
          <div class="card card-sage flex items-center justify-between">
            <div>
              <strong style="display:block;">Bảo mật RLS đang bật</strong>
              <span class="small-muted">Chỉ tài khoản Gia sư xem được</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="st-refresh-btn">↻ Tải lại</button>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" class="input input-grow" id="st-search-student" placeholder="Tìm học sinh theo tên hoặc email..." value="${searchStudent}">
          <span class="small-muted">Hiển thị ${filtered.length}/${students.length} học sinh</span>
        </div>

        ${!filtered.length ? `<div class="empty-state">Chưa có tài khoản học sinh nào${searchStudent ? ' khớp từ khóa' : ''}. Hãy gửi link web cho học sinh đăng ký tài khoản để bắt đầu theo dõi nhé!</div>` : `
          <div style="display:grid;gap:1rem;">
            ${filtered.map(s => {
              const prog = s.progress || {};
              const doneLessons = Array.isArray(prog.completed_lessons) ? prog.completed_lessons.slice().sort((a, b) => a - b) : [];
              const mistakes = Array.isArray(prog.mistakes) ? prog.mistakes : [];
              const pct = Math.round((doneLessons.length / 15) * 100);
              const latestTest = s.tests[0] || null;
              const updatedStr = prog.updated_at ? new Date(prog.updated_at).toLocaleString('vi-VN') : 'Chưa hoạt động';
              const scopeArr = doneLessons.length ? doneLessons : [1];
              const sShop = (prog.prefs && prog.prefs._shop) ? prog.prefs._shop : null;
              const cfg = window.TCN.data && window.TCN.data.shopConfig;
              const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
              const sChar = (sShop && cfg) ? (cfg.characters.find(c => c.id === sShop.characterId) || cfg.characters[0]) : null;
              const sPet = (sShop && sShop.petId && cfg) ? cfg.pets.find(p => p.id === sShop.petId) : null;
              const sPassed = (sShop && Array.isArray(sShop.passedLessons)) ? sShop.passedLessons : [];
              const sAcc = (sShop && sShop.ordersServed > 0) ? Math.round(((sShop.ordersCorrect || 0) / sShop.ordersServed) * 100) : 0;
              const sOwned = (sShop && sShop.ownedSquishies) ? Object.keys(sShop.ownedSquishies).filter(k => sShop.ownedSquishies[k] > 0) : [];
              const sTotalSquishies = (bbCfg && Array.isArray(bbCfg.series)) ? bbCfg.series.reduce((sum, sr) => sum + (sr.squishies || []).length, 0) : 30;
              const sDisplayIds = (sShop && Array.isArray(sShop.displaySquishies)) ? sShop.displaySquishies : [];
              const sDisplayBadges = sDisplayIds.map(id => {
                const found = (bbCfg && typeof bbCfg.findSquishyById === 'function') ? bbCfg.findSquishyById(id) : null;
                const sq = found ? (found.squishy || found) : null;
                return sq ? `<span class="tag tag-pos" style="font-size:0.72rem;">${sq.emoji || '🧸'} ${sq.name}</span>` : '';
              }).filter(Boolean).join(' ');
              const sBbStats = (sShop && sShop.blindBoxStats) ? sShop.blindBoxStats : { opened: 0, predictedRight: 0 };
              const sActDates = (sShop && Array.isArray(sShop.activityDates)) ? sShop.activityDates : [];
              const sStreak = (sShop && Number(sShop.streakCount)) || 0;
              const sBestStreak = (sShop && Number(sShop.longestStreak)) || sStreak;

              return `
                <div class="card">
                  <div class="flex flex-wrap items-start justify-between gap-md mb-sm">
                    <div>
                      <h3 class="serif" style="margin:0 0 0.15rem;">👤 ${s.profile.full_name}</h3>
                      <div class="small-muted">${s.profile.email} · Cập nhật gần nhất: ${updatedStr}</div>
                    </div>
                    <div class="flex flex-wrap gap-sm">
                      <button type="button" class="btn btn-outline btn-xs" data-copy-assign="${scopeArr.join(',')}" data-sname="${s.profile.full_name.replace(/"/g, '&quot;')}">📋 Copy link giao đề</button>
                      <button type="button" class="btn btn-primary btn-xs" data-load-scope="${scopeArr.join(',')}">⏱ Nạp vào Speed Test</button>
                    </div>
                  </div>

                  <div class="mb-sm">
                    <div class="flex flex-wrap gap-sm mb-sm" style="font-size:0.82rem;">
                      <span class="tag tag-pos">🔥 Chuỗi học liên tiếp: <strong>${sStreak} ngày</strong></span>
                      <span class="tag tag-curriculum">📅 Tổng ngày hoạt động: <strong>${sActDates.length} ngày</strong></span>
                      <span class="tag tag-foundation">🏆 Kỷ lục chuỗi: <strong>${sBestStreak} ngày</strong></span>
                    </div>
                    <div class="flex justify-between small-muted mb-sm">
                      <span>Tiến độ đọc bài: <strong>${doneLessons.length}/15 bài (${pct}%)</strong> · Ấn triện thi đạt ≥70%: <strong>${sPassed.length}/15</strong></span>
                      <span>${doneLessons.length ? doneLessons.map(n => 'Bài ' + n).join(', ') : 'Chưa đánh dấu bài nào'}</span>
                    </div>
                    <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
                  </div>

                  <!-- Góc Tiệm Nhỏ Overview & Tutor Gift Box -->
                  <div class="card card-sage mt-sm mb-sm" style="padding:0.85rem;">
                    <div class="flex flex-wrap items-center justify-between gap-sm">
                      <div>
                        <strong style="font-size:0.88rem;">🏮 Góc Tiệm Nhỏ: ${sShop ? sShop.name : 'Chưa mở tiệm'}</strong>
                        <div class="small-muted" style="font-size:0.8rem;margin-top:0.2rem;">
                          ${sShop
                            ? `Cấp <strong>${sShop.shopLevel || 1}/5</strong> · 🪙 <strong>${sShop.coins || 0} Xu Mực</strong> · Phục vụ <strong>${sShop.ordersServed || 0}</strong> đơn (${sAcc}% đúng) · Tự viết tay <strong>${sShop.calligraphyDone || 0}</strong> chữ · NV: <strong>${sChar ? sChar.name : 'Cơ bản'}</strong>${sPet ? ` · Thú cưng: <strong>${sPet.name}</strong>` : ''}`
                            : 'Học sinh chưa vào Góc Tiệm Nhỏ lần nào.'}
                        </div>
                        ${sShop ? `
                          <div class="small-muted" style="font-size:0.79rem;margin-top:0.25rem;">
                            🎁 Túi mù Blind Box: <strong>${sOwned.length}/${sTotalSquishies} mẫu</strong> (đã mở <strong>${sBbStats.opened || 0}</strong> hộp, đoán trúng <strong>${sBbStats.predictedRight || 0}</strong> lần)
                            ${sShop.blindBoxPending ? ` · <span style="color:var(--terracotta-dark);font-weight:700;">⏳ Có 1 hộp mù đang chờ hoàn thành bài test để mở</span>` : ''}
                          </div>
                          ${sDisplayBadges ? `<div class="flex flex-wrap items-center gap-xs mt-xs" style="font-size:0.78rem;"><span class="small-muted">🪟 Tủ kính trưng bày:</span> ${sDisplayBadges}</div>` : ''}
                        ` : ''}
                      </div>
                      <button type="button" class="btn btn-primary btn-xs" data-toggle-gift="${s.profile.id}">🎁 Tặng Xu Mực + lời khen</button>
                    </div>
                    <div class="ts-tutor-gift-form mt-sm" id="gift-form-${s.profile.id}" hidden>
                      <div class="flex flex-wrap gap-sm items-center">
                        <select class="select" data-gift-coins="${s.profile.id}" style="font-size:0.82rem;padding:0.35rem 0.6rem;">
                          <option value="20">+20 🪙 Xu Mực</option>
                          <option value="30">+30 🪙 Xu Mực</option>
                          <option value="50" selected>+50 🪙 Xu Mực</option>
                          <option value="100">+100 🪙 Xu Mực</option>
                        </select>
                        <input type="text" class="input input-grow" data-gift-msg="${s.profile.id}" placeholder="Lời khen gửi học sinh (vd: Hôm nay phát âm rất chuẩn!)..." value="Gia sư khen bạn học bài hôm nay rất chăm chỉ!" style="font-size:0.82rem;padding:0.35rem 0.65rem;">
                        <button type="button" class="btn btn-primary btn-xs" data-send-gift="${s.profile.id}" data-sname="${s.profile.full_name.replace(/"/g, '&quot;')}">Gửi quà ngay</button>
                      </div>
                    </div>
                  </div>

                  <details class="mt-sm">
                    <summary class="small-muted" style="cursor:pointer;font-weight:700;">📂 Xem chi tiết Góc Tiệm Nhỏ, Từ hay sai (${mistakes.length}) &amp; Bài kiểm tra (${s.tests.length})</summary>
                    <div class="grid-2 mt-sm" style="gap:0.85rem;">
                      <div class="card card-sand" style="padding:0.85rem;">
                        <strong style="font-size:0.86rem;">📌 Sổ từ hay sai (${mistakes.length} từ)</strong>
                        ${mistakes.length ? `
                          <div class="flex flex-wrap gap-sm mt-sm">
                            ${mistakes.slice(0, 12).map(m => {
                              const v = reg.vocabById[m.vocabId];
                              return v ? `<button type="button" class="btn btn-soft btn-xs zh" data-open-vocab="${v.id}" title="Sai ${m.count || 1} lần">${v.zh} (${m.count || 1})</button>` : '';
                            }).join('')}
                          </div>
                        ` : '<p class="small-muted mt-sm" style="margin-bottom:0;">Chưa có từ sai nào.</p>'}
                      </div>

                      <div class="card card-sand" style="padding:0.85rem;">
                        <strong style="font-size:0.86rem;">📝 Bài kiểm tra gần nhất (${s.tests.length} lượt)</strong>
                        ${s.tests.length ? `
                          <ul style="margin:0.4rem 0 0;padding-left:1.1rem;font-size:0.84rem;display:grid;gap:0.25rem;">
                            ${s.tests.slice(0, 4).map(t => `
                              <li><strong>${t.title}</strong>: ${t.score}/${t.total} (${t.percent}%) <span class="small-muted">— ${new Date(t.created_at).toLocaleDateString('vi-VN')}</span></li>
                            `).join('')}
                          </ul>
                        ` : '<p class="small-muted mt-sm" style="margin-bottom:0;">Chưa nộp bài kiểm tra nào.</p>'}
                      </div>
                    </div>
                  </details>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;

      const refBtn = panel.querySelector('#st-refresh-btn');
      if (refBtn) refBtn.addEventListener('click', () => renderStudentsTracker(panel));

      const sInp = panel.querySelector('#st-search-student');
      if (sInp) {
        sInp.addEventListener('input', e => {
          searchStudent = e.target.value;
          drawList();
          const next = panel.querySelector('#st-search-student');
          if (next) { next.focus(); next.setSelectionRange(searchStudent.length, searchStudent.length); }
        });
      }

      panel.querySelectorAll('[data-copy-assign]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ls = btn.getAttribute('data-copy-assign');
          const name = btn.getAttribute('data-sname');
          window.TCN.shareLink.copyHash(`#tests/custom?lessons=${ls}&count=10&mode=exam`, `Đã sao chép link đề ôn tập cho ${name}!`);
        });
      });

      panel.querySelectorAll('[data-load-scope]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedLessons = btn.getAttribute('data-load-scope').split(',').map(Number);
          activeTab = 'speed-paper';
          renderShell();
        });
      });

      panel.querySelectorAll('[data-toggle-gift]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sid = btn.getAttribute('data-toggle-gift');
          const box = panel.querySelector(`#gift-form-${sid}`);
          if (box) box.hidden = !box.hidden;
        });
      });

      panel.querySelectorAll('[data-send-gift]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const sid = btn.getAttribute('data-send-gift');
          const sname = btn.getAttribute('data-sname') || 'học sinh';
          const coinsEl = panel.querySelector(`[data-gift-coins="${sid}"]`);
          const msgEl = panel.querySelector(`[data-gift-msg="${sid}"]`);
          const coins = coinsEl ? Number(coinsEl.value) : 50;
          const message = msgEl ? msgEl.value.trim() : '';
          btn.disabled = true;
          btn.textContent = 'Đang gửi...';
          const r = await auth.sendTutorGift({ studentId: sid, coins, message });
          btn.disabled = false;
          btn.textContent = 'Gửi quà ngay';
          if (r.error) {
            window.TCN.toast(`Không gửi được quà (${r.error}). Vui lòng thử lại sau.`);
          } else {
            window.TCN.toast(`🎁 Đã gửi tặng +${coins} 🪙 Xu Mực kèm lời khen cho ${sname}!`);
            const box = panel.querySelector(`#gift-form-${sid}`);
            if (box) box.hidden = true;
          }
        });
      });
    }

    drawList();
  }

  /* === A. KHỞI ĐỘNG ĐẦU BUỔI === */
  function renderWarmup(panel) {
    let cards = [];
    let idx = 0;
    let revealed = false;

    function buildWarmupCards() {
      const sorted = getSortedSelected();
      if (!sorted.length) { cards = []; return; }
      const vocab = reg.shuffle(reg.getVocabByLessons(sorted).filter(v => !v.zh.includes('～'))).slice(0, 6);
      cards = vocab.map(v => ({
        lessonId: v.lessonId,
        promptType: Math.random() > 0.4 ? 'Đọc to & nêu nghĩa tiếng Việt' : 'Nghe âm & viết/nhớ chữ Hán',
        zh: v.zh,
        py: v.py,
        vn: v.vn,
        ex: v.ex
      }));
      idx = 0;
      revealed = false;
    }

    function draw() {
      panel.innerHTML = `
        ${renderLessonSelectorHTML('wu')}
        <div class="card">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
            <div>
              <h2 class="serif" style="margin:0;">☀️ Khởi động đầu buổi (3–5 phút)</h2>
              <p class="small-muted">Trình chiếu nhanh 6 thẻ ôn tập từ vựng cũ cho học sinh phản xạ đầu giờ học.</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="wu-generate">↻ Tạo bộ khởi động mới</button>
          </div>
          <div id="wu-stage"></div>
        </div>
      `;

      bindLessonSelector(panel, 'wu', () => { buildWarmupCards(); draw(); });
      panel.querySelector('#wu-generate').addEventListener('click', () => { buildWarmupCards(); draw(); });

      const stage = panel.querySelector('#wu-stage');
      if (!getSortedSelected().length) {
        stage.innerHTML = `<div class="empty-state">Hãy tích chọn ít nhất 1 bài học sinh đã học ở khung phía trên.</div>`;
        return;
      }
      if (!cards.length) buildWarmupCards();
      const cur = cards[idx];
      if (!cur) return;

      stage.innerHTML = `
        <div class="quiz-box text-center">
          <div class="flex justify-between items-center mb-md">
            <span class="tag tag-curriculum">Bài ${cur.lessonId}</span>
            <span class="tag tag-pos">Thẻ ${idx + 1} / ${cards.length}</span>
            <span class="tag tag-foundation">${cur.promptType}</span>
          </div>
          <div class="zh" style="font-size:3.5rem;font-weight:600;margin:0.75rem 0;">${cur.zh}</div>
          <div class="mb-md">${window.TCN.audio.renderButton(cur.zh, 'Phát âm cho học sinh nghe')}</div>

          ${revealed ? `
            <div class="card card-sage mt-sm">
              <div class="pinyin" style="font-size:1.3rem;">${cur.py}</div>
              <div style="font-size:1.15rem;font-weight:700;margin:0.25rem 0;">${cur.vn}</div>
              ${cur.ex ? `<div class="small-muted mt-sm">Ví dụ: <span class="zh">${cur.ex.zh}</span> (${cur.ex.vn})</div>` : ''}
            </div>
          ` : `<button type="button" class="btn btn-secondary" id="wu-reveal">👁 Hiện đáp án (Pinyin &amp; Nghĩa)</button>`}

          <div class="flex justify-between mt-lg">
            <button type="button" class="btn btn-outline btn-sm" id="wu-prev" ${idx === 0 ? 'disabled' : ''}>← Thẻ trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="wu-next" ${idx >= cards.length - 1 ? 'disabled' : ''}>Thẻ tiếp theo →</button>
          </div>
        </div>
      `;

      const rev = stage.querySelector('#wu-reveal');
      if (rev) rev.addEventListener('click', () => { revealed = true; draw(); });
      stage.querySelector('#wu-prev').addEventListener('click', () => { if (idx > 0) { idx--; revealed = false; draw(); } });
      stage.querySelector('#wu-next').addEventListener('click', () => { if (idx < cards.length - 1) { idx++; revealed = false; draw(); } });
    }

    buildWarmupCards();
    draw();
  }

  /* === B. HỎI NHANH KIẾN THỨC HỌC SINH ĐÃ HỌC === */
  function renderQuickAsk(panel) {
    const CATS = [
      { key: 'vocab', label: 'Từ vựng' },
      { key: 'pinyin', label: 'Pinyin' },
      { key: 'grammar', label: 'Ngữ pháp' },
      { key: 'radical', label: 'Bộ thủ' },
      { key: 'structure', label: 'Cấu tạo chữ' },
      { key: 'listening', label: 'Nghe hiểu' }
    ];

    let generatedQs = [];
    let oralIdx = 0;
    let oralReveal = false;

    function draw() {
      panel.innerHTML = `
        ${renderLessonSelectorHTML('qa')}
        <div class="card mb-md">
          <h2 class="serif" style="margin:0 0 0.85rem;">⚡ Cấu hình bộ câu hỏi nhanh</h2>
          <div class="grid-3">
            <div>
              <strong class="small-muted" style="display:block;margin-bottom:0.4rem;">1. Phạm vi kiến thức</strong>
              <div class="flex flex-wrap gap-sm">
                ${CATS.map(c => `
                  <label class="btn btn-xs ${selectedCats.includes(c.key) ? 'btn-sage' : 'btn-outline'}" style="cursor:pointer;">
                    <input type="checkbox" class="qa-cat-cb" value="${c.key}" ${selectedCats.includes(c.key) ? 'checked' : ''} style="margin-right:4px;">
                    ${c.label}
                  </label>
                `).join('')}
              </div>
            </div>
            <div>
              <strong class="small-muted" style="display:block;margin-bottom:0.4rem;">2. Dạng trình chiếu / kiểm tra</strong>
              <select class="select" id="qa-format" style="width:100%;">
                <option value="oral" ${quickFormat === 'oral' ? 'selected' : ''}>Hỏi miệng / Trình chiếu (Ẩn/Hiện đáp án)</option>
                <option value="choice" ${quickFormat === 'choice' ? 'selected' : ''}>Trắc nghiệm tương tác (Học sinh bấm chọn)</option>
              </select>
            </div>
            <div>
              <strong class="small-muted" style="display:block;margin-bottom:0.4rem;">3. Số lượng câu hỏi</strong>
              <select class="select" id="qa-count" style="width:100%;">
                ${[5, 8, 10, 15, 20].map(n => `<option value="${n}" ${questionCount === n ? 'selected' : ''}>${n} câu hỏi</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="mt-md flex flex-wrap gap-sm">
            <button type="button" class="btn btn-primary" id="qa-start-btn">Tạo bộ câu hỏi nhanh trong phạm vi đã học</button>
            <button type="button" class="btn btn-outline" id="qa-copy-link">📋 Copy link giao bài cho học sinh</button>
          </div>
        </div>
        <div id="qa-output"></div>
      `;

      bindLessonSelector(panel, 'qa', draw);
      panel.querySelectorAll('.qa-cat-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          const k = cb.value;
          if (cb.checked) { if (!selectedCats.includes(k)) selectedCats.push(k); }
          else selectedCats = selectedCats.filter(x => x !== k);
          draw();
        });
      });
      panel.querySelector('#qa-format').addEventListener('change', e => { quickFormat = e.target.value; });
      panel.querySelector('#qa-count').addEventListener('change', e => { questionCount = Number(e.target.value); });

      panel.querySelector('#qa-copy-link').addEventListener('click', () => {
        const sorted = getSortedSelected();
        if (!sorted.length) { window.TCN.toast('Hãy chọn ít nhất 1 bài học trước khi tạo link.'); return; }
        const hash = `#tests/custom?lessons=${sorted.join(',')}&count=${questionCount}&mode=practice&cats=${selectedCats.join(',')}`;
        window.TCN.shareLink.copyHash(hash, `Đã sao chép link bài luyện tập (${sorted.map(n => 'Bài ' + n).join(', ')})!`);
      });

      panel.querySelector('#qa-start-btn').addEventListener('click', () => {
        const sorted = getSortedSelected();
        if (!sorted.length) {
          window.TCN.toast('Vui lòng chọn ít nhất 1 bài học sinh đã học.');
          return;
        }
        if (!selectedCats.length) {
          window.TCN.toast('Vui lòng chọn ít nhất 1 nhóm kiến thức.');
          return;
        }
        generatedQs = reg.generateQuestions({
          lessonIds: sorted,
          categories: selectedCats,
          count: questionCount
        });
        oralIdx = 0;
        oralReveal = false;
        renderQAOutput();
      });

      if (generatedQs.length) renderQAOutput();
    }

    function renderQAOutput() {
      const out = panel.querySelector('#qa-output');
      if (!out || !generatedQs.length) return;
      const sorted = getSortedSelected();

      if (quickFormat === 'choice') {
        window.TCN.quizEngine.mountQuiz(out, {
          testId: 'tutor_quick_ask',
          title: `Hỏi nhanh (${sorted.map(n => 'Bài ' + n).join(', ')})`,
          subtitle: `Chỉ gồm kiến thức thuộc đúng phạm vi đã chọn (${generatedQs.length} câu).`,
          questions: generatedQs,
          initialMode: 'practice',
          allowModeSwitch: true
        });
        return;
      }

      // Oral / Presentation Mode for live tutoring
      const q = generatedQs[oralIdx];
      out.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <span class="tag tag-curriculum">Bài ${q.lessonId} · ${q.category}</span>
            <span class="tag tag-pos">Câu ${oralIdx + 1} / ${generatedQs.length}</span>
          </div>
          <p style="font-size:1.2rem;font-weight:600;margin:0.5rem 0 0.85rem;">${q.q}</p>
          ${q.speak ? `<div class="mb-md">${window.TCN.audio.renderButton(q.speak, 'Phát âm thanh')}</div>` : ''}
          <div class="grid-2 mb-md">
            ${q.opts.map((o, i) => `<div class="card card-sand" style="padding:0.7rem 0.9rem;"><strong>${['A','B','C','D'][i]}.</strong> <span class="zh">${o}</span></div>`).join('')}
          </div>
          ${oralReveal ? `
            <div class="feedback-banner ok">
              <strong>Đáp án đúng: ${['A','B','C','D'][q.ans]}. ${q.opts[q.ans]}</strong>
              <div style="margin-top:0.25rem;">${q.exp || ''}</div>
            </div>
          ` : `<button type="button" class="btn btn-secondary btn-sm" id="qa-oral-reveal">👁 Hiện đáp án &amp; giải thích</button>`}

          <div class="flex justify-between mt-lg">
            <button type="button" class="btn btn-outline btn-sm" id="qa-oral-prev" ${oralIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="qa-oral-next" ${oralIdx >= generatedQs.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
          </div>
        </div>
      `;
      const rev = out.querySelector('#qa-oral-reveal');
      if (rev) rev.addEventListener('click', () => { oralReveal = true; renderQAOutput(); });
      out.querySelector('#qa-oral-prev').addEventListener('click', () => { if (oralIdx > 0) { oralIdx--; oralReveal = false; renderQAOutput(); } });
      out.querySelector('#qa-oral-next').addEventListener('click', () => { if (oralIdx < generatedQs.length - 1) { oralIdx++; oralReveal = false; renderQAOutput(); } });
    }

    draw();
  }

  /* === C. TẠO CÂU HỎI NGẪU NHIÊN === */
  function renderRandomQ(panel) {
    let currentQ = null;
    let showAns = false;

    function pickOne() {
      const sorted = getSortedSelected();
      if (!sorted.length) { currentQ = null; return; }
      const arr = reg.generateQuestions({ lessonIds: sorted, categories: selectedCats, count: 1 });
      currentQ = arr[0] || null;
      showAns = false;
    }

    function draw() {
      panel.innerHTML = `
        ${renderLessonSelectorHTML('rq')}
        <div class="card">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
            <div>
              <h2 class="serif" style="margin:0;">🎲 Câu hỏi ngẫu nhiên tức thì</h2>
              <p class="small-muted">Bấm một chạm để rút ngẫu nhiên 1 câu hỏi bất kỳ trong phạm vi đã học.</p>
            </div>
            <button type="button" class="btn btn-primary" id="rq-roll">🎲 Rút câu hỏi ngẫu nhiên khác</button>
          </div>
          <div id="rq-box"></div>
        </div>
      `;

      bindLessonSelector(panel, 'rq', () => { pickOne(); draw(); });
      panel.querySelector('#rq-roll').addEventListener('click', () => { pickOne(); draw(); });

      const box = panel.querySelector('#rq-box');
      if (!currentQ) {
        box.innerHTML = `<div class="empty-state">Hãy chọn ít nhất 1 bài học rồi bấm nút “Rút câu hỏi ngẫu nhiên”.</div>`;
        return;
      }

      box.innerHTML = `
        <div class="quiz-box">
          <div class="flex gap-sm mb-sm">
            <span class="tag tag-curriculum">Bài ${currentQ.lessonId}</span>
            <span class="tag tag-foundation">${currentQ.category}</span>
          </div>
          <p style="font-size:1.2rem;font-weight:600;margin:0.5rem 0 0.85rem;">${currentQ.q}</p>
          ${currentQ.speak ? `<div class="mb-md">${window.TCN.audio.renderButton(currentQ.speak, 'Nghe âm thanh')}</div>` : ''}
          <div class="grid-2 mb-md">
            ${currentQ.opts.map((o, i) => `<div class="card card-sand" style="padding:0.75rem;"><strong>${['A','B','C','D'][i]}.</strong> <span class="zh">${o}</span></div>`).join('')}
          </div>
          ${showAns ? `
            <div class="feedback-banner ok">
              <strong>Đáp án: ${['A','B','C','D'][currentQ.ans]}. ${currentQ.opts[currentQ.ans]}</strong>
              <div style="margin-top:0.25rem;">${currentQ.exp}</div>
            </div>
          ` : `<button type="button" class="btn btn-secondary btn-sm" id="rq-show">👁 Hiện đáp án</button>`}
        </div>
      `;
      const showBtn = box.querySelector('#rq-show');
      if (showBtn) showBtn.addEventListener('click', () => { showAns = true; draw(); });
    }

    pickOne();
    draw();
  }

  /* === D. TẠO BÀI KIỂM TRA NGẮN === */
  function renderMiniTest(panel) {
    let miniQs = [];
    let viewMode = 'interactive'; // 'interactive' | 'sheet'
    let showKey = false;
    let miniCount = 10;

    function draw() {
      panel.innerHTML = `
        <div class="no-print">
          ${renderLessonSelectorHTML('mt')}
          <div class="card mb-md">
            <h2 class="serif" style="margin:0 0 0.75rem;">📝 Tạo bài kiểm tra ngắn cho học sinh</h2>
            <div class="flex flex-wrap items-center gap-md">
              <label class="flex items-center gap-sm">
                <span>Số câu:</span>
                <select class="select" id="mt-count">
                  ${[5, 10, 15, 20].map(n => `<option value="${n}" ${miniCount === n ? 'selected' : ''}>${n} câu</option>`).join('')}
                </select>
              </label>
              <label class="flex items-center gap-sm">
                <span>Hình thức:</span>
                <select class="select" id="mt-mode">
                  <option value="interactive" ${viewMode === 'interactive' ? 'selected' : ''}>Học sinh làm trực tiếp trên máy</option>
                  <option value="sheet" ${viewMode === 'sheet' ? 'selected' : ''}>Đề kiểm tra in giấy / gửi đề</option>
                </select>
              </label>
              <button type="button" class="btn btn-primary" id="mt-create">Tạo đề kiểm tra ngắn</button>
              <button type="button" class="btn btn-outline" id="mt-copy-link">📋 Copy link giao đề này</button>
            </div>
          </div>
        </div>
        <div id="mt-output"></div>
      `;

      bindLessonSelector(panel, 'mt', draw);
      panel.querySelector('#mt-count').addEventListener('change', e => { miniCount = Number(e.target.value); });
      panel.querySelector('#mt-mode').addEventListener('change', e => { viewMode = e.target.value; if (miniQs.length) renderOutput(); });
      panel.querySelector('#mt-copy-link').addEventListener('click', () => {
        const sorted = getSortedSelected();
        if (!sorted.length) { window.TCN.toast('Hãy chọn ít nhất 1 bài học trước khi tạo link.'); return; }
        const hash = `#tests/custom?lessons=${sorted.join(',')}&count=${miniCount}&mode=exam&cats=${selectedCats.join(',')}`;
        window.TCN.shareLink.copyHash(hash, `Đã sao chép link đề kiểm tra (${sorted.map(n => 'Bài ' + n).join(', ')}, ${miniCount} câu)!`);
      });

      panel.querySelector('#mt-create').addEventListener('click', () => {
        const sorted = getSortedSelected();
        if (!sorted.length) {
          window.TCN.toast('Hãy chọn ít nhất 1 bài học sinh đã học.');
          return;
        }
        miniQs = reg.generateQuestions({ lessonIds: sorted, categories: selectedCats, count: miniCount });
        showKey = false;
        renderOutput();
      });

      if (miniQs.length) renderOutput();
    }

    function renderOutput() {
      const out = panel.querySelector('#mt-output');
      const sorted = getSortedSelected();
      const scopeText = sorted.map(n => 'Bài ' + n).join(', ');

      if (viewMode === 'interactive') {
        window.TCN.quizEngine.mountQuiz(out, {
          testId: 'tutor_mini_test',
          title: `Bài kiểm tra ngắn (${scopeText})`,
          subtitle: `Đề gồm ${miniQs.length} câu hỏi do gia sư tạo — chế độ nộp bài chấm điểm cuối giờ.`,
          questions: miniQs,
          initialMode: 'exam',
          allowModeSwitch: true
        });
        return;
      }

      // Printable Sheet View
      out.innerHTML = `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md no-print" style="padding-bottom:0.75rem;border-bottom:1px solid var(--sand);">
            <strong>Bản xem trước đề kiểm tra (${miniQs.length} câu)</strong>
            <div class="flex gap-sm">
              <button type="button" class="btn btn-outline btn-sm" id="mt-toggle-key">${showKey ? 'Ẩn bảng đáp án' : 'Hiện bảng đáp án gia sư'}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="mt-print">🖨 In đề / Lưu PDF</button>
            </div>
          </div>

          <div class="text-center mb-md">
            <h2 class="serif" style="margin:0;">TIỆM CHỮ NHỎ — BÀI KIỂM TRA NGẮN HSK 1 (3.0)</h2>
            <p class="small-muted">Phạm vi: ${scopeText} · Tổng số: ${miniQs.length} câu · Họ tên học sinh: ________________________</p>
          </div>

          <ol style="display:grid;gap:0.9rem;padding-left:1.3rem;">
            ${miniQs.map(q => `
              <li>
                <div style="font-weight:600;margin-bottom:0.35rem;">${q.q} <span class="small-muted">(${q.category})</span></div>
                <div class="grid-2" style="gap:0.3rem 1rem;font-size:0.92rem;">
                  ${q.opts.map((o, i) => `<div><strong>${['A','B','C','D'][i]}.</strong> <span class="zh">${o}</span></div>`).join('')}
                </div>
              </li>
            `).join('')}
          </ol>

          ${showKey ? `
            <div class="card card-sage mt-lg">
              <h3 class="serif" style="margin:0 0 0.6rem;">Đáp án &amp; Giải thích dành cho gia sư</h3>
              <ol style="margin:0;padding-left:1.25rem;font-size:0.9rem;display:grid;gap:0.35rem;">
                ${miniQs.map(q => `<li><strong>${['A','B','C','D'][q.ans]}. ${q.opts[q.ans]}</strong> — ${q.exp}</li>`).join('')}
              </ol>
            </div>
          ` : ''}
        </div>
      `;

      out.querySelector('#mt-toggle-key').addEventListener('click', () => { showKey = !showKey; renderOutput(); });
      out.querySelector('#mt-print').addEventListener('click', () => window.print());
    }

    draw();
  }

  /* === G. GIAO BÀI KIỂM TRA ĐỊNH KỲ (ĐỀ 5 KỸ NĂNG + XEM TRƯỚC PDF + GIAO QUA CHUÔNG 🔔) === */
  async function renderAssignmentsTab(panel) {
    const eb = window.TCN.examBuilder;
    const skillsMeta = eb ? eb.SKILLS : [];
    let studentsList = [];
    if (auth && auth.isConfigured() && auth.isTutor()) {
      if (typeof auth.fetchStudentProfilesForTutor === 'function') {
        studentsList = await auth.fetchStudentProfilesForTutor();
      } else {
        const res = await auth.fetchAllStudentsForTutor();
        if (res && Array.isArray(res.students)) {
          studentsList = res.students.map(s => s.profile || s).filter(Boolean);
        }
      }
    }
    const diffsMeta = (eb && eb.DIFFICULTIES) || [
      { id: 'all', label: '🎲 Trộn đều (Dễ → Khó)', desc: 'Phân hóa ~30% Cơ bản · ~40% Trung bình · ~30% Nâng cao.' }
    ];
    let assignedList = auth && auth.fetchAssignmentsForTutor ? await auth.fetchAssignmentsForTutor() : [];
    let previewQs = null;
    let reviewTarget = null; // { assignmentId, submissionId, answersDraft, feedbackDraft }
    let draftTitle = `Kiểm tra định kỳ (Bài ${getSortedSelected().join(', ') || '1–3'})`;
    let draftTarget = '';
    let draftDiff = 'all';
    let draftShowPinyin = true;
    let draftShowMeaning = true;
    let draftTime = 15;
    let draftDueDate = '';
    let draftDueTime = '21:00';
    let draftDue = '';
    let draftSections = skillsMeta.map(sk => ({
      skillId: sk.id,
      enabled: sk.id !== 'speaking', // mặc định bật Nghe, Đọc, Viết, Dịch (gia sư có thể bật thêm Nói 1 click)
      count: sk.defaultCount,
      types: sk.types.map(t => t.id)
    }));

    function getTotalPlannedCount() {
      return draftSections.reduce((sum, s) => sum + (s.enabled ? (Number(s.count) || 0) : 0), 0);
    }

    function getTargetLabel() {
      if (!draftTarget) return 'Tất cả học sinh';
      const st = studentsList.find(x => x.id === draftTarget);
      return st ? `${st.full_name} (${st.email})` : '1 học sinh';
    }

    function draw() {
      const totalPlanned = getTotalPlannedCount();
      panel.innerHTML = `
        <div class="card mb-lg">
          <span class="tag tag-curriculum">📋 TẠO ĐỀ KIỂM TRA 5 KỸ NĂNG &amp; XUẤT PDF</span>
          <h2 class="serif" style="margin:0.4rem 0 0.25rem;">Giao bài kiểm tra (Nghe · Nói · Đọc · Viết · Dịch)</h2>
          <p class="small-muted mb-md">Chọn phạm vi bài học, bật các kỹ năng muốn kiểm tra, chọn dạng bài và số câu cho từng phần. Có thể xem trước bản PDF hoặc giao thẳng lên chuông 🔔 của học sinh.</p>

          ${renderLessonSelectorHTML('asg')}

          <div class="grid-3" style="gap:0.85rem;">
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.3rem;">Tên bài kiểm tra:</label>
              <input type="text" class="input" id="asg-title" value="${draftTitle.replace(/"/g, '&quot;')}" style="width:100%;">
            </div>
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.3rem;">Đối tượng học sinh:</label>
              <select class="select" id="asg-target" style="width:100%;">
                <option value="">Tất cả học sinh</option>
                ${studentsList.map(st => `<option value="${st.id}" ${draftTarget === st.id ? 'selected' : ''}>${st.full_name} (${st.email})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.3rem;">Hạn nộp (ngày &amp; giờ, tùy chọn):</label>
              <div class="flex gap-xs">
                <input type="date" class="input" id="asg-due-date" value="${draftDueDate}" style="flex:1;min-width:130px;cursor:pointer;">
                <input type="time" class="input" id="asg-due-time" value="${draftDueTime}" style="width:105px;cursor:pointer;">
              </div>
              <div class="flex flex-wrap gap-xs mt-xs">
                <button type="button" class="btn btn-xs btn-outline" data-due-quick="today">Hôm nay 21:00</button>
                <button type="button" class="btn btn-xs btn-outline" data-due-quick="tomorrow">Ngày mai 21:00</button>
                ${draftDueDate ? `<button type="button" class="btn btn-xs btn-soft" data-due-quick="clear">✕ Xóa hạn</button>` : ''}
              </div>
            </div>
          </div>

          <div class="grid-2 mt-sm" style="gap:0.85rem;">
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.3rem;">Mức độ đề:</label>
              <select class="select" id="asg-diff" style="width:100%;">
                ${diffsMeta.map(d => `<option value="${d.id}" ${draftDiff === d.id ? 'selected' : ''}>${d.label}</option>`).join('')}
              </select>
              <div class="small-muted" id="asg-diff-desc" style="font-size:0.78rem;margin-top:0.25rem;">
                ${(diffsMeta.find(d => d.id === draftDiff) || diffsMeta[0]).desc}
              </div>
            </div>
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.3rem;">Thời gian làm bài (phút, 0 = không giới hạn):</label>
              <input type="number" class="input" id="asg-time" min="0" max="120" value="${draftTime}" style="width:100%;">
              <div class="flex flex-wrap gap-md mt-xs" style="font-size:0.84rem;padding-top:0.25rem;">
                <label class="flex items-center gap-xs" style="cursor:pointer;">
                  <input type="checkbox" id="asg-show-pinyin" ${draftShowPinyin ? 'checked' : ''}> Hiện Pinyin gợi ý
                </label>
                <label class="flex items-center gap-xs" style="cursor:pointer;">
                  <input type="checkbox" id="asg-show-meaning" ${draftShowMeaning ? 'checked' : ''}> Hiện nghĩa tiếng Việt gợi ý
                </label>
              </div>
            </div>
          </div>

          <div class="mt-md" style="padding-top:0.85rem;border-top:1px solid var(--sand);">
            <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
              <strong style="color:var(--navy);">🧩 Cấu trúc 5 phần kỹ năng trong đề</strong>
              <span class="tag tag-curriculum" id="asg-total-badge">Tổng dự kiến: ${totalPlanned} câu</span>
            </div>
            <div class="tutor-skills-grid">
              ${skillsMeta.map(sk => {
                const sec = draftSections.find(x => x.skillId === sk.id) || { enabled: false, count: sk.defaultCount, types: [] };
                return `
                  <div class="tutor-skill-card ${sec.enabled ? 'is-enabled' : ''}">
                    <div class="flex flex-wrap justify-between items-center gap-sm">
                      <label class="flex items-center gap-xs" style="cursor:pointer;font-weight:700;color:var(--navy);">
                        <input type="checkbox" data-sec-toggle="${sk.id}" ${sec.enabled ? 'checked' : ''}>
                        <span>${sk.icon} Phần ${sk.roman}: ${sk.name} <span class="small-muted" style="font-weight:400;">(${sk.zhName})</span></span>
                      </label>
                      <div class="flex items-center gap-xs">
                        <span class="small-muted" style="font-size:0.8rem;">Số câu:</span>
                        <input type="number" class="input" data-sec-count="${sk.id}" min="1" max="20" value="${sec.count}" ${sec.enabled ? '' : 'disabled'} style="width:64px;padding:0.25rem 0.45rem;text-align:center;">
                      </div>
                    </div>
                    <p class="small-muted" style="margin:0.25rem 0 0.45rem;font-size:0.8rem;">${sk.desc}</p>
                    <div class="flex flex-wrap gap-sm" style="font-size:0.82rem;">
                      ${sk.types.map(tp => `
                        <label class="flex items-center gap-xs" style="cursor:pointer;">
                          <input type="checkbox" data-sec-type="${sk.id}" value="${tp.id}" ${sec.types.includes(tp.id) ? 'checked' : ''} ${sec.enabled ? '' : 'disabled'}>
                          <span>${tp.label}</span>
                        </label>
                      `).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-sm mt-md">
            <button type="button" class="btn btn-outline" id="asg-preview-btn">👁️ Tạo đề &amp; Xem trước</button>
            <button type="button" class="btn btn-secondary" id="asg-pdf-btn">📄 Xem trước bản PDF</button>
            <button type="button" class="btn btn-primary" id="asg-send-btn">🚀 Giao bài kiểm tra ngay</button>
          </div>

          ${previewQs ? `
            <div class="card card-sand mt-md">
              <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
                <strong>Xem trước đề (${previewQs.length} câu):</strong>
                <span class="small-muted">Có thể bấm "📄 Xem trước bản PDF" để in hoặc lưu PDF</span>
              </div>
              ${(() => {
                const groups = [];
                const map = {};
                previewQs.forEach(q => {
                  const gTitle = q.skillTitle || q.category || 'Câu hỏi';
                  if (!map[gTitle]) { map[gTitle] = []; groups.push({ title: gTitle, list: map[gTitle] }); }
                  map[gTitle].push(q);
                });
                let globalNo = 0;
                return groups.map(g => `
                  <div class="mt-sm" style="padding-top:0.45rem;border-top:1px dashed var(--border);">
                    <strong style="font-size:0.84rem;color:var(--navy);">${g.title} (${g.list.length} câu)</strong>
                    <ol start="${globalNo + 1}" style="margin:0.3rem 0 0;padding-left:1.25rem;font-size:0.85rem;">
                      ${g.list.map(q => { globalNo++; return `<li style="margin-bottom:0.25rem;">${q.q}</li>`; }).join('')}
                    </ol>
                  </div>
                `).join('');
              })()}
            </div>
          ` : ''}
        </div>

        <div class="card">
          <h3 class="serif" style="margin:0 0 0.65rem;">📬 Danh sách bài kiểm tra định kỳ đã giao (${assignedList.length})</h3>
          ${!assignedList.length ? `<div class="small-muted">Chưa có bài kiểm tra định kỳ nào được giao.</div>` : `
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              ${assignedList.map(a => {
                const subs = a.submissions || [];
                const dLabel = a.difficulty === 'easy' ? 'Dễ' : (a.difficulty === 'medium' ? 'Trung bình' : (a.difficulty === 'hard' ? 'Khó' : 'Trộn'));
                const targetObj = a.target_student_id ? studentsList.find(x => x.id === a.target_student_id) : null;
                const targetLabel = a.target_student_id ? (targetObj ? targetObj.full_name : '1 học sinh') : 'Tất cả học sinh';
                return `
                  <div class="card card-sand" style="padding:0.85rem 1rem;">
                    <div class="flex flex-wrap justify-between items-start gap-sm">
                      <div>
                        <strong>${a.title}</strong>
                        <div class="small-muted" style="font-size:0.8rem;">
                          Giao cho: <strong>${targetLabel}</strong> · Bài ${(a.lessons || []).join(', ')} · ${a.question_count} câu · Mức: ${dLabel} · ${a.time_limit_minutes > 0 ? `${a.time_limit_minutes} phút` : 'Không giới hạn'}${a.due_date ? ` · Hạn: ${String(a.due_date).replace(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}:\d{2}))?.*$/, (_, y, m, d, t) => `${d}/${m}/${y}${t ? ' ' + t : ''}`)}` : ''}
                        </div>
                        <div class="flex flex-wrap items-center gap-xs mt-xs" style="font-size:0.8rem;">
                          <span>Đã nộp: <strong>${subs.length}</strong> lượt</span>
                          ${subs.map(s => {
                            const st = studentsList.find(x => x.id === s.student_id);
                            const stName = st ? st.full_name : 'Học sinh';
                            const isPend = s.grading_status === 'pending_review';
                            return `<button type="button" class="btn btn-xs ${isPend ? 'btn-primary' : 'btn-outline'}" data-sub-review="${a.id}:${s.id}">👤 ${stName} · ${isPend ? '⏳ Chờ chấm' : `${s.score}/${s.total} (${s.percent}%)`} · Xem &amp; Chấm</button>`;
                          }).join('')}
                        </div>
                      </div>
                      <div class="flex gap-xs">
                        <button type="button" class="btn btn-xs btn-outline" data-asg-pdf="${a.id}">📄 Xem PDF</button>
                        <button type="button" class="btn btn-xs btn-soft" data-asg-del="${a.id}">🗑️ Xóa</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}

          ${(() => {
            if (!reviewTarget) return '';
            const asgObj = assignedList.find(x => String(x.id) === String(reviewTarget.assignmentId));
            const subObj = asgObj ? (asgObj.submissions || []).find(x => String(x.id) === String(reviewTarget.submissionId)) : null;
            if (!asgObj || !subObj) return '';
            const st = studentsList.find(x => x.id === subObj.student_id);
            const ansDraft = reviewTarget.answersDraft || [];
            const curScore = ansDraft.reduce((acc, x) => acc + (typeof x.tutorScore === 'number' ? x.tutorScore : (x.isCorrect ? 1 : 0)), 0);
            const totalQ = ansDraft.length || subObj.total || asgObj.question_count || 1;
            const curPct = Math.round((curScore / totalQ) * 100);
            return `
              <div class="card mt-md" id="sub-review-panel" style="border:2px solid var(--terracotta);background:#FFFDF8;">
                <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
                  <div>
                    <span class="tag tag-curriculum">📝 XEM BÀI NỘP &amp; CHẤM ĐIỂM</span>
                    <h4 class="serif" style="margin:0.3rem 0 0;">${st ? st.full_name : 'Học sinh'} — ${asgObj.title}</h4>
                    <div class="small-muted" style="font-size:0.82rem;">Điểm đang tính: <strong>${curScore}/${totalQ} (${curPct}%)</strong> · Thời gian làm: ${Math.max(1, Math.round((subObj.duration_sec || 0) / 60))} phút</div>
                  </div>
                  <button type="button" class="btn btn-xs btn-outline" id="sub-review-close">✕ Đóng</button>
                </div>

                ${!ansDraft.length ? `
                  <div class="small-muted mb-sm">Bài nộp này chỉ lưu tổng điểm (chưa có chi tiết từng câu).</div>
                ` : `
                  <div style="display:grid;gap:0.6rem;margin-bottom:0.85rem;">
                    ${ansDraft.map((item, idx) => `
                      <div class="card card-sand" style="padding:0.75rem 0.9rem;">
                        <div class="flex flex-wrap justify-between items-center gap-xs">
                          <strong>Câu ${idx + 1}: <span class="tag tag-pos" style="font-size:0.7rem;">${item.category || ''}</span></strong>
                          <div class="flex flex-wrap gap-xs">
                            <button type="button" class="btn btn-xs ${item.tutorScore === 1 ? 'btn-sage' : 'btn-outline'}" data-grade-idx="${idx}" data-grade-val="1">✓ Đạt (1đ)</button>
                            <button type="button" class="btn btn-xs ${item.tutorScore === 0.5 ? 'btn-secondary' : 'btn-outline'}" data-grade-idx="${idx}" data-grade-val="0.5">◐ Tạm ổn (0.5đ)</button>
                            <button type="button" class="btn btn-xs ${item.tutorScore === 0 ? 'btn-soft' : 'btn-outline'}" data-grade-idx="${idx}" data-grade-val="0">✕ Chưa đạt (0đ)</button>
                          </div>
                        </div>
                        <div style="margin:0.25rem 0;font-weight:600;font-size:0.9rem;">${item.q || ''}</div>
                        ${item.audioUrl ? `<div class="mb-xs"><audio controls src="${item.audioUrl}" style="width:100%;max-width:340px;height:36px;"></audio></div>` : ''}
                        <div class="small-muted" style="font-size:0.85rem;">
                          Bài làm học sinh: <strong class="zh" style="color:var(--navy);">${item.userLabel || item.userAnswer || 'Chưa làm'}</strong> ·
                          Đáp án mẫu: <strong class="zh" style="color:var(--sage-deep);">${item.expectedText || '—'}</strong>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `}

                <div class="mb-sm">
                  <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.25rem;">Nhận xét của gia sư gửi kèm thông báo:</label>
                  <textarea class="input" id="sub-tutor-feedback" rows="2" placeholder="Ví dụ: Em đọc thanh 3 rất rõ, chú ý lại câu dịch số 2 nhé!" style="width:100%;">${reviewTarget.feedbackDraft || ''}</textarea>
                </div>

                <div class="flex flex-wrap gap-sm">
                  <button type="button" class="btn btn-primary" id="sub-save-grade-btn">📩 Lưu điểm &amp; Gửi thông báo cho học sinh</button>
                </div>
              </div>
            `;
          })()}
        </div>
      `;

      bindLessonSelector(panel, 'asg', () => {
        draftTitle = `Kiểm tra định kỳ (Bài ${getSortedSelected().join(', ') || '1'})`;
        previewQs = null;
        draw();
      });

      const syncDraft = () => {
        draftTitle = panel.querySelector('#asg-title').value.trim() || 'Bài kiểm tra định kỳ';
        draftTarget = panel.querySelector('#asg-target').value;
        const ddEl = panel.querySelector('#asg-due-date');
        const dtEl = panel.querySelector('#asg-due-time');
        draftDueDate = ddEl ? ddEl.value : '';
        draftDueTime = (dtEl && dtEl.value) ? dtEl.value : '21:00';
        draftDue = draftDueDate ? `${draftDueDate}T${draftDueTime}` : '';
        draftDiff = panel.querySelector('#asg-diff').value;
        const pyChk = panel.querySelector('#asg-show-pinyin');
        const vnChk = panel.querySelector('#asg-show-meaning');
        draftShowPinyin = pyChk ? pyChk.checked : true;
        draftShowMeaning = vnChk ? vnChk.checked : true;
        draftTime = Math.max(0, Math.min(120, Number(panel.querySelector('#asg-time').value) || 0));
        draftSections = skillsMeta.map(sk => {
          const tog = panel.querySelector(`[data-sec-toggle="${sk.id}"]`);
          const cnt = panel.querySelector(`[data-sec-count="${sk.id}"]`);
          const tps = Array.from(panel.querySelectorAll(`[data-sec-type="${sk.id}"]:checked`)).map(x => x.value);
          return {
            skillId: sk.id,
            enabled: tog ? tog.checked : false,
            count: cnt ? Math.max(1, Math.min(20, Number(cnt.value) || sk.defaultCount)) : sk.defaultCount,
            types: tps.length ? tps : [sk.types[0].id]
          };
        });
      };

      panel.querySelectorAll('#asg-due-date, #asg-due-time').forEach(el => {
        el.addEventListener('click', () => {
          try { if (typeof el.showPicker === 'function') el.showPicker(); } catch (e) {}
        });
        el.addEventListener('change', () => {
          syncDraft();
          draw();
        });
      });

      panel.querySelectorAll('[data-due-quick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-due-quick');
          syncDraft();
          if (mode === 'clear') {
            draftDueDate = '';
            draftDue = '';
          } else {
            const d = new Date();
            if (mode === 'tomorrow') d.setDate(d.getDate() + 1);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            draftDueDate = `${yyyy}-${mm}-${dd}`;
            draftDueTime = '21:00';
            draftDue = `${draftDueDate}T${draftDueTime}`;
          }
          draw();
        });
      });

      panel.querySelectorAll('[data-sec-count]').forEach(inp => {
        inp.addEventListener('input', () => { previewQs = null; });
      });

      panel.querySelectorAll('[data-sec-toggle], [data-sec-count], [data-sec-type], #asg-diff, #asg-show-pinyin, #asg-show-meaning').forEach(el => {
        el.addEventListener('change', () => {
          syncDraft();
          previewQs = null;
          draw();
        });
      });

      function buildQuestionsFromDraft() {
        syncDraft();
        const sc = getSortedSelected();
        const enabledSecs = draftSections.filter(s => s.enabled);
        if (!sc.length || !enabledSecs.length) {
          window.TCN.toast('Hãy chọn ít nhất 1 bài học và 1 phần kỹ năng trong đề!');
          return null;
        }
        const qs = eb.generateExam({
          lessonIds: sc,
          sections: draftSections,
          difficulty: draftDiff,
          showPinyin: draftShowPinyin,
          showMeaning: draftShowMeaning
        });
        if (qs && qs._meta && qs._meta.warnings && qs._meta.warnings.length) {
          window.TCN.toast(`⚠️ Nguồn câu hợp lệ chỉ tạo được ${qs.length}/${qs._meta.requestedCount} câu (${qs._meta.warnings.join('; ')}).`);
        }
        return qs;
      }

      panel.querySelector('#asg-preview-btn').addEventListener('click', () => {
        const qs = buildQuestionsFromDraft();
        if (!qs) return;
        previewQs = qs;
        draw();
      });

      panel.querySelector('#asg-pdf-btn').addEventListener('click', () => {
        if (!previewQs || !previewQs.length) {
          const qs = buildQuestionsFromDraft();
          if (!qs) return;
          previewQs = qs;
          draw();
        } else {
          syncDraft();
        }
        const dMeta = diffsMeta.find(d => d.id === draftDiff);
        eb.openPdfPreview({
          title: draftTitle,
          targetLabel: getTargetLabel(),
          lessons: getSortedSelected(),
          timeLimitMinutes: draftTime,
          dueDate: draftDue,
          difficultyLabel: dMeta ? dMeta.label : draftDiff,
          questions: previewQs
        });
      });

      const sendBtn = panel.querySelector('#asg-send-btn');
      sendBtn.addEventListener('click', async () => {
        if (sendBtn.disabled) return;
        const qs = (previewQs && previewQs.length) ? (syncDraft(), previewQs) : buildQuestionsFromDraft();
        if (!qs || !qs.length) return;
        sendBtn.disabled = true;
        const oldLabel = sendBtn.textContent;
        sendBtn.textContent = 'Đang giao bài...';
        try {
          const sc = getSortedSelected();
          const enabledCats = draftSections.filter(s => s.enabled).map(s => s.skillId);
          const res = await auth.createAssignment({
            title: draftTitle,
            targetStudentId: draftTarget || null,
            lessons: sc,
            categories: enabledCats,
            difficulty: draftDiff,
            questionCount: qs.length,
            timeLimitMinutes: draftTime,
            dueDate: draftDue || null,
            questions: qs
          });
          if (window.TCN.sfx) window.TCN.sfx.play('win');
          if (res && res.localOnly) {
            window.TCN.toast('⚠️ Chưa kết nối được máy chủ nên bài mới lưu tạm trên máy này!');
          } else {
            window.TCN.toast('🚀 Đã giao bài kiểm tra 5 kỹ năng lên hệ thống thành công!');
          }
          previewQs = null;
          assignedList = await auth.fetchAssignmentsForTutor();
          if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
          draw();
        } finally {
          if (document.body.contains(sendBtn)) {
            sendBtn.disabled = false;
            sendBtn.textContent = oldLabel;
          }
        }
      });

      panel.querySelectorAll('[data-asg-pdf]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-asg-pdf');
          const a = assignedList.find(x => String(x.id) === String(id));
          if (!a) return;
          let qs = Array.isArray(a.questions_json) ? a.questions_json : null;
          if (!qs && auth && typeof auth.fetchAssignmentQuestions === 'function') {
            btn.disabled = true;
            qs = await auth.fetchAssignmentQuestions(a.id);
            a.questions_json = qs;
            btn.disabled = false;
          }
          const targetObj = a.target_student_id ? studentsList.find(x => x.id === a.target_student_id) : null;
          const targetLabel = a.target_student_id ? (targetObj ? targetObj.full_name : '1 học sinh') : 'Tất cả học sinh';
          eb.openPdfPreview({
            title: a.title,
            targetLabel,
            lessons: a.lessons || [1],
            timeLimitMinutes: a.time_limit_minutes || 0,
            dueDate: a.due_date || '',
            questions: qs || []
          });
        });
      });

      panel.querySelectorAll('[data-sub-review]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const [asgId, subId] = btn.getAttribute('data-sub-review').split(':');
          const asgObj = assignedList.find(x => String(x.id) === String(asgId));
          const subObj = asgObj ? (asgObj.submissions || []).find(x => String(x.id) === String(subId)) : null;
          if (!asgObj || !subObj) return;
          if (!Array.isArray(subObj.answers_json) && auth && typeof auth.fetchSubmissionDetail === 'function') {
            btn.disabled = true;
            const detail = await auth.fetchSubmissionDetail(subObj.id);
            btn.disabled = false;
            if (detail) {
              subObj.answers_json = Array.isArray(detail.answers_json) ? detail.answers_json : [];
              if (typeof detail.tutor_feedback === 'string') subObj.tutor_feedback = detail.tutor_feedback;
            }
          }
          const baseAns = Array.isArray(subObj.answers_json) ? JSON.parse(JSON.stringify(subObj.answers_json)) : [];
          reviewTarget = {
            assignmentId: asgId,
            submissionId: subId,
            answersDraft: baseAns,
            feedbackDraft: subObj.tutor_feedback || ''
          };
          draw();
          const revEl = panel.querySelector('#sub-review-panel');
          if (revEl) revEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      const closeRevBtn = panel.querySelector('#sub-review-close');
      if (closeRevBtn) {
        closeRevBtn.addEventListener('click', () => {
          reviewTarget = null;
          draw();
        });
      }

      panel.querySelectorAll('[data-grade-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!reviewTarget) return;
          const idx = Number(btn.getAttribute('data-grade-idx'));
          const val = Number(btn.getAttribute('data-grade-val'));
          if (reviewTarget.answersDraft[idx]) {
            reviewTarget.answersDraft[idx].tutorScore = val;
            reviewTarget.answersDraft[idx].isCorrect = val >= 0.5;
          }
          const fbEl = panel.querySelector('#sub-tutor-feedback');
          if (fbEl) reviewTarget.feedbackDraft = fbEl.value;
          draw();
        });
      });

      const saveGradeBtn = panel.querySelector('#sub-save-grade-btn');
      if (saveGradeBtn) {
        saveGradeBtn.addEventListener('click', async () => {
          if (!reviewTarget || saveGradeBtn.disabled) return;
          saveGradeBtn.disabled = true;
          const oldSaveTxt = saveGradeBtn.textContent;
          saveGradeBtn.textContent = 'Đang lưu điểm...';
          try {
            const fbEl = panel.querySelector('#sub-tutor-feedback');
            const fbText = fbEl ? fbEl.value.trim() : '';
            const ansDraft = reviewTarget.answersDraft || [];
            const asgObj = assignedList.find(x => String(x.id) === String(reviewTarget.assignmentId));
            const subObj = asgObj ? (asgObj.submissions || []).find(x => String(x.id) === String(reviewTarget.submissionId)) : null;
            const totalQ = ansDraft.length || (subObj ? subObj.total : 1) || 1;
            const rawSum = ansDraft.length
              ? ansDraft.reduce((acc, x) => acc + (typeof x.tutorScore === 'number' ? x.tutorScore : (x.isCorrect ? 1 : 0)), 0)
              : (subObj ? Number(subObj.score) || 0 : 0);
            const score = Math.round(rawSum);
            const percent = Math.round((rawSum / totalQ) * 100);

            const res = await auth.gradeAssignmentSubmission(reviewTarget.submissionId, {
              score,
              total: totalQ,
              percent,
              answersJson: ansDraft,
              tutorFeedback: fbText
            });
            if (res && res.ok) {
              if (window.TCN.sfx) window.TCN.sfx.play('win');
              window.TCN.toast('📩 Đã lưu điểm và gửi kết quả lại qua Chuông 🔔 của học sinh!');
              reviewTarget = null;
              assignedList = await auth.fetchAssignmentsForTutor();
              if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
              draw();
            } else {
              window.TCN.toast(`⚠️ Chưa lưu được điểm (${res && res.error ? res.error : 'Vui lòng kiểm tra mạng và thử lại'}).`);
            }
          } finally {
            if (document.body.contains(saveGradeBtn)) {
              saveGradeBtn.disabled = false;
              saveGradeBtn.textContent = oldSaveTxt;
            }
          }
        });
      }

      panel.querySelectorAll('[data-asg-del]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-asg-del');
          await auth.deleteAssignment(id);
          assignedList = await auth.fetchAssignmentsForTutor();
          if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
          draw();
        });
      });
    }

    draw();
  }

  renderShell();
};
