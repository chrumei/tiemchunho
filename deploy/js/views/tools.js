/**
 * VIEW 8: CÔNG CỤ HỌC TẬP (#tools)
 * Local browser-persisted study tools (localStorage, no login required, transparently local-only):
 * 1. Từ vựng yêu thích (favorites)
 * 2. Ghi chú cá nhân (notes)
 * 3. Thẻ ghi nhớ Flashcards (flashcards)
 * 4. Ôn tập nhanh & Sao lưu cục bộ (quick-review)
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.tools = function renderTools(mount, params) {
  const reg = window.TCN.registry;
  let activeTab = (params && params[0]) || 'summary';
  const validTabs = ['favorites', 'mistakes', 'notes', 'flashcards', 'summary', 'typing', 'notebook', 'quick-review'];
  if (!validTabs.includes(activeTab)) activeTab = 'summary';

  let flashLesson = (params && params[1]) ? String(params[1]) : 'all';

  function renderShell() {
    const st = window.TCN.store.getState();

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap gap-sm items-center">
            ${window.TCN.auth && window.TCN.auth.isLoggedIn()
              ? `<span class="tag tag-extended">☁ ĐANG ĐỒNG BỘ TÀI KHOẢN · ${window.TCN.auth.getProfile().full_name}</span>`
              : '<span class="tag tag-foundation">LƯU TRỮ CỤC BỘ TRÊN TRÌNH DUYỆT</span><span class="tag tag-pos">Đăng nhập để đồng bộ đa thiết bị</span>'}
          </div>
          <h1>Công cụ học tập</h1>
          <p class="page-lead">Bảng tổng hợp, luyện gõ, vở viết điện tử, Flashcard và Sổ từ hay sai.</p>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="tabs-bar">
            <button type="button" class="tab-btn ${activeTab === 'summary' ? 'active' : ''}" data-tooltab="summary">🔎 Tra từ &amp; Tổng hợp</button>
            <button type="button" class="tab-btn ${activeTab === 'typing' ? 'active' : ''}" data-tooltab="typing">⌨️ Luyện gõ chữ Hán</button>
            <button type="button" class="tab-btn ${activeTab === 'notebook' ? 'active' : ''}" data-tooltab="notebook">📖 Vở luyện viết</button>
            <button type="button" class="tab-btn ${activeTab === 'favorites' ? 'active' : ''}" data-tooltab="favorites">★ Yêu thích (${st.favorites.length})</button>
            <button type="button" class="tab-btn ${activeTab === 'mistakes' ? 'active' : ''}" data-tooltab="mistakes">📌 Hay sai (${st.mistakes.length})</button>
            <button type="button" class="tab-btn ${activeTab === 'notes' ? 'active' : ''}" data-tooltab="notes">📝 Ghi chú (${st.notes.length})</button>
            <button type="button" class="tab-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-tooltab="flashcards">🗂 Flashcard</button>
            <button type="button" class="tab-btn ${activeTab === 'quick-review' ? 'active' : ''}" data-tooltab="quick-review">⚡ Sao lưu</button>
          </div>
          <div id="tools-panel"></div>
        </div>
      </section>
    `;

    mount.querySelectorAll('[data-tooltab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-tooltab');
        window.history.replaceState(null, '', `#tools/${activeTab}`);
        renderShell();
      });
    });

    const panel = mount.querySelector('#tools-panel');
    if (activeTab === 'favorites') renderFavorites(panel);
    else if (activeTab === 'mistakes') renderMistakes(panel);
    else if (activeTab === 'notes') renderNotes(panel);
    else if (activeTab === 'flashcards') renderFlashcards(panel);
    else if (activeTab === 'summary') renderSummaryTable(panel);
    else if (activeTab === 'typing') renderTypingPractice(panel);
    else if (activeTab === 'notebook') renderNotebookTab(panel);
    else if (activeTab === 'quick-review') renderQuickReview(panel);
  }

  /* === 1. TỪ VỰNG YÊU THÍCH === */
  function renderFavorites(panel) {
    const favIds = window.TCN.store.getState().favorites;
    const favItems = favIds.map(id => reg.vocabById[id]).filter(Boolean);

    if (!favItems.length) {
      panel.innerHTML = `
        <div class="empty-state">
          <h3 class="serif" style="margin:0 0 0.4rem;">Chưa có từ vựng yêu thích nào</h3>
          <p>Khi học bài trong Giáo trình HSK 1 hoặc tra Từ điển, hãy bấm biểu tượng ngôi sao <strong>☆</strong> để lưu những từ bạn muốn ôn kỹ hơn.</p>
          <div class="flex gap-sm mt-md" style="justify-content:center;">
            <a href="#curriculum/lesson-1" class="btn btn-primary btn-sm">Mở Bài 1 HSK 1</a>
            <a href="#tools/summary" class="btn btn-outline btn-sm">Mở Bảng từ vựng</a>
          </div>
        </div>
      `;
      return;
    }

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
        <strong>Bạn đã lưu ${favItems.length} từ vựng yêu thích</strong>
        <div class="flex flex-wrap gap-sm">
          <button type="button" class="btn btn-outline btn-sm" id="fav-autoplay">▶ Nghe lần lượt</button>
          <button type="button" class="btn btn-soft btn-sm" id="fav-stop">■ Dừng</button>
          <button type="button" class="btn btn-primary btn-sm" id="fav-to-flash">🗂 Ôn bằng Flashcard</button>
        </div>
      </div>
      <div class="vocab-grid">
        ${favItems.map(v => `
          <div class="vocab-card" data-fav-card="${v.id}">
            <div class="vocab-card-head">
              <div>
                <div class="vocab-hanzi hanzi-scalable">${v.zh}</div>
                <div class="pinyin">${window.TCN.audio.formatPinyin(v.py)}</div>
              </div>
              <div class="flex gap-sm items-center">
                <span class="tag tag-curriculum" style="font-size:0.65rem;">Bài ${v.lessonId}</span>
                <button type="button" class="fav-btn active" data-remove-fav="${v.id}" title="Bỏ yêu thích">★</button>
              </div>
            </div>
            <p class="vocab-meaning">${v.vn}</p>
            <div class="vocab-actions">
              ${window.TCN.audio.renderButton(v.zh, 'Nghe', 'btn-xs')}
              <button type="button" class="btn btn-outline btn-xs" data-open-vocab="${v.id}">Chi tiết 12 mục</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelector('#fav-autoplay').addEventListener('click', () => {
      window.TCN.audio.speakSequence(
        favItems.map(v => v.zh),
        (i) => {
          panel.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
          if (i >= 0 && favItems[i]) {
            const card = panel.querySelector(`[data-fav-card="${favItems[i].id}"]`);
            if (card) { card.classList.add('speaking-active'); card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
          }
        },
        null,
        { gapMs: 1400 }
      );
    });
    panel.querySelector('#fav-stop').addEventListener('click', () => window.TCN.audio.stop());

    panel.querySelector('#fav-to-flash').addEventListener('click', () => {
      flashLesson = 'favorites';
      activeTab = 'flashcards';
      renderShell();
    });

    panel.querySelectorAll('[data-remove-fav]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.TCN.store.toggleFavorite(btn.getAttribute('data-remove-fav'));
        renderShell();
      });
    });
  }

  /* === 1b. SỔ TỪ HAY SAI (MISTAKE BANK) === */
  function renderMistakes(panel) {
    const records = window.TCN.store.getState().mistakes;
    const items = records
      .map(r => ({ rec: r, v: reg.vocabById[r.vocabId] }))
      .filter(x => Boolean(x.v));

    if (!items.length) {
      panel.innerHTML = `
        <div class="empty-state">
          <h3 class="serif" style="margin:0 0 0.4rem;">Sổ từ hay sai đang sạch sẽ 🎉</h3>
          <p>Mỗi khi bạn trả lời sai trong <em>Ôn tập &amp; kiểm tra</em>, <em>Vui học</em> hoặc đánh dấu <strong>“+ Lưu Sổ hay sai”</strong> sau lượt <em>Speed Test viết ra giấy</em>, từ đó sẽ tự động xuất hiện tại đây để bạn ôn tập trung.</p>
          <div class="flex flex-wrap gap-sm mt-md" style="justify-content:center;">
            <a href="#tests/speed" class="btn btn-primary btn-sm">⏱ Thử Speed Test viết ra giấy</a>
            <a href="#tests" class="btn btn-outline btn-sm">Vào Ôn tập &amp; kiểm tra</a>
          </div>
        </div>
      `;
      return;
    }

    panel.innerHTML = `
      <div class="card card-sand mb-md flex flex-wrap items-center justify-between gap-sm">
        <div>
          <strong>Có ${items.length} từ cần ôn tập trung trong Sổ từ hay sai</strong>
          <span class="small-muted" style="display:block;">Hãy nghe lại, luyện Flashcard hoặc làm riêng 1 lượt Speed Test viết ra giấy cho đúng các từ này!</span>
        </div>
        <div class="flex flex-wrap gap-sm">
          <button type="button" class="btn btn-outline btn-xs" id="mk-autoplay">▶ Nghe lần lượt</button>
          <button type="button" class="btn btn-soft btn-xs" id="mk-stop">■ Dừng</button>
          <button type="button" class="btn btn-outline btn-xs" id="mk-to-flash">🗂 Flashcard từ hay sai</button>
          <a href="#tests/speed?scope=mistakes" class="btn btn-primary btn-xs">⏱ Viết ra giấy các từ này</a>
        </div>
      </div>

      <div class="vocab-grid">
        ${items.map(({ rec, v }) => `
          <div class="vocab-card" data-mk-card="${v.id}" style="border-left:4px solid var(--terracotta);">
            <div class="vocab-card-head">
              <div>
                <div class="vocab-hanzi hanzi-scalable">${v.zh}</div>
                <div class="pinyin">${window.TCN.audio.formatPinyin(v.py)}</div>
              </div>
              <div class="flex gap-sm items-center">
                <span class="tag tag-foundation">Sai ${rec.count || 1} lần</span>
                <span class="tag tag-curriculum" style="font-size:0.65rem;">Bài ${v.lessonId}</span>
              </div>
            </div>
            <p class="vocab-meaning">${v.vn}</p>
            <div class="vocab-actions">
              ${window.TCN.audio.renderButton(v.zh, 'Nghe', 'btn-xs')}
              <button type="button" class="btn btn-outline btn-xs" data-open-vocab="${v.id}">Chi tiết</button>
              <button type="button" class="btn btn-sage btn-xs" data-resolve-mk="${v.id}">✓ Đã nhớ vững</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelector('#mk-autoplay').addEventListener('click', () => {
      window.TCN.audio.speakSequence(
        items.map(x => x.v.zh),
        (i) => {
          panel.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
          if (i >= 0 && items[i]) {
            const card = panel.querySelector(`[data-mk-card="${items[i].v.id}"]`);
            if (card) { card.classList.add('speaking-active'); card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
          }
        },
        null,
        { gapMs: 1400 }
      );
    });
    panel.querySelector('#mk-stop').addEventListener('click', () => window.TCN.audio.stop());

    panel.querySelector('#mk-to-flash').addEventListener('click', () => {
      flashLesson = 'mistakes';
      activeTab = 'flashcards';
      renderShell();
    });

    panel.querySelectorAll('[data-resolve-mk]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.TCN.store.removeMistake(btn.getAttribute('data-resolve-mk'));
        window.TCN.toast('Tuyệt vời! Đã gỡ từ này khỏi Sổ từ hay sai.');
        renderShell();
      });
    });
  }

  /* === 2. GHI CHÚ CÁ NHÂN === */
  function renderNotes(panel) {
    let editingId = null;
    let searchNote = '';

    function draw() {
      const notes = window.TCN.store.getState().notes;
      const filtered = notes.filter(n => {
        if (!searchNote) return true;
        return reg.stripTone(`${n.title} ${n.content} ${n.tag}`).includes(reg.stripTone(searchNote));
      });
      const editing = editingId ? notes.find(n => n.id === editingId) : null;

      panel.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <h3 class="serif" style="margin:0 0 0.75rem;">${editing ? 'Chỉnh sửa ghi chú' : 'Thêm ghi chú học tập mới'}</h3>
            <div style="display:grid;gap:0.75rem;">
              <input type="text" class="input" id="note-title" placeholder="Tiêu đề ghi chú (vd: Phân biệt 二 và 两)" value="${editing ? editing.title.replace(/"/g, '&quot;') : ''}">
              <select class="select" id="note-tag">
                ${['Chung', 'Nhập môn', ...reg.allLessons.map(l => `Bài ${l.id}`)].map(t => `<option value="${t}" ${editing && editing.tag === t ? 'selected' : ''}>Nhãn: ${t}</option>`).join('')}
              </select>
              <textarea class="textarea" id="note-content" placeholder="Viết câu ví dụ, mẹo nhớ chữ Hán hoặc lưu ý ngữ pháp của bạn...">${editing ? editing.content : ''}</textarea>
              <div class="flex gap-sm">
                <button type="button" class="btn btn-primary btn-sm" id="note-save-btn">${editing ? 'Lưu thay đổi' : '+ Lưu ghi chú'}</button>
                ${editing ? `<button type="button" class="btn btn-outline btn-sm" id="note-cancel-btn">Hủy sửa</button>` : ''}
              </div>
            </div>
          </div>

          <div>
            <div class="mb-sm">
              <input type="search" class="input" style="width:100%;" id="note-search" placeholder="Tìm trong ghi chú cá nhân..." value="${searchNote}">
            </div>
            ${filtered.length ? `
              <div style="display:grid;gap:0.75rem;">
                ${filtered.map(n => `
                  <div class="card">
                    <div class="flex justify-between items-center gap-sm mb-sm">
                      <span class="tag tag-pos">${n.tag}</span>
                      <span class="small-muted">${new Date(n.updatedAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <h4 class="serif" style="margin:0 0 0.35rem;">${n.title}</h4>
                    <p style="margin:0 0 0.75rem;white-space:pre-line;font-size:0.9rem;color:var(--navy-muted);">${n.content}</p>
                    <div class="flex gap-sm">
                      <button type="button" class="btn btn-outline btn-xs" data-edit-note="${n.id}">✎ Sửa</button>
                      <button type="button" class="btn btn-soft btn-xs" data-del-note="${n.id}">✕ Xóa</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="empty-state">Chưa có ghi chú nào${searchNote ? ' khớp từ khóa' : ''}. Hãy tạo ghi chú đầu tiên bên trái!</div>`}
          </div>
        </div>
      `;

      panel.querySelector('#note-save-btn').addEventListener('click', () => {
        const title = panel.querySelector('#note-title').value.trim();
        const content = panel.querySelector('#note-content').value.trim();
        const tag = panel.querySelector('#note-tag').value;
        if (!title && !content) {
          window.TCN.toast('Hãy nhập tiêu đề hoặc nội dung ghi chú.');
          return;
        }
        window.TCN.store.saveNote({ id: editingId, title: title || 'Ghi chú không tiêu đề', content, tag });
        editingId = null;
        window.TCN.toast('Đã lưu ghi chú cục bộ trên trình duyệt.');
        renderShell();
      });

      const cancelBtn = panel.querySelector('#note-cancel-btn');
      if (cancelBtn) cancelBtn.addEventListener('click', () => { editingId = null; draw(); });

      panel.querySelectorAll('[data-edit-note]').forEach(btn => {
        btn.addEventListener('click', () => { editingId = btn.getAttribute('data-edit-note'); draw(); });
      });

      panel.querySelectorAll('[data-del-note]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.TCN.store.deleteNote(btn.getAttribute('data-del-note'));
          if (editingId === btn.getAttribute('data-del-note')) editingId = null;
          window.TCN.toast('Đã xóa ghi chú.');
          renderShell();
        });
      });

      const sEl = panel.querySelector('#note-search');
      sEl.addEventListener('input', e => {
        searchNote = e.target.value;
        draw();
        const next = panel.querySelector('#note-search');
        if (next) { next.focus(); next.setSelectionRange(searchNote.length, searchNote.length); }
      });
    }

    draw();
  }

  /* === 3. FLASHCARD GHI NHỚ === */
  function renderFlashcards(panel) {
    let deck = [];
    let idx = 0;
    let flipped = false;

    function buildDeck() {
      if (flashLesson === 'favorites') {
        const favIds = window.TCN.store.getState().favorites;
        deck = favIds.map(id => reg.vocabById[id]).filter(Boolean);
      } else if (flashLesson === 'mistakes') {
        const mkIds = window.TCN.store.getMistakeIds();
        deck = mkIds.map(id => reg.vocabById[id]).filter(Boolean);
      } else if (flashLesson === 'all') {
        deck = reg.allVocab.filter(v => !v.zh.includes('～'));
      } else {
        deck = reg.getVocabByLessons([Number(flashLesson)]).filter(v => !v.zh.includes('～'));
      }
      idx = 0;
      flipped = false;
    }

    function draw() {
      const masteredSet = new Set(window.TCN.store.getState().flashcardMastered);
      const masteredInDeck = deck.filter(d => masteredSet.has(d.id)).length;

      panel.innerHTML = `
        <div class="filter-bar">
          <strong>Bộ thẻ ôn tập:</strong>
          <select class="select" id="fc-source">
            <option value="all" ${flashLesson === 'all' ? 'selected' : ''}>Tất cả từ vựng HSK 1 (${reg.allVocab.length - 1} từ)</option>
            <option value="favorites" ${flashLesson === 'favorites' ? 'selected' : ''}>★ Từ vựng yêu thích (${window.TCN.store.getState().favorites.length} từ)</option>
            <option value="mistakes" ${flashLesson === 'mistakes' ? 'selected' : ''}>📌 Sổ từ hay sai (${window.TCN.store.getMistakeIds().length} từ)</option>
            ${reg.allLessons.map(l => `<option value="${l.id}" ${String(flashLesson) === String(l.id) ? 'selected' : ''}>Bài ${l.id}: ${l.zh}</option>`).join('')}
          </select>
          <button type="button" class="btn btn-outline btn-sm" id="fc-shuffle">🔀 Xáo trộn bộ thẻ</button>
          <span class="small-muted">Đã thuộc trong bộ này: <strong>${masteredInDeck}/${deck.length}</strong></span>
        </div>
        <div id="fc-stage"></div>
      `;

      panel.querySelector('#fc-source').addEventListener('change', e => {
        flashLesson = e.target.value;
        buildDeck();
        draw();
      });
      panel.querySelector('#fc-shuffle').addEventListener('click', () => {
        deck = reg.shuffle(deck);
        idx = 0;
        flipped = false;
        draw();
      });

      const stage = panel.querySelector('#fc-stage');
      if (!deck.length) {
        stage.innerHTML = `<div class="empty-state">Bộ thẻ đang trống (hãy lưu thêm từ yêu thích hoặc chọn một bài HSK 1).</div>`;
        return;
      }

      const cur = deck[idx];
      const isMastered = masteredSet.has(cur.id);
      const isFav = window.TCN.store.isFavorite(cur.id);

      stage.innerHTML = `
        <div class="flashcard-scene">
          <div class="flashcard" id="fc-card" title="Bấm để lật thẻ">
            <div class="flex justify-between items-center" style="width:100%;margin-bottom:auto;">
              <span class="tag tag-curriculum">Bài ${cur.lessonId}</span>
              <span class="tag tag-pos">${idx + 1} / ${deck.length}</span>
              ${isMastered ? '<span class="lesson-done-pill">✓ Đã nhớ</span>' : '<span class="small-muted">Bấm thẻ để lật</span>'}
            </div>

            ${!flipped ? `
              <div style="margin:auto 0;">
                <div class="flashcard-hanzi">${cur.zh}</div>
                <p class="small-muted mt-sm">Bấm vào thẻ để xem Pinyin, nghĩa tiếng Việt &amp; câu ví dụ</p>
              </div>
            ` : `
              <div style="margin:auto 0;">
                <div class="zh" style="font-size:2.3rem;font-weight:600;color:var(--navy);">${cur.zh}</div>
                <div class="pinyin" style="font-size:1.3rem;margin:0.2rem 0;">${cur.py}</div>
                <div style="font-size:1.15rem;font-weight:700;margin-bottom:0.5rem;">${cur.vn} <span class="tag tag-pos">${cur.pos}</span></div>
                ${cur.ex ? `<p class="small-muted" style="margin:0.35rem 0 0;"><span class="zh">${cur.ex.zh}</span><br>${cur.ex.vn}</p>` : ''}
              </div>
            `}
          </div>
        </div>

        <div class="flex flex-wrap gap-sm" style="justify-content:center;">
          <button type="button" class="btn btn-outline btn-sm" id="fc-prev" ${idx === 0 ? 'disabled' : ''}>← Thẻ trước</button>
          ${window.TCN.audio.renderButton(cur.zh, 'Nghe phát âm')}
          <button type="button" class="btn ${isMastered ? 'btn-sage' : 'btn-outline'} btn-sm" id="fc-master">
            ${isMastered ? '✓ Đã thuộc từ này' : 'Đánh dấu đã thuộc'}
          </button>
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" id="fc-fav">${isFav ? '★ Đã thích' : '☆ Yêu thích'}</button>
          <button type="button" class="btn btn-outline btn-sm" data-open-vocab="${cur.id}">Chi tiết</button>
          <button type="button" class="btn btn-primary btn-sm" id="fc-next" ${idx >= deck.length - 1 ? 'disabled' : ''}>Thẻ sau →</button>
        </div>
      `;

      stage.querySelector('#fc-card').addEventListener('click', () => { flipped = !flipped; draw(); });
      stage.querySelector('#fc-prev').addEventListener('click', () => { if (idx > 0) { idx--; flipped = false; draw(); } });
      stage.querySelector('#fc-next').addEventListener('click', () => { if (idx < deck.length - 1) { idx++; flipped = false; draw(); } });
      stage.querySelector('#fc-master').addEventListener('click', () => { window.TCN.store.toggleMastered(cur.id); draw(); });
      stage.querySelector('#fc-fav').addEventListener('click', () => { window.TCN.store.toggleFavorite(cur.id); draw(); });
    }

    buildDeck();
    draw();
  }

  /* === 5. BẢNG TỔNG HỢP TỪ VỰNG & NGỮ PHÁP ÔN TẬP NHANH === */
  function renderSummaryTable(panel) {
    let subMode = 'vocab'; // 'vocab' | 'grammar'
    let lessonFilter = 'all';
    let searchKw = '';
    let hidePy = false;
    let hideVn = false;

    function draw() {
      const kw = reg.stripTone(searchKw.trim().toLowerCase());
      const lidNum = lessonFilter === 'all' ? null : Number(lessonFilter);

      let contentHtml = '';
      if (subMode === 'vocab') {
        const list = reg.allVocab.filter(v => {
          if (lidNum && v.lessonId !== lidNum) return false;
          if (!kw) return true;
          const hay = `${v.zh} ${reg.stripTone(v.py)} ${reg.stripTone(v.vn)}`.toLowerCase();
          return hay.includes(kw);
        });
        contentHtml = `
          <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
            <span class="small-muted">Hiển thị <strong>${list.length}</strong> từ vựng chuẩn New HSK 1 (3.0)</span>
            <div class="flex gap-sm">
              <button type="button" class="btn btn-xs ${hidePy ? 'btn-secondary' : 'btn-outline'}" id="sum-hide-py">${hidePy ? '👁️ Hiện Pinyin' : '🙈 Ẩn Pinyin'}</button>
              <button type="button" class="btn btn-xs ${hideVn ? 'btn-secondary' : 'btn-outline'}" id="sum-hide-vn">${hideVn ? '👁️ Hiện Nghĩa' : '🙈 Ẩn Nghĩa'}</button>
            </div>
          </div>
          <div class="sum-table-wrap">
            <table class="sum-table">
              <thead>
                <tr>
                  <th>Bài</th>
                  <th>Chữ Hán</th>
                  <th>Pinyin</th>
                  <th>Nghĩa tiếng Việt</th>
                  <th>Loại</th>
                  <th>Nghe</th>
                </tr>
              </thead>
              <tbody>
                ${list.map(v => `
                  <tr>
                    <td><span class="tag tag-pos">B${v.lessonId}</span></td>
                    <td><button type="button" class="zh sum-zh-btn" data-open-vocab="${v.id}">${v.zh}</button></td>
                    <td>${hidePy ? '<span class="sum-masked">••••</span>' : `<span class="pinyin">${window.TCN.audio ? window.TCN.audio.formatPinyin(v.py) : v.py}</span>`}</td>
                    <td>${hideVn ? '<span class="sum-masked">••••</span>' : v.vn}</td>
                    <td><span class="small-muted">${v.pos || ''}</span></td>
                    <td>${window.TCN.audio.renderButton(v.zh, 'Nghe', 'btn-xs')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      } else {
        const lessons = lidNum ? reg.allLessons.filter(l => l.id === lidNum) : reg.allLessons;
        const grammarRows = [];
        lessons.forEach(l => {
          (l.grammar || []).forEach(g => {
            const hay = `${g.title} ${g.formula || ''} ${reg.stripTone(g.explanation || '')}`.toLowerCase();
            if (!kw || hay.includes(kw)) {
              grammarRows.push({ lessonId: l.id, ...g });
            }
          });
        });
        contentHtml = `
          <div class="small-muted mb-sm">Tổng hợp <strong>${grammarRows.length}</strong> điểm ngữ pháp trọng tâm New HSK 1 (3.0)</div>
          <div style="display:grid;gap:0.75rem;">
            ${grammarRows.map(g => `
              <div class="card card-sand" style="padding:0.95rem 1.1rem;">
                <div class="flex flex-wrap justify-between items-center gap-sm mb-xs">
                  <strong style="font-size:1.02rem;color:var(--navy);">${g.title}</strong>
                  <span class="tag tag-curriculum">Bài ${g.lessonId}</span>
                </div>
                ${g.formula ? `<div class="mb-xs"><code class="sum-formula">${g.formula}</code></div>` : ''}
                <p class="small-muted" style="margin:0 0 0.5rem;">${g.explanation || ''}</p>
                ${(g.examples || []).slice(0, 2).map(ex => `
                  <div class="flex flex-wrap items-center justify-between gap-sm" style="padding:0.35rem 0.55rem;background:#FFFDF8;border-radius:8px;margin-top:0.3rem;">
                    <div>
                      <span class="zh" style="font-weight:700;">${ex.zh}</span>
                      <span class="small-muted" style="margin-left:0.4rem;">${ex.py} — ${ex.vn}</span>
                    </div>
                    ${window.TCN.audio.renderButton(ex.zh, 'Nghe', 'btn-xs')}
                  </div>
                `).join('')}
              </div>
            `).join('')}
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div>
              <span class="tag tag-curriculum">SƠ CẤP · HSK 1 (3.0)</span>
              <h2 class="serif" style="margin:0.3rem 0 0;">📚 Bảng tổng hợp ôn tập nhanh</h2>
            </div>
            <div class="flex gap-sm">
              <button type="button" class="btn btn-sm ${subMode === 'vocab' ? 'btn-primary' : 'btn-outline'}" id="sum-tab-vocab">📖 Từ vựng</button>
              <button type="button" class="btn btn-sm ${subMode === 'grammar' ? 'btn-primary' : 'btn-outline'}" id="sum-tab-grammar">📐 Ngữ pháp</button>
            </div>
          </div>

          <div class="filter-bar mb-md">
            <select class="select" id="sum-lesson-filter">
              <option value="all" ${lessonFilter === 'all' ? 'selected' : ''}>Tất cả 15 bài HSK 1</option>
              ${reg.allLessons.map(l => `<option value="${l.id}" ${String(lessonFilter) === String(l.id) ? 'selected' : ''}>Bài ${l.id}: ${l.zh}</option>`).join('')}
            </select>
            <input type="text" class="input" id="sum-search" value="${searchKw.replace(/"/g, '&quot;')}" placeholder="Tìm nhanh chữ Hán, Pinyin hoặc nghĩa..." style="flex:1;min-width:200px;">
          </div>

          ${contentHtml}
        </div>
      `;

      panel.querySelector('#sum-tab-vocab').addEventListener('click', () => { subMode = 'vocab'; draw(); });
      panel.querySelector('#sum-tab-grammar').addEventListener('click', () => { subMode = 'grammar'; draw(); });
      panel.querySelector('#sum-lesson-filter').addEventListener('change', (e) => { lessonFilter = e.target.value; draw(); });
      const sInp = panel.querySelector('#sum-search');
      sInp.addEventListener('input', (e) => { searchKw = e.target.value; draw(); });
      const hidePyBtn = panel.querySelector('#sum-hide-py');
      if (hidePyBtn) hidePyBtn.addEventListener('click', () => { hidePy = !hidePy; draw(); });
      const hideVnBtn = panel.querySelector('#sum-hide-vn');
      if (hideVnBtn) hideVnBtn.addEventListener('click', () => { hideVn = !hideVn; draw(); });
    }

    draw();
  }

  /* === 6. HỌC TỪ KIỂU ĐÁNH MÁY CHỮ HÁN (TỪ / CÂU / ĐOẠN) === */
  function renderTypingPractice(panel) {
    let level = 'word'; // 'word' | 'sentence' | 'paragraph'
    let scope = 'all';
    let items = [];
    let idx = 0;
    let correctCount = 0;
    let startMs = 0;
    let totalCharsTyped = 0;
    let finished = false;
    let isComposing = false;

    function buildRound() {
      const lessonIds = scope === '1-5' ? [1, 2, 3, 4, 5] : (scope === '6-10' ? [6, 7, 8, 9, 10] : (scope === '11-15' ? [11, 12, 13, 14, 15] : null));
      const lessons = lessonIds ? reg.allLessons.filter(l => lessonIds.includes(l.id)) : reg.allLessons;
      if (level === 'word') {
        const pool = reg.getVocabByLessons(lessonIds).filter(v => v.zh && !v.zh.includes('～'));
        items = reg.shuffle(pool).slice(0, 8).map(v => ({
          zh: v.zh,
          py: v.py,
          vn: v.vn,
          speak: v.zh
        }));
      } else if (level === 'sentence') {
        const sents = [];
        lessons.forEach(l => (l.dialogues || []).forEach(d => (d.lines || []).forEach(ln => {
          const clean = (ln.zh || '').replace(/[，。！？、,.!?“”"《》\s]/g, '');
          if (clean.length >= 3 && clean.length <= 14) {
            sents.push({ zh: clean, rawZh: ln.zh, py: ln.py, vn: ln.vn, speak: ln.zh });
          }
        })));
        items = reg.shuffle(sents).slice(0, 6);
      } else {
        const paras = [];
        lessons.forEach(l => (l.dialogues || []).forEach(d => {
          const lines = (d.lines || []).slice(0, 3);
          if (lines.length >= 2) {
            const joinedZh = lines.map(x => (x.zh || '').replace(/[，。！？、,.!?“”"《》\s]/g, '')).join('');
            paras.push({
              zh: joinedZh,
              rawZh: lines.map(x => x.zh).join(' '),
              py: lines.map(x => x.py).join(' '),
              vn: lines.map(x => x.vn).join(' / '),
              speak: lines.map(x => x.zh).join('，')
            });
          }
        }));
        items = reg.shuffle(paras).slice(0, 3);
      }
      idx = 0;
      correctCount = 0;
      totalCharsTyped = 0;
      startMs = 0;
      finished = false;
      draw();
    }

    function normalizeZh(s) {
      return String(s || '').replace(/[，。！？、,.!?“”"《》\s]/g, '').trim();
    }

    function draw() {
      if (finished) {
        const elapsedMin = Math.max(0.1, (Date.now() - startMs) / 60000);
        const cpm = Math.round(totalCharsTyped / elapsedMin);
        panel.innerHTML = `
          <div class="card text-center" style="padding:2rem;">
            <div style="font-size:2.5rem;">⌨️🎉</div>
            <h2 class="serif" style="margin:0.4rem 0;">Hoàn thành lượt luyện gõ chữ Hán!</h2>
            <p class="small-muted">Đúng: <strong>${correctCount}/${items.length}</strong> · Tốc độ trung bình: <strong>${cpm} chữ Hán/phút</strong></p>
            <button type="button" class="btn btn-primary mt-sm" id="tp-replay-btn">↻ Luyện lượt mới</button>
          </div>
        `;
        panel.querySelector('#tp-replay-btn').addEventListener('click', buildRound);
        return;
      }

      const cur = items[idx];
      if (!cur) {
        panel.innerHTML = `<div class="empty-state">Chưa có dữ liệu cho lựa chọn này.</div>`;
        return;
      }

      panel.innerHTML = `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div>
              <h2 class="serif" style="margin:0;">⌨️ Luyện gõ trực tiếp chữ Hán</h2>
              <p class="small-muted" style="margin:0.2rem 0 0;">Dùng bộ gõ tiếng Trung trên máy tính/iPad để gõ chữ Hán khớp với gợi ý bên dưới.</p>
            </div>
            <select class="select" id="tp-scope">
              <option value="all" ${scope === 'all' ? 'selected' : ''}>Toàn bộ 15 bài</option>
              <option value="1-5" ${scope === '1-5' ? 'selected' : ''}>Bài 1–5</option>
              <option value="6-10" ${scope === '6-10' ? 'selected' : ''}>Bài 6–10</option>
              <option value="11-15" ${scope === '11-15' ? 'selected' : ''}>Bài 11–15</option>
            </select>
          </div>

          <div class="flex flex-wrap gap-sm mb-md">
            <button type="button" class="btn btn-sm ${level === 'word' ? 'btn-primary' : 'btn-outline'}" data-tp-lv="word">1. Gõ Từ (8 từ)</button>
            <button type="button" class="btn btn-sm ${level === 'sentence' ? 'btn-primary' : 'btn-outline'}" data-tp-lv="sentence">2. Gõ Câu (6 câu)</button>
            <button type="button" class="btn btn-sm ${level === 'paragraph' ? 'btn-primary' : 'btn-outline'}" data-tp-lv="paragraph">3. Gõ Đoạn (3 đoạn)</button>
          </div>

          <div class="card card-sand" style="padding:1.25rem;text-align:center;">
            <div class="flex justify-between items-center mb-sm">
              <span class="tag tag-pos">Mục ${idx + 1} / ${items.length}</span>
              ${window.TCN.audio.renderButton(cur.speak, 'Nghe đọc', 'btn-xs')}
            </div>
            <div class="zh" id="tp-target-preview" style="font-size:${level === 'paragraph' ? '1.35rem' : '2.1rem'};font-weight:700;color:var(--navy);line-height:1.4;">
              ${cur.rawZh || cur.zh}
            </div>
            <div class="small-muted" style="margin:0.35rem 0;">${cur.py}</div>
            <div style="font-weight:600;color:var(--terracotta-dark);margin-bottom:0.9rem;">${cur.vn}</div>

            <input type="text" class="input zh" id="tp-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
              placeholder="Bật bộ gõ tiếng Trung và gõ chữ Hán vào đây..."
              style="width:min(540px,100%);font-size:1.35rem;text-align:center;padding:0.7rem 1rem;">
            <div id="tp-feedback" class="small-muted mt-sm">Gõ xong chọn chữ Hán trên bộ gõ, hệ thống sẽ tự kiểm tra.</div>
            <div class="mt-sm">
              <button type="button" class="btn btn-xs btn-soft" id="tp-skip-btn">Bỏ qua mục này →</button>
            </div>
          </div>
        </div>
      `;

      panel.querySelector('#tp-scope').addEventListener('change', (e) => { scope = e.target.value; buildRound(); });
      panel.querySelectorAll('[data-tp-lv]').forEach(b => {
        b.addEventListener('click', () => { level = b.getAttribute('data-tp-lv'); buildRound(); });
      });

      const inp = panel.querySelector('#tp-input');
      const fb = panel.querySelector('#tp-feedback');
      setTimeout(() => { if (inp) inp.focus(); }, 40);

      function checkInput() {
        if (!inp) return;
        if (!startMs) startMs = Date.now();
        const typed = normalizeZh(inp.value);
        const target = normalizeZh(cur.zh);
        if (!typed) {
          fb.textContent = 'Hãy gõ chữ Hán vào ô phía trên.';
          return;
        }
        if (typed === target) {
          correctCount++;
          totalCharsTyped += target.length;
          if (window.TCN.sfx) window.TCN.sfx.play('correct');
          if (idx + 1 < items.length) {
            idx++;
            draw();
          } else {
            finished = true;
            if (window.TCN.sfx) window.TCN.sfx.play('win');
            if (correctCount >= Math.ceil(items.length * 0.7) && window.TCN.store.awardGameCoins) {
              window.TCN.store.awardGameCoins(10, 'Luyện gõ chữ Hán');
            }
            draw();
          }
        } else if (target.startsWith(typed)) {
          fb.innerHTML = `<span style="color:var(--sage-dark);font-weight:600;">✓ Đang gõ đúng (${typed.length}/${target.length} chữ)…</span>`;
        } else {
          fb.innerHTML = `<span style="color:var(--terracotta-dark);font-weight:600;">✕ Chữ vừa chọn chưa khớp với mẫu, bạn kiểm tra lại nhé!</span>`;
        }
      }

      inp.addEventListener('compositionstart', () => { isComposing = true; });
      inp.addEventListener('compositionend', () => { isComposing = false; checkInput(); });
      inp.addEventListener('input', () => { if (!isComposing) checkInput(); });
      panel.querySelector('#tp-skip-btn').addEventListener('click', () => {
        if (idx + 1 < items.length) { idx++; draw(); }
        else { finished = true; draw(); }
      });
    }

    buildRound();
  }

  /* === 7. CUỐN SỔ LUYỆN VIẾT (TRÊN MÁY / IPAD & LƯU NÉT TAY THẬT) === */
  function renderNotebookTab(panel) {
    const pages = window.TCN.store.getWritingPages ? window.TCN.store.getWritingPages() : [];
    const legacyCount = window.TCN.store.getLegacyWritingPagesCount ? window.TCN.store.getLegacyWritingPagesCount() : 0;
    panel.innerHTML = `
      <div class="card mb-md">
        <div class="flex flex-wrap justify-between items-center gap-md">
          <div>
            <span class="tag tag-curriculum">TỐI ƯU IPAD &amp; APPLE PENCIL · LƯU NÉT CHỮ THẬT</span>
            <h2 class="serif" style="margin:0.35rem 0 0.25rem;">📖 Cuốn Sổ Luyện Viết Chữ Hán</h2>
            <p class="small-muted" style="margin:0;">Chọn chữ từ giáo trình để <strong>viết trực tiếp trên màn hình iPad / máy tính</strong> (giữ nguyên nét viết tay thật của bạn) hoặc <strong>xuất file PDF in A4</strong>.</p>
          </div>
          <div class="flex flex-wrap gap-sm">
            <button type="button" class="btn btn-primary" id="nb-open-digital">✍️ Mở Vở Viết Ngay Trên Máy</button>
            <button type="button" class="btn btn-outline" id="nb-open-print">🖨️ Xuất PDF / In A4</button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-sm mt-md" style="padding-top:0.75rem;border-top:1px solid var(--sand);">
          <button type="button" class="btn btn-soft btn-xs" id="nb-export-json">⬇ Sao lưu Vở viết (.json)</button>
          <label class="btn btn-soft btn-xs" style="cursor:pointer;">
            ⬆ Khôi phục Vở viết (.json)
            <input type="file" id="nb-import-json" accept="application/json" hidden>
          </label>
          ${legacyCount > 0 ? `<button type="button" class="btn btn-outline btn-xs" id="nb-migrate-legacy">📥 Nhập ${legacyCount} trang vở cũ trên máy vào tài khoản này</button>` : ''}
        </div>
      </div>

      <div class="card">
        <h3 class="serif" style="margin:0 0 0.75rem;">🗂️ Các trang vở đã lưu nét viết tay (${pages.length})</h3>
        ${!pages.length
          ? `<div class="empty-state">Bạn chưa lưu trang vở nào. Hãy bấm <strong>✍️ Mở Vở Viết Ngay Trên Máy</strong> để luyện viết và lưu lại nét chữ thật của mình nhé!</div>`
          : `
            <div class="grid-3">
              ${pages.map(p => `
                <div class="card card-sand" style="padding:0.75rem;">
                  <div class="flex justify-between items-center gap-sm mb-xs">
                    <strong style="font-size:0.9rem;">${p.title}</strong>
                    <button type="button" class="btn btn-xs btn-soft" data-nb-del="${p.id}">🗑️</button>
                  </div>
                  <div class="small-muted" style="font-size:0.76rem;margin-bottom:0.45rem;">
                    ${new Date(p.createdAt).toLocaleString('vi-VN')} · ${(p.chars || []).join(' ')}
                  </div>
                  ${p.imageDataUrl ? `<img src="${p.imageDataUrl}" alt="${p.title}" style="width:100%;border-radius:10px;border:1px solid var(--sand);background:#FFFDF7;">` : ''}
                  ${p.imageDataUrl ? `<a href="${p.imageDataUrl}" download="${p.title}.png" class="btn btn-xs btn-outline mt-sm" style="width:100%;justify-content:center;">⬇ Tải ảnh trang vở</a>` : ''}
                </div>
              `).join('')}
            </div>
          `}
      </div>
    `;

    panel.querySelector('#nb-open-digital').addEventListener('click', () => {
      if (window.TCN.digitalNotebook) {
        window.TCN.digitalNotebook.open({
          onSaved: () => renderNotebookTab(panel)
        });
      }
    });
    panel.querySelector('#nb-open-print').addEventListener('click', () => {
      if (window.TCN.writingSheet) window.TCN.writingSheet.open();
    });
    const expBtn = panel.querySelector('#nb-export-json');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        if (!window.TCN.store.exportWritingPagesJSON) return;
        const blob = new Blob([window.TCN.store.exportWritingPagesJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vo_viet_tiem_chu_nho_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        window.TCN.toast('Đã tải xuống tệp sao lưu Vở viết.');
      });
    }
    const impInp = panel.querySelector('#nb-import-json');
    if (impInp) {
      impInp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const res = window.TCN.store.importWritingPagesJSON ? window.TCN.store.importWritingPagesJSON(String(reader.result || '')) : { ok: false };
          if (res.ok) {
            window.TCN.toast(`Đã khôi phục thêm ${res.added} trang vở!`);
            renderNotebookTab(panel);
          } else {
            window.TCN.toast(res.error || 'Tệp sao lưu không hợp lệ.');
          }
        };
        reader.readAsText(file);
      });
    }
    const migBtn = panel.querySelector('#nb-migrate-legacy');
    if (migBtn) {
      migBtn.addEventListener('click', () => {
        if (window.TCN.store.migrateLegacyWritingPages) {
          const added = window.TCN.store.migrateLegacyWritingPages();
          window.TCN.toast(`Đã nhập ${added} trang vở cũ vào tài khoản hiện tại.`);
          renderNotebookTab(panel);
        }
      });
    }
    panel.querySelectorAll('[data-nb-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.TCN.store.deleteWritingPage) {
          window.TCN.store.deleteWritingPage(btn.getAttribute('data-nb-del'));
          renderNotebookTab(panel);
        }
      });
    });
  }

  /* === 4. ÔN TẬP NHANH & SAO LƯU CỤC BỘ === */
  function renderQuickReview(panel) {
    const sample = reg.shuffle(reg.allVocab.filter(v => !v.zh.includes('～'))).slice(0, 8);
    panel.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div class="card">
          <div class="flex justify-between items-center mb-sm">
            <h3 class="serif" style="margin:0;">⚡ 8 Từ ôn nhanh hôm nay</h3>
            <button type="button" class="btn btn-outline btn-xs" id="qr-refresh">↻ Đổi 8 từ khác</button>
          </div>
          <p class="small-muted mb-md">Bấm loa nghe đọc to theo từng từ — mỗi ngày ôn 5 phút để nhớ lâu.</p>
          <div style="display:grid;gap:0.55rem;">
            ${sample.map(v => `
              <div class="example-item">
                <div>
                  <strong class="zh" style="font-size:1.18rem;">${v.zh}</strong>
                  <span class="pinyin" style="margin-left:0.4rem;">${v.py}</span>
                  <div class="small-muted">${v.vn} (Bài ${v.lessonId})</div>
                </div>
                <div class="flex gap-sm">
                  ${window.TCN.audio.renderButton(v.zh, 'Nghe', 'btn-xs')}
                  <button type="button" class="btn btn-soft btn-xs" data-open-vocab="${v.id}">Chi tiết</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:grid;gap:1rem;">
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.45rem;">Tra nhanh biến điệu thường gặp</h3>
            <ul style="margin:0;padding-left:1.2rem;font-size:0.9rem;display:grid;gap:0.3rem;">
              <li><strong>3 + 3 → 2 + 3:</strong> 你好 (ní hǎo), 很好 (hén hǎo), 可以 (kéyǐ).</li>
              <li><strong>不 + thanh 4 → bú:</strong> 不是 (bú shì), 不客气 (bú kèqi), 不要 (búyào).</li>
              <li><strong>一 + thanh 4 → yí:</strong> 一个 (yí gè), 一半 (yíbàn), 一下 (yíxià).</li>
              <li><strong>一 + thanh 1/2/3 → yì:</strong> 一杯 (yì bēi), 一斤 (yì jīn), 一些 (yìxiē).</li>
            </ul>
          </div>

          <div class="card">
            <h3 class="serif" style="margin:0 0 0.45rem;">Sao lưu &amp; Khôi phục dữ liệu (.json)</h3>
            <p class="small-muted" style="margin-bottom:0.8rem;">
              Ngoài đồng bộ tự động khi đăng nhập tài khoản, bạn có thể tải tệp sao lưu thủ công (.json) để lưu trữ riêng trên máy tính.
            </p>
            <div class="flex flex-wrap gap-sm">
              <button type="button" class="btn btn-secondary btn-sm" id="export-data-btn">⬇ Tải tệp sao lưu (.json)</button>
              <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                ⬆ Nhập tệp sao lưu
                <input type="file" id="import-data-input" accept="application/json" hidden>
              </label>
            </div>
          </div>
        </div>
      </div>
    `;

    panel.querySelector('#qr-refresh').addEventListener('click', () => renderQuickReview(panel));

    panel.querySelector('#export-data-btn').addEventListener('click', () => {
      const blob = new Blob([window.TCN.store.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tiem-chu-nho-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      window.TCN.toast('Đã tải xuống tệp sao lưu dữ liệu học tập!');
    });

    panel.querySelector('#import-data-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const ok = window.TCN.store.importJSON(reader.result);
        window.TCN.toast(ok ? 'Đã khôi phục dữ liệu thành công!' : 'Tệp sao lưu không hợp lệ.');
        if (ok) renderShell();
      };
      reader.readAsText(file);
    });
  }

  renderShell();
};
