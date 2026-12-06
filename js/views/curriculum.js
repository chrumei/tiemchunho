/**
 * VIEW 3: HỌC THEO GIÁO TRÌNH HSK 1 (3.0) (#curriculum and #curriculum/lesson-N)
 * Strictly faithful to Giáo trình New HSK 1 (新HSK教程1) — 15 lessons.
 * Clearly distinguishes KIẾN THỨC GIÁO TRÌNH vs KIẾN THỨC MỞ RỘNG.
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.curriculum = function renderCurriculum(mount, params, query) {
  const reg = window.TCN.registry;
  const sub = params && params[0];

  if (sub && sub.startsWith('lesson-')) {
    const lessonId = Number(sub.replace('lesson-', ''));
    const lesson = reg.getLesson(lessonId);
    if (lesson) {
      renderLessonDetail(mount, lesson, query || {});
      return;
    }
  }
  renderCurriculumOverview(mount);
};

function renderCurriculumOverview(mount) {
  const reg = window.TCN.registry;
  const st = window.TCN.store.getState();
  const completedCount = st.completedLessons.length;
  const pct = Math.round((completedCount / reg.allLessons.length) * 100);

  mount.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="flex flex-wrap gap-sm items-center">
          <span class="tag tag-curriculum">KHUNG SƠ CẤP · NEW HSK (3.0)</span>
          <span class="tag tag-pos">${reg.allLessons.length} bài học · Lộ trình Sơ cấp liên hoàn</span>
        </div>
        <h1>Giáo trình Sơ cấp (New HSK 3.0)</h1>
        <p class="page-lead">Giáo trình <strong>Sơ cấp · New HSK 1 (3.0)</strong> — trọn bộ 15 bài học nền tảng.</p>
      </div>
    </section>

    <section class="page-section">
      <div class="container">
        <div class="card card-sand mb-md">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <div>
              <strong>Tiến độ Sơ cấp hiện tại: ${completedCount} / ${reg.allLessons.length} bài (${pct}%)</strong>
              <span class="small-muted" style="display:block;">Gợi ý: Nếu bạn chưa biết Pinyin và nét chữ, hãy xem trước mục <a href="#basics">Nhập môn tiếng Trung</a>.</span>
            </div>
            <div class="flex flex-wrap gap-sm items-center">
              <button type="button" class="btn btn-primary btn-xs" id="curriculum-open-ws-btn">🖨️ Xuất phiếu luyện viết A4</button>
              <span class="tag tag-curriculum">Kiến thức giáo trình</span>
              <span class="tag tag-extended">Kiến thức mở rộng</span>
            </div>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>

        <div class="grid-3">
          ${reg.allLessons.map(l => {
            const done = window.TCN.store.isLessonComplete(l.id);
            const best = window.TCN.store.getBestScore(`lesson_${l.id}`);
            return `
              <a href="#curriculum/lesson-${l.id}" class="card card-interactive lesson-card" style="color:inherit;">
                <div>
                  <div class="lesson-card-top">
                    <span class="lesson-num">Bài ${l.id}</span>
                    ${done ? '<span class="lesson-done-pill">✓ Hoàn thành</span>' : (best ? `<span class="tag tag-pos">Điểm cao nhất: ${best.percent}%</span>` : '<span class="tag tag-curriculum" style="font-size:0.65rem;">Sơ cấp · HSK 1</span>')}
                  </div>
                  <div class="lesson-zh">${l.zh}</div>
                  <p class="lesson-py">${l.pinyin}</p>
                  <p class="lesson-vn">${l.vn}</p>
                  <p class="small-muted mt-sm" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                    ${l.objectives[0]}
                  </p>
                </div>
                <div class="lesson-meta">
                  <span>📖 ${l.dialogues.length} bài khóa</span>
                  <span>🔤 ${l.vocab.length} từ mới</span>
                  <span>📐 ${l.grammar.length} ngữ pháp</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>

        <div class="card card-sage mt-lg">
          <h3 class="serif" style="margin:0 0 0.45rem;">Kiểm tra tổng hợp theo chặng 5 bài</h3>
          <p class="small-muted" style="margin:0 0 0.85rem;">Sau mỗi cụm 5 bài học, hãy làm bài kiểm tra tổng hợp để củng cố toàn bộ từ vựng, nghe hiểu và ngữ pháp.</p>
          <div class="flex flex-wrap gap-sm">
            <a href="#tests/group-1-5" class="btn btn-outline btn-sm">Tổng hợp Bài 1–5</a>
            <a href="#tests/group-6-10" class="btn btn-outline btn-sm">Tổng hợp Bài 6–10</a>
            <a href="#tests/group-11-15" class="btn btn-outline btn-sm">Tổng hợp Bài 11–15</a>
            <a href="#tests/full-hsk1" class="btn btn-primary btn-sm">Thi thử toàn bộ HSK 1 (Bài 1–15)</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const wsOverviewBtn = mount.querySelector('#curriculum-open-ws-btn');
  if (wsOverviewBtn && window.TCN.writingSheet) {
    wsOverviewBtn.addEventListener('click', () => {
      window.TCN.writingSheet.open({ lessonId: 1 });
    });
  }
}

function renderLessonDetail(mount, lesson, query) {
  window.TCN.store.setLastLesson(lesson.id);
  const reg = window.TCN.registry;
  const validTabs = ['vocab', 'hanzi', 'grammar', 'dialogues', 'practice', 'quiz'];
  let activeTab = (query && validTabs.includes(query.tab)) ? query.tab : 'vocab';
  let showPinyin = true;
  let showVn = true;
  let vocabViewMode = 'cards'; // 'cards' | 'table'
  let repeatVocabAudio = false;
  let teachZoom = false;
  let selectedHanziChar = '';
  let practiceModeFilter = 'core'; // 'core' | 'scramble' | 'listening' | 'vocab'

  function syncTabUrl(tabName) {
    try {
      const base = `#curriculum/lesson-${lesson.id}`;
      const nextHash = tabName && tabName !== 'vocab' ? `${base}?tab=${tabName}` : base;
      if (window.location.hash !== nextHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', nextHash);
      }
    } catch (e) {}
  }

  function bindDoubleMasking(container) {
    if (!container) return;
    let lastTapEl = null;
    let lastTapAt = 0;
    container.querySelectorAll('.tcn-maskable').forEach(el => {
      el.setAttribute('title', 'Nhấn đúp để ẩn/hiện riêng dòng này');
      el.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        el.classList.toggle('tcn-blur-masked');
      });
      el.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (lastTapEl === el && (now - lastTapAt) < 320) {
          e.preventDefault();
          el.classList.toggle('tcn-blur-masked');
          lastTapEl = null;
          lastTapAt = 0;
        } else {
          lastTapEl = el;
          lastTapAt = now;
        }
      }, { passive: false });
    });
  }

  function render() {
    const isDone = window.TCN.store.isLessonComplete(lesson.id);
    const lessonVocab = reg.getVocabByLessons([lesson.id]);

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <div class="flex flex-wrap items-center gap-sm">
              <a href="#curriculum" class="btn btn-soft btn-xs">← Danh sách 15 bài</a>
              <span class="tag tag-curriculum">KIẾN THỨC GỐC · BÀI ${lesson.id} / 15</span>
              ${lesson.reviewStatus === 'draft' ? '<span class="tag tag-foundation">BẢN MẪU CHỜ DUYỆT</span>' : ''}
            </div>
            <div class="flex flex-wrap gap-sm">
              ${lesson.id > 1 ? `<a href="#curriculum/lesson-${lesson.id - 1}" class="btn btn-outline btn-xs">← Bài ${lesson.id - 1}</a>` : ''}
              ${lesson.id < 15 ? `<a href="#curriculum/lesson-${lesson.id + 1}" class="btn btn-outline btn-xs">Bài ${lesson.id + 1} →</a>` : ''}
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h1 style="margin:0.25rem 0 0.15rem;"><span class="zh">${lesson.zh}</span></h1>
              <div class="flex flex-wrap items-center gap-sm" style="gap:0.3rem 0.65rem;">
                <span class="pinyin" style="font-size:1.05rem;">${lesson.pinyin}</span>
                <strong style="font-size:1.05rem;">${lesson.vn}</strong>
                ${window.TCN.audio.renderButton(lesson.zh, 'Nghe tiêu đề', 'btn-xs')}
              </div>
            </div>
            <div class="flex flex-wrap gap-sm">
              <button type="button" class="btn btn-outline btn-sm" id="lesson-ws-btn" title="Xuất file PDF / In A4 phiếu luyện viết chữ Hán Bài ${lesson.id}">🖨️ Phiếu viết Bài ${lesson.id}</button>
              ${(!window.TCN.auth || !window.TCN.auth.isConfigured() || window.TCN.auth.isTutor())
                ? `<button type="button" class="btn btn-sm ${teachZoom ? 'btn-secondary' : 'btn-outline'}" id="lesson-zoom-btn" title="Phóng to chữ Hán &amp; Pinyin khi dạy học qua Zoom / iPad">${teachZoom ? '🔍 Tắt phóng to' : '🔍 Phóng to dạy học'}</button>
                   <a href="#tutor/assignments?assignLesson=${lesson.id}" class="btn btn-outline btn-sm" id="lesson-assign-btn" title="Mở Góc gia sư để giao bài kiểm tra cho Bài ${lesson.id}">📋 Giao bài từ Bài ${lesson.id}</a>
                   <button type="button" class="btn btn-outline btn-sm" id="lesson-share-btn" title="Sao chép đường link dẫn thẳng tới Bài ${lesson.id}">🔗 Copy link</button>`
                : ''}
              ${(!window.TCN.auth || !window.TCN.auth.isTutor())
                ? `<button type="button" class="btn ${isDone ? 'btn-sage' : 'btn-primary'} btn-sm" id="lesson-done-btn">
                     ${isDone ? '✓ Đã hoàn thành Bài ' + lesson.id : 'Đánh dấu đã học xong'}
                   </button>`
                : ''}
            </div>
          </div>
        </div>
      </section>

      <section class="page-section ${teachZoom ? 'tcn-teach-zoom' : ''}">
        <div class="container two-col-layout">
          <!-- Sticky Lesson Outline Sidebar -->
          <aside class="sticky-sidebar">
            <h2 class="sidebar-title">Nội dung Bài ${lesson.id}</h2>
            <div class="sidebar-nav">
              <button type="button" class="sidebar-item ${activeTab === 'vocab' ? 'active' : ''}" data-ltab="vocab">
                <span class="num">01</span> <span>Từ vựng (${lessonVocab.length})</span>
              </button>
              <button type="button" class="sidebar-item ${activeTab === 'hanzi' ? 'active' : ''}" data-ltab="hanzi">
                <span class="num">02</span> <span>Khám phá chữ Hán</span>
              </button>
              <button type="button" class="sidebar-item ${activeTab === 'grammar' ? 'active' : ''}" data-ltab="grammar">
                <span class="num">03</span> <span>Ngữ pháp (${lesson.grammar.length})</span>
              </button>
              <button type="button" class="sidebar-item ${activeTab === 'dialogues' ? 'active' : ''}" data-ltab="dialogues">
                <span class="num">04</span> <span>Vận dụng &amp; Hội thoại (${lesson.dialogues.length})</span>
              </button>
              <button type="button" class="sidebar-item ${activeTab === 'practice' ? 'active' : ''}" data-ltab="practice">
                <span class="num">05</span> <span>Luyện tập</span>
              </button>
              <button type="button" class="sidebar-item ${activeTab === 'quiz' ? 'active' : ''}" data-ltab="quiz">
                <span class="num">06</span> <span>Ôn tập &amp; Kiểm tra</span>
              </button>
            </div>

            <div class="mt-md" style="padding-top:0.85rem;border-top:1px solid var(--sand);">
              <strong style="font-size:0.84rem;display:block;margin-bottom:0.4rem;">Mục tiêu bài học (目标)</strong>
              <ul style="margin:0;padding-left:1.1rem;font-size:0.8rem;color:var(--navy-muted);display:grid;gap:0.3rem;">
                ${lesson.objectives.map(o => `<li>${o}</li>`).join('')}
              </ul>
            </div>

            <div class="mt-md" style="padding-top:0.85rem;border-top:1px solid var(--sand);">
              <strong style="font-size:0.82rem;display:block;margin-bottom:0.4rem;">Chuyển nhanh bài học</strong>
              <select class="select" id="jump-lesson-select" style="width:100%;font-size:0.84rem;">
                ${reg.allLessons.map(l => `<option value="${l.id}" ${l.id === lesson.id ? 'selected' : ''}>Bài ${l.id}: ${l.zh}</option>`).join('')}
              </select>
            </div>
          </aside>

          <!-- Main Lesson Panel -->
          <div id="lesson-tab-mount"></div>
        </div>
      </section>
    `;

    // Bind sidebar & header controls
    mount.querySelectorAll('[data-ltab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-ltab');
        syncTabUrl(activeTab);
        render();
      });
    });

    const zoomBtn = mount.querySelector('#lesson-zoom-btn');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        teachZoom = !teachZoom;
        render();
      });
    }

    const wsLessonBtn = mount.querySelector('#lesson-ws-btn');
    if (wsLessonBtn && window.TCN.writingSheet) {
      wsLessonBtn.addEventListener('click', () => {
        window.TCN.writingSheet.open({ lessonId: lesson.id });
      });
    }

    const shareBtn = mount.querySelector('#lesson-share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        window.TCN.shareLink.copyHash(`#curriculum/lesson-${lesson.id}`, `Đã sao chép link Bài ${lesson.id}: ${lesson.zh}!`);
      });
    }

    const doneBtn = mount.querySelector('#lesson-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        const done = window.TCN.store.toggleLessonComplete(lesson.id);
        window.TCN.toast(done ? `Chúc mừng! Đã đánh dấu hoàn thành Bài ${lesson.id}.` : `Đã bỏ đánh dấu hoàn thành Bài ${lesson.id}.`);
        render();
      });
    }

    mount.querySelector('#jump-lesson-select').addEventListener('change', (e) => {
      window.location.hash = `#curriculum/lesson-${e.target.value}`;
    });

    const panel = mount.querySelector('#lesson-tab-mount');
    if (activeTab === 'vocab') renderVocabPanel(panel, lessonVocab);
    else if (activeTab === 'hanzi') renderHanziExplorePanel(panel, lesson);
    else if (activeTab === 'dialogues') renderDialoguesPanel(panel, lesson, lessonVocab);
    else if (activeTab === 'grammar') renderGrammarPanel(panel, lesson);
    else if (activeTab === 'practice') renderPracticePanel(panel, lesson);
    else if (activeTab === 'quiz') renderLessonQuizPanel(panel, lesson);
  }

  function renderVocabPanel(panel, lessonVocab) {
    const playableVocab = lessonVocab.filter(v => !v.zh.includes('～'));
    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <div>
          <span class="tag tag-curriculum">KIẾN THỨC GIÁO TRÌNH</span>
          <h2 class="serif" style="margin:0.35rem 0 0;">Từ mới Bài ${lesson.id} (${lessonVocab.length} từ)</h2>
          <p class="small-muted">Mẹo: Bấm nút <strong>Ẩn Pinyin / Nghĩa</strong> ở bên, hoặc <strong>nhấn đúp trực tiếp</strong> vào từng dòng Pinyin / Nghĩa để tự kiểm tra trí nhớ.</p>
        </div>
        <div class="flex flex-wrap gap-sm items-center">
          <button type="button" class="btn btn-xs ${showPinyin ? 'btn-secondary' : 'btn-outline'}" id="vocab-toggle-py">${showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</button>
          <button type="button" class="btn btn-xs ${showVn ? 'btn-secondary' : 'btn-outline'}" id="vocab-toggle-vn">${showVn ? 'Ẩn nghĩa' : 'Hiện nghĩa'}</button>
          <button type="button" class="btn btn-primary btn-xs" id="vocab-autoplay-btn">▶ Nghe lần lượt</button>
          <button type="button" class="btn btn-soft btn-xs" id="vocab-autoplay-stop">■ Dừng</button>
          <label class="flex items-center gap-sm small-muted" style="cursor:pointer;font-size:0.8rem;">
            <input type="checkbox" id="vocab-repeat-cb" ${repeatVocabAudio ? 'checked' : ''}> Lặp lại
          </label>
          <button type="button" class="btn btn-outline btn-xs" id="vocab-mode-toggle">
            ${vocabViewMode === 'cards' ? '☰ Dạng bảng gọn' : '▦ Dạng thẻ'}
          </button>
          <button type="button" class="btn btn-outline btn-xs" id="vocab-ws-btn">🖨️ Phiếu luyện viết Bài ${lesson.id}</button>
          <a href="#tools/flashcards/${lesson.id}" class="btn btn-outline btn-xs">🗂 Flashcard</a>
        </div>
      </div>

      ${vocabViewMode === 'cards' ? `
        <div class="vocab-grid" id="vocab-list-container">
          ${lessonVocab.map((v, vIdx) => {
            const isFav = window.TCN.store.isFavorite(v.id);
            const chars = reg.extractHanzi(v.zh);
            const featuredList = Array.isArray(lesson.featuredChars) ? lesson.featuredChars : null;
            const linkChar = featuredList ? chars.find(c => featuredList.includes(c)) : chars[0];
            const colList = Array.isArray(v.col) ? v.col.slice(0, 3) : [];
            const colExtList = Array.isArray(v.colExtended) ? v.colExtended.slice(0, 3) : [];
            const posFull = (reg.POS_FULL && reg.POS_FULL[v.pos]) ? reg.POS_FULL[v.pos] : v.pos;
            return `
              <div class="vocab-card" data-vocab-idx="${vIdx}" data-vocab-id="${v.id}">
                <div class="vocab-card-head">
                  <div>
                    <div class="vocab-hanzi hanzi-scalable">${v.zh}</div>
                    <div class="pinyin tcn-maskable ${!showPinyin ? 'tcn-blur-masked' : ''}" style="font-size:0.92rem;">${window.TCN.audio.formatPinyin(v.py)}</div>
                  </div>
                  <div class="flex gap-sm items-center">
                    <span class="tag tag-pos" title="${posFull}">${posFull !== v.pos ? `${posFull} (${v.pos})` : v.pos}</span>
                    <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-toggle="${v.id}" title="Lưu vào yêu thích">${isFav ? '★' : '☆'}</button>
                  </div>
                </div>
                <p class="vocab-meaning tcn-maskable ${!showVn ? 'tcn-blur-masked' : ''}">${v.vn}</p>
                ${v.outOfSyllabus ? '<span class="tag tag-outscope" style="align-self:start;">★ Từ vượt khung HSK 1</span>' : ''}
                ${colList.length ? `
                  <div class="small-muted" style="font-size:0.8rem;">
                    <strong>Cụm từ:</strong> ${colList.map(c => `<span class="zh">${c}</span>`).join(' · ')}
                  </div>
                ` : ''}
                ${colExtList.length ? `
                  <div class="small-muted flex flex-wrap items-center gap-xs" style="font-size:0.78rem;">
                    <span class="tag tag-extended" style="font-size:0.62rem;padding:0.1rem 0.4rem;">MỞ RỘNG</span>
                    <span>${colExtList.map(c => `<span class="zh">${c}</span>`).join(' · ')}</span>
                  </div>
                ` : ''}
                ${v.ex && v.ex.zh ? `
                  <div class="lesson-subbox" style="margin-top:0.2rem;padding:0.5rem 0.65rem;font-size:0.82rem;">
                    <div class="flex items-center justify-between gap-xs">
                      <span class="zh" style="font-size:0.95rem;font-weight:500;">${v.ex.zh}</span>
                      ${window.TCN.audio.renderButton(v.ex.zh, '', 'btn-xs')}
                    </div>
                    ${v.ex.py ? `<div class="pinyin" style="font-size:0.76rem;">${v.ex.py}</div>` : ''}
                    ${v.ex.vn ? `<div class="small-muted" style="font-size:0.78rem;">${v.ex.vn}</div>` : ''}
                  </div>
                ` : ''}
                <div class="vocab-actions">
                  ${window.TCN.audio.renderButton(v.zh, 'Nghe từ', 'btn-xs')}
                  <button type="button" class="btn btn-outline btn-xs" data-open-vocab="${v.id}">Chi tiết</button>
                  ${linkChar ? `<button type="button" class="btn btn-soft btn-xs" data-goto-hanzi="${linkChar}">🔍 Khám phá chữ “${linkChar}”</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="table-wrap" id="vocab-list-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Chữ Hán</th>
                <th>Pinyin</th>
                <th>Từ loại</th>
                <th>Nghĩa tiếng Việt</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${lessonVocab.map((v, vIdx) => {
                const isFav = window.TCN.store.isFavorite(v.id);
                const chars = reg.extractHanzi(v.zh);
                const featuredList = Array.isArray(lesson.featuredChars) ? lesson.featuredChars : null;
                const linkChar = featuredList ? chars.find(c => featuredList.includes(c)) : chars[0];
                const posFull = (reg.POS_FULL && reg.POS_FULL[v.pos]) ? reg.POS_FULL[v.pos] : v.pos;
                const colExtList = Array.isArray(v.colExtended) ? v.colExtended.slice(0, 3) : [];
                return `
                  <tr data-vocab-idx="${vIdx}" data-vocab-id="${v.id}">
                    <td>${vIdx + 1}</td>
                    <td><strong class="zh hanzi-scalable" style="font-size:calc(1.25rem * var(--hanzi-scale, 1));">${v.zh}</strong></td>
                    <td class="pinyin tcn-maskable ${!showPinyin ? 'tcn-blur-masked' : ''}">${window.TCN.audio.formatPinyin(v.py)}</td>
                    <td><span class="tag tag-pos" title="${posFull}">${posFull !== v.pos ? `${posFull} (${v.pos})` : v.pos}</span></td>
                    <td>
                      <div class="tcn-maskable ${!showVn ? 'tcn-blur-masked' : ''}">${v.vn} ${v.outOfSyllabus ? '<span class="tag tag-outscope">★</span>' : ''}</div>
                      ${colExtList.length ? `<div class="small-muted" style="font-size:0.75rem;margin-top:0.15rem;"><span class="tag tag-extended" style="font-size:0.58rem;padding:0.05rem 0.3rem;">MỞ RỘNG</span> <span class="zh">${colExtList.join(' · ')}</span></div>` : ''}
                    </td>
                    <td>
                      <div class="flex flex-wrap gap-sm items-center">
                        ${window.TCN.audio.renderButton(v.zh, '', 'btn-xs')}
                        <button type="button" class="btn btn-outline btn-xs" data-open-vocab="${v.id}">Chi tiết</button>
                        ${linkChar ? `<button type="button" class="btn btn-soft btn-xs" data-goto-hanzi="${linkChar}" title="Khám phá chữ ${linkChar}">🔍 ${linkChar}</button>` : ''}
                        <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-toggle="${v.id}">${isFav ? '★' : '☆'}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `}
    `;

    const vocabWsBtn = panel.querySelector('#vocab-ws-btn');
    if (vocabWsBtn && window.TCN.writingSheet) {
      vocabWsBtn.addEventListener('click', () => {
        window.TCN.writingSheet.open({ lessonId: lesson.id });
      });
    }

    bindDoubleMasking(panel);

    panel.querySelector('#vocab-toggle-py').addEventListener('click', () => {
      showPinyin = !showPinyin;
      renderVocabPanel(panel, lessonVocab);
    });

    panel.querySelector('#vocab-toggle-vn').addEventListener('click', () => {
      showVn = !showVn;
      renderVocabPanel(panel, lessonVocab);
    });

    panel.querySelector('#vocab-mode-toggle').addEventListener('click', () => {
      vocabViewMode = vocabViewMode === 'cards' ? 'table' : 'cards';
      renderVocabPanel(panel, lessonVocab);
    });

    panel.querySelector('#vocab-repeat-cb').addEventListener('change', (e) => {
      repeatVocabAudio = e.target.checked;
    });

    panel.querySelector('#vocab-autoplay-stop').addEventListener('click', () => {
      window.TCN.audio.stop();
    });

    panel.querySelectorAll('[data-goto-hanzi]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedHanziChar = btn.getAttribute('data-goto-hanzi') || '';
        activeTab = 'hanzi';
        syncTabUrl(activeTab);
        render();
      });
    });

    panel.querySelector('#vocab-autoplay-btn').addEventListener('click', () => {
      const items = lessonVocab.map((v, idx) => ({ v, idx })).filter(x => !x.v.zh.includes('～'));
      window.TCN.audio.speakSequence(
        items.map(x => x.v.zh),
        (seqIdx) => {
          panel.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
          if (seqIdx >= 0 && items[seqIdx]) {
            const target = panel.querySelector(`[data-vocab-id="${items[seqIdx].v.id}"]`);
            if (target) {
              target.classList.add('speaking-active');
              target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }
        },
        () => {
          window.TCN.toast(`Đã đọc xong toàn bộ từ mới Bài ${lesson.id}!`);
        },
        { gapMs: 1450, repeat: repeatVocabAudio }
      );
    });
  }

  function annotateDialogueText(text) {
    // Longest-match clickable tokenizer using centralized HSK 1 vocabulary
    const vocabList = reg.allVocab
      .filter(v => v.zh && !v.zh.includes('～') && !v.zh.includes('、'))
      .slice()
      .sort((a, b) => b.zh.length - a.zh.length);

    let out = '';
    let i = 0;
    while (i < text.length) {
      let matched = null;
      for (const v of vocabList) {
        if (text.startsWith(v.zh, i)) {
          matched = v;
          break;
        }
      }
      if (matched) {
        out += `<button type="button" class="zh-token" data-open-vocab="${matched.id}" title="${matched.py} — ${matched.vn} (Bấm xem chi tiết & viết thử)">${matched.zh}</button>`;
        i += matched.zh.length;
      } else {
        out += text[i];
        i++;
      }
    }
    return out;
  }

  function renderHanziExplorePanel(panel, lesson) {
    const allLessonChars = reg.getCharactersByLessons([lesson.id]);
    const featured = Array.isArray(lesson.featuredChars) && lesson.featuredChars.length
      ? lesson.featuredChars.map(ch => reg.getCharInfo(ch)).filter(c => c && c.char)
      : allLessonChars;
    const chars = featured.length ? featured : allLessonChars;
    if (!chars.length) {
      panel.innerHTML = `<div class="empty-state">Chưa có dữ liệu phân tích chữ Hán cho Bài ${lesson.id}.</div>`;
      return;
    }
    if (!selectedHanziChar || !chars.some(c => c.char === selectedHanziChar)) {
      selectedHanziChar = chars[0].char;
    }
    const cur = chars.find(c => c.char === selectedHanziChar) || chars[0];
    const radInfo = reg.radicalDB ? reg.radicalDB.find(r => r.glyph === cur.r || r.base === cur.r) : null;
    const rawM = String(cur.m || '');
    const memoParts = rawM.split(/—\s*Mẹo:\s*/i);
    const shortMeaning = memoParts[0].trim();
    const memoText = cur.memo
      ? String(cur.memo).trim()
      : (memoParts[1] ? memoParts[1].trim() : '');
    const confusedList = (lesson.confusedChars && Array.isArray(lesson.confusedChars[cur.char]))
      ? lesson.confusedChars[cur.char]
      : [];

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <div>
          <span class="tag tag-foundation">KIẾN THỨC BỔ TRỢ · KHÁM PHÁ CHỮ HÁN</span>
          <h2 class="serif" style="margin:0.35rem 0 0;">Cấu tạo, Bộ thủ &amp; Nét viết Bài ${lesson.id}</h2>
          <p class="small-muted" style="margin-top:0.2rem;">Chọn ${Array.isArray(lesson.featuredChars) ? `${chars.length} chữ tiêu biểu` : 'chữ'} để phân tích cấu tạo, xem hoạt ảnh thứ tự nét và luyện viết (nghĩa &amp; cách dùng xem ở mục 01 Từ vựng).</p>
        </div>
        <a href="#basics" class="btn btn-outline btn-xs">Xem lại 7 quy tắc viết nét</a>
      </div>

      <div class="card mb-md">
        <strong style="font-size:0.86rem;display:block;margin-bottom:0.55rem;">Chữ Hán trọng tâm cần phân tích (${chars.length} chữ):</strong>
        <div class="char-chip-grid">
          ${chars.map(c => `
            <button type="button" class="char-chip-btn ${c.char === cur.char ? 'active' : ''}" data-pick-hanzi="${c.char}">
              <span class="zh">${c.char}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
          <div class="flex items-center gap-md">
            <span class="zh hanzi-scalable" style="font-size:2.6rem;line-height:1;">${cur.char}</span>
            <div>
              <div class="small-muted" style="font-size:0.88rem;">Nhận diện: <strong>${shortMeaning || cur.py}</strong></div>
            </div>
          </div>
          <span class="tag tag-foundation">${cur.n} nét · Kết cấu: ${cur.s}</span>
        </div>

        <div id="lesson-hanzi-pad" class="mb-md"></div>

        <div class="grid-2 mb-md" style="gap:0.75rem;">
          <div class="lesson-subbox" style="margin-top:0;">
            <strong style="font-size:0.85rem;">Cấu tạo chữ (Kiến thức chữ Hán)</strong>
            <ul style="margin:0.4rem 0 0;padding-left:1.1rem;font-size:0.88rem;display:grid;gap:0.3rem;">
              <li><strong>Kết cấu chữ:</strong> ${cur.s}</li>
              <li><strong>Bộ thủ chính:</strong> <span class="zh" style="font-size:1.1rem;">${cur.r}</span> (${cur.rp})${radInfo ? ` — ${radInfo.meaning}` : ''}</li>
              <li><strong>Thành phần cấu tạo:</strong> ${cur.c}</li>
            </ul>
          </div>
          <div class="lesson-subbox" style="margin-top:0;">
            <strong style="font-size:0.85rem;">Gợi ý ghi nhớ (Mẹo học tập)</strong>
            <div class="small-muted" style="margin:0.4rem 0 0;font-size:0.88rem;display:grid;gap:0.35rem;">
              ${memoText
                ? `<div>${memoText}</div><div style="font-size:0.76rem;opacity:0.85;"><em>(Đây là gợi ý liên tưởng giúp dễ nhớ mặt chữ, không phải nguồn gốc lịch sử của chữ).</em></div>`
                : '<div>Chưa có mẹo ghi nhớ riêng; hãy quan sát hoạt ảnh thứ tự nét ở phía trên và tập viết trên ô 米字格.</div>'}
            </div>
          </div>
        </div>

        ${cur.o ? `
          <details class="lesson-subbox mb-md" style="margin-top:0;">
            <summary style="cursor:pointer;font-size:0.84rem;font-weight:600;">Mô tả thứ tự nét bằng lời (tham khảo thêm)</summary>
            <div class="small-muted mt-xs" style="font-size:0.84rem;">${cur.o}.</div>
          </details>
        ` : ''}

        ${confusedList.length ? `
          <div class="lesson-subbox" style="margin-top:0;">
            <strong style="font-size:0.85rem;color:var(--terracotta-dark);">⚠️ Chữ dễ nhầm lẫn</strong>
            <div class="mt-xs" style="display:grid;gap:0.35rem;">
              ${confusedList.map(cf => `
                <div class="small-muted" style="font-size:0.86rem;">
                  <strong class="zh" style="font-size:1.05rem;color:var(--navy);">${cur.char}</strong> ↔ <strong class="zh" style="font-size:1.05rem;color:var(--navy);">${cf.ch}</strong>: ${cf.note}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    panel.querySelectorAll('[data-pick-hanzi]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedHanziChar = btn.getAttribute('data-pick-hanzi');
        renderHanziExplorePanel(panel, lesson);
      });
    });

    if (window.TCN.strokeCanvas && typeof window.TCN.strokeCanvas.mountWritingPad === 'function') {
      window.TCN.strokeCanvas.mountWritingPad(panel.querySelector('#lesson-hanzi-pad'), cur.char, { compact: false, hideMeta: true });
    }
  }

  function renderDialoguesPanel(panel, lesson) {
    const situations = Array.isArray(lesson.appliedSituations) ? lesson.appliedSituations : [];
    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <div>
          <span class="tag tag-curriculum">KIẾN THỨC GỐC · VẬN DỤNG &amp; HỘI THOẠI</span>
          <h2 class="serif" style="margin:0.35rem 0 0;">Bài khóa, Mẫu câu &amp; Hội thoại</h2>
          <p class="small-muted" style="margin-top:0.2rem;">Mẹo: Bấm trực tiếp vào bất kỳ từ gạch chân nét đứt nào trong câu hội thoại để tra nghĩa, nghe và viết thử ngay!</p>
        </div>
        <div class="flex flex-wrap gap-sm">
          <button type="button" class="btn btn-xs ${showPinyin ? 'btn-secondary' : 'btn-outline'}" id="toggle-py-btn">${showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</button>
          <button type="button" class="btn btn-xs ${showVn ? 'btn-secondary' : 'btn-outline'}" id="toggle-vn-btn">${showVn ? 'Ẩn dịch nghĩa' : 'Hiện dịch nghĩa'}</button>
        </div>
      </div>

      ${lesson.dialogues.map((d, dIdx) => `
        <div class="dialogue-card" data-dialogue-card="${dIdx}">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <h3 class="serif" style="margin:0;">${d.part}</h3>
            <div class="flex gap-sm">
              <button type="button" class="btn btn-primary btn-xs" data-play-dialogue="${dIdx}">▶ Nghe toàn bộ ${d.part}</button>
              <button type="button" class="btn btn-soft btn-xs" data-stop-audio>■ Dừng</button>
            </div>
          </div>
          <div class="dialogue-context">${d.context}</div>
          <div>
            ${d.lines.map((line, lIdx) => `
              <div class="dialogue-line" data-dline="${dIdx}-${lIdx}">
                <span class="speaker-badge">${line.speaker}</span>
                <div>
                  <p class="line-zh hanzi-scalable">${annotateDialogueText(line.zh)}</p>
                  <p class="line-py tcn-maskable ${!showPinyin ? 'tcn-blur-masked' : ''}">${window.TCN.audio.formatPinyin(line.py)}</p>
                  <p class="line-vn tcn-maskable ${!showVn ? 'tcn-blur-masked' : ''}">${line.vn}</p>
                </div>
                <div>${window.TCN.audio.renderButton(line.zh, 'Nghe', 'btn-xs')}</div>
              </div>
            `).join('')}
          </div>
          ${d.note ? `
            <div class="card card-sage mt-sm" style="padding:0.8rem 1rem;font-size:0.88rem;">
              <span class="tag tag-foundation" style="margin-bottom:0.35rem;">Kiến thức bổ trợ · Tiểu Ngữ giúp sức</span>
              <div>${d.note}</div>
            </div>
          ` : ''}
        </div>
      `).join('')}

      ${situations.length ? `
        <div class="card mt-md">
          <span class="tag tag-foundation">KIẾN THỨC BỔ TRỢ · TÌNH HUỐNG VẬN DỤNG THỰC TẾ</span>
          <h3 class="serif" style="margin:0.35rem 0 0.65rem;">Mẫu câu &amp; Phản hồi theo tình huống Bài ${lesson.id}</h3>
          <div style="display:grid;gap:0.75rem;">
            ${situations.map(sit => `
              <div class="lesson-subbox" style="margin-top:0;">
                <strong style="font-size:0.92rem;">${sit.title}</strong>
                <div class="small-muted" style="font-size:0.82rem;margin-bottom:0.45rem;">${sit.context}</div>
                <div style="display:grid;gap:0.45rem;">
                  ${(sit.lines || []).map(ln => `
                    <div class="flex flex-wrap items-center justify-between gap-sm" style="background:var(--paper);padding:0.45rem 0.65rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
                      <div>
                        <span class="small-muted" style="font-size:0.76rem;font-weight:600;">${ln.speaker}:</span>
                        <span class="zh" style="font-size:1.05rem;margin-left:0.25rem;">${ln.zh}</span>
                        ${ln.py ? `<span class="pinyin tcn-maskable ${!showPinyin ? 'tcn-blur-masked' : ''}" style="font-size:0.82rem;margin-left:0.35rem;">${ln.py}</span>` : ''}
                        ${ln.vn ? `<div class="small-muted tcn-maskable ${!showVn ? 'tcn-blur-masked' : ''}" style="font-size:0.8rem;">${ln.vn}</div>` : ''}
                      </div>
                      ${window.TCN.audio.renderButton(ln.zh, 'Nghe', 'btn-xs')}
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${lesson.tongueTwister ? `
        <div class="card card-sand mt-md">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <div>
              <span class="tag tag-extended">KIẾN THỨC MỞ RỘNG · BÀI VÈ PHÁT ÂM (绕口令)</span>
              <h3 class="serif" style="margin:0.3rem 0 0;">Luyện phát âm &amp; thanh điệu</h3>
            </div>
            ${window.TCN.audio.renderButton(lesson.tongueTwister.zh, 'Nghe bài vè')}
          </div>
          <p class="zh" style="font-size:1.25rem;margin:0.4rem 0 0.2rem;">${lesson.tongueTwister.zh}</p>
          <p class="pinyin" style="margin:0 0 0.3rem;">${lesson.tongueTwister.py}</p>
          <p class="small-muted">${lesson.tongueTwister.vn}</p>
        </div>
      ` : ''}
    `;

    bindDoubleMasking(panel);
    panel.querySelector('#toggle-py-btn').addEventListener('click', () => { showPinyin = !showPinyin; renderDialoguesPanel(panel, lesson); });
    panel.querySelector('#toggle-vn-btn').addEventListener('click', () => { showVn = !showVn; renderDialoguesPanel(panel, lesson); });
    panel.querySelectorAll('[data-stop-audio]').forEach(btn => {
      btn.addEventListener('click', () => window.TCN.audio.stop());
    });
    panel.querySelectorAll('[data-play-dialogue]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dIdx = Number(btn.getAttribute('data-play-dialogue'));
        const d = lesson.dialogues[dIdx];
        window.TCN.audio.speakSequence(
          d.lines.map(x => x.zh),
          (lineIdx) => {
            panel.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
            if (lineIdx >= 0) {
              const row = panel.querySelector(`[data-dline="${dIdx}-${lineIdx}"]`);
              if (row) {
                row.classList.add('speaking-active');
                row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }
            }
          }
        );
      });
    });
  }

  function renderGrammarPanel(panel, lesson) {
    panel.innerHTML = `
      <div class="mb-md">
        <span class="tag tag-curriculum">KIẾN THỨC GỐC · NGỮ PHÁP BÀI ${lesson.id}</span>
        <h2 class="serif" style="margin:0.35rem 0 0;">Ngữ pháp, So sánh &amp; Lỗi thường gặp</h2>
      </div>

      ${lesson.grammar.map(g => `
        <div class="grammar-card">
          <h3 class="serif" style="margin:0 0 0.4rem;">${g.title}</h3>
          <div class="grammar-formula">${g.formula}</div>
          <p style="margin:0.5rem 0 0.75rem;font-size:0.95rem;">${g.explanation}</p>
          <strong style="font-size:0.86rem;">Câu ví dụ trong giáo trình:</strong>
          <ul class="example-list">
            ${g.examples.map(ex => `
              <li class="example-item">
                <div>
                  <div class="zh" style="font-size:1.08rem;font-weight:500;">${ex.zh}</div>
                  <div class="pinyin" style="font-size:0.84rem;">${ex.py}</div>
                  <div class="small-muted">${ex.vn}</div>
                </div>
                ${window.TCN.audio.renderButton(ex.zh, 'Nghe', 'btn-xs')}
              </li>
            `).join('')}
          </ul>

          ${Array.isArray(g.compare) && g.compare.length ? `
            <div class="lesson-subbox">
              <span class="tag tag-foundation">KIẾN THỨC BỔ TRỢ · SO SÁNH CÁCH DÙNG</span>
              <div class="mt-sm" style="display:grid;gap:0.55rem;">
                ${g.compare.map(c => `
                  <div>
                    <strong style="font-size:0.9rem;">${c.title}</strong>
                    ${c.same ? `<p class="small-muted" style="margin:0.15rem 0 0;"><strong>Giống nhau:</strong> ${c.same}</p>` : ''}
                    ${c.diff ? `<p class="small-muted" style="margin:0.1rem 0 0;"><strong>Khác nhau:</strong> ${c.diff}</p>` : ''}
                    ${(!c.same && !c.diff && c.detail) ? `<p class="small-muted" style="margin:0.15rem 0 0;">${c.detail}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${Array.isArray(g.commonMistakes) && g.commonMistakes.length ? `
            <div class="lesson-subbox">
              <span class="tag tag-foundation">LỖI THƯỜNG GẶP CỦA NGƯỜI VIỆT</span>
              <div class="mt-sm" style="display:grid;gap:0.5rem;">
                ${g.commonMistakes.map(m => `
                  <div class="lesson-mistake-row">
                    <div style="color:var(--terracotta-dark);font-size:0.88rem;"><strong>✕ Hay nhầm:</strong> ${m.wrong}</div>
                    <div style="color:var(--sage-deep);font-size:0.88rem;"><strong>✓ Cách đúng:</strong> ${m.right}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `).join('')}

      <div class="card card-sage mt-md">
        <span class="tag tag-extended">KIẾN THỨC MỞ RỘNG · MẸO TỰ HỌC</span>
        <p class="small-muted mt-sm" style="margin-bottom:0;">
          Hãy tự đặt lại 2–3 câu mới áp dụng cấu trúc ngữ pháp Bài ${lesson.id} và lưu vào mục <a href="#tools/notes">Ghi chú cá nhân</a> để ôn lại trước buổi học tiếp theo.
        </p>
      </div>
    `;
  }

  function renderPracticePanel(panel, lesson) {
    const ep = lesson.extraPractice || null;
    const modeBtns = [
      { id: 'core', label: 'Tổng hợp giáo trình' },
      ...(ep && Array.isArray(ep.fill) && ep.fill.length ? [{ id: 'fill', label: 'Điền từ' }] : []),
      { id: 'scramble', label: 'Sắp xếp câu' },
      { id: 'listening', label: 'Nghe hiểu' },
      ...(ep && Array.isArray(ep.reading) && ep.reading.length ? [{ id: 'reading', label: 'Đọc hiểu' }] : []),
      ...(ep && Array.isArray(ep.writing) && ep.writing.length ? [{ id: 'writing', label: 'Viết chữ Hán' }] : []),
      ...(ep && Array.isArray(ep.translation) && ep.translation.length ? [{ id: 'translation', label: 'Dịch câu' }] : []),
      ...(ep && Array.isArray(ep.speaking) && ep.speaking.length ? [{ id: 'speaking', label: 'Luyện nói' }] : []),
      { id: 'vocab', label: 'Từ vựng' }
    ];
    if (!modeBtns.some(m => m.id === practiceModeFilter)) practiceModeFilter = 'core';

    let questions = [];
    let tagLabel = `BÀI TẬP LUYỆN THÊM · BÀI ${lesson.id}`;
    if (practiceModeFilter === 'core') {
      tagLabel = `KIẾN THỨC GỐC &amp; LUYỆN NGHE · BÀI ${lesson.id}`;
      const listenQs = reg.generateQuestions({ lessonIds: [lesson.id], categories: ['listening'], count: 4 });
      questions = [
        ...(lesson.exercises || []).map((e, i) => Object.assign({ id: `ex_${i}`, category: 'Bài tập gốc giáo trình', lessonId: lesson.id }, e)),
        ...listenQs.map(q => Object.assign({}, q, { category: 'Luyện nghe (Bổ trợ)' }))
      ];
    } else if (ep && Array.isArray(ep[practiceModeFilter])) {
      questions = ep[practiceModeFilter].map((q, idx) => Object.assign({
        id: `ep_${lesson.id}_${practiceModeFilter}_${idx}`,
        lessonId: lesson.id,
        category: 'Bài tập luyện thêm'
      }, q));
    } else if (practiceModeFilter === 'vocab') {
      questions = reg.generateQuestions({ lessonIds: [lesson.id], categories: ['vocab', 'grammar'], count: 8 });
    } else if (practiceModeFilter === 'scramble') {
      questions = reg.generateQuestions({ lessonIds: [lesson.id], categories: ['scramble'], count: 6 });
    } else {
      questions = reg.generateQuestions({ lessonIds: [lesson.id], categories: ['listening'], count: 8 });
    }

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <div>
          <span class="tag ${practiceModeFilter === 'core' ? 'tag-curriculum' : 'tag-practice'}">${tagLabel}</span>
          <h2 class="serif" style="margin:0.35rem 0 0;">Luyện tập đa kỹ năng</h2>
          <p class="small-muted" style="margin-top:0.2rem;">Chọn dạng bài để luyện thêm ngay trong phạm vi từ vựng và mẫu câu Bài ${lesson.id}.</p>
        </div>
        <div class="flex flex-wrap gap-xs">
          ${modeBtns.map(m => `
            <button type="button" class="btn btn-xs ${practiceModeFilter === m.id ? 'btn-secondary' : 'btn-outline'}" data-pmode="${m.id}">${m.label}</button>
          `).join('')}
        </div>
      </div>
      <div id="lesson-practice-quiz"></div>
    `;

    panel.querySelectorAll('[data-pmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        practiceModeFilter = btn.getAttribute('data-pmode');
        renderPracticePanel(panel, lesson);
      });
    });

    const quizHost = panel.querySelector('#lesson-practice-quiz');
    if (!questions.length) {
      quizHost.innerHTML = `<div class="empty-state">Bài ${lesson.id} chưa có đủ câu cho dạng luyện tập này. Bạn hãy chọn dạng khác ở phía trên nhé!</div>`;
      return;
    }

    window.TCN.quizEngine.mountQuiz(quizHost, {
      testId: `practice_lesson_${lesson.id}_${practiceModeFilter}`,
      title: `Luyện tập Bài ${lesson.id} — ${modeBtns.find(m => m.id === practiceModeFilter).label}`,
      subtitle: 'Chế độ luyện tập: xem phản hồi và giải thích ngay sau mỗi câu.',
      questions,
      initialMode: 'practice',
      allowModeSwitch: false
    });
  }

  function renderLessonQuizPanel(panel, lesson) {
    const rev = lesson.reviewSummary;
    const qs = reg.generateQuestions({
      lessonIds: [lesson.id],
      categories: ['vocab', 'pinyin', 'listening', 'radical', 'structure', 'grammar'],
      count: 10
    });
    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <div>
          <span class="tag tag-curriculum">ÔN TẬP &amp; KIỂM TRA NGẮN BÀI ${lesson.id}</span>
          <h2 class="serif" style="margin:0.35rem 0 0;">Tổng hợp trọng tâm &amp; Kiểm tra cuối bài</h2>
        </div>
        <a href="#tests/speed?lessons=${lesson.id}&count=${Math.min(20, reg.getVocabByLessons([lesson.id]).filter(v => !v.zh.includes('～')).length)}&mode=mixed" class="btn btn-outline btn-xs">⏱ Luyện phản xạ (Speed Test) Bài ${lesson.id}</a>
      </div>
      ${rev ? `
        <div class="card card-sand mb-md">
          <strong style="font-size:0.92rem;display:block;margin-bottom:0.45rem;">📌 Kiến thức trọng tâm Bài ${lesson.id}:</strong>
          <ul style="margin:0 0 0.75rem;padding-left:1.2rem;font-size:0.9rem;display:grid;gap:0.25rem;">
            ${(rev.keyPoints || []).map(k => `<li>${k}</li>`).join('')}
          </ul>
          ${rev.keywords && rev.keywords.length ? `
            <div class="flex flex-wrap items-center gap-xs mb-sm">
              <strong style="font-size:0.84rem;">Từ khóa cần nhớ:</strong>
              ${rev.keywords.map(kw => `<button type="button" class="btn btn-soft btn-xs" data-speak="${kw}">🔊 <span class="zh">${kw}</span></button>`).join('')}
            </div>
          ` : ''}
          ${rev.commonMistakes && rev.commonMistakes.length ? `
            <div style="border-top:1px solid var(--border);padding-top:0.55rem;margin-top:0.55rem;">
              <strong style="font-size:0.84rem;color:var(--terracotta-dark);">⚠️ Nhắc lại lỗi dễ nhầm:</strong>
              <ul style="margin:0.25rem 0 0;padding-left:1.2rem;font-size:0.85rem;color:var(--navy-muted);">
                ${rev.commonMistakes.map(m => `<li>${m}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      ` : ''}
      <div id="lesson-final-quiz"></div>
    `;
    window.TCN.quizEngine.mountQuiz(panel.querySelector('#lesson-final-quiz'), {
      testId: `lesson_${lesson.id}`,
      title: `Bài kiểm tra cuối Bài ${lesson.id}: ${lesson.zh}`,
      subtitle: 'Tổng hợp Từ vựng, Pinyin, Nghe hiểu, Bộ thủ, Cấu tạo chữ và Ngữ pháp Bài ' + lesson.id,
      questions: qs,
      initialMode: 'exam',
      allowModeSwitch: true,
      onRetry: (mode) => {
        const fresh = reg.generateQuestions({
          lessonIds: [lesson.id],
          categories: ['vocab', 'pinyin', 'listening', 'radical', 'structure', 'grammar'],
          count: 10
        });
        window.TCN.quizEngine.mountQuiz(panel.querySelector('#lesson-final-quiz'), {
          testId: `lesson_${lesson.id}`,
          title: `Bài kiểm tra cuối Bài ${lesson.id}: ${lesson.zh}`,
          subtitle: 'Đề mới tạo từ kho dữ liệu Bài ' + lesson.id,
          questions: fresh,
          initialMode: mode,
          allowModeSwitch: true
        });
      }
    });
  }

  render();
}
