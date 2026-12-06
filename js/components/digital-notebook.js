/**
 * TIỆM CHỮ NHỎ — CUỐN SỔ LUYỆN VIẾT TRÊN MÁY / IPAD (LƯU NÉT CHỮ THẬT)
 * - Tối ưu cảm ứng iPad / Apple Pencil / Chuột (Pointer Events + touch-action: none).
 * - Giữ nguyên nét viết tay thật của học sinh (không tự nắn lại thành chữ máy).
 * - Tích hợp chọn bài, ô ly 米/田, màu mực, Hoàn tác (Undo), Lưu trang vào Sổ, Tải ảnh.
 */
window.TCN = window.TCN || {};

(function () {
  function drawGridAndTrace(ctx, w, h, gridType, traceChar, isTrace) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, w, h);

    // Viền ô ly
    ctx.strokeStyle = '#D9B9A6';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(1, 1, w - 2, h - 2);

    // Đường chữ thập / chữ Mễ đứt nét
    ctx.save();
    ctx.strokeStyle = '#EAD8CC';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    if (gridType === 'mizi') {
      ctx.moveTo(0, 0); ctx.lineTo(w, h);
      ctx.moveTo(w, 0); ctx.lineTo(0, h);
    }
    ctx.stroke();
    ctx.restore();

    if (traceChar) {
      ctx.save();
      ctx.fillStyle = isTrace ? 'rgba(38, 59, 80, 0.16)' : 'rgba(38, 59, 80, 0.92)';
      ctx.font = `600 ${Math.round(w * 0.72)}px "LXGW WenKai Screen", "Noto Serif SC", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(traceChar, w / 2, h / 2 + 3);
      ctx.restore();
    }
  }

  function open(opts = {}) {
    const reg = window.TCN.registry;
    let backdrop = document.getElementById('digital-notebook-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'digital-notebook-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.hidden = true;
      document.body.appendChild(backdrop);
    }

    let selectedLesson = opts.lessonId || 1;
    let gridType = opts.gridType || 'mizi';
    let inkColor = '#263B50';
    let penSize = 4;
    let activeChars = Array.isArray(opts.chars) && opts.chars.length
      ? opts.chars.slice(0, 6)
      : reg.getCharactersByLessons([selectedLesson]).slice(0, 5).map(c => c.char);

    const strokeHistory = []; // global stack: { canvasIdx, strokes: [...] }
    let cellStrokes = {}; // canvasIdx -> array of strokes (each stroke = array of {x,y})

    function render() {
      cellStrokes = {};
      strokeHistory.length = 0;

      backdrop.innerHTML = `
        <div class="modal-dialog nb-modal-dialog" role="dialog" aria-modal="true" aria-label="Cuốn Sổ Luyện Viết Chữ Hán">
          <div class="modal-header nb-modal-head">
            <div class="flex items-center gap-sm">
              <span style="font-size:1.35rem;">📖</span>
              <div>
                <strong class="serif" style="display:block;line-height:1.15;">Cuốn Sổ Luyện Viết Trên Máy / iPad</strong>
                <span class="small-muted" style="font-size:0.75rem;">Viết trực tiếp bằng ngón tay, Apple Pencil hoặc chuột · Giữ nguyên nét chữ thật</span>
              </div>
            </div>
            <button type="button" class="close-btn" id="nb-close-btn" aria-label="Đóng">&times;</button>
          </div>

          <div class="nb-toolbar">
            <div class="flex flex-wrap items-center gap-sm">
              <select class="select" id="nb-lesson-sel" style="font-size:0.84rem;padding:0.32rem 0.6rem;">
                ${reg.allLessons.map(l => `<option value="${l.id}" ${Number(selectedLesson) === l.id ? 'selected' : ''}>Bài ${l.id}: ${l.zh}</option>`).join('')}
              </select>
              <select class="select" id="nb-grid-sel" style="font-size:0.84rem;padding:0.32rem 0.6rem;">
                <option value="mizi" ${gridType === 'mizi' ? 'selected' : ''}>Ô chữ Mễ (米)</option>
                <option value="tian" ${gridType === 'tian' ? 'selected' : ''}>Ô chữ Điền (田)</option>
              </select>
              <div class="flex items-center gap-xs" title="Màu mực">
                ${['#263B50', '#1E5B94', '#B84A39'].map(c => `
                  <button type="button" class="nb-color-dot ${inkColor === c ? 'active' : ''}" data-nb-color="${c}" style="background:${c};" aria-label="Màu mực"></button>
                `).join('')}
              </div>
              <select class="select" id="nb-pen-sel" style="font-size:0.82rem;padding:0.3rem 0.5rem;">
                <option value="3" ${penSize === 3 ? 'selected' : ''}>Nét mảnh</option>
                <option value="4" ${penSize === 4 ? 'selected' : ''}>Nét vừa</option>
                <option value="6" ${penSize === 6 ? 'selected' : ''}>Nét đậm</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center gap-sm">
              <button type="button" class="btn btn-xs btn-outline" id="nb-undo-btn">↩ Hoàn tác</button>
              <button type="button" class="btn btn-xs btn-soft" id="nb-clear-btn">🗑️ Xóa trang</button>
              <button type="button" class="btn btn-xs btn-primary" id="nb-save-btn">💾 Lưu trang vào Sổ</button>
            </div>
          </div>

          <div class="nb-page-sheet" id="nb-page-sheet">
            ${activeChars.map((ch, rowIdx) => {
              const info = reg.getCharInfo ? reg.getCharInfo(ch) : null;
              return `
                <div class="nb-row">
                  <div class="nb-row-meta">
                    <button type="button" class="btn btn-xs btn-outline" data-speak="${ch}" title="Nghe phát âm">🔊</button>
                    <span class="small-muted" style="font-size:0.75rem;">${info && info.py ? info.py : ''}</span>
                  </div>
                  <div class="nb-cells-strip">
                    ${[0, 1, 2, 3, 4].map(colIdx => {
                      const cIdx = `${rowIdx}_${colIdx}`;
                      return `<canvas class="nb-cell-canvas" width="110" height="110" data-cell-idx="${cIdx}" data-char="${ch}" data-mode="${colIdx === 0 ? 'sample' : (colIdx === 1 ? 'trace' : 'free')}"></canvas>`;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';

      // Init each canvas
      const canvases = Array.from(backdrop.querySelectorAll('.nb-cell-canvas'));
      function redrawCell(canvas) {
        const cIdx = canvas.getAttribute('data-cell-idx');
        const ch = canvas.getAttribute('data-char');
        const mode = canvas.getAttribute('data-mode');
        const ctx = canvas.getContext('2d');
        const trace = mode === 'sample' || mode === 'trace' ? ch : '';
        drawGridAndTrace(ctx, canvas.width, canvas.height, gridType, trace, mode === 'trace');

        const strokes = cellStrokes[cIdx] || [];
        strokes.forEach(st => {
          if (!st.pts.length) return;
          ctx.save();
          ctx.strokeStyle = st.color;
          ctx.lineWidth = st.size;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(st.pts[0].x, st.pts[0].y);
          for (let i = 1; i < st.pts.length; i++) {
            ctx.lineTo(st.pts[i].x, st.pts[i].y);
          }
          ctx.stroke();
          ctx.restore();
        });
      }

      canvases.forEach(cv => {
        redrawCell(cv);
        const mode = cv.getAttribute('data-mode');
        if (mode === 'sample') return; // Ô mẫu đầu hàng giữ nguyên để nhìn

        const cIdx = cv.getAttribute('data-cell-idx');
        cellStrokes[cIdx] = [];
        let drawing = false;
        let curStroke = null;

        function getPos(e) {
          const rect = cv.getBoundingClientRect();
          return {
            x: ((e.clientX - rect.left) / rect.width) * cv.width,
            y: ((e.clientY - rect.top) / rect.height) * cv.height
          };
        }

        cv.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          cv.setPointerCapture(e.pointerId);
          drawing = true;
          const pt = getPos(e);
          curStroke = { color: inkColor, size: penSize, pts: [pt] };
          cellStrokes[cIdx].push(curStroke);
          strokeHistory.push(cIdx);
          redrawCell(cv);
        });

        cv.addEventListener('pointermove', (e) => {
          if (!drawing || !curStroke) return;
          e.preventDefault();
          curStroke.pts.push(getPos(e));
          redrawCell(cv);
        });

        const endStroke = () => {
          drawing = false;
          curStroke = null;
        };
        cv.addEventListener('pointerup', endStroke);
        cv.addEventListener('pointercancel', endStroke);
      });

      // Bind toolbar
      backdrop.querySelector('#nb-close-btn').addEventListener('click', close);
      backdrop.querySelector('#nb-lesson-sel').addEventListener('change', (e) => {
        selectedLesson = Number(e.target.value) || 1;
        activeChars = reg.getCharactersByLessons([selectedLesson]).slice(0, 5).map(c => c.char);
        render();
      });
      backdrop.querySelector('#nb-grid-sel').addEventListener('change', (e) => {
        gridType = e.target.value;
        canvases.forEach(redrawCell);
      });
      backdrop.querySelector('#nb-pen-sel').addEventListener('change', (e) => {
        penSize = Number(e.target.value) || 4;
      });
      backdrop.querySelectorAll('[data-nb-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          inkColor = btn.getAttribute('data-nb-color');
          backdrop.querySelectorAll('[data-nb-color]').forEach(b => b.classList.toggle('active', b === btn));
        });
      });

      backdrop.querySelector('#nb-undo-btn').addEventListener('click', () => {
        const lastCell = strokeHistory.pop();
        if (!lastCell || !cellStrokes[lastCell]) return;
        cellStrokes[lastCell].pop();
        const targetCv = canvases.find(c => c.getAttribute('data-cell-idx') === lastCell);
        if (targetCv) redrawCell(targetCv);
      });

      backdrop.querySelector('#nb-clear-btn').addEventListener('click', () => {
        Object.keys(cellStrokes).forEach(k => { cellStrokes[k] = []; });
        strokeHistory.length = 0;
        canvases.forEach(redrawCell);
      });

      backdrop.querySelector('#nb-save-btn').addEventListener('click', () => {
        const rowsCount = activeChars.length;
        const cellPx = 110;
        const gap = 8;
        const pad = 16;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = pad * 2 + 5 * cellPx + 4 * gap;
        outCanvas.height = pad * 2 + rowsCount * (cellPx + gap);
        const octx = outCanvas.getContext('2d');
        octx.fillStyle = '#FFFDF7';
        octx.fillRect(0, 0, outCanvas.width, outCanvas.height);

        canvases.forEach(cv => {
          const [r, c] = cv.getAttribute('data-cell-idx').split('_').map(Number);
          const x = pad + c * (cellPx + gap);
          const y = pad + r * (cellPx + gap);
          octx.drawImage(cv, x, y, cellPx, cellPx);
        });

        const imgUrl = outCanvas.toDataURL('image/png');
        if (window.TCN.store.saveWritingPage) {
          window.TCN.store.saveWritingPage({
            title: `Vở luyện viết Bài ${selectedLesson}`,
            gridType,
            chars: activeChars,
            imageDataUrl: imgUrl
          });
        }
        if (window.TCN.sfx) window.TCN.sfx.play('win');
        if (window.TCN.toast) window.TCN.toast('💾 Đã lưu trang vở nét viết tay thật vào Sổ!');
        if (typeof opts.onSaved === 'function') opts.onSaved();
      });
    }

    function close() {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }

    render();
  }

  window.TCN.digitalNotebook = { open };
})();
