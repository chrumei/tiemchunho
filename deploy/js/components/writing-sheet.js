/**
 * WRITING PRACTICE WORKSHEET GENERATOR (Xuất phiếu luyện viết chữ Hán A4 - PDF / In)
 * - Accessible to both Students & Tutors.
 * - Supports selecting by lesson(s) (Bài 1–15) OR ticking individual characters (+ custom input, Favorites, Mistake Bank).
 * - Font modes:
 *     1. 'kaiti-compare' (Default): Kaiti handwriting grid + small Modern Sans reference badge
 *     2. 'kaiti': Pure Kaiti handwriting grid
 *     3. 'modern': Modern Sans (Noto Sans SC) grid
 * - Vector SVG Mi-zi-ge (米字格) / Tian-zi-ge (田字格) cells so print/PDF stays crisp even when Background Graphics is OFF.
 * - Optional HanziWriter step-by-step stroke order SVG strip (1 -> 2 -> 3...) with graceful offline text fallback.
 */
window.TCN = window.TCN || {};

(function () {
  const strokeCache = {}; // char -> charData | null

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cleanShortMeaning(raw) {
    if (!raw) return '';
    // Keep concise meaning before "— Mẹo:" for clean worksheet headers
    const main = String(raw).split('—')[0].trim();
    return main.length > 48 ? main.slice(0, 46).trim() + '…' : main;
  }

  async function loadStrokeData(ch) {
    if (Object.prototype.hasOwnProperty.call(strokeCache, ch)) {
      return strokeCache[ch];
    }
    if (typeof window.HanziWriter !== 'undefined' && typeof window.HanziWriter.loadCharacterData === 'function') {
      try {
        const data = await window.HanziWriter.loadCharacterData(ch);
        if (data && Array.isArray(data.strokes) && data.strokes.length) {
          strokeCache[ch] = data;
          return data;
        }
      } catch (e) {
        // fall through to fetch / null
      }
    }
    // Direct CDN fallback if HanziWriter script is still loading
    try {
      const res = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(ch)}.json`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.strokes) && data.strokes.length) {
          strokeCache[ch] = data;
          return data;
        }
      }
    } catch (e) {
      // offline
    }
    strokeCache[ch] = null;
    return null;
  }

  async function preloadStrokes(chars) {
    const unique = Array.from(new Set(chars));
    const missing = unique.filter(ch => !Object.prototype.hasOwnProperty.call(strokeCache, ch));
    if (!missing.length) return;
    // Load in batches of 8 to avoid overwhelming connections
    for (let i = 0; i < missing.length; i += 8) {
      await Promise.all(missing.slice(i, i + 8).map(loadStrokeData));
    }
  }

  function buildStrokeStripHtml(ch, info) {
    const data = strokeCache[ch];
    if (!data || !data.strokes || !data.strokes.length) {
      const textOrder = info && info.o ? info.o : 'Viết theo quy tắc ngang trước sổ sau, trên trước dưới sau.';
      return `<div class="ws-stroke-fallback"><strong>Thứ tự nét:</strong> ${escHtml(textOrder)}</div>`;
    }
    const strokes = data.strokes;
    const stepSize = strokes.length > 13 ? 21 : 24;
    const items = strokes.map((_, stepIdx) => {
      const paths = strokes.map((d, sIdx) => {
        let fill = '#E5DDD1'; // future stroke (faint guide)
        if (sIdx < stepIdx) fill = '#263B50'; // completed stroke
        else if (sIdx === stepIdx) fill = '#C98268'; // active stroke highlighted
        return `<path d="${d}" fill="${fill}"/>`;
      }).join('');
      return `
        <span class="ws-stroke-step" title="Nét ${stepIdx + 1}">
          <svg width="${stepSize}" height="${stepSize}" viewBox="0 0 1024 1024" aria-hidden="true">
            <rect x="18" y="18" width="988" height="988" rx="70" fill="#FFFFFF" stroke="#DED4C5" stroke-width="28"/>
            <g transform="scale(1, -1) translate(0, -900)">${paths}</g>
          </svg>
        </span>
      `;
    }).join('');
    return `
      <div class="ws-stroke-strip">
        <span class="ws-stroke-label">Thứ tự nét (${strokes.length}):</span>
        <div class="ws-stroke-steps">${items}</div>
      </div>
    `;
  }

  function buildCellSvg(ch, role, gridType, fontFamily) {
    // role: 'model' | 'trace' | 'blank'
    const isMizige = gridType === 'mizige';
    const guideLines = isMizige
      ? `
        <line x1="50" y1="0" x2="50" y2="100" stroke="#D5C8B7" stroke-width="0.9" stroke-dasharray="3,2.5"/>
        <line x1="0" y1="50" x2="100" y2="50" stroke="#D5C8B7" stroke-width="0.9" stroke-dasharray="3,2.5"/>
        <line x1="0" y1="0" x2="100" y2="100" stroke="#E4DACB" stroke-width="0.75" stroke-dasharray="3,3"/>
        <line x1="100" y1="0" x2="0" y2="100" stroke="#E4DACB" stroke-width="0.75" stroke-dasharray="3,3"/>
      `
      : `
        <line x1="50" y1="0" x2="50" y2="100" stroke="#D2C5B3" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>
        <line x1="0" y1="50" x2="100" y2="50" stroke="#D2C5B3" stroke-width="0.95" stroke-dasharray="3.5,2.5"/>
      `;

    let bgFill = '#FFFFFF';
    let textEl = '';
    if (role === 'model') {
      bgFill = '#FAF6EE';
      textEl = `<text x="50" y="53" text-anchor="middle" dominant-baseline="central" fill="#263B50" font-size="72" font-family="${escHtml(fontFamily)}">${escHtml(ch)}</text>`;
    } else if (role === 'trace') {
      textEl = `<text x="50" y="53" text-anchor="middle" dominant-baseline="central" fill="#C6BEB3" font-size="72" font-family="${escHtml(fontFamily)}">${escHtml(ch)}</text>`;
    }

    return `
      <svg class="ws-cell-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0.75" y="0.75" width="98.5" height="98.5" fill="${bgFill}" stroke="#9E8E7A" stroke-width="1.35"/>
        ${guideLines}
        ${textEl}
      </svg>
    `;
  }

  function getFontStack(fontMode) {
    if (fontMode === 'modern') {
      return "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
    }
    return "'KaiTi', 'STKaiti', 'Kaiti SC', 'LXGW WenKai Screen', 'BiauKai', 'DFKai-SB', 'Noto Serif SC', serif";
  }

  function getCharRowCount(state, ch) {
    if (state && state.charRows && state.charRows[ch]) {
      return Math.max(1, Math.min(10, Number(state.charRows[ch])));
    }
    return Math.max(1, Math.min(10, Number(state && state.rowsPerChar) || 1));
  }

  function buildWorksheetMarkup(state, opts = {}) {
    const forPrint = Boolean(opts.forPrint);
    const reg = window.TCN.registry;
    const chars = state.selectedChars;
    const cols = state.cellSize === 'large' ? 8 : 10;
    const defaultRows = Math.max(1, Math.min(10, Number(state.rowsPerChar) || 1));
    const traceCount = Math.max(0, Math.min(cols - 1, Number(state.traceCount)));
    const fontFamily = getFontStack(state.fontMode);
    const showCompareModern = state.fontMode === 'kaiti-compare';

    const titleText = (state.sheetTitle || '').trim() || 'Phiếu luyện viết chữ Hán';
    const subtitleText = (state.sheetSubtitle || '').trim() || `Giáo trình New HSK 1 (3.0) · ${chars.length} chữ Hán`;

    if (!chars.length) {
      return `
        <div class="ws-empty-preview">
          <div style="font-size:2rem;margin-bottom:0.4rem;">✍️</div>
          <strong>Chưa có chữ Hán nào được chọn</strong>
          <p class="small-muted" style="margin:0.35rem 0 0;">Hãy chọn ít nhất 1 bài học hoặc tích chọn chữ ở cột bên trái để xem trước phiếu luyện viết A4.</p>
        </div>
      `;
    }

    const blocksHtml = chars.map((ch, idx) => {
      const info = reg.getCharInfo(ch);
      const shortMeaning = cleanShortMeaning(info.m);
      const strokeCountLabel = info.n ? `${info.n} nét` : '';
      const radicalLabel = info.r && info.r !== 'Chưa cập nhật' ? `Bộ ${info.r}` : '';
      const metaParts = [radicalLabel, strokeCountLabel].filter(Boolean).join(' · ');

      const charRows = getCharRowCount(state, ch);
      const isCustomRow = Boolean(state.charRows && state.charRows[ch] && state.charRows[ch] !== defaultRows);

      const rowsHtml = [];
      for (let r = 0; r < charRows; r++) {
        const cells = [];
        for (let c = 0; c < cols; c++) {
          let role = 'blank';
          if (r === 0) {
            if (c === 0) role = 'model';
            else if (c <= traceCount) role = 'trace';
          } else {
            if (c === 0 && traceCount > 0) role = 'trace';
          }
          cells.push(`<div class="ws-cell">${buildCellSvg(ch, role, state.gridType, fontFamily)}</div>`);
        }
        rowsHtml.push(`<div class="ws-grid-row ws-cols-${cols}">${cells.join('')}</div>`);
      }

      const stepperHtml = forPrint ? '' : `
        <div class="ws-row-stepper no-print" title="Chỉnh số dòng luyện viết riêng cho chữ “${escHtml(ch)}” (1–10 dòng · tự ẩn khi in/xuất PDF)">
          <button type="button" class="ws-step-btn" data-ws-row-dec="${escHtml(ch)}" aria-label="Giảm số dòng chữ ${escHtml(ch)}" ${charRows <= 1 ? 'disabled' : ''}>−</button>
          <span class="ws-step-val ${isCustomRow ? 'is-custom' : ''}">${charRows} dòng</span>
          <button type="button" class="ws-step-btn" data-ws-row-inc="${escHtml(ch)}" aria-label="Tăng số dòng chữ ${escHtml(ch)}" ${charRows >= 10 ? 'disabled' : ''}>+</button>
        </div>
      `;

      const rightControlsHtml = `
        <div class="ws-char-meta-right">
          ${showCompareModern ? `
            <div class="ws-modern-ref" title="Mặt chữ hiển thị trên điện thoại / máy tính (font hiện đại)">
              <span>Chữ máy tính:</span>
              <strong class="ws-modern-glyph">${escHtml(ch)}</strong>
            </div>
          ` : ''}
          ${stepperHtml}
        </div>
      `;

      const hasTopBar = state.showMeta || showCompareModern || !forPrint;
      const isBreakable = charRows >= 6;
      return `
        <section class="ws-char-block ${isBreakable ? 'ws-breakable' : ''}">
          <div class="ws-char-head">
            ${hasTopBar ? `
              <div class="ws-char-meta">
                <div class="ws-char-meta-left">
                  <span class="ws-char-index">${idx + 1}.</span>
                  ${state.showMeta ? `
                    <span class="ws-char-py">${escHtml(info.py || '')}</span>
                    ${shortMeaning ? `<span class="ws-char-vn">— ${escHtml(shortMeaning)}</span>` : ''}
                    ${metaParts ? `<span class="ws-char-badge">${escHtml(metaParts)}</span>` : ''}
                  ` : ''}
                </div>
                ${rightControlsHtml}
              </div>
            ` : ''}
            ${state.showStrokes ? buildStrokeStripHtml(ch, info) : ''}
          </div>
          <div class="ws-grid-rows">${rowsHtml.join('')}</div>
        </section>
      `;
    }).join('');

    const fontLabel = state.fontMode === 'modern'
      ? 'Font hiện đại (Noto Sans)'
      : (state.fontMode === 'kaiti-compare' ? 'Font Khải thư + Đối chiếu chữ máy tính' : 'Font Khải thư (chuẩn tập viết)');

    return `
      <div class="ws-a4-sheet">
        <header class="ws-sheet-header">
          <div class="ws-sheet-brand">
            <div class="ws-sheet-seal">小字</div>
            <div>
              <div class="ws-sheet-brand-name">Tiệm Chữ Nhỏ · <span class="zh">小字馆</span></div>
              <h1 class="ws-sheet-title">${escHtml(titleText)}</h1>
              <div class="ws-sheet-sub">${escHtml(subtitleText)} · ${escHtml(fontLabel)}</div>
            </div>
          </div>
          <div class="ws-student-fields">
            <div>Họ tên: <span class="ws-fill-line"></span></div>
            <div>Ngày: <span class="ws-fill-line ws-fill-short"></span></div>
          </div>
        </header>

        <div class="ws-sheet-body">
          ${blocksHtml}
        </div>

        <footer class="ws-sheet-footer">
          <span>Tiệm Chữ Nhỏ — Mỗi ngày một chút tiếng Trung ♡ (每天进步一点点，中文越来越好！)</span>
          <span>${chars.length} chữ · ${state.gridType === 'mizige' ? 'Ô Mễ (米字格)' : 'Ô Điền (田字格)'}</span>
        </footer>
      </div>
    `;
  }

  /* ============================================================
     MODAL CONTROLLER
     ============================================================ */
  let modalState = null;

  function computeDefaultTitle(lessonIds, selectedChars) {
    const reg = window.TCN.registry;
    if (lessonIds.length === 1) {
      const l = reg.getLesson(lessonIds[0]);
      if (l) return `Phiếu luyện viết Bài ${l.id}: ${l.zh}`;
    } else if (lessonIds.length > 1) {
      const sorted = lessonIds.slice().sort((a, b) => a - b);
      return `Phiếu luyện viết Bài ${sorted.join(', ')}`;
    }
    return `Phiếu luyện viết chữ Hán (${selectedChars.length} chữ)`;
  }

  function computeDefaultSubtitle(lessonIds, selectedChars) {
    const reg = window.TCN.registry;
    if (lessonIds.length === 1) {
      const l = reg.getLesson(lessonIds[0]);
      if (l) return `${l.vn} · Giáo trình New HSK 1 (3.0) · ${selectedChars.length} chữ Hán`;
    }
    return `Giáo trình New HSK 1 (3.0) · ${selectedChars.length} chữ Hán tự chọn`;
  }

  function getCharsForLessons(lessonIds) {
    const reg = window.TCN.registry;
    if (!lessonIds || !lessonIds.length) return [];
    const sorted = lessonIds.slice().sort((a, b) => a - b);
    return reg.getCharactersByLessons(sorted).map(c => c.char);
  }

  function open(options = {}) {
    const reg = window.TCN.registry;
    const backdrop = document.getElementById('writing-sheet-modal-backdrop');
    const body = document.getElementById('writing-sheet-modal-body');
    if (!backdrop || !body) return;

    const initialLessons = Array.isArray(options.lessonIds)
      ? options.lessonIds.map(Number).filter(Boolean)
      : (options.lessonId ? [Number(options.lessonId)] : [1]);

    const initialChars = Array.isArray(options.chars) && options.chars.length
      ? Array.from(new Set(options.chars.filter(ch => reg.isHanzi(ch))))
      : getCharsForLessons(initialLessons);

    modalState = {
      pickTab: options.pickTab || (options.chars ? 'custom' : 'lessons'), // 'lessons' | 'custom'
      selectedLessonIds: options.chars ? [] : initialLessons.slice(),
      selectedChars: initialChars.slice(),
      customFilterLesson: initialLessons.length === 1 ? String(initialLessons[0]) : 'all',
      customQuery: '',
      customFilterMode: 'all', // 'all' | 'selected' | 'mistakes' | 'favorites'
      fontMode: 'kaiti-compare', // 'kaiti-compare' | 'kaiti' | 'modern'
      gridType: 'mizige', // 'mizige' | 'tianzige'
      cellSize: 'medium', // 'medium' (10/row) | 'large' (8/row)
      rowsPerChar: 1, // default 1..10
      charRows: {}, // per-character overrides: { '谢': 4 }
      traceCount: 3, // 0..5
      showStrokes: true,
      showMeta: true,
      titleEditedManually: false,
      sheetTitle: computeDefaultTitle(options.chars ? [] : initialLessons, initialChars),
      sheetSubtitle: computeDefaultSubtitle(options.chars ? [] : initialLessons, initialChars),
      loadingStrokes: false
    };

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    renderModal();

    if (modalState.showStrokes && modalState.selectedChars.length) {
      refreshPreviewStrokes();
    }
  }

  function close() {
    const backdrop = document.getElementById('writing-sheet-modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function syncTitleIfAuto() {
    if (!modalState || modalState.titleEditedManually) return;
    modalState.sheetTitle = computeDefaultTitle(modalState.selectedLessonIds, modalState.selectedChars);
    modalState.sheetSubtitle = computeDefaultSubtitle(modalState.selectedLessonIds, modalState.selectedChars);
    const titleInput = document.getElementById('ws-title-input');
    if (titleInput) titleInput.value = modalState.sheetTitle;
  }

  async function refreshPreviewStrokes() {
    if (!modalState || !modalState.showStrokes) return;
    const previewChars = modalState.selectedChars.slice(0, 20);
    const hasMissing = previewChars.some(ch => !Object.prototype.hasOwnProperty.call(strokeCache, ch));
    if (!hasMissing) {
      updatePreviewOnly();
      return;
    }
    modalState.loadingStrokes = true;
    updatePreviewStatus();
    await preloadStrokes(previewChars);
    if (!modalState) return;
    modalState.loadingStrokes = false;
    updatePreviewOnly();
  }

  function countCustomRowOverrides() {
    if (!modalState || !modalState.charRows) return 0;
    const def = Number(modalState.rowsPerChar) || 1;
    return modalState.selectedChars.filter(ch => modalState.charRows[ch] && modalState.charRows[ch] !== def).length;
  }

  function updatePreviewStatus() {
    const badge = document.getElementById('ws-preview-status');
    const resetBtn = document.getElementById('ws-reset-rows-btn');
    if (!modalState) return;

    if (resetBtn) {
      const customCount = countCustomRowOverrides();
      resetBtn.hidden = customCount === 0;
      resetBtn.textContent = `↺ Đặt lại đều nhau (${customCount})`;
    }

    if (!badge) return;
    if (modalState.loadingStrokes) {
      badge.textContent = 'Đang tải hình thứ tự từng nét...';
    } else {
      const rowMm = modalState.cellSize === 'large' ? 23 : 19;
      const headMm = (modalState.showMeta ? 7 : 0) + (modalState.showStrokes ? 11 : 0) + 4;
      let totalMm = 24;
      let totalRows = 0;
      modalState.selectedChars.forEach(ch => {
        const r = getCharRowCount(modalState, ch);
        totalRows += r;
        totalMm += headMm + r * rowMm;
      });
      const estPages = modalState.selectedChars.length ? Math.max(1, Math.ceil(totalMm / 265)) : 0;
      badge.textContent = modalState.selectedChars.length
        ? `${modalState.selectedChars.length} chữ · ${totalRows} dòng · dự kiến ~${estPages} trang A4`
        : '0 chữ được chọn';
    }
  }

  function updatePreviewOnly() {
    const host = document.getElementById('ws-preview-stage');
    const scroller = host ? host.closest('.ws-preview-scroll') : null;
    const prevScroll = scroller ? scroller.scrollTop : 0;
    if (!host || !modalState) return;
    host.innerHTML = buildWorksheetMarkup(modalState, { forPrint: false });
    if (scroller) scroller.scrollTop = prevScroll;

    host.querySelectorAll('[data-ws-row-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.getAttribute('data-ws-row-dec');
        const cur = getCharRowCount(modalState, ch);
        if (cur <= 1) return;
        const next = cur - 1;
        if (next === Number(modalState.rowsPerChar)) delete modalState.charRows[ch];
        else modalState.charRows[ch] = next;
        updatePreviewOnly();
        if (modalState.pickTab === 'lessons') renderPickerBody();
      });
    });

    host.querySelectorAll('[data-ws-row-inc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.getAttribute('data-ws-row-inc');
        const cur = getCharRowCount(modalState, ch);
        if (cur >= 10) return;
        const next = cur + 1;
        if (next === Number(modalState.rowsPerChar)) delete modalState.charRows[ch];
        else modalState.charRows[ch] = next;
        updatePreviewOnly();
        if (modalState.pickTab === 'lessons') renderPickerBody();
      });
    });

    updatePreviewStatus();
    const exportBtn = document.getElementById('ws-export-print-btn');
    if (exportBtn) {
      exportBtn.disabled = modalState.selectedChars.length === 0;
      exportBtn.textContent = modalState.selectedChars.length
        ? `🖨️ Xuất PDF / In A4 (${modalState.selectedChars.length} chữ)`
        : '🖨️ Chọn ít nhất 1 chữ để xuất';
    }
    const countBadge = document.getElementById('ws-selected-count');
    if (countBadge) countBadge.textContent = String(modalState.selectedChars.length);
  }

  function getStoreFilteredChars(kind) {
    const reg = window.TCN.registry;
    const st = window.TCN.store.getState();
    const ids = kind === 'mistakes'
      ? (window.TCN.store.getMistakeIds ? window.TCN.store.getMistakeIds() : (st.mistakes || []).map(m => m.vocabId).filter(Boolean))
      : (st.favorites || []);
    const seen = new Set();
    const res = [];
    ids.forEach(id => {
      const v = reg.vocabById[id];
      if (!v) return;
      reg.extractHanzi(v.zh).forEach(ch => {
        if (!seen.has(ch)) {
          seen.add(ch);
          res.push(ch);
        }
      });
    });
    return res;
  }

  function renderPickerBody() {
    const host = document.getElementById('ws-picker-body');
    if (!host || !modalState) return;
    const reg = window.TCN.registry;
    const selectedSet = new Set(modalState.selectedChars);

    if (modalState.pickTab === 'lessons') {
      const lessonSet = new Set(modalState.selectedLessonIds);
      const currentChars = modalState.selectedChars;

      host.innerHTML = `
        <div class="ws-quick-row">
          <button type="button" class="btn btn-soft btn-xs" id="ws-pick-mistakes">📌 Từ hay sai của tôi</button>
          <button type="button" class="btn btn-soft btn-xs" id="ws-pick-favs">★ Từ yêu thích</button>
          <button type="button" class="btn btn-soft btn-xs" id="ws-clear-all">✕ Bỏ chọn hết</button>
        </div>

        <div class="ws-lesson-chips">
          ${reg.allLessons.map(l => {
            const active = lessonSet.has(l.id);
            const count = reg.getCharactersByLessons([l.id]).length;
            return `
              <button type="button" class="ws-lesson-chip ${active ? 'active' : ''}" data-ws-lesson="${l.id}" title="Bài ${l.id}: ${escHtml(l.zh)} — ${escHtml(l.vn)} (${count} chữ)">
                <strong>Bài ${l.id}</strong>
                <span>${count} chữ</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="ws-selected-tray">
          <div class="flex items-center justify-between gap-sm mb-sm">
            <strong style="font-size:0.84rem;">Chữ trong phiếu (${currentChars.length} chữ) — bấm vào chữ để bỏ/giữ:</strong>
          </div>
          ${currentChars.length ? `
            <div class="ws-char-pills">
              ${currentChars.map(ch => {
                const info = reg.getCharInfo(ch);
                const rCount = getCharRowCount(modalState, ch);
                const isCustom = Boolean(modalState.charRows[ch] && modalState.charRows[ch] !== Number(modalState.rowsPerChar));
                return `
                  <button type="button" class="ws-char-pill ${isCustom ? 'ws-pill-custom' : ''}" data-ws-remove-char="${escHtml(ch)}" title="${escHtml(info.py)} — ${escHtml(cleanShortMeaning(info.m))} · ${rCount} dòng (Bấm để bỏ)">
                    <span class="zh">${escHtml(ch)}</span>
                    ${isCustom ? `<span class="ws-pill-rows">${rCount}d</span>` : ''}
                    <span class="ws-pill-x" aria-hidden="true">×</span>
                  </button>
                `;
              }).join('')}
            </div>
          ` : '<p class="small-muted" style="margin:0;">Bấm chọn 1 hoặc nhiều bài phía trên để tự động lấy toàn bộ chữ Hán của bài đó.</p>'}
        </div>
      `;

      host.querySelectorAll('[data-ws-lesson]').forEach(btn => {
        btn.addEventListener('click', () => {
          const lid = Number(btn.getAttribute('data-ws-lesson'));
          const idx = modalState.selectedLessonIds.indexOf(lid);
          if (idx >= 0) modalState.selectedLessonIds.splice(idx, 1);
          else modalState.selectedLessonIds.push(lid);
          modalState.selectedChars = getCharsForLessons(modalState.selectedLessonIds);
          syncTitleIfAuto();
          renderPickerBody();
          updatePreviewOnly();
          if (modalState.showStrokes) refreshPreviewStrokes();
        });
      });

      host.querySelectorAll('[data-ws-remove-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = btn.getAttribute('data-ws-remove-char');
          modalState.selectedChars = modalState.selectedChars.filter(c => c !== ch);
          syncTitleIfAuto();
          renderPickerBody();
          updatePreviewOnly();
        });
      });

      host.querySelector('#ws-pick-mistakes').addEventListener('click', () => {
        const list = getStoreFilteredChars('mistakes');
        if (!list.length) {
          window.TCN.toast('Sổ từ hay sai của bạn hiện chưa có từ nào!');
          return;
        }
        modalState.selectedLessonIds = [];
        modalState.selectedChars = list;
        if (!modalState.titleEditedManually) {
          modalState.sheetTitle = 'Phiếu luyện viết: Sổ từ hay sai';
          modalState.sheetSubtitle = `Ôn luyện chữ dễ nhầm · ${list.length} chữ Hán`;
          const ti = document.getElementById('ws-title-input');
          if (ti) ti.value = modalState.sheetTitle;
        }
        renderPickerBody();
        updatePreviewOnly();
        if (modalState.showStrokes) refreshPreviewStrokes();
      });

      host.querySelector('#ws-pick-favs').addEventListener('click', () => {
        const list = getStoreFilteredChars('favorites');
        if (!list.length) {
          window.TCN.toast('Bạn chưa đánh dấu từ yêu thích nào!');
          return;
        }
        modalState.selectedLessonIds = [];
        modalState.selectedChars = list;
        if (!modalState.titleEditedManually) {
          modalState.sheetTitle = 'Phiếu luyện viết: Từ yêu thích';
          modalState.sheetSubtitle = `Từ đã lưu · ${list.length} chữ Hán`;
          const ti = document.getElementById('ws-title-input');
          if (ti) ti.value = modalState.sheetTitle;
        }
        renderPickerBody();
        updatePreviewOnly();
        if (modalState.showStrokes) refreshPreviewStrokes();
      });

      host.querySelector('#ws-clear-all').addEventListener('click', () => {
        modalState.selectedLessonIds = [];
        modalState.selectedChars = [];
        syncTitleIfAuto();
        renderPickerBody();
        updatePreviewOnly();
      });
      return;
    }

    // Tab 2: Tích chọn từng chữ tự do
    let pool = reg.getCharactersByLessons(
      modalState.customFilterLesson === 'all' ? null : [Number(modalState.customFilterLesson)]
    );

    if (modalState.customFilterMode === 'selected') {
      // Include any custom-typed characters outside HSK 1 pool too
      const poolMap = new Map(pool.map(c => [c.char, c]));
      pool = modalState.selectedChars.map(ch => poolMap.get(ch) || reg.getCharInfo(ch));
    } else if (modalState.customFilterMode === 'mistakes') {
      const mSet = new Set(getStoreFilteredChars('mistakes'));
      pool = pool.filter(c => mSet.has(c.char));
    } else if (modalState.customFilterMode === 'favorites') {
      const fSet = new Set(getStoreFilteredChars('favorites'));
      pool = pool.filter(c => fSet.has(c.char));
    }

    if (modalState.customQuery.trim()) {
      const q = reg.stripTone(modalState.customQuery.trim());
      pool = pool.filter(c => reg.stripTone(`${c.char} ${c.py} ${c.m} ${c.r}`).includes(q));
    }

    host.innerHTML = `
      <div class="ws-custom-filters">
        <select class="select" id="ws-custom-lesson" style="font-size:0.82rem;padding:0.42rem 0.6rem;">
          <option value="all" ${modalState.customFilterLesson === 'all' ? 'selected' : ''}>Tất cả 15 bài (${reg.getCharactersByLessons(null).length} chữ)</option>
          ${reg.allLessons.map(l => `<option value="${l.id}" ${String(l.id) === String(modalState.customFilterLesson) ? 'selected' : ''}>Bài ${l.id}: ${escHtml(l.zh)}</option>`).join('')}
        </select>
        <input type="search" class="input" id="ws-custom-search" placeholder="Tìm chữ / Pinyin / nghĩa..." value="${escHtml(modalState.customQuery)}" style="font-size:0.82rem;padding:0.42rem 0.65rem;">
      </div>

      <div class="ws-quick-row">
        <button type="button" class="btn ${modalState.customFilterMode === 'all' ? 'btn-primary' : 'btn-soft'} btn-xs" data-ws-fmode="all">Tất cả</button>
        <button type="button" class="btn ${modalState.customFilterMode === 'selected' ? 'btn-primary' : 'btn-soft'} btn-xs" data-ws-fmode="selected">Đã tích (${modalState.selectedChars.length})</button>
        <button type="button" class="btn ${modalState.customFilterMode === 'mistakes' ? 'btn-primary' : 'btn-soft'} btn-xs" data-ws-fmode="mistakes">Hay sai</button>
        <button type="button" class="btn ${modalState.customFilterMode === 'favorites' ? 'btn-primary' : 'btn-soft'} btn-xs" data-ws-fmode="favorites">Yêu thích</button>
      </div>

      <div class="flex items-center justify-between gap-sm mb-sm" style="font-size:0.78rem;">
        <span class="small-muted">Đang hiện ${pool.length} chữ — bấm để tích/bỏ tích:</span>
        <div class="flex gap-sm">
          <button type="button" class="btn btn-outline btn-xs" id="ws-check-visible">✓ Tích nhóm này</button>
          <button type="button" class="btn btn-soft btn-xs" id="ws-uncheck-visible">✕ Bỏ nhóm này</button>
        </div>
      </div>

      <div class="ws-char-grid">
        ${pool.length ? pool.map(c => {
          const checked = selectedSet.has(c.char);
          return `
            <button type="button" class="ws-char-tile ${checked ? 'checked' : ''}" data-ws-toggle-char="${escHtml(c.char)}" title="${escHtml(c.py)} — ${escHtml(cleanShortMeaning(c.m))}">
              <span class="ws-tile-check">${checked ? '✓' : ''}</span>
              <span class="ws-tile-zh">${escHtml(c.char)}</span>
              <span class="ws-tile-py">${escHtml(c.py || '')}</span>
            </button>
          `;
        }).join('') : '<div class="small-muted" style="grid-column:1/-1;padding:1rem;text-align:center;">Không có chữ phù hợp bộ lọc.</div>'}
      </div>

      <div class="ws-add-custom-box">
        <label for="ws-extra-input" class="small-muted" style="display:block;font-size:0.78rem;margin-bottom:0.3rem;">
          Hoặc gõ thêm chữ Hán bất kỳ (vd: 爸爸妈妈):
        </label>
        <div class="flex gap-sm">
          <input type="text" class="input input-grow" id="ws-extra-input" placeholder="Nhập chữ Hán muốn thêm vào phiếu..." style="font-size:0.84rem;padding:0.42rem 0.65rem;">
          <button type="button" class="btn btn-outline btn-xs" id="ws-extra-add-btn">+ Thêm</button>
        </div>
      </div>
    `;

    host.querySelector('#ws-custom-lesson').addEventListener('change', (e) => {
      modalState.customFilterLesson = e.target.value;
      renderPickerBody();
    });

    const searchEl = host.querySelector('#ws-custom-search');
    searchEl.addEventListener('input', (e) => {
      modalState.customQuery = e.target.value;
      renderPickerBody();
      const ref = document.getElementById('ws-custom-search');
      if (ref) { ref.focus(); ref.setSelectionRange(modalState.customQuery.length, modalState.customQuery.length); }
    });

    host.querySelectorAll('[data-ws-fmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        modalState.customFilterMode = btn.getAttribute('data-ws-fmode');
        renderPickerBody();
      });
    });

    host.querySelectorAll('[data-ws-toggle-char]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.getAttribute('data-ws-toggle-char');
        modalState.selectedLessonIds = [];
        if (selectedSet.has(ch)) {
          modalState.selectedChars = modalState.selectedChars.filter(c => c !== ch);
        } else {
          modalState.selectedChars.push(ch);
        }
        syncTitleIfAuto();
        renderPickerBody();
        updatePreviewOnly();
        if (modalState.showStrokes) refreshPreviewStrokes();
      });
    });

    host.querySelector('#ws-check-visible').addEventListener('click', () => {
      const set = new Set(modalState.selectedChars);
      pool.forEach(c => set.add(c.char));
      modalState.selectedChars = Array.from(set);
      syncTitleIfAuto();
      renderPickerBody();
      updatePreviewOnly();
      if (modalState.showStrokes) refreshPreviewStrokes();
    });

    host.querySelector('#ws-uncheck-visible').addEventListener('click', () => {
      const removeSet = new Set(pool.map(c => c.char));
      modalState.selectedChars = modalState.selectedChars.filter(c => !removeSet.has(c));
      if (!modalState.selectedChars.length) modalState.selectedLessonIds = [];
      syncTitleIfAuto();
      renderPickerBody();
      updatePreviewOnly();
    });

    const addCustom = () => {
      const input = host.querySelector('#ws-extra-input');
      const found = reg.extractHanzi(input.value);
      if (!found.length) {
        window.TCN.toast('Hãy nhập ít nhất 1 chữ Hán (ví dụ: 你好).');
        return;
      }
      const set = new Set(modalState.selectedChars);
      let addedCount = 0;
      found.forEach(ch => {
        if (!set.has(ch)) {
          set.add(ch);
          addedCount++;
        }
      });
      modalState.selectedChars = Array.from(set);
      modalState.selectedLessonIds = [];
      input.value = '';
      syncTitleIfAuto();
      renderPickerBody();
      updatePreviewOnly();
      if (modalState.showStrokes) refreshPreviewStrokes();
      window.TCN.toast(addedCount ? `Đã thêm ${addedCount} chữ vào phiếu luyện viết.` : 'Các chữ này đã có sẵn trong phiếu.');
    };

    host.querySelector('#ws-extra-add-btn').addEventListener('click', addCustom);
    host.querySelector('#ws-extra-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); addCustom(); }
    });
  }

  function renderModal() {
    const body = document.getElementById('writing-sheet-modal-body');
    if (!body || !modalState) return;

    body.innerHTML = `
      <div class="ws-studio-layout">
        <!-- Left Column: Selection + Settings -->
        <div class="ws-controls-col">
          <div class="ws-section-card">
            <div class="flex items-center justify-between gap-sm mb-sm">
              <strong style="font-size:0.92rem;">1. Chọn chữ luyện viết</strong>
              <span class="tag tag-curriculum">Đã chọn: <span id="ws-selected-count">${modalState.selectedChars.length}</span> chữ</span>
            </div>

            <div class="ws-mode-tabs mb-sm">
              <button type="button" class="tab-btn ${modalState.pickTab === 'lessons' ? 'active' : ''}" data-ws-ptab="lessons" style="flex:1;padding:0.42rem 0.6rem;font-size:0.82rem;">📚 Theo từng bài</button>
              <button type="button" class="tab-btn ${modalState.pickTab === 'custom' ? 'active' : ''}" data-ws-ptab="custom" style="flex:1;padding:0.42rem 0.6rem;font-size:0.82rem;">☑️ Tích từng chữ</button>
            </div>

            <div id="ws-picker-body"></div>
          </div>

          <div class="ws-section-card">
            <strong style="font-size:0.92rem;display:block;margin-bottom:0.65rem;">2. Tùy chỉnh phiếu A4 trước khi xuất</strong>

            <div class="ws-opt-group">
              <label class="ws-opt-label" for="ws-title-input">Tiêu đề phiếu</label>
              <input type="text" class="input" id="ws-title-input" value="${escHtml(modalState.sheetTitle)}" style="width:100%;font-size:0.85rem;padding:0.42rem 0.65rem;">
            </div>

            <div class="ws-opt-group">
              <label class="ws-opt-label" for="ws-font-select">Kiểu font chữ Hán</label>
              <select class="select" id="ws-font-select" style="width:100%;font-size:0.84rem;">
                <option value="kaiti-compare" ${modalState.fontMode === 'kaiti-compare' ? 'selected' : ''}>Khải thư (chuẩn viết tay) + Kèm mẫu nhỏ chữ máy tính</option>
                <option value="kaiti" ${modalState.fontMode === 'kaiti' ? 'selected' : ''}>Chỉ Khải thư (thuần vở tập viết)</option>
                <option value="modern" ${modalState.fontMode === 'modern' ? 'selected' : ''}>Chữ hiện đại (Noto Sans — giống điện thoại/máy tính)</option>
              </select>
            </div>

            <div class="ws-opt-grid-2">
              <div class="ws-opt-group">
                <label class="ws-opt-label" for="ws-grid-select">Kiểu ô kẻ</label>
                <select class="select" id="ws-grid-select" style="width:100%;font-size:0.83rem;">
                  <option value="mizige" ${modalState.gridType === 'mizige' ? 'selected' : ''}>Ô Mễ (米字格)</option>
                  <option value="tianzige" ${modalState.gridType === 'tianzige' ? 'selected' : ''}>Ô Điền (田字格)</option>
                </select>
              </div>
              <div class="ws-opt-group">
                <label class="ws-opt-label" for="ws-size-select">Cỡ ô viết</label>
                <select class="select" id="ws-size-select" style="width:100%;font-size:0.83rem;">
                  <option value="medium" ${modalState.cellSize === 'medium' ? 'selected' : ''}>Vừa (10 ô/dòng)</option>
                  <option value="large" ${modalState.cellSize === 'large' ? 'selected' : ''}>To cho người mới (8 ô/dòng)</option>
                </select>
              </div>
              <div class="ws-opt-group">
                <label class="ws-opt-label" for="ws-rows-select">Số dòng mặc định / chữ</label>
                <select class="select" id="ws-rows-select" style="width:100%;font-size:0.83rem;">
                  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option value="${n}" ${modalState.rowsPerChar === n ? 'selected' : ''}>${n} dòng / chữ</option>`).join('')}
                </select>
              </div>
              <div class="ws-opt-group">
                <label class="ws-opt-label" for="ws-trace-select">Số ô chữ mờ tô theo</label>
                <select class="select" id="ws-trace-select" style="width:100%;font-size:0.83rem;">
                  ${[0, 2, 3, 4, 5].map(n => `<option value="${n}" ${modalState.traceCount === n ? 'selected' : ''}>${n === 0 ? 'Không chữ mờ' : n + ' ô tô mờ'}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="ws-toggles-box">
              <label class="ws-check-row">
                <input type="checkbox" id="ws-show-strokes" ${modalState.showStrokes ? 'checked' : ''}>
                <span><strong>Hiện thứ tự từng nét (1 → 2 → 3…)</strong> <em class="small-muted">(tắt để in được nhiều chữ/trang hơn)</em></span>
              </label>
              <label class="ws-check-row">
                <input type="checkbox" id="ws-show-meta" ${modalState.showMeta ? 'checked' : ''}>
                <span>Hiện Pinyin, nghĩa tiếng Việt, bộ thủ &amp; số nét</span>
              </label>
            </div>

            <div class="ws-export-bar">
              <div class="flex flex-wrap gap-sm">
                <button type="button" class="btn btn-secondary" id="ws-open-digital-btn" style="flex:1;" ${modalState.selectedChars.length ? '' : 'disabled'}>
                  ✍️ Viết ngay trên máy / iPad
                </button>
                <button type="button" class="btn btn-primary" id="ws-export-print-btn" style="flex:1;" ${modalState.selectedChars.length ? '' : 'disabled'}>
                  🖨️ Xuất PDF / In A4 (${modalState.selectedChars.length} chữ)
                </button>
              </div>
              <p class="small-muted" style="margin:0.45rem 0 0;font-size:0.76rem;text-align:center;">
                Chọn <strong>Viết ngay trên máy</strong> để luyện bằng Apple Pencil / ngón tay và lưu nét chữ thật, hoặc <strong>Xuất PDF / In A4</strong> để in ra giấy.
              </p>
            </div>
          </div>
        </div>

        <!-- Right Column: Live A4 Preview -->
        <div class="ws-preview-col">
          <div class="ws-preview-toolbar">
            <div>
              <strong style="font-size:0.9rem;">Xem trước phiếu A4</strong>
              <span class="small-muted" id="ws-preview-status" style="margin-left:0.5rem;font-size:0.8rem;"></span>
            </div>
            <div class="flex items-center gap-sm">
              <button type="button" class="btn btn-soft btn-xs" id="ws-reset-rows-btn" hidden>↺ Đặt lại đều nhau</button>
              <span class="tag tag-foundation">Khổ giấy A4 đứng</span>
            </div>
          </div>
          <p class="small-muted" style="margin:-0.25rem 0 0.5rem;font-size:0.76rem;">
            Mẹo: Bấm nút <strong>− / +</strong> ngay góc phải từng chữ bên dưới để chỉnh số dòng riêng (tối đa 10 dòng/chữ) — các nút này sẽ tự ẩn khi xuất PDF/In.
          </p>
          <div class="ws-preview-scroll">
            <div id="ws-preview-stage"></div>
          </div>
        </div>
      </div>
    `;

    // Bind picker mode tabs
    body.querySelectorAll('[data-ws-ptab]').forEach(btn => {
      btn.addEventListener('click', () => {
        modalState.pickTab = btn.getAttribute('data-ws-ptab');
        body.querySelectorAll('[data-ws-ptab]').forEach(b => b.classList.toggle('active', b === btn));
        renderPickerBody();
      });
    });

    // Bind worksheet settings
    body.querySelector('#ws-title-input').addEventListener('input', (e) => {
      modalState.sheetTitle = e.target.value;
      modalState.titleEditedManually = true;
      updatePreviewOnly();
    });

    body.querySelector('#ws-font-select').addEventListener('change', (e) => {
      modalState.fontMode = e.target.value;
      updatePreviewOnly();
    });

    body.querySelector('#ws-grid-select').addEventListener('change', (e) => {
      modalState.gridType = e.target.value;
      updatePreviewOnly();
    });

    body.querySelector('#ws-size-select').addEventListener('change', (e) => {
      modalState.cellSize = e.target.value;
      updatePreviewOnly();
    });

    body.querySelector('#ws-rows-select').addEventListener('change', (e) => {
      modalState.rowsPerChar = Number(e.target.value);
      updatePreviewOnly();
      if (modalState.pickTab === 'lessons') renderPickerBody();
    });

    body.querySelector('#ws-reset-rows-btn').addEventListener('click', () => {
      modalState.charRows = {};
      updatePreviewOnly();
      if (modalState.pickTab === 'lessons') renderPickerBody();
      window.TCN.toast(`Đã đưa tất cả chữ về mặc định ${modalState.rowsPerChar} dòng / chữ.`);
    });

    body.querySelector('#ws-trace-select').addEventListener('change', (e) => {
      modalState.traceCount = Number(e.target.value);
      updatePreviewOnly();
    });

    body.querySelector('#ws-show-strokes').addEventListener('change', (e) => {
      modalState.showStrokes = e.target.checked;
      updatePreviewOnly();
      if (modalState.showStrokes) refreshPreviewStrokes();
    });

    body.querySelector('#ws-show-meta').addEventListener('change', (e) => {
      modalState.showMeta = e.target.checked;
      updatePreviewOnly();
    });

    body.querySelector('#ws-export-print-btn').addEventListener('click', handleExportPrint);
    const digBtn = body.querySelector('#ws-open-digital-btn');
    if (digBtn) {
      digBtn.addEventListener('click', () => {
        const picked = modalState.selectedChars.slice();
        const gType = modalState.gridType || 'mizi';
        close();
        if (window.TCN.digitalNotebook) {
          window.TCN.digitalNotebook.open({ chars: picked, gridType: gType });
        }
      });
    }

    renderPickerBody();
    updatePreviewOnly();
  }

  async function handleExportPrint() {
    if (!modalState || !modalState.selectedChars.length) return;
    const btn = document.getElementById('ws-export-print-btn');
    const printRoot = document.getElementById('tcn-print-sheet-root');
    if (!printRoot) return;

    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Đang chuẩn bị phiếu A4 sắc nét...';
    }

    try {
      if (modalState.showStrokes) {
        await preloadStrokes(modalState.selectedChars);
      }
      // Ensure webfont (Kaiti) has settled before opening print preview
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
      }

      // Update preview with full stroke data, and render clean print-only markup without stepper buttons
      updatePreviewOnly();
      printRoot.innerHTML = buildWorksheetMarkup(modalState, { forPrint: true });
      document.body.classList.add('tcn-printing-sheet');

      const prevTitle = document.title;
      const safeFileTitle = (modalState.sheetTitle || 'Phieu_luyen_viet_Tiem_Chu_Nho').replace(/[\\/:*?"<>|]/g, '-');
      document.title = safeFileTitle;

      const cleanup = () => {
        document.body.classList.remove('tcn-printing-sheet');
        document.title = prevTitle;
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);

      // Small delay so DOM paints before print dialog opens
      setTimeout(() => {
        window.print();
        // Safety cleanup in case browser doesn't fire afterprint
        setTimeout(() => {
          if (document.body.classList.contains('tcn-printing-sheet')) {
            cleanup();
          }
        }, 1200);
      }, 120);
    } finally {
      if (btn && modalState) {
        btn.disabled = modalState.selectedChars.length === 0;
        btn.textContent = `🖨️ Xuất PDF / In A4 (${modalState.selectedChars.length} chữ)`;
      }
    }
  }

  // Bind modal close events once DOM is ready
  function initModalEvents() {
    const backdrop = document.getElementById('writing-sheet-modal-backdrop');
    const closeBtn = document.getElementById('writing-sheet-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && !backdrop.hidden) {
        close();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModalEvents);
  } else {
    initModalEvents();
  }

  window.TCN.writingSheet = {
    open,
    close
  };
})();
