/**
 * VIEW 6: ÔN TẬP & KIỂM TRA (#tests)
 * Includes:
 * - Foundational Test (Nhập môn tiếng Trung)
 * - Individual Lesson Tests (Bài 1 -> Bài 15)
 * - Cumulative 5-Lesson Tests (Bài 1-5, Bài 6-10, Bài 11-15) + Full HSK 1 (Bài 1-15)
 * - Both Practice Mode & Exam Mode + Local Score History
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.tests = function renderTests(mount, params, query) {
  const reg = window.TCN.registry;
  const sub = params && params[0];

  if (sub === 'speed') {
    renderSpeedTestPage(mount, query || {});
    return;
  }
  if (sub === 'custom') {
    renderCustomAssignedTest(mount, query || {});
    return;
  }
  if (sub === 'assignment' && params[1]) {
    renderAssignedPeriodicTest(mount, params[1]);
    return;
  }
  if (sub) {
    renderTestRunner(mount, sub);
    return;
  }
  renderTestHub(mount);
};

function renderSpeedTestPage(mount, query) {
  const preset = {};
  if (query.scope === 'mistakes') {
    preset.scopeType = 'mistakes';
  } else if (query.scope === 'favorites') {
    preset.scopeType = 'favorites';
  } else if (query.lessons) {
    const ids = query.lessons.split(',').map(Number).filter(n => n >= 1 && n <= 15);
    if (ids.length === 1) {
      preset.scopeType = 'single';
      preset.singleLessonId = ids[0];
    } else if (ids.length > 1) {
      preset.scopeType = 'multi';
      preset.lessons = ids;
    }
    preset.isSharedAssignment = true;
  }
  if (query.count) preset.count = Number(query.count) || 10;
  if (query.itemType) preset.itemType = query.itemType;
  if (query.len) preset.sentenceLength = query.len;
  if (query.mode) preset.mode = query.mode;
  if (query.pace) preset.paceMultiplier = Number(query.pace) || 1.0;
  if (query.offset !== undefined) preset.manualOffset = Number(query.offset) || 0;

  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <a href="#tests" class="btn btn-soft btn-xs mb-sm">← Quay lại Ôn tập &amp; kiểm tra</a>
        <h1>Kiểm tra từ vựng viết ra giấy (Speed Test)</h1>
        <p class="page-lead">Phòng kiểm tra tốc độ ghi nhớ từ vựng HSK 1 (3.0) với thời gian tính riêng theo độ khó từng từ — đối chiếu bài viết trên giấy và tự động lưu từ chưa nhớ vào Sổ từ hay sai.</p>
      </div>
    </section>
    <section class="page-section">
      <div class="container" id="speed-test-page-host"></div>
    </section>
  `;
  window.TCN.speedTest.mount(mount.querySelector('#speed-test-page-host'), preset);
}

function renderCustomAssignedTest(mount, query) {
  const reg = window.TCN.registry;
  const lessonIds = (query.lessons || '1,2,3')
    .split(',')
    .map(Number)
    .filter(n => n >= 1 && n <= 15);
  const validLessons = lessonIds.length ? lessonIds : [1];
  const count = Math.max(3, Math.min(40, Number(query.count) || 10));
  const mode = query.mode === 'practice' ? 'practice' : 'exam';
  const difficulty = query.difficulty || 'all';
  const timeLimitMinutes = Math.max(0, Number(query.time) || 0);
  const skills = query.skills ? query.skills.split(',').filter(Boolean) : null;
  const cats = query.cats ? query.cats.split(',').filter(Boolean) : ['vocab', 'pinyin', 'listening', 'radical', 'structure', 'grammar', 'reading', 'scramble'];
  const scopeLabel = validLessons.map(n => `Bài ${n}`).join(', ');
  const diffLabel = difficulty === 'easy' ? 'Dễ' : (difficulty === 'medium' ? 'Trung bình' : (difficulty === 'hard' ? 'Khó' : 'Trộn đều'));

  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="flex flex-wrap gap-sm items-center mb-sm">
          <a href="#tests" class="btn btn-soft btn-xs">← Ôn tập &amp; kiểm tra</a>
          <span class="tag tag-curriculum">🎯 ĐỀ TÙY CHỈNH</span>
        </div>
        <h1>Bài kiểm tra: ${scopeLabel}</h1>
        <p class="page-lead">Gồm <strong>${count} câu hỏi</strong> · Mức độ: <strong>${diffLabel}</strong> · Thời gian: <strong>${timeLimitMinutes > 0 ? `${timeLimitMinutes} phút` : 'Không giới hạn'}</strong>.</p>
      </div>
    </section>
    <section class="page-section">
      <div class="container" id="custom-test-host"></div>
    </section>
  `;

  function launch(m) {
    const qs = reg.generateQuestions({
      lessonIds: validLessons,
      skills,
      categories: skills ? undefined : cats,
      count,
      difficulty,
      mode: 'practice'
    });
    if (qs && qs._meta && qs._meta.warnings && qs._meta.warnings.length && typeof window.TCN.toast === 'function') {
      window.TCN.toast(`ℹ️ Lưu ý nguồn câu: ${qs._meta.warnings.join('; ')}.`);
    }
    window.TCN.quizEngine.mountQuiz(mount.querySelector('#custom-test-host'), {
      testId: `custom_${validLessons.join('_')}`,
      title: `Bài kiểm tra tùy chỉnh (${scopeLabel})`,
      subtitle: `${qs.length} câu · Mức độ: ${diffLabel}${timeLimitMinutes > 0 ? ` · ${timeLimitMinutes} phút` : ''}`,
      questions: qs,
      initialMode: m,
      allowModeSwitch: true,
      timeLimitMinutes,
      onRetry: (nm) => launch(nm)
    });
  }
  launch(mode);
}

async function renderAssignedPeriodicTest(mount, assignmentId) {
  const reg = window.TCN.registry;
  const auth = window.TCN.auth;
  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <a href="#tests" class="btn btn-soft btn-xs mb-sm">← Ôn tập &amp; kiểm tra</a>
        <h1>📋 Bài kiểm tra định kỳ</h1>
        <p class="page-lead">Đang tải thông tin bài kiểm tra từ hệ thống…</p>
      </div>
    </section>
    <section class="page-section"><div class="container" id="assigned-test-host"><div class="card">Đang tải đề…</div></div></section>
  `;

  let assignment = null;
  let existingSub = null;
  if (auth && typeof auth.fetchAssignmentById === 'function') {
    const res = await auth.fetchAssignmentById(assignmentId);
    assignment = res.assignment;
    existingSub = res.submission;
  }
  if (!assignment && window.TCN.store.getLocalAssignment) {
    const localRes = window.TCN.store.getLocalAssignment(assignmentId);
    assignment = localRes.assignment;
    existingSub = localRes.submission;
  }

  const host = mount.querySelector('#assigned-test-host');
  if (!assignment) {
    host.innerHTML = `<div class="empty-state">Không tìm thấy bài kiểm tra này hoặc bạn chưa đăng nhập đúng tài khoản học sinh.</div>`;
    return;
  }

  if (existingSub) {
    const isPending = existingSub.grading_status === 'pending_review';
    const ansList = Array.isArray(existingSub.answers_json) ? existingSub.answers_json : [];
    host.innerHTML = `
      <div class="card ${isPending ? 'card-sand' : 'card-sage'}" style="max-width:680px;margin:0 auto;padding:1.75rem;">
        <div class="text-center">
          <div style="font-size:2.4rem;">${isPending ? '⏳' : '✅'}</div>
          <h2 class="serif" style="margin:0.4rem 0;">
            ${isPending ? 'Đã nộp bài — Đang chờ gia sư chấm phần Nói / Dịch' : 'Gia sư đã chấm xong bài kiểm tra!'}
          </h2>
          <p class="small-muted">${assignment.title}</p>
          <div style="font-size:1.55rem;font-weight:800;color:var(--navy);margin:0.75rem 0;">
            ${isPending
              ? `Điểm phần tự chấm: ${existingSub.score} / ${existingSub.total}`
              : `Điểm tổng: ${existingSub.score} / ${existingSub.total} (${existingSub.percent}%)`}
          </div>
          ${existingSub.tutor_feedback ? `
            <div class="card" style="background:#FFFDF8;text-align:left;padding:0.85rem 1rem;margin-bottom:0.85rem;">
              <strong>💬 Nhận xét của gia sư:</strong>
              <p style="margin:0.3rem 0 0;">${existingSub.tutor_feedback}</p>
            </div>
          ` : ''}
          <p class="small-muted">
            ${isPending
              ? 'Phần trắc nghiệm/tự động đã có điểm. Phần Nói & Dịch sẽ được gia sư nghe/xem và gửi kết quả lại qua Chuông 🔔.'
              : 'Bài kiểm tra định kỳ chỉ làm 1 lần duy nhất.'}
          </p>
        </div>

        ${ansList.length ? `
          <div class="mt-md" style="border-top:1px solid var(--sand);padding-top:0.85rem;">
            <strong style="display:block;margin-bottom:0.5rem;">Chi tiết bài đã nộp:</strong>
            <div style="display:grid;gap:0.55rem;">
              ${ansList.map((a, idx) => `
                <div class="card" style="background:#FFFDF8;padding:0.65rem 0.85rem;font-size:0.86rem;">
                  <div class="flex justify-between items-center gap-xs">
                    <strong>Câu ${idx + 1} (${a.category || ''})</strong>
                    <span>${a.tutorScore === 1 ? '✓ Đúng (1đ)' : (a.tutorScore === 0.5 ? '◐ Tạm ổn (0.5đ)' : (a.tutorScore === 0 ? '✕ Sai (0đ)' : '⏳ Chờ chấm'))}</span>
                  </div>
                  <div class="small-muted" style="margin-top:0.2rem;">${a.q || ''}</div>
                  ${a.audioUrl ? `<div class="mt-xs"><audio controls src="${a.audioUrl}" style="width:100%;max-width:300px;height:32px;"></audio></div>` : ''}
                  <div style="margin-top:0.2rem;">Bài làm: <strong class="zh">${a.userLabel || a.userAnswer || '—'}</strong> · Mẫu: <strong class="zh">${a.expectedText || '—'}</strong></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="text-center mt-md">
          <a href="#home" class="btn btn-primary">Về Trang chủ</a>
        </div>
      </div>
    `;
    return;
  }

  const headerTitle = mount.querySelector('h1');
  const headerLead = mount.querySelector('.page-lead');
  const isPastDue = Boolean(assignment.due_date && (() => {
    const raw = String(assignment.due_date).trim();
    const dt = new Date(raw.includes('T') ? raw : `${raw}T23:59:59`);
    return !Number.isNaN(dt.getTime()) && Date.now() > dt.getTime();
  })());

  if (headerTitle) headerTitle.textContent = `📋 ${assignment.title}`;
  if (headerLead) {
    const dLabel = assignment.difficulty === 'easy' ? 'Dễ' : (assignment.difficulty === 'medium' ? 'Trung bình' : (assignment.difficulty === 'hard' ? 'Khó' : 'Trộn đều'));
    const dueFmt = assignment.due_date ? String(assignment.due_date).replace(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}:\d{2}))?.*$/, (_, y, m, d, t) => `${d}/${m}/${y}${t ? ' ' + t : ''}`) : '';
    headerLead.innerHTML = `Phạm vi: <strong>Bài ${(assignment.lessons || [1]).join(', ')}</strong> · ${assignment.question_count} câu · Mức độ: <strong>${dLabel}</strong> · Thời gian: <strong>${assignment.time_limit_minutes > 0 ? `${assignment.time_limit_minutes} phút` : 'Không giới hạn'}</strong>${dueFmt ? ` · Hạn nộp: <strong>${dueFmt}</strong>` : ''} · <strong>Chỉ làm 1 lần lấy điểm</strong>.${isPastDue ? '<div class="feedback-banner err mt-sm" style="margin-bottom:0;">⚠️ Bài kiểm tra này đã qua hạn nộp. Nếu bạn tiếp tục làm, hệ thống sẽ ghi nhận là nộp muộn.</div>' : ''}`;
  }

  const qs = Array.isArray(assignment.questions_json) && assignment.questions_json.length
    ? assignment.questions_json
    : reg.generateQuestions({
        lessonIds: assignment.lessons || [1],
        categories: assignment.categories || ['vocab', 'pinyin', 'grammar', 'reading'],
        count: Number(assignment.question_count) || 10,
        difficulty: assignment.difficulty || 'all'
      });

  window.TCN.quizEngine.mountQuiz(host, {
    testId: `assign_${assignment.id}`,
    title: assignment.title,
    subtitle: `Bài kiểm tra định kỳ · Chỉ làm 1 lần lấy điểm`,
    questions: qs,
    initialMode: 'exam',
    allowModeSwitch: false,
    timeLimitMinutes: Number(assignment.time_limit_minutes) || 0,
    singleAttempt: true,
    onComplete: async (result) => {
      let submitOk = false;
      if (auth && typeof auth.submitAssignmentResult === 'function') {
        submitOk = Boolean(await auth.submitAssignmentResult(assignment.id, result));
      }
      if (window.TCN.store.markLocalAssignmentDone) {
        const localOk = window.TCN.store.markLocalAssignmentDone(assignment.id, result);
        if (!auth || !auth.isLoggedIn || !auth.isLoggedIn()) submitOk = Boolean(localOk);
      }
      if (submitOk && window.TCN.store.awardShopCoins && (!auth || !auth.isTutor || !auth.isTutor())) {
        window.TCN.store.awardShopCoins(15, 'Hoàn thành bài kiểm tra định kỳ');
      }
      if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
    }
  });
}

function renderTestHub(mount) {
  const reg = window.TCN.registry;
  const st = window.TCN.store.getState();

  const bestBasics = window.TCN.store.getBestScore('basics_exam');
  const groups = [
    { id: 'group-1-5', testId: 'group_1_5', title: 'Kiểm tra tổng hợp Bài 1 – 5', desc: 'Chào hỏi, tự giới thiệu, quốc tịch, gia đình, số đếm, ngày tháng và kỹ năng “会”.', count: 15 },
    { id: 'group-6-10', testId: 'group_6_10', title: 'Kiểm tra tổng hợp Bài 6 – 10', desc: 'Số điện thoại, câu liên động, giờ giấc, phương vị từ, câu tồn hiện, mua sắm & giá cả.', count: 15 },
    { id: 'group-11-15', testId: 'group_11_15', title: 'Kiểm tra tổng hợp Bài 11 – 15', desc: 'Hành động đang diễn ra, câu hỏi chính phản, thời tiết, trợ từ “了”, từ li hợp và du lịch.', count: 15 },
    { id: 'full-hsk1', testId: 'full_hsk1', title: 'Đề thi thử tổng hợp HSK 1 (3.0) — Toàn bộ 15 bài', desc: 'Tổng hợp toàn diện 25 câu: Từ vựng, Pinyin, Nghe hiểu, Bộ thủ, Cấu tạo chữ & Ngữ pháp.', count: 25 }
  ];

  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="flex flex-wrap gap-sm items-center">
          <span class="tag tag-curriculum">HỆ THỐNG ĐÁNH GIÁ THEO LỘ TRÌNH</span>
          <span class="tag tag-pos">2 chế độ: Luyện tập &amp; Kiểm tra</span>
        </div>
        <h1>Ôn tập &amp; kiểm tra</h1>
        <p class="page-lead">Làm bài kiểm tra gia sư giao, luyện tốc độ viết tay hoặc tự tạo đề ôn tập.</p>
      </div>
    </section>

    <section class="page-section">
      <div class="container">
        <!-- 00. Role-based Assigned Tests / Tutor Notice -->
        <div id="tests-role-banner" class="mb-lg"></div>

        <!-- 0. Timed Paper-Writing Speed Test -->
        <div class="section-heading">
          <div>
            <span class="section-kicker">Nổi bật · Viết tay ra giấy</span>
            <h2>⏱ Kiểm tra từ vựng tính thời gian linh hoạt (Speed Test)</h2>
          </div>
        </div>
        <div class="card card-sage mb-lg flex flex-wrap items-center justify-between gap-md">
          <div>
            <span class="tag tag-curriculum">VIẾT RA GIẤY · HSK 1 (3.0)</span>
            <h3 class="serif" style="margin:0.4rem 0 0.25rem;">Phòng luyện viết từ vựng bấm giờ thông minh</h3>
            <p class="small-muted" style="max-width:700px;">Mỗi từ được tính thời gian riêng theo số chữ, tổng số nét và độ khó. Hỗ trợ 3 dạng viết ra giấy (Nghĩa Việt → Hán, Pinyin/Audio → Hán, Hán → Pinyin &amp; Nghĩa), nút cộng +5s, tạm dừng và lưu nhanh từ chưa nhớ vào <strong>Sổ từ hay sai</strong>.</p>
          </div>
          <a href="#tests/speed" class="btn btn-primary">🚀 Mở phòng Speed Test →</a>
        </div>

        <!-- 0b. Custom Test Builder (Số lượng câu, Mức độ, Dạng bài & Thời gian) -->
        <div class="section-heading">
          <div>
            <span class="section-kicker">Tùy chỉnh linh hoạt</span>
            <h2>🎯 Tự tạo đề ôn tập (Chọn số câu, mức độ &amp; thời gian)</h2>
          </div>
        </div>
        <div class="card mb-lg" id="custom-builder-card">
          <div class="grid-3" style="gap:0.85rem;">
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.35rem;">1. Chọn phạm vi bài:</label>
              <div id="cb-lesson-picker"></div>
            </div>
            <div>
              <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.35rem;">2. Mức độ câu hỏi:</label>
              <select class="select" id="cb-diff" style="width:100%;">
                <option value="all" selected>Trộn đều (30% Dễ · 40% TB · 30% Khó)</option>
                <option value="easy">🌱 Dễ (Nhận biết)</option>
                <option value="medium">🔥 Trung bình (Vận dụng cơ bản / SBT)</option>
                <option value="hard">👑 Khó (Hội thoại / Nghe–Viết / Dịch)</option>
              </select>
            </div>
            <div class="flex gap-sm">
              <div style="flex:1;">
                <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.35rem;">3. Số câu:</label>
                <select class="select" id="cb-count" style="width:100%;">
                  <option value="5">5 câu</option>
                  <option value="10" selected>10 câu</option>
                  <option value="15">15 câu</option>
                  <option value="20">20 câu</option>
                  <option value="30">30 câu</option>
                </select>
              </div>
              <div style="flex:1;">
                <label class="small-muted" style="display:block;font-weight:700;margin-bottom:0.35rem;">4. Thời gian:</label>
                <select class="select" id="cb-time" style="width:100%;">
                  <option value="0">Không giới hạn</option>
                  <option value="5">5 phút</option>
                  <option value="10" selected>10 phút</option>
                  <option value="15">15 phút</option>
                  <option value="30">30 phút</option>
                </select>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-sm mt-md" style="padding-top:0.75rem;border-top:1px solid var(--sand);">
            <div class="flex flex-wrap gap-sm" style="font-size:0.86rem;">
              <label class="flex items-center gap-xs"><input type="checkbox" class="cb-skill" value="listening" checked> 🎧 Nghe</label>
              <label class="flex items-center gap-xs"><input type="checkbox" class="cb-skill" value="speaking"> 🎙️ Nói</label>
              <label class="flex items-center gap-xs"><input type="checkbox" class="cb-skill" value="reading" checked> 📖 Đọc</label>
              <label class="flex items-center gap-xs"><input type="checkbox" class="cb-skill" value="writing" checked> ✍️ Viết</label>
              <label class="flex items-center gap-xs"><input type="checkbox" class="cb-skill" value="translation" checked> 🌐 Dịch</label>
            </div>
            <button type="button" class="btn btn-primary" id="cb-start-btn">🚀 Bắt đầu làm đề →</button>
          </div>
        </div>

        <!-- 1. Foundational Test -->
        <div class="section-heading">
          <div>
            <span class="section-kicker">Nhóm 01 · Nền tảng</span>
            <h2>Kiểm tra Kiến thức căn bản (Nhập môn)</h2>
          </div>
        </div>
        <div class="card card-sand mb-lg flex flex-wrap items-center justify-between gap-md">
          <div>
            <span class="tag tag-foundation">KIẾN THỨC NỀN TẢNG</span>
            <h3 class="serif" style="margin:0.4rem 0 0.25rem;">Bài kiểm tra Nhập môn tiếng Trung (10 câu)</h3>
            <p class="small-muted">Đánh giá Pinyin, thanh mẫu, vận mẫu, thanh điệu, quy tắc phát âm, bộ thủ, thứ tự nét và cấu tạo chữ Hán.</p>
          </div>
          <div class="flex items-center gap-sm">
            ${bestBasics ? `<span class="lesson-done-pill">Cao nhất: ${bestBasics.percent}%</span>` : ''}
            <a href="#tests/basics" class="btn btn-primary btn-sm">Làm bài ngay →</a>
          </div>
        </div>

        <!-- 2. Cumulative 5-Lesson Tests -->
        <div class="section-heading">
          <div>
            <span class="section-kicker">Nhóm 02 · Kiểm tra tổng hợp sau mỗi 5 bài</span>
            <h2>Bài kiểm tra chặng &amp; Thi thử HSK 1 (3.0)</h2>
          </div>
        </div>
        <div class="grid-2 mb-lg">
          ${groups.map(g => {
            const best = window.TCN.store.getBestScore(g.testId);
            return `
              <div class="card card-interactive flex" style="flex-direction:column;justify-content:space-between;gap:0.75rem;">
                <div>
                  <div class="flex items-center justify-between gap-sm">
                    <span class="tag tag-extended">${g.count} câu hỏi</span>
                    ${best ? `<span class="lesson-done-pill">Cao nhất: ${best.percent}%</span>` : ''}
                  </div>
                  <h3 class="serif" style="margin:0.5rem 0 0.3rem;">${g.title}</h3>
                  <p class="small-muted">${g.desc}</p>
                </div>
                <div class="flex gap-sm">
                  <a href="#tests/${g.id}" class="btn btn-primary btn-sm">Vào làm bài</a>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- 3. Per-lesson Tests (1..15) -->
        <details class="card mb-lg">
          <summary style="cursor:pointer;font-weight:700;font-size:1.05rem;" class="serif">
            📚 Nhóm 03 · 15 Bài kiểm tra theo từng bài HSK 1 (3.0) <span class="small-muted" style="font-weight:400;font-size:0.86rem;">(Bấm để mở/thu gọn danh sách 15 bài)</span>
          </summary>
          <div class="grid-3 mt-md">
            ${reg.allLessons.map(l => {
              const best = window.TCN.store.getBestScore(`lesson_${l.id}`);
              return `
                <a href="#tests/lesson-${l.id}" class="card card-interactive" style="color:inherit;display:flex;flex-direction:column;gap:0.35rem;">
                  <div class="flex items-center justify-between">
                    <span class="lesson-num">Bài ${l.id}</span>
                    ${best ? `<span class="lesson-done-pill">${best.percent}%</span>` : '<span class="small-muted">10 câu</span>'}
                  </div>
                  <div class="zh" style="font-size:1.12rem;font-weight:600;">${l.zh}</div>
                  <div class="small-muted">${l.vn}</div>
                </a>
              `;
            }).join('')}
          </div>
        </details>

        <!-- 4. Local History -->
        <div class="card">
          <h3 class="serif" style="margin:0 0 0.75rem;">Lịch sử làm bài gần đây (lưu trên trình duyệt này)</h3>
          ${st.testHistory.length ? `
            <div class="table-wrap test-history-wrap">
              <table class="data-table test-history-table">
                <thead><tr><th>Bài kiểm tra</th><th>Chế độ</th><th>Kết quả</th><th>Thời gian</th></tr></thead>
                <tbody>
                  ${st.testHistory.slice(0, 10).map(h => `
                    <tr>
                      <td data-label="Bài kiểm tra"><strong>${h.title}</strong></td>
                      <td data-label="Chế độ">${h.mode === 'exam' ? 'Kiểm tra' : 'Luyện tập'}</td>
                      <td data-label="Kết quả"><strong>${h.score}/${h.total}</strong> (${h.percent}%)</td>
                      <td data-label="Thời gian" class="small-muted">${new Date(h.date).toLocaleString('vi-VN')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<p class="small-muted">Bạn chưa hoàn thành bài kiểm tra nào. Hãy bắt đầu từ bài Nhập môn hoặc Bài 1 nhé!</p>'}
        </div>
      </div>
    </section>
  `;
  const cbPicker = reg.mountLessonPicker(mount.querySelector('#cb-lesson-picker'), { minSelected: 0 });

  const cbStart = mount.querySelector('#cb-start-btn');
  if (cbStart) {
    cbStart.addEventListener('click', () => {
      const pickedLessons = cbPicker ? cbPicker.getSelectedIds() : [];
      if (!pickedLessons.length) {
        window.TCN.toast('Hãy chọn ít nhất 1 bài học nhé!');
        return;
      }
      const lessons = pickedLessons.join(',');
      const diff = mount.querySelector('#cb-diff').value;
      const count = mount.querySelector('#cb-count').value;
      const time = mount.querySelector('#cb-time').value;
      const skills = Array.from(mount.querySelectorAll('.cb-skill:checked')).map(el => el.value);
      if (!skills.length) {
        window.TCN.toast('Hãy chọn ít nhất 1 kỹ năng nhé!');
        return;
      }
      window.location.hash = `#tests/custom?lessons=${lessons}&count=${count}&difficulty=${diff}&time=${time}&skills=${skills.join(',')}&mode=exam`;
    });
  }

  // Render role-based section at top of #tests
  const roleBannerHost = mount.querySelector('#tests-role-banner');
  if (roleBannerHost) {
    const auth = window.TCN.auth;
    if (auth && typeof auth.isTutor === 'function' && auth.isTutor()) {
      roleBannerHost.innerHTML = `
        <div class="card card-sand flex flex-wrap items-center justify-between gap-md" style="border-left:4px solid var(--terracotta);">
          <div>
            <span class="tag tag-foundation">👩‍🏫 TÀI KHOẢN GIA SƯ</span>
            <h3 class="serif" style="margin:0.35rem 0 0.2rem;">Bạn muốn tạo đề 5 kỹ năng hoặc chấm bài học sinh?</h3>
            <p class="small-muted" style="margin:0;">Các bài làm thử dưới đây chỉ để xem mẫu (hệ thống sẽ không cộng Xu Mực vào tài khoản Gia sư).</p>
          </div>
          <a href="#tutor/assignments" class="btn btn-primary">📋 Vào Góc gia sư · Giao bài →</a>
        </div>
      `;
    } else {
      (async () => {
        let assigned = [];
        if (auth && typeof auth.fetchMyAssignments === 'function') {
          assigned = await auth.fetchMyAssignments();
        } else if (window.TCN.store && typeof window.TCN.store.getLocalAssignments === 'function') {
          assigned = window.TCN.store.getLocalAssignments();
        }
        if (!assigned || !assigned.length) return;
        roleBannerHost.innerHTML = `
          <div class="section-heading">
            <div>
              <span class="section-kicker">Nhiệm vụ từ gia sư</span>
              <h2>📋 Bài kiểm tra định kỳ được giao (${assigned.length})</h2>
            </div>
          </div>
          <div style="display:grid;gap:0.75rem;">
            ${assigned.map(a => {
              const sub = a.submission;
              const done = Boolean(sub);
              const isPend = done && sub.grading_status === 'pending_review';
              return `
                <div class="card ${!done ? 'card-sand' : ''}" style="padding:0.95rem 1.15rem;border-left:4px solid ${!done ? 'var(--terracotta)' : (isPend ? '#D48A3B' : 'var(--sage-deep)')};">
                  <div class="flex flex-wrap items-center justify-between gap-sm">
                    <div>
                      <strong>${a.title}</strong>
                      <div class="small-muted" style="font-size:0.84rem;">
                        Phạm vi: Bài ${(a.lessons || [1]).join(', ')} · ${a.question_count} câu · ${a.time_limit_minutes > 0 ? `${a.time_limit_minutes} phút` : 'Không giới hạn'}${a.due_date ? ` · Hạn: ${String(a.due_date).replace('T', ' ')}` : ''}
                      </div>
                    </div>
                    <a href="#tests/assignment/${a.id}" class="btn btn-sm ${!done ? 'btn-primary' : 'btn-outline'}">
                      ${!done ? 'Làm bài ngay →' : (isPend ? '⏳ Chờ gia sư chấm' : `✅ Đã chấm ${sub.percent}% · Xem lại`)}
                    </a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      })();
    }
  }
}

function renderTestRunner(mount, sub) {
  const reg = window.TCN.registry;
  let config = null;

  if (sub === 'basics') {
    config = {
      testId: 'basics_exam',
      title: 'Bài kiểm tra Kiến thức căn bản — Nhập môn tiếng Trung',
      subtitle: '10 câu hỏi về Pinyin, thanh điệu, quy tắc phát âm, bộ thủ, thứ tự nét và cấu tạo chữ.',
      buildQuestions: () => reg.shuffle(window.TCN.data.basics.examQuestions)
    };
  } else if (sub.startsWith('lesson-')) {
    const lid = Number(sub.replace('lesson-', ''));
    const lesson = reg.getLesson(lid);
    if (lesson) {
      config = {
        testId: `lesson_${lid}`,
        title: `Kiểm tra Bài ${lid}: ${lesson.zh} (${lesson.vn})`,
        subtitle: `10 câu tổng hợp Từ vựng, Pinyin, Nghe hiểu, Bộ thủ, Cấu tạo chữ và Ngữ pháp Bài ${lid}.`,
        buildQuestions: () => reg.generateQuestions({ lessonIds: [lid], count: 10 })
      };
    }
  } else if (sub === 'group-1-5') {
    config = {
      testId: 'group_1_5',
      title: 'Kiểm tra tổng hợp Bài 1 – 5',
      subtitle: '15 câu hỏi bao phủ toàn bộ kiến thức từ Bài 1 đến Bài 5 giáo trình New HSK 1 (3.0).',
      buildQuestions: () => reg.generateQuestions({ lessonIds: [1, 2, 3, 4, 5], count: 15 })
    };
  } else if (sub === 'group-6-10') {
    config = {
      testId: 'group_6_10',
      title: 'Kiểm tra tổng hợp Bài 6 – 10',
      subtitle: '15 câu hỏi bao phủ toàn bộ kiến thức từ Bài 6 đến Bài 10 giáo trình New HSK 1 (3.0).',
      buildQuestions: () => reg.generateQuestions({ lessonIds: [6, 7, 8, 9, 10], count: 15 })
    };
  } else if (sub === 'group-11-15') {
    config = {
      testId: 'group_11_15',
      title: 'Kiểm tra tổng hợp Bài 11 – 15',
      subtitle: '15 câu hỏi bao phủ toàn bộ kiến thức từ Bài 11 đến Bài 15 giáo trình New HSK 1 (3.0).',
      buildQuestions: () => reg.generateQuestions({ lessonIds: [11, 12, 13, 14, 15], count: 15 })
    };
  } else if (sub === 'full-hsk1') {
    config = {
      testId: 'full_hsk1',
      title: 'Đề thi thử tổng hợp New HSK 1 (3.0) — Toàn bộ 15 bài',
      subtitle: '25 câu hỏi tổng hợp toàn khóa (Từ vựng, Pinyin, Nghe hiểu, Bộ thủ, Cấu tạo chữ, Ngữ pháp).',
      buildQuestions: () => reg.generateQuestions({ lessonIds: null, count: 25 })
    };
  }

  if (!config) {
    renderTestHub(mount);
    return;
  }

  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <a href="#tests" class="btn btn-soft btn-xs mb-sm">← Quay lại danh sách bài kiểm tra</a>
        <h1>${config.title}</h1>
        <p class="page-lead">${config.subtitle}</p>
      </div>
    </section>
    <section class="page-section">
      <div class="container" id="test-runner-host"></div>
    </section>
  `;

  function launch(mode = 'exam') {
    window.TCN.quizEngine.mountQuiz(mount.querySelector('#test-runner-host'), {
      testId: config.testId,
      title: config.title,
      subtitle: config.subtitle,
      questions: config.buildQuestions(),
      initialMode: mode,
      allowModeSwitch: true,
      onRetry: (m) => launch(m)
    });
  }

  launch('exam');
}
