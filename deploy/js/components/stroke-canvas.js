/**
 * Reusable Interactive Chinese Writing Pad (Mi-zi-ge 米字格) + HanziWriter Stroke Animator
 * Supports full mode (Explore studio) and compact mode (Quick Drawer & inline inside Vocab Modal).
 * Uses strictly scoped container queries (no duplicate global IDs).
 */
window.TCN = window.TCN || {};

(function () {
  function mountWritingPad(container, char, options = {}) {
    const ch = (char || '好').trim().charAt(0);
    const compact = Boolean(options.compact);
    const info = window.TCN.registry.getCharInfo(ch);
    const padSize = compact ? 220 : 260;
    const hwSize = compact ? 160 : 210;

    container.innerHTML = `
      <div class="${compact ? 'compact-write-grid' : 'grid-2'}" style="align-items:start;">
        <div class="card text-center" style="${compact ? 'padding:0.9rem;' : ''}">
          <div class="flex items-center justify-between mb-sm">
            <strong style="font-size:${compact ? '0.88rem' : '0.95rem'};">Thứ tự nét</strong>
            <span class="tag tag-pos">${info.n ? info.n + ' nét' : 'Đang cập nhật'}</span>
          </div>
          <div class="hanzi-anim-box js-hw-target" style="width:${hwSize + 10}px;height:${hwSize + 10}px;">
            <span class="zh" style="font-size:${compact ? '112px' : '150px'};color:var(--navy);">${ch}</span>
          </div>
          <div class="flex flex-wrap gap-sm mt-sm" style="justify-content:center;">
            <button type="button" class="btn btn-primary btn-xs js-hw-animate">▶ Xem nét</button>
            <button type="button" class="btn btn-outline btn-xs js-hw-quiz">✍ Tập theo nét</button>
            ${window.TCN.audio.renderButton(ch, 'Nghe', 'btn-xs')}
          </div>
          <p class="small-muted mt-sm js-hw-status" style="font-size:0.78rem;">
            ${typeof window.HanziWriter !== 'undefined'
              ? 'Bấm “Xem nét” để xem hoạt ảnh hoặc “Tập theo nét” để tự tô theo thứ tự chuẩn.'
              : 'Chế độ ngoại tuyến: xem thứ tự nét bên dưới và luyện viết trực tiếp trên ô 米字格.'}
          </p>
        </div>

        <div class="card text-center" style="${compact ? 'padding:0.9rem;' : ''}">
          <div class="flex items-center justify-between mb-sm">
            <strong style="font-size:${compact ? '0.88rem' : '0.95rem'};">Ô viết tự do (米字格)</strong>
            <label class="small-muted flex items-center gap-sm" style="cursor:pointer;font-size:0.78rem;">
              <input type="checkbox" class="js-ghost-toggle" checked> Chữ mờ
            </label>
          </div>
          <div class="mizige-wrap" style="width:${padSize}px;height:${padSize}px;">
            <svg class="mizige-grid-svg" viewBox="0 0 260 260" aria-hidden="true">
              <line x1="130" y1="0" x2="130" y2="260" stroke="#DDD0BC" stroke-dasharray="5,5" stroke-width="1.2"/>
              <line x1="0" y1="130" x2="260" y2="130" stroke="#DDD0BC" stroke-dasharray="5,5" stroke-width="1.2"/>
              <line x1="0" y1="0" x2="260" y2="260" stroke="#E5D9C7" stroke-dasharray="4,6" stroke-width="1"/>
              <line x1="260" y1="0" x2="0" y2="260" stroke="#E5D9C7" stroke-dasharray="4,6" stroke-width="1"/>
            </svg>
            <div class="mizige-ghost js-pad-ghost" style="font-size:${compact ? '160px' : '195px'};">${ch}</div>
            <canvas class="mizige-canvas js-pad-canvas" width="${padSize}" height="${padSize}"></canvas>
          </div>
          <div class="flex flex-wrap gap-sm mt-sm" style="justify-content:center;">
            <button type="button" class="btn btn-outline btn-xs js-pad-undo">↶ Hoàn tác</button>
            <button type="button" class="btn btn-soft btn-xs js-pad-clear">✕ Xóa</button>
          </div>
        </div>
      </div>

      ${!options.hideMeta ? `
        <div class="card card-sand mt-sm" style="${compact ? 'padding:0.85rem;' : ''}">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <h3 class="serif" style="margin:0;font-size:${compact ? '1rem' : '1.15rem'};">Phân tích chữ <span class="zh">${ch}</span> (<span class="pinyin">${info.py}</span>)</h3>
            <span class="tag tag-foundation">Phân tích chữ Hán</span>
          </div>
          <div class="grid-2" style="gap:0.45rem 0.8rem;font-size:0.86rem;">
            <div><strong>Bộ thủ:</strong> <span class="zh" style="font-size:1.05rem;">${info.r}</span> (${info.rp})</div>
            <div><strong>Kết cấu:</strong> ${info.s}</div>
            <div style="grid-column:1 / -1;"><strong>Cấu tạo:</strong> ${info.c}</div>
          </div>
          <p style="margin:0.45rem 0 0.25rem;font-size:0.86rem;"><strong>Thứ tự nét:</strong> ${info.o}</p>
          <p style="margin:0;font-size:0.84rem;color:var(--navy-muted);"><strong>Nghĩa &amp; Mẹo nhớ:</strong> ${info.m}</p>
        </div>
      ` : ''}
    `;

    // 1. HanziWriter animation & guided quiz (graceful offline fallback)
    const hwTarget = container.querySelector('.js-hw-target');
    const hwStatus = container.querySelector('.js-hw-status');
    const animBtn = container.querySelector('.js-hw-animate');
    const quizBtn = container.querySelector('.js-hw-quiz');
    let writer = null;

    if (typeof window.HanziWriter !== 'undefined') {
      try {
        hwTarget.innerHTML = '';
        writer = window.HanziWriter.create(hwTarget, ch, {
          width: hwSize,
          height: hwSize,
          padding: 10,
          strokeColor: '#263B50',
          radicalColor: '#C98268',
          outlineColor: '#E5D9C7',
          drawingColor: '#263B50',
          drawingWidth: compact ? 13 : 16,
          showOutline: true,
          showCharacter: true,
          onLoadCharDataError: () => {
            writer = null;
            hwTarget.innerHTML = `<span class="zh" style="font-size:${compact ? '112px' : '150px'};color:var(--navy);">${ch}</span>`;
            hwStatus.textContent = 'Không tải được hoạt ảnh nét (đang ngoại tuyến). Hãy luyện viết trên ô 米字格 bên cạnh.';
          }
        });
      } catch (e) {
        writer = null;
      }
    }

    animBtn.addEventListener('click', () => {
      if (writer) {
        hwStatus.textContent = `Đang phát thứ tự nét chữ “${ch}”...`;
        writer.animateCharacter({
          onComplete: () => { hwStatus.textContent = `Hoàn tất hoạt ảnh nét chữ “${ch}”.`; }
        });
      } else {
        hwStatus.textContent = `Thứ tự nét chữ “${ch}”: ${info.o}`;
      }
    });

    quizBtn.addEventListener('click', () => {
      if (writer) {
        hwStatus.textContent = `Hãy vẽ từng nét chữ “${ch}” đúng thứ tự ngay trong khung trên!`;
        writer.quiz({
          onMistake: () => { hwStatus.textContent = 'Nét vừa rồi chưa đúng thứ tự/hướng, thử lại nhé!'; },
          onCorrectStroke: (data) => { hwStatus.textContent = `Đúng nét ${data.strokeNum + 1}! Còn ${data.strokesRemaining} nét.`; },
          onComplete: () => {
            hwStatus.textContent = `Xuất sắc! Đã viết đúng toàn bộ thứ tự nét chữ “${ch}”.`;
            if (window.TCN.toast) window.TCN.toast(`Hoàn thành luyện nét chữ ${ch}!`);
          }
        });
      } else {
        hwStatus.textContent = 'Chế độ chấm nét cần kết nối mạng. Bạn có thể tập viết tự do ở ô 米字格 bên cạnh!';
      }
    });

    // 2. Offline-ready Canvas Mi-zi-ge Drawing Pad
    const canvas = container.querySelector('.js-pad-canvas');
    const ctx = canvas.getContext('2d');
    const ghostEl = container.querySelector('.js-pad-ghost');
    const ghostToggle = container.querySelector('.js-ghost-toggle');
    const strokesHistory = [];
    let currentStroke = null;
    let drawing = false;

    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#263B50';
      ctx.lineWidth = compact ? 6.5 : 8;
      strokesHistory.forEach(pts => {
        if (pts.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      });
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      currentStroke = [getPos(e)];
      strokesHistory.push(currentStroke);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !currentStroke) return;
      e.preventDefault();
      currentStroke.push(getPos(e));
      redraw();
    });

    const endDraw = () => { drawing = false; currentStroke = null; };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    container.querySelector('.js-pad-clear').addEventListener('click', () => {
      strokesHistory.length = 0;
      redraw();
    });
    container.querySelector('.js-pad-undo').addEventListener('click', () => {
      strokesHistory.pop();
      redraw();
    });
    ghostToggle.addEventListener('change', () => {
      ghostEl.style.visibility = ghostToggle.checked ? 'visible' : 'hidden';
    });
  }

  window.TCN.strokeCanvas = { mountWritingPad };
})();
