/**
 * TIỆM CHỮ NHỎ — GÓC GIA SƯ: BÀI GIẢNG SLIDE TƯƠNG TÁC (1-1)
 * Bản mẫu Bài 1 (9 chặng):
 * 1. Mở bài · 2. Khởi động (Ôn ngữ âm căn bản + Nhân vật & Gợi mở)
 * 3. Từ mới (3 tab: Thẻ lật · Phân tích chữ sâu [nút bật tập viết] · Câu ví dụ)
 * 4. Ngữ pháp · 5. Bài khóa (3 cảnh) · 6. Luyện tập (10 câu trình chiếu từng câu)
 * 7. Văn hóa & Bài học · 8. Game (2 tab: Game 1 · Game 2) · 9. Tổng kết (Ngữ pháp + Từ mới + Giao bài)
 */
window.TCN = window.TCN || {};

(function () {
  const STAGES = [
    { id: 'intro', num: 1, label: 'Mở bài' },
    { id: 'warmup', num: 2, label: 'Khởi động' },
    { id: 'vocab', num: 3, label: 'Từ mới' },
    { id: 'grammar', num: 4, label: 'Ngữ pháp' },
    { id: 'dialogue', num: 5, label: 'Bài khóa' },
    { id: 'practice', num: 6, label: 'Luyện tập' },
    { id: 'culture', num: 7, label: 'Văn hóa' },
    { id: 'game', num: 8, label: 'Game' },
    { id: 'summary', num: 9, label: 'Tổng kết' }
  ];

  const DATA_SRC = window.TCN.tutorSlidesData || { deepChars: {}, lessons: {} };
  const DEEP_CHAR_DATA = DATA_SRC.deepChars || {};
  const SLIDE_CONFIGS = DATA_SRC.lessons || {};

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mount(container, options = {}) {
    if (container && typeof container._tsCleanup === 'function') {
      container._tsCleanup();
    }
    const reg = window.TCN.registry;
    const audio = window.TCN.audio;
    const onAssignLesson = options.onAssignLesson || (() => {});

    let currentLessonId = Number(options.lessonId) || 1;
    let stageIdx = 0;
    let hidePinyin = false;
    let hideMeaning = false;
    let showCueDrawer = false;

    // Floating Draggable & Resizable Whiteboard state
    let whiteboardOpen = false;
    let wbExpanded = false;
    let wbMode = 'draw'; // 'draw' | 'type'
    let wbColor = '#1F2937';
    let wbLineWidth = 4;
    let wbPalmRejection = true;
    let wbFreeText = '';
    let wbFontSize = 20;

    // Warmup 6-question single slide-by-slide review quiz state (with 4 blind-box mystery bags)
    let warmupQuizMode = 'mixed'; // 'mixed' | 'listening' | 'visual' | 'reading'
    let warmupQuizScope = 'prev'; // 'prev' | 'all_prev'
    let warmupQuizList = [];
    let warmupQuizAnswers = {};
    let warmupQuizIdx = 0;
    let warmupQuizForLesson = 0;
    let warmupPickedBox = null; // null | { idx, title, icon, mode }
    let warmupBoxes = [];

    // Per-item double-click hide/show Pinyin & Meaning state
    const itemHiddenSet = new Set();
    let dblCounter = 0;

    // Vocab stage state (3 sub-tabs + toggleable stroke pad)
    let vocabSubMode = 'cards'; // 'cards' | 'detail' | 'examples'
    let flippedSet = new Set();
    let selectedVocabId = '';
    let selectedWriteChar = '';
    let showStrokePad = false;

    // Dialogue stage state
    let dialoguePartIdx = 0;
    let roleplayHideSpeaker = '';

    // Practice stage state (10 questions slide-by-slide)
    let practiceIdx = 0;
    let practiceAnswers = {};

    // Game stage state (2 sub-tabs)
    let activeGameTab = 'game1'; // 'game1' | 'game2'
    let gameScore = 0;
    let gameQuestionIdx = 0;
    let gameAnswered = false;
    let activeRoleCardIdx = 0;

    // Summary state
    let summaryHideHanzi = false;
    let isFullscreen = false;

    // Vỏ DOM cố định để KHÔNG BAO GIỜ bị thoát Fullscreen khi cập nhật nội dung
    container.innerHTML = `
      <div class="ts-deck" id="ts-deck-root">
        <div id="ts-topbar-slot"></div>
        <div id="ts-stepper-slot"></div>
        <div id="ts-cue-slot"></div>
        <div class="ts-stage-body" id="ts-stage-body"></div>
        <div id="ts-footer-slot"></div>

        <!-- Floating Draggable & Resizable Whiteboard -->
        <aside class="ts-wb-float" id="ts-wb-drawer" hidden>
          <div class="ts-wb-header" id="ts-wb-drag-handle" title="Kéo để di chuyển bảng trắng">
            <div class="flex items-center gap-sm">
              <span>⠿</span>
              <strong>🖍️ Bảng trắng Gia sư</strong>
            </div>
            <div class="flex gap-sm items-center">
              <button type="button" class="btn btn-xs btn-primary" id="ts-wb-mode-draw">✏️ Viết chữ</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-mode-type">⌨️ Đánh máy</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-expand" title="Phóng to / Thu gọn bảng trắng">⛶ Phóng to</button>
              <button type="button" class="ts-icon-mini" id="ts-wb-close" title="Đóng bảng trắng">&times;</button>
            </div>
          </div>

          <div class="ts-wb-toolbar">
            <div class="ts-wb-tool-group" aria-label="Màu mực / chữ">
              <button type="button" class="ts-color-dot active" data-wb-color="#1F2937" style="background:#1F2937;" title="Đen"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#2563EB" style="background:#2563EB;" title="Xanh dương"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#DC2626" style="background:#DC2626;" title="Đỏ"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#16A34A" style="background:#16A34A;" title="Xanh lá"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#EA580C" style="background:#EA580C;" title="Cam"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#7C3AED" style="background:#7C3AED;" title="Tím"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#78350F" style="background:#78350F;" title="Nâu"></button>
              <button type="button" class="ts-color-dot" data-wb-color="#6B7280" style="background:#6B7280;" title="Xám"></button>
            </div>

            <div class="ts-wb-tool-group" id="ts-wb-draw-tools">
              <div class="ts-wb-tool-group" aria-label="Cỡ nét bút">
                <button type="button" class="ts-size-dot" data-wb-size="2" title="Nét siêu mảnh (2px)"><span style="width:4px;height:4px;"></span></button>
                <button type="button" class="ts-size-dot active" data-wb-size="4" title="Nét mảnh (4px)"><span style="width:6px;height:6px;"></span></button>
                <button type="button" class="ts-size-dot" data-wb-size="7" title="Nét vừa (7px)"><span style="width:9px;height:9px;"></span></button>
                <button type="button" class="ts-size-dot" data-wb-size="11" title="Nét đậm (11px)"><span style="width:12px;height:12px;"></span></button>
                <button type="button" class="ts-size-dot" data-wb-size="16" title="Nét rất đậm (16px)"><span style="width:15px;height:15px;"></span></button>
              </div>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-eraser">🧹 Tẩy</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-undo" title="Hoàn tác nét vừa vẽ">↩️ Hoàn tác</button>
              <button type="button" class="btn btn-xs btn-primary" id="ts-wb-palm-btn" title="Khi bật, chỉ nhận bút/chuột và bỏ qua chạm tay đè lên màn hình">🖐️ Chống đè tay: Bật</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-zoom-reset" hidden title="Đưa khung nhìn về 100%">🔍 100%</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-export-png" title="Tải ảnh PNG (gồm nền ô ly và nét chữ)">💾 PNG</button>
            </div>

            <div class="ts-wb-tool-group" id="ts-wb-type-tools" hidden>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-font-dec" title="Giảm cỡ chữ">A-</button>
              <span class="small-muted" id="ts-wb-font-label" style="min-width:36px;text-align:center;font-weight:600;">20px</span>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-font-inc" title="Tăng cỡ chữ">A+</button>
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-type-speak" title="Đọc đoạn đang chọn hoặc toàn bộ">🔊 Đọc</button>
            </div>

            <div class="ts-wb-tool-group">
              <button type="button" class="btn btn-xs btn-outline" id="ts-wb-clear">🗑️ Xóa hết</button>
            </div>
          </div>

          <div class="ts-wb-body">
            <div class="ts-wb-canvas-wrap" id="ts-wb-draw-pane">
              <div class="ts-wb-canvas-stage" id="ts-wb-stage">
                <div class="ts-wb-canvas-inner" id="ts-wb-inner">
                  <canvas id="ts-wb-bg" class="ts-wb-layer ts-wb-layer-bg"></canvas>
                  <canvas id="ts-wb-ink" class="ts-wb-layer ts-wb-layer-ink"></canvas>
                  <canvas id="ts-wb-active" class="ts-wb-layer ts-wb-layer-active"></canvas>
                </div>
              </div>
            </div>

            <div class="ts-wb-type-pane" id="ts-wb-type-pane" hidden>
              <textarea id="ts-wb-free-textarea" class="ts-wb-free-textarea" placeholder="Đánh máy tự do bất kỳ nội dung nào (chữ Hán, tiếng Việt, Pinyin, tiếng Anh, ghi chú nhiều dòng...)"></textarea>
            </div>
          </div>

          <div class="ts-wb-resize-hint">↘ Kéo góc dưới bên phải để chỉnh to / nhỏ hoặc bấm ⛶ Phóng to</div>
        </aside>
      </div>
    `;

    const deckRoot = container.querySelector('#ts-deck-root');
    const topbarSlot = container.querySelector('#ts-topbar-slot');
    const stepperSlot = container.querySelector('#ts-stepper-slot');
    const cueSlot = container.querySelector('#ts-cue-slot');
    const stageBody = container.querySelector('#ts-stage-body');
    const footerSlot = container.querySelector('#ts-footer-slot');
    const wbDrawer = container.querySelector('#ts-wb-drawer');

    initPersistentWhiteboard();

    function initPersistentWhiteboard() {
      const stage = container.querySelector('#ts-wb-stage');
      const inner = container.querySelector('#ts-wb-inner');
      const bgCanvas = container.querySelector('#ts-wb-bg');
      const inkCanvas = container.querySelector('#ts-wb-ink');
      const activeCanvas = container.querySelector('#ts-wb-active');
      const bgCtx = bgCanvas.getContext('2d');
      const inkCtx = inkCanvas.getContext('2d');
      const activeCtx = activeCanvas.getContext('2d');
      const dragHandle = container.querySelector('#ts-wb-drag-handle');
      const palmBtn = container.querySelector('#ts-wb-palm-btn');
      const zoomResetBtn = container.querySelector('#ts-wb-zoom-reset');
      const exportPngBtn = container.querySelector('#ts-wb-export-png');
      const expandBtn = container.querySelector('#ts-wb-expand');
      const undoBtn = container.querySelector('#ts-wb-undo');

      const LOGICAL_W = 960;
      const LOGICAL_H = 640;
      const DPR = 2;

      [bgCanvas, inkCanvas, activeCanvas].forEach((c) => {
        c.width = LOGICAL_W * DPR;
        c.height = LOGICAL_H * DPR;
        const cCtx = c.getContext('2d');
        cCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
      });

      let activePointerId = null;
      let prevPt = null;
      let lastMid = null;
      let isEraser = false;
      let hasAutoPalmEnabled = false;
      const undoStack = [];

      function pushUndoState() {
        try {
          if (undoStack.length >= 25) undoStack.shift();
          undoStack.push(inkCtx.getImageData(0, 0, inkCanvas.width, inkCanvas.height));
        } catch (_) { /* ignore */ }
      }

      function performUndo() {
        if (!undoStack.length) return;
        const prevImg = undoStack.pop();
        inkCtx.save();
        inkCtx.setTransform(1, 0, 0, 1, 0, 0);
        inkCtx.putImageData(prevImg, 0, 0);
        inkCtx.restore();
      }

      // Pinch-to-Zoom state (chỉ kích hoạt khi 2 ngón đều là touch, không phải stylus)
      let zoomScale = 1;
      let panX = 0;
      let panY = 0;
      let pinchStartDist = 0;
      let pinchStartScale = 1;
      let pinchStartPanX = 0;
      let pinchStartPanY = 0;
      let pinchStartCenter = null;

      function applyZoomTransform() {
        inner.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
        if (zoomResetBtn) zoomResetBtn.hidden = zoomScale <= 1.01 && Math.abs(panX) < 1 && Math.abs(panY) < 1;
      }

      function resetZoom() {
        zoomScale = 1;
        panX = 0;
        panY = 0;
        applyZoomTransform();
      }

      if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', resetZoom);
      }

      function syncPalmBtn() {
        if (!palmBtn) return;
        palmBtn.className = `btn btn-xs ${wbPalmRejection ? 'btn-primary' : 'btn-outline'}`;
        palmBtn.textContent = wbPalmRejection ? '🖐️ Chống đè tay: Bật' : '🖐️ Chống đè tay: Tắt';
      }
      syncPalmBtn();

      if (palmBtn) {
        palmBtn.addEventListener('click', () => {
          wbPalmRejection = !wbPalmRejection;
          syncPalmBtn();
        });
      }

      function drawGrid() {
        bgCtx.save();
        bgCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
        bgCtx.fillStyle = '#FCF9F4';
        bgCtx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
        bgCtx.strokeStyle = 'rgba(221, 208, 188, 0.6)';
        bgCtx.lineWidth = 1;
        for (let x = 40; x < LOGICAL_W; x += 40) {
          bgCtx.beginPath();
          bgCtx.moveTo(x, 0);
          bgCtx.lineTo(x, LOGICAL_H);
          bgCtx.stroke();
        }
        for (let y = 40; y < LOGICAL_H; y += 40) {
          bgCtx.beginPath();
          bgCtx.moveTo(0, y);
          bgCtx.lineTo(LOGICAL_W, y);
          bgCtx.stroke();
        }
        bgCtx.restore();
      }
      drawGrid();

      function clearInk() {
        inkCtx.save();
        inkCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
        inkCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
        inkCtx.restore();
        activeCtx.save();
        activeCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
        activeCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
        activeCtx.restore();
      }

      // Kéo thả di chuyển cửa sổ Bảng trắng tự do
      let draggingWin = false;
      let dragStartX = 0, dragStartY = 0, winStartLeft = 0, winStartTop = 0;

      dragHandle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        draggingWin = true;
        dragHandle.setPointerCapture(e.pointerId);
        const deckRect = deckRoot.getBoundingClientRect();
        const wbRect = wbDrawer.getBoundingClientRect();
        winStartLeft = wbRect.left - deckRect.left;
        winStartTop = wbRect.top - deckRect.top;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        wbDrawer.style.right = 'auto';
        wbDrawer.style.left = `${winStartLeft}px`;
        wbDrawer.style.top = `${winStartTop}px`;
      });
      dragHandle.addEventListener('pointermove', (e) => {
        if (!draggingWin) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        const maxLeft = Math.max(0, deckRoot.clientWidth - wbDrawer.offsetWidth);
        const maxTop = Math.max(0, deckRoot.clientHeight - 60);
        const nextLeft = Math.min(maxLeft, Math.max(0, winStartLeft + dx));
        const nextTop = Math.min(maxTop, Math.max(0, winStartTop + dy));
        wbDrawer.style.left = `${nextLeft}px`;
        wbDrawer.style.top = `${nextTop}px`;
      });
      const stopWinDrag = () => { draggingWin = false; };
      dragHandle.addEventListener('pointerup', stopWinDrag);
      dragHandle.addEventListener('pointercancel', stopWinDrag);

      // Quy đổi tọa độ từ PointerEvent sang hệ tọa độ logical (600x400)
      function getPos(ev) {
        const rect = activeCanvas.getBoundingClientRect();
        return {
          x: ((ev.clientX - rect.left) / rect.width) * LOGICAL_W,
          y: ((ev.clientY - rect.top) / rect.height) * LOGICAL_H
        };
      }

      function isPenHover(e) {
        return e.pointerType === 'pen' && e.buttons === 0 && e.pressure === 0;
      }

      function configureStrokeCtx(targetCtx, eraserMode) {
        targetCtx.lineCap = 'round';
        targetCtx.lineJoin = 'round';
        if (eraserMode) {
          targetCtx.globalCompositeOperation = 'destination-out';
          targetCtx.strokeStyle = 'rgba(0,0,0,1)';
          targetCtx.fillStyle = 'rgba(0,0,0,1)';
          targetCtx.lineWidth = Math.max(14, wbLineWidth * 3.2);
        } else {
          targetCtx.globalCompositeOperation = 'source-over';
          targetCtx.strokeStyle = wbColor;
          targetCtx.fillStyle = wbColor;
          targetCtx.lineWidth = wbLineWidth;
        }
      }

      function drawDot(targetCtx, pt, eraserMode) {
        configureStrokeCtx(targetCtx, eraserMode);
        const r = targetCtx.lineWidth / 2;
        targetCtx.beginPath();
        targetCtx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        targetCtx.fill();
      }

      // Thuật toán O(1) nối thêm đoạn cong quadraticCurveTo qua điểm giữa
      function appendSegmentO1(targetCtx, currPt, eraserMode) {
        const mid = {
          x: (prevPt.x + currPt.x) / 2,
          y: (prevPt.y + currPt.y) / 2
        };
        configureStrokeCtx(targetCtx, eraserMode);
        targetCtx.beginPath();
        targetCtx.moveTo(lastMid.x, lastMid.y);
        targetCtx.quadraticCurveTo(prevPt.x, prevPt.y, mid.x, mid.y);
        targetCtx.stroke();
        prevPt = currPt;
        lastMid = mid;
      }

      function commitActiveToInk() {
        inkCtx.save();
        inkCtx.setTransform(1, 0, 0, 1, 0, 0);
        inkCtx.globalCompositeOperation = 'source-over';
        inkCtx.drawImage(activeCanvas, 0, 0);
        inkCtx.restore();
        activeCtx.save();
        activeCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
        activeCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
        activeCtx.restore();
      }

      function onPointerDown(e) {
        if (e.cancelable) e.preventDefault();
        if (isPenHover(e)) return;

        // Tự động bật chống chạm tay khi phát hiện Apple Pencil lần đầu
        if (e.pointerType === 'pen' && !hasAutoPalmEnabled) {
          hasAutoPalmEnabled = true;
          if (!wbPalmRejection) {
            wbPalmRejection = true;
            syncPalmBtn();
          }
        }

        // Khi bật chế độ chống chạm tay, bỏ qua ngón tay / lòng bàn tay
        if (wbPalmRejection && e.pointerType === 'touch') return;

        // Khóa nét theo pointerId: nếu đang có nét viết thì bỏ qua chạm phụ
        if (activePointerId !== null) return;

        // Nếu đang có pinch-zoom 2 ngón tay thì không bắt đầu vẽ bằng touch
        if (pinchStartCenter && e.pointerType === 'touch') return;

        activePointerId = e.pointerId;
        try {
          activeCanvas.setPointerCapture(e.pointerId);
        } catch (_) { /* ignore if not capturable */ }

        pushUndoState();
        const pt = getPos(e);
        prevPt = pt;
        lastMid = pt;

        const targetCtx = isEraser ? inkCtx : activeCtx;
        drawDot(targetCtx, pt, isEraser);
      }

      function onPointerMove(e) {
        if (e.cancelable) e.preventDefault();
        if (isPenHover(e)) return;
        if (activePointerId === null || e.pointerId !== activePointerId) return;

        const coalesced = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
        const events = coalesced && coalesced.length ? coalesced : [e];
        const targetCtx = isEraser ? inkCtx : activeCtx;

        for (let i = 0; i < events.length; i += 1) {
          const pt = getPos(events[i]);
          if (pt.x === prevPt.x && pt.y === prevPt.y) continue;
          appendSegmentO1(targetCtx, pt, isEraser);
        }
      }

      function onPointerEnd(e) {
        if (e.cancelable) e.preventDefault();
        if (activePointerId === null || e.pointerId !== activePointerId) return;

        const targetCtx = isEraser ? inkCtx : activeCtx;
        if (prevPt && lastMid) {
          configureStrokeCtx(targetCtx, isEraser);
          targetCtx.beginPath();
          targetCtx.moveTo(lastMid.x, lastMid.y);
          targetCtx.lineTo(prevPt.x, prevPt.y);
          targetCtx.stroke();
        }

        if (!isEraser) {
          commitActiveToInk();
        } else {
          inkCtx.globalCompositeOperation = 'source-over';
        }

        try {
          if (activeCanvas.hasPointerCapture(e.pointerId)) {
            activeCanvas.releasePointerCapture(e.pointerId);
          }
        } catch (_) { /* ignore */ }

        activePointerId = null;
        prevPt = null;
        lastMid = null;
      }

      // Chặn menu nhấn giữ, Scribble và xử lý Pinch-to-Zoom 2 ngón tay an toàn
      function areBothFingerTouches(touches) {
        if (!touches || touches.length !== 2) return false;
        const t0 = touches[0];
        const t1 = touches[1];
        return t0.touchType !== 'stylus' && t1.touchType !== 'stylus';
      }

      function getTouchDistance(t0, t1) {
        const dx = t1.clientX - t0.clientX;
        const dy = t1.clientY - t0.clientY;
        return Math.hypot(dx, dy);
      }

      function getTouchCenter(t0, t1) {
        return {
          x: (t0.clientX + t1.clientX) / 2,
          y: (t0.clientY + t1.clientY) / 2
        };
      }

      function onTouchStart(e) {
        if (e.cancelable) e.preventDefault();
        // Chỉ kích hoạt Pinch-to-Zoom khi CẢ HAI điểm chạm đều là ngón tay và không đang vẽ bằng bút
        if (activePointerId === null && areBothFingerTouches(e.touches)) {
          pinchStartDist = getTouchDistance(e.touches[0], e.touches[1]) || 1;
          pinchStartScale = zoomScale;
          pinchStartPanX = panX;
          pinchStartPanY = panY;
          pinchStartCenter = getTouchCenter(e.touches[0], e.touches[1]);
        }
      }

      function onTouchMove(e) {
        if (e.cancelable) e.preventDefault();
        if (activePointerId !== null || !pinchStartCenter) return;
        if (!areBothFingerTouches(e.touches)) return;

        const dist = getTouchDistance(e.touches[0], e.touches[1]);
        const center = getTouchCenter(e.touches[0], e.touches[1]);
        const nextScale = Math.min(3, Math.max(1, pinchStartScale * (dist / pinchStartDist)));
        zoomScale = nextScale;
        if (nextScale <= 1.01) {
          zoomScale = 1;
          panX = 0;
          panY = 0;
        } else {
          const maxPanX = (stage.clientWidth * (zoomScale - 1)) / 2;
          const maxPanY = (stage.clientHeight * (zoomScale - 1)) / 2;
          panX = Math.min(maxPanX, Math.max(-maxPanX, pinchStartPanX + (center.x - pinchStartCenter.x)));
          panY = Math.min(maxPanY, Math.max(-maxPanY, pinchStartPanY + (center.y - pinchStartCenter.y)));
        }
        applyZoomTransform();
      }

      function onTouchEnd(e) {
        if (e.cancelable) e.preventDefault();
        if (!e.touches || e.touches.length < 2) {
          pinchStartCenter = null;
        }
      }

      function onContextMenu(e) {
        e.preventDefault();
      }

      activeCanvas.addEventListener('pointerdown', onPointerDown, { passive: false });
      activeCanvas.addEventListener('pointermove', onPointerMove, { passive: false });
      activeCanvas.addEventListener('pointerup', onPointerEnd, { passive: false });
      activeCanvas.addEventListener('pointercancel', onPointerEnd, { passive: false });
      stage.addEventListener('touchstart', onTouchStart, { passive: false });
      stage.addEventListener('touchmove', onTouchMove, { passive: false });
      stage.addEventListener('touchend', onTouchEnd, { passive: false });
      stage.addEventListener('contextmenu', onContextMenu, { passive: false });

      const drawPane = container.querySelector('#ts-wb-draw-pane');
      const typePane = container.querySelector('#ts-wb-type-pane');
      const drawTools = container.querySelector('#ts-wb-draw-tools');
      const typeTools = container.querySelector('#ts-wb-type-tools');
      const btnModeDraw = container.querySelector('#ts-wb-mode-draw');
      const btnModeType = container.querySelector('#ts-wb-mode-type');
      const eraserBtn = container.querySelector('#ts-wb-eraser');
      const freeTextarea = container.querySelector('#ts-wb-free-textarea');
      const fontLabel = container.querySelector('#ts-wb-font-label');

      function syncExpandState() {
        wbDrawer.classList.toggle('ts-wb-expanded', wbExpanded);
        if (expandBtn) {
          expandBtn.textContent = wbExpanded ? '🗗 Thu gọn' : '⛶ Phóng to';
          expandBtn.className = `btn btn-xs ${wbExpanded ? 'btn-primary' : 'btn-outline'}`;
        }
      }

      if (expandBtn) {
        expandBtn.addEventListener('click', () => {
          wbExpanded = !wbExpanded;
          syncExpandState();
        });
      }
      syncExpandState();

      function syncTextareaStyle() {
        if (!freeTextarea) return;
        freeTextarea.style.color = wbColor;
        freeTextarea.style.fontSize = `${wbFontSize}px`;
        if (fontLabel) fontLabel.textContent = `${wbFontSize}px`;
      }

      function syncWbMode() {
        drawPane.hidden = wbMode !== 'draw';
        typePane.hidden = wbMode !== 'type';
        if (drawTools) drawTools.hidden = wbMode !== 'draw';
        if (typeTools) typeTools.hidden = wbMode !== 'type';
        btnModeDraw.className = `btn btn-xs ${wbMode === 'draw' ? 'btn-primary' : 'btn-outline'}`;
        btnModeType.className = `btn btn-xs ${wbMode === 'type' ? 'btn-primary' : 'btn-outline'}`;
        if (wbMode === 'type' && freeTextarea) {
          syncTextareaStyle();
          setTimeout(() => freeTextarea.focus(), 30);
        }
      }

      btnModeDraw.addEventListener('click', () => { wbMode = 'draw'; syncWbMode(); });
      btnModeType.addEventListener('click', () => { wbMode = 'type'; syncWbMode(); });

      container.querySelectorAll('[data-wb-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          isEraser = false;
          eraserBtn.className = 'btn btn-xs btn-outline';
          wbColor = btn.getAttribute('data-wb-color');
          container.querySelectorAll('[data-wb-color]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          syncTextareaStyle();
        });
      });

      container.querySelectorAll('[data-wb-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          const parsed = Number(btn.getAttribute('data-wb-size'));
          if (!Number.isNaN(parsed) && parsed > 0) {
            wbLineWidth = parsed;
            container.querySelectorAll('[data-wb-size]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
          }
        });
      });

      eraserBtn.addEventListener('click', () => {
        isEraser = !isEraser;
        eraserBtn.className = `btn btn-xs ${isEraser ? 'btn-primary' : 'btn-outline'}`;
      });

      if (undoBtn) {
        undoBtn.addEventListener('click', performUndo);
      }

      if (exportPngBtn) {
        exportPngBtn.addEventListener('click', () => {
          const out = document.createElement('canvas');
          out.width = bgCanvas.width;
          out.height = bgCanvas.height;
          const outCtx = out.getContext('2d');
          outCtx.drawImage(bgCanvas, 0, 0);
          outCtx.drawImage(inkCanvas, 0, 0);
          const link = document.createElement('a');
          link.download = 'bang-trang-tiem-chu-nho.png';
          link.href = out.toDataURL('image/png');
          link.click();
        });
      }

      container.querySelector('#ts-wb-clear').addEventListener('click', () => {
        if (wbMode === 'draw') {
          pushUndoState();
          clearInk();
        } else {
          wbFreeText = '';
          if (freeTextarea) freeTextarea.value = '';
        }
      });

      container.querySelector('#ts-wb-close').addEventListener('click', () => {
        whiteboardOpen = false;
        wbDrawer.hidden = true;
        renderTopbar();
      });

      if (freeTextarea) {
        freeTextarea.value = wbFreeText;
        syncTextareaStyle();
        freeTextarea.addEventListener('input', () => {
          wbFreeText = freeTextarea.value;
        });
      }

      const fontDecBtn = container.querySelector('#ts-wb-font-dec');
      const fontIncBtn = container.querySelector('#ts-wb-font-inc');
      const typeSpeakBtn = container.querySelector('#ts-wb-type-speak');
      if (fontDecBtn) {
        fontDecBtn.addEventListener('click', () => {
          wbFontSize = Math.max(14, wbFontSize - 2);
          syncTextareaStyle();
        });
      }
      if (fontIncBtn) {
        fontIncBtn.addEventListener('click', () => {
          wbFontSize = Math.min(48, wbFontSize + 2);
          syncTextareaStyle();
        });
      }
      if (typeSpeakBtn) {
        typeSpeakBtn.addEventListener('click', () => {
          if (!freeTextarea) return;
          const start = freeTextarea.selectionStart;
          const end = freeTextarea.selectionEnd;
          const selected = (start !== end) ? freeTextarea.value.slice(start, end).trim() : '';
          const textToRead = selected || freeTextarea.value.trim();
          if (textToRead) audio.speak(textToRead);
        });
      }

      syncWbMode();
    }

    function getLesson() {
      return reg.allLessons.find(l => l.id === currentLessonId) || reg.allLessons[0];
    }

    function getConfig() {
      return SLIDE_CONFIGS[currentLessonId] || null;
    }

    function pyHTML(pyText) {
      if (!pyText) return '';
      const key = `py_${STAGES[stageIdx] ? STAGES[stageIdx].id : 's'}_${++dblCounter}`;
      const isHidden = hidePinyin
        ? !itemHiddenSet.has(`show:${key}`)
        : itemHiddenSet.has(`hide:${key}`);
      const inner = isHidden
        ? `<span class="ts-masked" title="Bấm đúp để hiện Pinyin">🙈 Đúp để hiện Pinyin</span>`
        : esc(pyText);
      return `<span class="ts-dbl-toggle" data-dbl-key="${key}" data-dbl-global="${hidePinyin ? '1' : '0'}" title="Bấm đúp để ẩn / hiện Pinyin">${inner}</span>`;
    }

    function vnHTML(vnText) {
      if (!vnText) return '';
      const key = `vn_${STAGES[stageIdx] ? STAGES[stageIdx].id : 's'}_${++dblCounter}`;
      const isHidden = hideMeaning
        ? !itemHiddenSet.has(`show:${key}`)
        : itemHiddenSet.has(`hide:${key}`);
      const inner = isHidden
        ? `<span class="ts-masked" title="Bấm đúp để hiện nghĩa">🙈 Đúp để hiện nghĩa</span>`
        : esc(vnText);
      return `<span class="ts-dbl-toggle" data-dbl-key="${key}" data-dbl-global="${hideMeaning ? '1' : '0'}" title="Bấm đúp để ẩn / hiện nghĩa">${inner}</span>`;
    }

    function playFx(isCorrect) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ac = new AudioCtx();
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain);
        gain.connect(ac.destination);
        if (isCorrect) {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, now);
          osc.frequency.setValueAtTime(880, now + 0.08);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.28);
        } else {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.setValueAtTime(165, now + 0.1);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.start(now);
          osc.stop(now + 0.25);
        }
      } catch (_) {}
    }

    function initWarmupBoxes() {
      const boxTemplates = [
        { mode: 'listening', title: 'Thử thách Nghe phản xạ', icon: '🎧', bagIcon: '🎁' },
        { mode: 'visual', title: 'Hình ảnh & Từ vựng vui', icon: '🖼️', bagIcon: '🎀' },
        { mode: 'reading', title: 'Đọc hiểu & Ngữ pháp nhanh', icon: '📖', bagIcon: '🧧' },
        { mode: 'mixed', title: 'Túi Mù Hỗn Hợp Đặc Biệt', icon: '🌟', bagIcon: '🪄' }
      ];
      warmupBoxes = reg.shuffle(boxTemplates);
      warmupPickedBox = null;
      warmupQuizList = [];
      warmupQuizAnswers = {};
      warmupQuizIdx = 0;
    }

    function buildWarmupQuiz(lesson) {
      const FUN_ICONS = ['🐼', '🍵', '🏮', '📚', '🎋', '🥟', '✈️', '🎨', '🎧', '🌟'];
      const lid = lesson.id;
      let list = [];
      if (lid <= 1) {
        const basicsQs = (window.TCN.data && window.TCN.data.basics && Array.isArray(window.TCN.data.basics.examQuestions))
          ? window.TCN.data.basics.examQuestions
          : [];
        list = reg.shuffle(basicsQs).slice(0, 6).map((q, i) => ({
          ...q,
          icon: FUN_ICONS[i % FUN_ICONS.length]
        }));
      } else {
        const targetIds = warmupQuizScope === 'all_prev'
          ? Array.from({ length: lid - 1 }, (_, i) => i + 1)
          : [lid - 1];
        const skillPick = warmupQuizMode === 'listening'
          ? ['listening']
          : (warmupQuizMode === 'visual' ? ['reading'] : ['listening', 'reading']);
        const raw = reg.generateQuestions({
          lessonIds: targetIds,
          skills: skillPick,
          count: 10,
          difficulty: 'easy',
          mode: 'practice'
        }).filter(q => Array.isArray(q.opts) && q.opts.length >= 2);
        list = raw.slice(0, 6).map((q, i) => ({
          ...q,
          icon: FUN_ICONS[i % FUN_ICONS.length]
        }));
      }
      warmupQuizList = list;
      warmupQuizAnswers = {};
      warmupQuizIdx = 0;
      warmupQuizForLesson = lid;
    }

    function renderTopbar() {
      const cfg = getConfig();
      topbarSlot.innerHTML = `
        <div class="ts-topbar">
          <div class="ts-topbar-left">
            <span class="tag tag-curriculum">SLIDE GIA SƯ</span>
            <select class="select ts-lesson-select" id="ts-lesson-select" aria-label="Chọn bài học">
              ${reg.allLessons.map(l => `
                <option value="${l.id}" ${l.id === currentLessonId ? 'selected' : ''}>
                  Bài ${l.id}: ${l.zh}${SLIDE_CONFIGS[l.id] ? '' : ' (Sắp bổ sung)'}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="ts-topbar-tools">
            <button type="button" class="btn btn-xs ${whiteboardOpen ? 'btn-primary' : 'btn-outline'}" id="ts-toggle-wb">
              🖍️ Bảng trắng
            </button>

            <button type="button" class="btn btn-xs ${hidePinyin ? 'btn-primary' : 'btn-outline'}" id="ts-toggle-py" title="Phím tắt: P">
              ${hidePinyin ? '👁️ Hiện Pinyin' : '🙈 Che Pinyin'}
            </button>
            <button type="button" class="btn btn-xs ${hideMeaning ? 'btn-primary' : 'btn-outline'}" id="ts-toggle-vn">
              ${hideMeaning ? '👁️ Hiện nghĩa' : '🙈 Che nghĩa'}
            </button>

            ${cfg ? `
              <button type="button" class="btn btn-xs ${showCueDrawer ? 'btn-secondary' : 'btn-outline'}" id="ts-toggle-cue">
                💡 Mẹo dạy
              </button>
            ` : ''}
            <button type="button" class="btn btn-xs ${isFullscreen ? 'btn-primary' : 'btn-outline'}" id="ts-fullscreen-btn" title="Phím tắt: F (hoặc Esc để thoát)">
              ${isFullscreen ? '🗗 Thoát toàn màn hình' : '⛶ Toàn màn hình'}
            </button>
          </div>
        </div>
      `;

      const sel = topbarSlot.querySelector('#ts-lesson-select');
      if (sel) {
        sel.addEventListener('change', () => {
          currentLessonId = Number(sel.value);
          stageIdx = 0;
          warmupQuizList = [];
          warmupQuizAnswers = {};
          warmupQuizIdx = 0;
          warmupQuizForLesson = 0;
          warmupPickedBox = null;
          warmupBoxes = [];
          itemHiddenSet.clear();
          vocabSubMode = 'cards';
          flippedSet.clear();
          showStrokePad = false;
          dialoguePartIdx = 0;
          roleplayHideSpeaker = '';
          practiceIdx = 0;
          practiceAnswers = {};
          activeGameTab = 'game1';
          gameScore = 0;
          gameQuestionIdx = 0;
          gameAnswered = false;
          activeRoleCardIdx = 0;
          selectedVocabId = '';
          selectedWriteChar = '';
          render();
        });
      }
      topbarSlot.querySelector('#ts-toggle-wb').addEventListener('click', () => {
        whiteboardOpen = !whiteboardOpen;
        wbDrawer.hidden = !whiteboardOpen;
        renderTopbar();
      });
      topbarSlot.querySelector('#ts-toggle-py').addEventListener('click', () => { hidePinyin = !hidePinyin; render(); });
      topbarSlot.querySelector('#ts-toggle-vn').addEventListener('click', () => { hideMeaning = !hideMeaning; render(); });

      const togCue = topbarSlot.querySelector('#ts-toggle-cue');
      if (togCue) togCue.addEventListener('click', () => { showCueDrawer = !showCueDrawer; renderCue(); renderTopbar(); });

      const fsBtn = topbarSlot.querySelector('#ts-fullscreen-btn');
      if (fsBtn) fsBtn.addEventListener('click', () => toggleFullscreen());
    }

    function toggleFullscreen(forceState) {
      isFullscreen = typeof forceState === 'boolean' ? forceState : !isFullscreen;
      deckRoot.classList.toggle('is-fullscreen', isFullscreen);
      document.body.classList.toggle('ts-deck-fullscreen-active', isFullscreen);
      document.body.style.overflow = isFullscreen ? 'hidden' : '';
      renderTopbar();
    }

    function renderStepper() {
      stepperSlot.innerHTML = `
        <div class="ts-stepper ts-stepper-9" role="tablist" aria-label="Các chặng bài giảng">
          ${STAGES.map((st, idx) => `
            <button type="button" class="ts-step-btn ${idx === stageIdx ? 'active' : idx < stageIdx ? 'done' : ''}" data-stage-idx="${idx}">
              <span class="ts-step-num">${st.num}</span>
              <span class="ts-step-label">${st.label}</span>
            </button>
          `).join('')}
        </div>
      `;
      stepperSlot.querySelectorAll('[data-stage-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          stageIdx = Number(btn.getAttribute('data-stage-idx'));
          render();
        });
      });
    }

    function renderCue() {
      const lesson = getLesson();
      const cfg = getConfig();
      if (!showCueDrawer || !cfg) {
        cueSlot.innerHTML = '';
        return;
      }
      cueSlot.innerHTML = `
        <div class="ts-cue-panel">
          <div class="flex items-center justify-between gap-sm mb-sm">
            <strong>💡 Ghi chú riêng cho Gia sư — Bài ${lesson.id}</strong>
            <button type="button" class="btn btn-xs btn-outline" id="ts-close-cue">Đóng</button>
          </div>
          <ul>
            ${cfg.tutorCues.map(c => `<li>${esc(c)}</li>`).join('')}
          </ul>
        </div>
      `;
      cueSlot.querySelector('#ts-close-cue').addEventListener('click', () => {
        showCueDrawer = false;
        renderCue();
        renderTopbar();
      });
    }

    function renderFooter() {
      const stage = STAGES[stageIdx];
      footerSlot.innerHTML = `
        <div class="ts-footer">
          <div class="small-muted">
            Chặng ${stageIdx + 1}/${STAGES.length}: <strong>${stage.label}</strong> · Phím tắt: <code>←</code> <code>→</code> chuyển chặng, <code>P</code> che Pinyin, <code>F</code> toàn màn hình
          </div>
          <div class="flex gap-sm">
            <button type="button" class="btn btn-outline btn-sm" id="ts-prev-btn" ${stageIdx === 0 ? 'disabled' : ''}>← Trước</button>
            <button type="button" class="btn btn-primary btn-sm" id="ts-next-btn" ${stageIdx === STAGES.length - 1 ? 'disabled' : ''}>Tiếp theo →</button>
          </div>
        </div>
      `;
      footerSlot.querySelector('#ts-prev-btn').addEventListener('click', () => { if (stageIdx > 0) { stageIdx--; render(); } });
      footerSlot.querySelector('#ts-next-btn').addEventListener('click', () => { if (stageIdx < STAGES.length - 1) { stageIdx++; render(); } });
    }

    function render() {
      const lesson = getLesson();
      const cfg = getConfig();
      const stage = STAGES[stageIdx];
      dblCounter = 0;

      renderTopbar();
      renderStepper();
      renderCue();
      wbDrawer.hidden = !whiteboardOpen;
      stageBody.innerHTML = cfg ? renderStageContent(stage.id, lesson, cfg) : renderComingSoon(lesson);
      renderFooter();
      bindStageEvents(lesson, cfg);
    }

    function renderComingSoon(lesson) {
      return `
        <div class="card card-sand text-center" style="padding:2.5rem 1.5rem;">
          <div style="font-size:2.4rem;margin-bottom:0.5rem;">🎨</div>
          <h2 class="serif">Bài ${lesson.id}: ${esc(lesson.zh)}</h2>
          <p class="small-muted" style="max-width:520px;margin:0.5rem auto 1.25rem;">
            Hiện đang hoàn thiện và chạy thử <strong>mẫu chuẩn trên Bài 1</strong>. Sau khi bạn duyệt giao diện và luồng dạy Bài 1, toàn bộ Bài 2–15 sẽ được mở đầy đủ với cùng cấu trúc 9 chặng.
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="ts-back-to-l1">Xem mẫu hoàn chỉnh Bài 1</button>
        </div>
      `;
    }

    function renderStageContent(stageId, lesson, cfg) {
      // 1. MỞ BÀI
      if (stageId === 'intro') {
        return `
          <div class="ts-intro-grid">
            <div class="ts-cover-wrap">
              <img src="${cfg.coverImg}" alt="Minh họa Bài 1" class="ts-cover-img">
              <span class="ts-cover-badge">New HSK 1 (3.0) · Bài ${lesson.id}</span>
            </div>
            <div class="ts-intro-info">
              <span class="tag tag-pos">CHẶNG 1 · MỞ BÀI</span>
              <h2 class="zh ts-lesson-zh">${esc(lesson.zh)}</h2>
              <p class="ts-lesson-py">${pyHTML(lesson.pinyin)}</p>
              <p class="ts-lesson-vn">${vnHTML(lesson.vn)}</p>
              <p class="small-muted" style="margin-bottom:0.9rem;">${esc(cfg.subtitle)}</p>

              <div class="ts-obj-box">
                <strong>🎯 Mục tiêu buổi học hôm nay:</strong>
                <ul>
                  ${lesson.objectives.map(o => `<li>${esc(o)}</li>`).join('')}
                </ul>
              </div>

              <div class="flex flex-wrap gap-sm mt-md">
                <button type="button" class="btn btn-primary" id="ts-start-lesson">Bắt đầu hành trình →</button>
                <button type="button" class="btn btn-outline" id="ts-play-title">🔊 Nghe tên bài</button>
              </div>
            </div>
          </div>
        `;
      }

      // 2. KHỞI ĐỘNG (Chọn 1 trong 4 hộp quà túi mù -> trình chiếu 6 câu từng câu một)
      if (stageId === 'warmup') {
        if (!warmupBoxes.length || warmupQuizForLesson !== lesson.id) {
          initWarmupBoxes();
          warmupQuizForLesson = lesson.id;
        }
        const total = warmupQuizList.length;
        if (warmupQuizIdx >= total) warmupQuizIdx = Math.max(0, total - 1);
        const wq = warmupQuizList[warmupQuizIdx];
        const ans = warmupQuizAnswers[warmupQuizIdx];
        const prevTitle = lesson.id <= 1 ? 'Kiến thức Nhập môn' : (warmupQuizScope === 'all_prev' ? `Tổng hợp Bài 1–${lesson.id - 1}` : `Bài ${lesson.id - 1}`);
        const doneCount = Object.keys(warmupQuizAnswers).length;
        const okCount = Object.values(warmupQuizAnswers).filter(x => x.correct).length;
        const LETTERS = ['A', 'B', 'C', 'D'];

        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 2 · KHỞI ĐỘNG</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Kiểm tra bài cũ: ${esc(prevTitle)}</h3>
              </div>
              <div class="flex flex-wrap gap-xs items-center">
                ${lesson.id > 2 ? `
                  <button type="button" class="btn btn-xs ${warmupQuizScope === 'all_prev' ? 'btn-secondary' : 'btn-outline'}" id="ts-wqz-scope">
                    ${warmupQuizScope === 'all_prev' ? '📚 Bài 1–' + (lesson.id - 1) : '📖 Chỉ Bài ' + (lesson.id - 1)}
                  </button>
                ` : ''}
                ${warmupPickedBox ? `<button type="button" class="btn btn-xs btn-outline" id="ts-wqz-rebox">🎁 Chọn lại 4 túi mù</button>` : ''}
                <button type="button" class="btn btn-xs btn-outline" id="ts-wqz-refresh">↻ Xáo trộn túi mới</button>
              </div>
            </div>

            ${!warmupPickedBox ? `
              <div class="card text-center" style="padding:1.6rem 1.25rem;">
                <h4 class="serif" style="margin:0 0 0.35rem;font-size:1.25rem;">🎁 Hãy chọn 1 trong 4 Hộp Quà Túi Mù bên dưới!</h4>
                <p class="small-muted" style="margin:0 0 1.25rem;">Mỗi túi mù chứa ngẫu nhiên 1 bộ gồm <strong>6 câu hỏi</strong> ôn lại kiến thức bài trước.</p>
                <div class="ts-blindbox-grid">
                  ${warmupBoxes.map((box, bi) => `
                    <button type="button" class="ts-blindbox-card js-wqz-box" data-bidx="${bi}">
                      <span class="ts-bb-icon">${box.bagIcon}</span>
                      <strong class="ts-bb-title">Túi Mù #${bi + 1}</strong>
                      <span class="ts-bb-sub">Bấm để mở quà!</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : wq ? `
              <div class="card" style="padding:1.5rem;">
                <div class="flex flex-wrap items-center justify-between gap-sm mb-md" style="padding-bottom:0.75rem;border-bottom:1px solid var(--sand);">
                  <div class="flex flex-wrap items-center gap-sm">
                    <span class="tag tag-foundation">${warmupPickedBox.icon} Túi Mù #${warmupPickedBox.idx + 1}: ${esc(warmupPickedBox.title)}</span>
                    <span class="tag tag-curriculum">Câu ${warmupQuizIdx + 1} / ${total}</span>
                    ${doneCount > 0 ? `<span class="small-muted">Đã làm: <strong>${doneCount}/${total}</strong> · Đúng: <strong>${okCount}</strong></span>` : ''}
                  </div>
                  <div class="flex flex-wrap gap-xs">
                    ${warmupQuizList.map((_, di) => {
                      const dAns = warmupQuizAnswers[di];
                      let dotCls = 'btn btn-xs ' + (di === warmupQuizIdx ? 'btn-primary' : 'btn-outline');
                      if (di !== warmupQuizIdx && dAns) dotCls = 'btn btn-xs ' + (dAns.correct ? 'btn-secondary' : 'btn-soft');
                      return `<button type="button" class="${dotCls} js-wqz-jump" data-idx="${di}" style="min-width:30px;">${di + 1}</button>`;
                    }).join('')}
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-md mb-md">
                  <div class="flex items-center gap-sm" style="min-width:0;flex:1;">
                    <span style="font-size:2rem;line-height:1;flex-shrink:0;">${wq.icon || '🎯'}</span>
                    <div class="zh" style="font-size:1.22rem;font-weight:700;color:var(--navy);">${esc(wq.q)}</div>
                  </div>
                  ${wq.speak ? `<button type="button" class="btn btn-sm btn-primary js-speak-btn" data-text="${esc(wq.speak)}">🔊 Nghe phát âm</button>` : ''}
                </div>

                <div class="grid-2" style="gap:0.75rem;">
                  ${(wq.opts || []).map((opt, oi) => {
                    let cls = 'quiz-option';
                    if (ans) {
                      if (oi === wq.ans) cls += ' correct';
                      else if (oi === ans.selected && !ans.correct) cls += ' wrong';
                    }
                    return `
                      <button type="button" class="${cls} js-wqz-opt" data-qidx="${warmupQuizIdx}" data-oidx="${oi}" data-ans="${wq.ans}" style="margin-bottom:0;">
                        <span class="quiz-opt-letter">${LETTERS[oi] || (oi + 1)}</span>
                        <span class="zh" style="font-size:1.05rem;">${esc(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${ans ? `
                  <div class="feedback-banner ${ans.correct ? 'ok' : 'err'}">
                    <strong>${ans.correct ? '🎉 Chính xác!' : '💡 Chưa đúng!'}</strong>
                    Đáp án đúng: <strong class="zh">${LETTERS[wq.ans] || ''}. ${esc((wq.opts || [])[wq.ans] || '')}</strong>
                    ${wq.exp ? `<div class="small-muted mt-sm" style="margin-top:0.35rem;">${esc(wq.exp)}</div>` : ''}
                  </div>
                ` : `
                  <div class="mt-md">
                    <button type="button" class="btn btn-xs btn-outline" id="ts-wqz-reveal" data-ans="${wq.ans}">👁️ Hiện đáp án câu này</button>
                  </div>
                `}

                <div class="flex items-center justify-between gap-sm mt-lg" style="padding-top:0.85rem;border-top:1px solid var(--sand);">
                  <button type="button" class="btn btn-sm btn-outline" id="ts-wqz-prev" ${warmupQuizIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
                  <button type="button" class="btn btn-sm btn-primary" id="ts-wqz-next" ${warmupQuizIdx >= total - 1 ? 'disabled' : ''}>Câu tiếp →</button>
                </div>
              </div>
            ` : `
              <div class="empty-state">Túi mù này chưa đủ câu hỏi phù hợp. Hãy bấm <strong>Chọn lại 4 túi mù</strong>!</div>
            `}
          </div>
        `;
      }

      // 3. TỪ MỚI (3 tab: Thẻ lật · Phân tích từ vựng · Luyện dịch riêng)
      if (stageId === 'vocab') {
        const activeVocab = lesson.vocab.find(v => v.id === selectedVocabId) || lesson.vocab[0];
        const vocabChars = reg.extractHanzi(activeVocab.zh);
        const charBreakdowns = reg.getVocabCharBreakdowns(activeVocab);
        const writeChar = (vocabChars.includes(selectedWriteChar) ? selectedWriteChar : vocabChars[0]) || '好';
        const posLabel = (reg.POS_FULL && reg.POS_FULL[activeVocab.pos]) || activeVocab.pos || '';
        const dialogueMatches = [];
        (lesson.dialogues || []).forEach(d => {
          (d.lines || []).forEach(ln => {
            if (ln.zh && ln.zh.includes(activeVocab.zh) && (!activeVocab.ex || ln.zh !== activeVocab.ex.zh)) {
              dialogueMatches.push(ln);
            }
          });
        });
        const translateSentences = lesson.vocab.filter(v => v.ex).slice(0, 8);

        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 3 · TỪ MỚI (${lesson.vocab.length} TỪ)</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Từ mới, Phân tích từ vựng &amp; Luyện dịch</h3>
              </div>
              <div class="flex flex-wrap gap-sm">
                <button type="button" class="btn btn-xs ${vocabSubMode === 'cards' ? 'btn-primary' : 'btn-outline'}" id="ts-vmode-cards">🃏 Thẻ lật từ mới</button>
                <button type="button" class="btn btn-xs ${vocabSubMode === 'detail' ? 'btn-primary' : 'btn-outline'}" id="ts-vmode-detail">🔍 Phân tích từ vựng</button>
                <button type="button" class="btn btn-xs ${vocabSubMode === 'examples' ? 'btn-primary' : 'btn-outline'}" id="ts-vmode-examples">📝 Luyện dịch</button>
              </div>
            </div>

            ${vocabSubMode === 'cards' ? `
              <div class="flex flex-wrap gap-sm mb-md">
                <button type="button" class="btn btn-xs btn-secondary" id="ts-play-all-vocab">🔊 Nghe cả bảng từ</button>
                <button type="button" class="btn btn-xs btn-outline" id="ts-flip-all">🔄 Lật hết</button>
                <button type="button" class="btn btn-xs btn-outline" id="ts-unflip-all">↩️ Úp hết</button>
                <span class="small-muted" style="align-self:center;">Bấm vào thẻ để lật nghĩa · Bấm “Phân tích từ này” để xem cấu tạo, ví dụ &amp; tập viết</span>
              </div>
              <div class="ts-flash-grid">
                ${lesson.vocab.map(v => {
                  const flipped = flippedSet.has(v.id);
                  const icon = cfg.vocabIcons[v.id] || '📝';
                  return `
                    <div class="ts-flashcard ${flipped ? 'is-flipped' : ''}" data-vid="${v.id}">
                      <div class="ts-fc-top">
                        <span class="ts-fc-icon">${icon}</span>
                        <button type="button" class="ts-icon-mini js-speak-btn" data-text="${esc(v.zh)}" title="Nghe phát âm">🔊</button>
                      </div>
                      ${!flipped ? `
                        <div class="ts-fc-front">
                          <div class="zh ts-fc-zh">${esc(v.zh)}</div>
                          <div class="ts-fc-py">${pyHTML(v.py)}</div>
                          <span class="ts-fc-hint">Bấm để lật nghĩa</span>
                        </div>
                      ` : `
                        <div class="ts-fc-back">
                          <div class="zh" style="font-weight:700;font-size:1.15rem;">${esc(v.zh)} <span class="ts-fc-py-inline">(${pyHTML(v.py)})</span></div>
                          <span class="tag tag-pos" style="margin:0.25rem 0;">${esc(v.pos)}</span>
                          <div class="ts-fc-vn">${vnHTML(v.vn)}</div>
                          ${v.tip ? `<p class="ts-fc-tip">💡 ${esc(v.tip)}</p>` : ''}
                          <button type="button" class="btn btn-xs btn-outline mt-sm js-open-char-write" data-vid="${esc(v.id)}">🔍 Phân tích từ này</button>
                        </div>
                      `}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : vocabSubMode === 'detail' ? `
              <div class="ts-char-picker mb-md">
                <span class="small-muted" style="margin-right:0.35rem;">Chọn từ trong sách:</span>
                ${lesson.vocab.map(v => `
                  <button type="button" class="ts-char-chip zh ${v.id === activeVocab.id ? 'active' : ''}" data-pick-vid="${esc(v.id)}">${esc(v.zh)}</button>
                `).join('')}
              </div>

              <div class="ts-deep-grid">
                <div class="card">
                  <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
                    <div>
                      <span class="zh" style="font-size:2.35rem;font-weight:700;color:var(--navy);">${esc(activeVocab.zh)}</span>
                      <span style="margin-left:0.5rem;font-weight:700;color:var(--terracotta);font-size:1.1rem;">${pyHTML(activeVocab.py)}</span>
                      ${posLabel ? `<span class="tag tag-pos" style="margin-left:0.45rem;">${esc(posLabel)}</span>` : ''}
                      <div style="margin-top:0.25rem;color:var(--navy);font-weight:600;font-size:0.98rem;">Nghĩa: ${vnHTML(activeVocab.vn)}</div>
                    </div>
                    <div class="flex gap-sm">
                      <button type="button" class="btn btn-xs btn-outline js-speak-btn" data-text="${esc(activeVocab.zh)}">🔊 Nghe từ</button>
                      <button type="button" class="btn btn-xs ${showStrokePad ? 'btn-primary' : 'btn-outline'}" id="ts-toggle-stroke-pad">
                        ${showStrokePad ? '🔼 Ẩn bảng viết' : '✍️ Bật xem nét & tập viết'}
                      </button>
                    </div>
                  </div>

                  ${activeVocab.tip ? `
                    <div class="ts-deep-box mb-sm">
                      <strong>💡 Mẹo ghi nhớ &amp; Cách dùng trong bài:</strong> ${esc(activeVocab.tip)}
                    </div>
                  ` : ''}

                  <div class="ts-deep-box mb-sm">
                    <strong>🔬 Cấu tạo từng chữ Hán trong từ “${esc(activeVocab.zh)}” (${charBreakdowns.length} chữ):</strong>
                    ${charBreakdowns.length ? `
                      <div style="display:grid;gap:0.55rem;margin-top:0.5rem;">
                        ${charBreakdowns.map((c, idx) => `
                          <div style="padding:0.55rem 0.7rem;background:#FFFDF8;border:1px solid #E5D9C7;border-radius:8px;">
                            <div class="flex flex-wrap items-center justify-between gap-sm">
                              <div>
                                <span class="zh" style="font-size:1.35rem;font-weight:700;color:var(--navy);">${esc(c.char)}</span>
                                <span style="margin-left:0.4rem;font-weight:600;color:var(--terracotta);">${pyHTML(c.py)}</span>
                                ${c.n ? `<span class="tag tag-pos" style="margin-left:0.35rem;">${c.n} nét</span>` : ''}
                              </div>
                              <button type="button" class="btn btn-xs btn-outline js-speak-btn" data-text="${esc(c.char)}">🔊 Chữ ${idx + 1}</button>
                            </div>
                            <div style="font-size:0.85rem;margin-top:0.3rem;display:grid;gap:0.2rem;">
                              <div><strong>Bộ thủ:</strong> <span class="zh">${esc(c.r)}</span> (${esc(c.rp)}) · <strong>Kết cấu:</strong> ${esc(c.s)}</div>
                              <div><strong>Phân tích:</strong> ${esc(c.c)}</div>
                              <div><strong>Thứ tự nét:</strong> ${esc(c.o)}</div>
                              <div class="small-muted"><strong>Nghĩa chữ gốc:</strong> ${esc(c.m)}</div>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    ` : `<p class="small-muted" style="margin:0.35rem 0 0;">Mục từ tổng hợp trong sách.</p>`}
                  </div>

                  ${showStrokePad ? `
                    <div class="mt-md">
                      ${vocabChars.length > 1 ? `
                        <div class="flex flex-wrap items-center gap-sm mb-sm">
                          <span class="small-muted">Chọn chữ để tập viết trong từ “${esc(activeVocab.zh)}”:</span>
                          ${vocabChars.map(ch => `
                            <button type="button" class="btn btn-xs ${ch === writeChar ? 'btn-primary' : 'btn-outline'} zh" data-pick-write-char="${esc(ch)}">${esc(ch)}</button>
                          `).join('')}
                        </div>
                      ` : ''}
                      <div id="ts-stroke-mount"></div>
                    </div>
                  ` : ''}
                </div>

                <div class="flex" style="flex-direction:column;gap:0.85rem;">
                  <div class="card">
                    <h4 style="margin:0 0 0.55rem;">💬 Câu ví dụ trong sách với “${esc(activeVocab.zh)}”</h4>
                    <div class="ts-phrase-list">
                      ${activeVocab.ex ? `
                        <div class="ts-phrase-item js-speak-btn" data-text="${esc(activeVocab.ex.zh)}">
                          <div class="zh" style="font-weight:700;font-size:1.08rem;color:var(--navy);">${esc(activeVocab.ex.zh)} 🔊</div>
                          <div class="ts-py-line">${pyHTML(activeVocab.ex.py)}</div>
                          <div class="ts-vn-line">${vnHTML(activeVocab.ex.vn)}</div>
                        </div>
                      ` : ''}
                      ${dialogueMatches.map(ln => `
                        <div class="ts-phrase-item js-speak-btn" data-text="${esc(ln.zh)}">
                          <div class="zh" style="font-weight:700;font-size:1.05rem;color:var(--navy);">${esc(ln.zh)} 🔊</div>
                          <div class="ts-py-line">${pyHTML(ln.py)}</div>
                          <div class="ts-vn-line">${vnHTML(ln.vn)}</div>
                        </div>
                      `).join('')}
                      ${(!activeVocab.ex && !dialogueMatches.length) ? `<p class="small-muted" style="margin:0;">Từ này xuất hiện trực tiếp trong bảng từ mới Bài ${lesson.id}.</p>` : ''}
                    </div>
                  </div>

                  ${(activeVocab.col && activeVocab.col.length) ? `
                    <div class="card card-sand">
                      <h4 style="margin:0 0 0.55rem;">🔗 Cụm từ kết hợp theo bài</h4>
                      <div class="ts-phrase-list">
                        ${activeVocab.col.map(c => `
                          <div class="ts-phrase-item js-speak-btn" data-text="${esc(c)}">
                            <strong class="zh" style="font-size:1.08rem;color:var(--navy);">${esc(c)}</strong> 🔊
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              </div>
            ` : `
              <div class="card card-sand mb-md" style="padding:0.75rem 1rem;">
                <div class="flex flex-wrap items-center justify-between gap-sm">
                  <span style="font-size:0.9rem;">
                    <strong>📝 Chế độ Luyện dịch 2 chiều:</strong> Bấm <strong>Che Pinyin / Che nghĩa</strong> trên thanh công cụ để học sinh dịch <em>Trung → Việt</em>, hoặc bấm nút bên cạnh để che chữ Hán luyện phản xạ nói <em>Việt → Trung</em>.
                  </span>
                  <button type="button" class="btn btn-xs ${summaryHideHanzi ? 'btn-primary' : 'btn-outline'}" id="ts-trans-hide-zh">
                    ${summaryHideHanzi ? '👁️ Hiện chữ Hán' : '🙈 Che chữ Hán (dịch Việt → Trung)'}
                  </button>
                </div>
              </div>
              <div class="ts-example-grid">
                ${translateSentences.map((v, idx) => `
                  <div class="ts-ex-card">
                    <div class="flex items-center justify-between gap-sm">
                      <span class="tag tag-pos">Câu ${idx + 1} · ${esc(v.zh)}</span>
                      <button type="button" class="btn btn-xs btn-outline js-speak-btn" data-text="${esc(v.ex.zh)}">🔊 Nghe câu</button>
                    </div>
                    <div class="ts-ex-sentence">
                      <div class="zh" style="font-size:1.2rem;font-weight:700;color:var(--navy);">
                        ${summaryHideHanzi ? '<span class="ts-masked">❓ [Hãy nói câu này bằng tiếng Trung]</span>' : esc(v.ex.zh)}
                      </div>
                      <div class="ts-py-line">${pyHTML(v.ex.py)}</div>
                      <div class="ts-vn-line" style="font-weight:600;margin-top:0.2rem;">${vnHTML(v.ex.vn)}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        `;
      }

      // 4. NGỮ PHÁP
      if (stageId === 'grammar') {
        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 4 · NGỮ PHÁP &amp; PHÁT ÂM TRỌNG TÂM</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Quy tắc giao tiếp &amp; Biến điệu Bài ${lesson.id}</h3>
              </div>
              <span class="small-muted">Bấm vào từng câu ví dụ để nghe phát âm chuẩn</span>
            </div>

            <div class="ts-grammar-stack">
              ${cfg.grammarPoints.map(gp => `
                <div class="ts-grammar-card">
                  <h4 style="margin:0 0 0.4rem;color:var(--navy);">${esc(gp.title)}</h4>
                  <div class="ts-grammar-formula">${esc(gp.formula)}</div>
                  <p class="small-muted" style="margin:0.45rem 0 0.65rem;line-height:1.55;">${esc(gp.explanation)}</p>
                  <div class="ts-grammar-exs">
                    ${gp.examples.map(ex => `
                      <div class="ts-grammar-ex-item js-speak-btn" data-text="${esc(ex.zh)}">
                        <div class="zh" style="font-weight:700;font-size:1.1rem;">${esc(ex.zh)} 🔊</div>
                        <div class="ts-py-line">${pyHTML(ex.py)}</div>
                        <div class="ts-vn-line">${vnHTML(ex.vn)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      // 5. BÀI KHÓA
      if (stageId === 'dialogue') {
        const dlg = lesson.dialogues[dialoguePartIdx] || lesson.dialogues[0];
        const img = cfg.dialogueImgs[dialoguePartIdx] || cfg.coverImg;
        const speakers = Array.from(new Set(dlg.lines.map(l => l.speaker)));

        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 5 · BÀI KHÓA HỘI THOẠI</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Nghe &amp; Đóng vai 1-1 cùng Gia sư</h3>
              </div>
              <div class="flex flex-wrap gap-sm">
                ${lesson.dialogues.map((d, idx) => `
                  <button type="button" class="btn btn-xs ${idx === dialoguePartIdx ? 'btn-primary' : 'btn-outline'} js-dlg-tab" data-dlg-idx="${idx}">${esc(d.part)}</button>
                `).join('')}
              </div>
            </div>

            <div class="ts-dialogue-grid">
              <div class="ts-dlg-scene">
                <img src="${img}" alt="${esc(dlg.part)}" class="ts-dlg-img">
                <div class="ts-dlg-context">
                  <strong>🎬 Bối cảnh:</strong> ${esc(dlg.context)}
                </div>
                ${dlg.note ? `<div class="ts-dlg-note">🤖 ${esc(dlg.note)}</div>` : ''}
                <div class="flex flex-wrap gap-sm mt-sm">
                  <button type="button" class="btn btn-sm btn-secondary" id="ts-play-dlg">🔊 Nghe cả ${esc(dlg.part)}</button>
                </div>
              </div>

              <div class="ts-dlg-chat">
                <div class="ts-roleplay-bar">
                  <span class="small-muted">🎭 Đóng vai (che lời nhân vật):</span>
                  <button type="button" class="btn btn-xs ${roleplayHideSpeaker === '' ? 'btn-primary' : 'btn-outline'} js-rp-pick" data-sp="">Hiện tất cả</button>
                  ${speakers.map(sp => `
                    <button type="button" class="btn btn-xs ${roleplayHideSpeaker === sp ? 'btn-primary' : 'btn-outline'} js-rp-pick" data-sp="${esc(sp)}">Che ${esc(sp.split('(')[0].trim())}</button>
                  `).join('')}
                </div>

                <div class="ts-bubbles">
                  ${dlg.lines.map((line, idx) => {
                    const isRight = idx % 2 === 1;
                    const isHidden = roleplayHideSpeaker === line.speaker;
                    return `
                      <div class="ts-bubble-row ${isRight ? 'right' : 'left'}">
                        <div class="ts-bubble ${isRight ? 'is-b' : 'is-a'} js-speak-btn" data-text="${esc(line.zh)}" title="Bấm vào bong bóng để nghe câu này">
                          <div class="ts-bubble-sp">${esc(line.speaker)} 🔊</div>
                          ${isHidden ? `
                            <div class="ts-bubble-hidden">🙈 Lượt của bạn! Hãy tự nói câu này bằng tiếng Trung</div>
                          ` : `
                            <div class="zh ts-bubble-zh">${esc(line.zh)}</div>
                            <div class="ts-py-line">${pyHTML(line.py)}</div>
                            <div class="ts-vn-line">${vnHTML(line.vn)}</div>
                          `}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 6. LUYỆN TẬP (10 câu trình chiếu từng câu)
      if (stageId === 'practice') {
        const allQuestions = cfg.practiceQuestions;
        const safeIdx = Math.min(practiceIdx, allQuestions.length - 1);
        const curQ = allQuestions[safeIdx];
        const answered = practiceAnswers[safeIdx];

        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 6 · LUYỆN TẬP (TRÌNH CHIẾU TỪNG CÂU)</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Câu hỏi ${safeIdx + 1} / ${allQuestions.length}</h3>
              </div>
              <div class="flex gap-sm">
                <button type="button" class="btn btn-xs btn-outline" id="ts-prac-prev" ${safeIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
                <button type="button" class="btn btn-xs btn-primary" id="ts-prac-next" ${safeIdx === allQuestions.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
              </div>
            </div>

            <div class="ts-practice-grid">
              <div class="card ts-prac-slide">
                <div class="ts-prac-dots mb-sm">
                  ${allQuestions.map((_, i) => `
                    <button type="button" class="ts-prac-dot ${i === safeIdx ? 'active' : practiceAnswers[i] ? 'done' : ''}" data-pidx="${i}">${i + 1}</button>
                  `).join('')}
                </div>

                <h4 style="font-size:1.15rem;margin:0.5rem 0 1rem;line-height:1.5;">
                  Câu ${safeIdx + 1}: ${esc(curQ.q)}
                </h4>

                <div class="ts-prac-opts">
                  ${curQ.opts.map((opt, oi) => {
                    let cls = 'ts-prac-opt';
                    if (answered) {
                      if (oi === curQ.ans) cls += ' is-correct';
                      else if (oi === answered.selected && !answered.correct) cls += ' is-wrong';
                    }
                    return `
                      <button type="button" class="${cls} zh js-ex-opt" data-qidx="${safeIdx}" data-oidx="${oi}" data-ans="${curQ.ans}">
                        <span class="ts-opt-letter">${String.fromCharCode(65 + oi)}</span>
                        <span>${esc(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${answered ? `
                  <div class="ts-prac-fb ${answered.correct ? 'ok' : 'err'}">
                    ${answered.correct ? '✅ Chính xác!' : '❌ Chưa đúng rồi!'} ${esc(curQ.exp || '')}
                  </div>
                ` : `<p class="small-muted mt-sm" style="margin-bottom:0;">Chọn một đáp án A, B hoặc C để kiểm tra ngay.</p>`}
              </div>

              <div class="card card-sand">
                <h4 style="margin:0 0 0.5rem;">🗣️ Luyện 4 thanh điệu (Đọc uốn lưỡi)</h4>
                <p class="small-muted" style="margin:0 0 0.75rem;">Cho học sinh đọc chậm 1 lượt rồi tăng dần tốc độ:</p>
                ${lesson.tongueTwister ? `
                  <div class="ts-twister-box">
                    <div class="zh" style="font-size:1.35rem;font-weight:700;color:var(--navy);">${esc(lesson.tongueTwister.zh)}</div>
                    <div class="ts-py-line" style="margin:0.3rem 0;">${pyHTML(lesson.tongueTwister.py)}</div>
                    <div class="ts-vn-line">${vnHTML(lesson.tongueTwister.vn)}</div>
                    <button type="button" class="btn btn-sm btn-primary mt-sm js-speak-btn" data-text="${esc(lesson.tongueTwister.zh)}">🔊 Nghe đọc mẫu</button>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      }

      // 7. VĂN HÓA & BÀI HỌC (Bố cục 2 cột cân bằng, không lệch tầng)
      if (stageId === 'culture') {
        const cul = cfg.culture;
        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 7 · VĂN HÓA &amp; BÀI HỌC GIAO TIẾP</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">${esc(cul.title)}</h3>
              </div>
            </div>

            <div class="ts-culture-top">
              <div class="flex" style="flex-direction:column;gap:0.85rem;">
                <img src="${cul.imgMain}" alt="So sánh văn hóa chào hỏi" class="ts-culture-img-sm">
                <div class="card card-sand">
                  <strong>🎓 Bài học rút ra cho người học:</strong>
                  <ul style="margin:0.45rem 0 0;padding-left:1.2rem;display:grid;gap:0.35rem;font-size:0.9rem;">
                    ${cul.takeaways.map(t => `<li>${t.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div class="flex" style="flex-direction:column;gap:0.85rem;">
                <div class="card">
                  <strong>🔍 Giải mã chiết tự thú vị:</strong>
                  <div class="ts-dissect-grid mt-sm">
                    ${cul.dissectCards.map(d => `
                      <div class="ts-dissect-card js-speak-btn" data-text="${esc(d.zh)}">
                        <div class="zh" style="font-size:1.75rem;font-weight:700;color:var(--terracotta);">${esc(d.zh)} <span style="font-size:0.85rem;color:var(--navy-muted);">(${pyHTML(d.py)})</span></div>
                        <div style="font-size:0.82rem;font-weight:700;margin:0.2rem 0;">${esc(d.parts)}</div>
                        <p class="small-muted" style="font-size:0.8rem;margin:0;">${esc(d.meaning)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="card">
                  <strong>🏮 Chuyện văn hóa quanh bàn học:</strong>
                  ${cul.stories.map(s => `<p style="margin:0.4rem 0 0;line-height:1.55;font-size:0.9rem;">${s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`).join('')}
                </div>

                <div class="card">
                  <strong>💬 Câu hỏi thảo luận 1-1:</strong>
                  <ul style="margin:0.4rem 0 0;padding-left:1.2rem;display:grid;gap:0.25rem;font-size:0.9rem;">
                    ${cul.tutorQuestions.map(q => `<li>${esc(q)}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 8. GAME (Chung 1 phần nhưng tách thành 2 tab nhỏ game riêng biệt)
      if (stageId === 'game') {
        const gamePool = lesson.vocab.slice(0, 8);
        const targetItem = gamePool[gameQuestionIdx % gamePool.length];
        const distractors = gamePool.filter(x => x.id !== targetItem.id).slice(0, 3);
        const options = [targetItem, ...distractors].sort((a, b) => a.zh.localeCompare(b.zh));
        const roleCard = cfg.roleplayCards[activeRoleCardIdx % cfg.roleplayCards.length];

        return `
          <div>
            <div class="ts-section-head">
              <div>
                <span class="tag tag-pos">CHẶNG 8 · TRÒ CHƠI ÔN TẬP</span>
                <h3 class="serif" style="margin:0.25rem 0 0;">Chơi game củng cố kiến thức Bài ${lesson.id}</h3>
              </div>
              <div class="flex flex-wrap gap-sm">
                <button type="button" class="btn btn-xs ${activeGameTab === 'game1' ? 'btn-primary' : 'btn-outline'}" id="ts-gtab-1">🎯 Game 1: Bắt nhanh chữ Hán</button>
                <button type="button" class="btn btn-xs ${activeGameTab === 'game2' ? 'btn-primary' : 'btn-outline'}" id="ts-gtab-2">🎟️ Game 2: Thẻ tình huống 1-1</button>
              </div>
            </div>

            ${activeGameTab === 'game1' ? `
              <div class="ts-single-game-wrap">
                <div class="card ts-game1-card">
                  <div class="flex items-center justify-between gap-sm mb-sm">
                    <span class="small-muted">Câu ${(gameQuestionIdx % gamePool.length) + 1}/${gamePool.length} · Chọn đúng chữ Hán có nghĩa là:</span>
                    <span class="tag tag-curriculum" style="font-size:0.9rem;padding:0.28rem 0.75rem;">Điểm: ${gameScore}</span>
                  </div>
                  <div class="ts-game-prompt ts-game-prompt-lg">
                    “${esc(targetItem.vn)}”
                    <button type="button" class="btn btn-sm btn-outline js-speak-btn" data-text="${esc(targetItem.zh)}" style="margin-left:0.65rem;">🔊 Gợi ý âm đọc</button>
                  </div>
                  <div class="ts-game-opts ts-game-opts-lg">
                    ${options.map(opt => `
                      <button type="button" class="ts-game-opt zh js-game-pick" data-correct="${opt.id === targetItem.id ? '1' : '0'}">${esc(opt.zh)}</button>
                    `).join('')}
                  </div>
                  <div id="ts-game-msg" class="mt-md" style="min-height:1.5rem;"></div>
                  <div class="flex justify-between items-center mt-md">
                    <span class="small-muted">Mỗi câu đúng được +10 điểm</span>
                    <button type="button" class="btn btn-primary btn-sm" id="ts-game-next">Câu tiếp theo →</button>
                  </div>
                </div>
              </div>
            ` : `
              <div class="ts-single-game-wrap">
                <div class="card card-sand" style="padding:1.35rem 1.5rem;">
                  <div class="flex items-center justify-between gap-sm mb-md">
                    <strong>🎟️ Thẻ tình huống phản xạ (${(activeRoleCardIdx % cfg.roleplayCards.length) + 1}/${cfg.roleplayCards.length})</strong>
                    <button type="button" class="btn btn-sm btn-primary" id="ts-draw-card">🎲 Rút thẻ tình huống khác</button>
                  </div>
                  <div class="ts-role-ticket" style="padding:1.2rem 1.3rem;">
                    <div style="font-weight:700;color:var(--terracotta);font-size:1.2rem;margin-bottom:0.45rem;">${esc(roleCard.title)}</div>
                    <p style="margin:0 0 0.85rem;font-size:1.05rem;">${esc(roleCard.prompt)}</p>
                    <details>
                      <summary style="cursor:pointer;font-size:0.9rem;font-weight:600;color:var(--navy);">👁️ Xem câu gợi ý</summary>
                      <div class="zh" style="font-size:1.35rem;font-weight:700;margin-top:0.45rem;">${esc(roleCard.sample)}</div>
                    </details>
                  </div>
                </div>
              </div>
            `}
          </div>
        `;
      }

      // 9. TỔNG KẾT (Đầy đủ cả Ngữ pháp + Từ mới + Giao bài về nhà)
      return `
        <div>
          <div class="ts-section-head">
            <div>
              <span class="tag tag-pos">CHẶNG 9 · TỔNG KẾT BÀI ${lesson.id}</span>
              <h3 class="serif" style="margin:0.25rem 0 0;">Chốt kiến thức Ngữ pháp &amp; Từ vựng cuối buổi</h3>
            </div>
            <button type="button" class="btn btn-sm btn-primary" id="ts-assign-hw">📋 Giao bài tập về nhà Bài ${lesson.id} →</button>
          </div>

          <div class="card card-sand mb-md">
            <strong style="display:block;margin-bottom:0.55rem;">📌 Tổng kết Ngữ pháp &amp; Quy tắc phát âm Bài ${lesson.id}:</strong>
            <div class="ts-sum-grammar-grid">
              ${cfg.grammarPoints.map(gp => `
                <div class="ts-sum-grammar-item">
                  <div style="font-weight:700;font-size:0.88rem;color:var(--navy);">${esc(gp.title)}</div>
                  <div style="font-size:0.82rem;color:var(--terracotta);font-weight:600;margin-top:0.2rem;">${esc(gp.formula)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card">
            <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
              <strong>📚 Bảng tổng hợp ${lesson.vocab.length} từ mới Bài ${lesson.id}</strong>
              <button type="button" class="btn btn-xs ${summaryHideHanzi ? 'btn-primary' : 'btn-outline'}" id="ts-toggle-sum-zh">
                ${summaryHideHanzi ? '👁️ Hiện chữ Hán' : '🙈 Che chữ Hán để đố'}
              </button>
            </div>
            <div class="ts-summary-grid">
              ${lesson.vocab.map(v => `
                <div class="ts-sum-cell js-speak-btn" data-text="${esc(v.zh)}">
                  <span class="ts-sum-icon">${cfg.vocabIcons[v.id] || '📝'}</span>
                  <div>
                    <div class="zh" style="font-weight:700;font-size:1.1rem;">${summaryHideHanzi ? '❓❓' : esc(v.zh)}</div>
                    <div class="ts-py-line" style="font-size:0.8rem;">${pyHTML(v.py)}</div>
                    <div style="font-size:0.78rem;color:var(--navy-muted);">${vnHTML(v.vn)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function bindStageEvents(lesson, cfg) {
      const backL1 = stageBody.querySelector('#ts-back-to-l1');
      if (backL1) backL1.addEventListener('click', () => { currentLessonId = 1; stageIdx = 0; render(); });

      const startBtn = stageBody.querySelector('#ts-start-lesson');
      if (startBtn) startBtn.addEventListener('click', () => { stageIdx = 1; render(); });

      const playTitle = stageBody.querySelector('#ts-play-title');
      if (playTitle) playTitle.addEventListener('click', () => audio.speak(lesson.zh));

      stageBody.querySelectorAll('.js-speak-btn').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const txt = el.getAttribute('data-text');
          if (txt) audio.speak(txt);
        });
      });

      // Stage 2: Warmup 4 blind-box + 6-question slide-by-slide quiz
      stageBody.querySelectorAll('.js-wqz-box').forEach(btn => {
        btn.addEventListener('click', () => {
          const bi = Number(btn.getAttribute('data-bidx')) || 0;
          const box = warmupBoxes[bi] || warmupBoxes[0];
          if (!box) return;
          warmupQuizMode = box.mode;
          warmupPickedBox = { idx: bi, title: box.title, icon: box.icon, mode: box.mode };
          buildWarmupQuiz(lesson);
          playFx(true);
          render();
        });
      });
      const wqzReboxBtn = stageBody.querySelector('#ts-wqz-rebox');
      if (wqzReboxBtn) {
        wqzReboxBtn.addEventListener('click', () => {
          warmupPickedBox = null;
          render();
        });
      }
      const wqzScopeBtn = stageBody.querySelector('#ts-wqz-scope');
      if (wqzScopeBtn) {
        wqzScopeBtn.addEventListener('click', () => {
          warmupQuizScope = warmupQuizScope === 'prev' ? 'all_prev' : 'prev';
          if (warmupPickedBox) buildWarmupQuiz(lesson);
          render();
        });
      }
      const wqzRefreshBtn = stageBody.querySelector('#ts-wqz-refresh');
      if (wqzRefreshBtn) {
        wqzRefreshBtn.addEventListener('click', () => {
          initWarmupBoxes();
          warmupQuizForLesson = lesson.id;
          render();
        });
      }
      stageBody.querySelectorAll('.js-wqz-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          warmupQuizIdx = Number(btn.getAttribute('data-idx')) || 0;
          render();
        });
      });
      const wqzPrev = stageBody.querySelector('#ts-wqz-prev');
      if (wqzPrev) wqzPrev.addEventListener('click', () => { if (warmupQuizIdx > 0) { warmupQuizIdx--; render(); } });
      const wqzNext = stageBody.querySelector('#ts-wqz-next');
      if (wqzNext) wqzNext.addEventListener('click', () => { if (warmupQuizIdx < warmupQuizList.length - 1) { warmupQuizIdx++; render(); } });
      const wqzReveal = stageBody.querySelector('#ts-wqz-reveal');
      if (wqzReveal) {
        wqzReveal.addEventListener('click', () => {
          const ans = Number(wqzReveal.getAttribute('data-ans'));
          warmupQuizAnswers[warmupQuizIdx] = { selected: ans, correct: true };
          playFx(true);
          render();
        });
      }
      stageBody.querySelectorAll('.js-wqz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-qidx'));
          const oi = Number(btn.getAttribute('data-oidx'));
          const ans = Number(btn.getAttribute('data-ans'));
          const ok = oi === ans;
          warmupQuizAnswers[qi] = { selected: oi, correct: ok };
          playFx(ok);
          render();
        });
      });

      // Stage 3: Vocab 3 sub-tabs + toggleable stroke pad
      const vmCards = stageBody.querySelector('#ts-vmode-cards');
      if (vmCards) vmCards.addEventListener('click', () => { vocabSubMode = 'cards'; render(); });
      const vmDetail = stageBody.querySelector('#ts-vmode-detail');
      if (vmDetail) vmDetail.addEventListener('click', () => { vocabSubMode = 'detail'; render(); });
      const vmEx = stageBody.querySelector('#ts-vmode-examples');
      if (vmEx) vmEx.addEventListener('click', () => { vocabSubMode = 'examples'; render(); });

      const playAllV = stageBody.querySelector('#ts-play-all-vocab');
      if (playAllV) playAllV.addEventListener('click', () => audio.speakSequence(lesson.vocab.map(v => v.zh), null, null, { gapMs: 700 }));

      const flipAll = stageBody.querySelector('#ts-flip-all');
      if (flipAll) flipAll.addEventListener('click', () => { lesson.vocab.forEach(v => flippedSet.add(v.id)); render(); });

      const unflipAll = stageBody.querySelector('#ts-unflip-all');
      if (unflipAll) unflipAll.addEventListener('click', () => { flippedSet.clear(); render(); });

      stageBody.querySelectorAll('.ts-flashcard').forEach(card => {
        card.addEventListener('click', () => {
          const vid = card.getAttribute('data-vid');
          if (flippedSet.has(vid)) flippedSet.delete(vid);
          else flippedSet.add(vid);
          render();
        });
      });

      stageBody.querySelectorAll('.js-open-char-write').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedVocabId = btn.getAttribute('data-vid') || '';
          selectedWriteChar = '';
          vocabSubMode = 'detail';
          render();
        });
      });

      stageBody.querySelectorAll('[data-pick-vid]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedVocabId = btn.getAttribute('data-pick-vid') || '';
          selectedWriteChar = '';
          render();
        });
      });

      stageBody.querySelectorAll('[data-pick-write-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedWriteChar = btn.getAttribute('data-pick-write-char') || '';
          render();
        });
      });

      const togStroke = stageBody.querySelector('#ts-toggle-stroke-pad');
      if (togStroke) {
        togStroke.addEventListener('click', () => {
          showStrokePad = !showStrokePad;
          render();
        });
      }

      const transHideZh = stageBody.querySelector('#ts-trans-hide-zh');
      if (transHideZh) {
        transHideZh.addEventListener('click', () => {
          summaryHideHanzi = !summaryHideHanzi;
          render();
        });
      }

      if (STAGES[stageIdx].id === 'vocab' && vocabSubMode === 'detail' && showStrokePad) {
        const strokeMount = stageBody.querySelector('#ts-stroke-mount');
        if (strokeMount && window.TCN.strokeCanvas) {
          const activeV = lesson.vocab.find(v => v.id === selectedVocabId) || lesson.vocab[0];
          const vChars = reg.extractHanzi(activeV ? activeV.zh : '');
          const writeCh = (vChars.includes(selectedWriteChar) ? selectedWriteChar : vChars[0]) || '好';
          window.TCN.strokeCanvas.mountWritingPad(strokeMount, writeCh, { compact: true });
        }
      }

      // Stage 5: Dialogue
      stageBody.querySelectorAll('.js-dlg-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          dialoguePartIdx = Number(btn.getAttribute('data-dlg-idx'));
          roleplayHideSpeaker = '';
          render();
        });
      });
      stageBody.querySelectorAll('.js-rp-pick').forEach(btn => {
        btn.addEventListener('click', () => {
          roleplayHideSpeaker = btn.getAttribute('data-sp') || '';
          render();
        });
      });
      const playDlg = stageBody.querySelector('#ts-play-dlg');
      if (playDlg) {
        playDlg.addEventListener('click', () => {
          const dlg = lesson.dialogues[dialoguePartIdx] || lesson.dialogues[0];
          if (!dlg || !dlg.lines || !dlg.lines.length) return;
          audio.speakSequence(dlg.lines.map(l => l.zh), null, null, { gapMs: 650 });
        });
      }

      // Stage 6: Practice slide-by-slide
      const pracPrev = stageBody.querySelector('#ts-prac-prev');
      if (pracPrev) pracPrev.addEventListener('click', () => { if (practiceIdx > 0) { practiceIdx--; render(); } });
      const pracNext = stageBody.querySelector('#ts-prac-next');
      if (pracNext) pracNext.addEventListener('click', () => { practiceIdx++; render(); });

      stageBody.querySelectorAll('[data-pidx]').forEach(dot => {
        dot.addEventListener('click', () => {
          practiceIdx = Number(dot.getAttribute('data-pidx'));
          render();
        });
      });

      stageBody.querySelectorAll('.js-ex-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-qidx'));
          const oi = Number(btn.getAttribute('data-oidx'));
          const ans = Number(btn.getAttribute('data-ans'));
          practiceAnswers[qi] = { selected: oi, correct: oi === ans };
          render();
        });
      });

      // Stage 8: Game tabs
      const gt1 = stageBody.querySelector('#ts-gtab-1');
      if (gt1) gt1.addEventListener('click', () => { activeGameTab = 'game1'; render(); });
      const gt2 = stageBody.querySelector('#ts-gtab-2');
      if (gt2) gt2.addEventListener('click', () => { activeGameTab = 'game2'; render(); });

      stageBody.querySelectorAll('.js-game-pick').forEach(btn => {
        btn.addEventListener('click', () => {
          if (gameAnswered) return;
          gameAnswered = true;
          const ok = btn.getAttribute('data-correct') === '1';
          const msg = stageBody.querySelector('#ts-game-msg');
          if (ok) {
            gameScore += 10;
            btn.classList.add('is-correct');
            if (msg) msg.innerHTML = `<strong style="color:var(--sage-deep);font-size:1.05rem;">🎉 Tuyệt vời! +10 điểm</strong>`;
          } else {
            btn.classList.add('is-wrong');
            if (msg) msg.innerHTML = `<strong style="color:var(--terracotta);font-size:1.05rem;">😅 Chưa đúng rồi, bấm “Câu tiếp theo” nhé!</strong>`;
          }
        });
      });

      const gameNext = stageBody.querySelector('#ts-game-next');
      if (gameNext) {
        gameNext.addEventListener('click', () => {
          gameQuestionIdx++;
          gameAnswered = false;
          render();
        });
      }

      const drawCard = stageBody.querySelector('#ts-draw-card');
      if (drawCard) drawCard.addEventListener('click', () => { activeRoleCardIdx++; render(); });

      // Stage 9: Summary
      const togSumZh = stageBody.querySelector('#ts-toggle-sum-zh');
      if (togSumZh) togSumZh.addEventListener('click', () => { summaryHideHanzi = !summaryHideHanzi; render(); });

      const assignBtn = stageBody.querySelector('#ts-assign-hw');
      if (assignBtn) assignBtn.addEventListener('click', () => onAssignLesson(currentLessonId));
    }

    function onKeyDown(e) {
      if (!document.body.contains(container)) {
        document.removeEventListener('keydown', onKeyDown);
        document.body.classList.remove('ts-deck-fullscreen-active');
        document.body.style.overflow = '';
        return;
      }
      if (e.key === 'Escape' && isFullscreen) {
        toggleFullscreen(false);
        return;
      }
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight' && stageIdx < STAGES.length - 1) { stageIdx++; render(); }
      else if (e.key === 'ArrowLeft' && stageIdx > 0) { stageIdx--; render(); }
      else if (e.key.toLowerCase() === 'p') { hidePinyin = !hidePinyin; render(); }
      else if (e.key.toLowerCase() === 'f') { toggleFullscreen(); }
    }
    function onDblClickToggle(e) {
      const target = e.target.closest('.ts-dbl-toggle');
      if (!target) return;
      const key = target.getAttribute('data-dbl-key');
      const isGlobal = target.getAttribute('data-dbl-global') === '1';
      if (!key) return;
      if (isGlobal) {
        const sk = `show:${key}`;
        if (itemHiddenSet.has(sk)) itemHiddenSet.delete(sk);
        else itemHiddenSet.add(sk);
      } else {
        const hk = `hide:${key}`;
        if (itemHiddenSet.has(hk)) itemHiddenSet.delete(hk);
        else itemHiddenSet.add(hk);
      }
      render();
    }
    stageBody.addEventListener('dblclick', onDblClickToggle);

    container._tsCleanup = () => {
      stageBody.removeEventListener('dblclick', onDblClickToggle);
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('ts-deck-fullscreen-active');
      document.body.style.overflow = '';
    };
    document.addEventListener('keydown', onKeyDown);

    render();
  }

  window.TCN.tutorSlides = { mount };
})();
