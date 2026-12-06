/**
 * Global 12-Point Vocabulary Analysis Modal
 * Displays strict per-character decomposition (never merging compound words into one analysis)
 * and clearly distinguishes KIẾN THỨC GIÁO TRÌNH vs KIẾN THỨC MỞ RỘNG.
 */
window.TCN = window.TCN || {};

(function () {
  function openVocabModal(vocabId) {
    const item = window.TCN.registry.vocabById[vocabId];
    if (!item) return;

    const backdrop = document.getElementById('vocab-modal-backdrop');
    const badgesEl = document.getElementById('vocab-modal-badges');
    const bodyEl = document.getElementById('vocab-modal-body');

    const isFav = window.TCN.store.isFavorite(item.id);
    const posFull = window.TCN.registry.POS_FULL[item.pos] || item.pos;
    const charBreakdowns = window.TCN.registry.getVocabCharBreakdowns(item);

    badgesEl.innerHTML = `
      <span class="tag tag-curriculum">KIẾN THỨC GIÁO TRÌNH · Bài ${item.lessonId}</span>
      ${item.outOfSyllabus ? '<span class="tag tag-outscope">★ Từ vượt khung HSK 1</span>' : ''}
      ${item.proper ? '<span class="tag tag-foundation">Danh từ riêng</span>' : ''}
    `;

    const charCardsHtml = charBreakdowns.length
      ? charBreakdowns.map((c, idx) => `
        <div class="char-breakdown-card">
          <div class="char-breakdown-head">
            <div class="char-glyph-box">${c.char}</div>
            <div style="flex:1;">
              <div class="flex flex-wrap items-center gap-sm">
                <strong style="font-size:1.05rem;">Chữ ${idx + 1}: <span class="zh">${c.char}</span></strong>
                <span class="pinyin">${c.py}</span>
                ${c.n ? `<span class="tag tag-pos">${c.n} nét</span>` : ''}
                ${window.TCN.audio.renderButton(c.char, 'Nghe chữ', 'btn-xs')}
                <button type="button" class="btn btn-primary btn-xs js-inline-write-toggle" data-char="${c.char}" data-target="inline-pad-${idx}">✍ Viết thử ngay</button>
              </div>
              <p style="margin:0.25rem 0 0;font-size:0.88rem;color:var(--navy-muted);">${c.m}</p>
            </div>
          </div>
          <div class="grid-2" style="gap:0.45rem 1rem;font-size:0.88rem;">
            <div><strong>Bộ thủ:</strong> <span class="zh" style="font-weight:700;">${c.r}</span> (${c.rp})</div>
            <div><strong>Kết cấu:</strong> ${c.s}</div>
            <div style="grid-column:1 / -1;"><strong>Phân tích cấu tạo:</strong> ${c.c}</div>
            <div style="grid-column:1 / -1;"><strong>Thứ tự nét gợi ý:</strong> ${c.o}</div>
          </div>
          <div class="inline-write-host" id="inline-pad-${idx}" hidden></div>
        </div>
      `).join('')
      : '<p class="small-muted">Mục từ tổng hợp nhiều chữ số.</p>';

    const collocationsHtml = (item.col && item.col.length)
      ? `<div class="flex flex-wrap gap-sm mt-sm">
          ${item.col.map(c => `<button type="button" class="btn btn-soft btn-xs zh" data-speak="${c.replace(/"/g, '&quot;')}">🔊 ${c}</button>`).join('')}
         </div>`
      : '<p class="small-muted">Đang bổ sung cụm từ kết hợp phù hợp.</p>';

    bodyEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-md" style="padding-bottom:1rem;border-bottom:1px solid var(--sand);">
        <div>
          <h2 id="vocab-modal-title" class="zh" style="font-size:2.4rem;margin:0;line-height:1.15;color:var(--navy);">${item.zh}</h2>
          <div class="flex flex-wrap items-center gap-sm mt-sm">
            <span class="pinyin" style="font-size:1.1rem;">${item.py}</span>
            <span class="tag tag-pos">${posFull}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.45rem 0 0;">${item.vn}</p>
        </div>
        <div class="flex flex-wrap gap-sm">
          ${window.TCN.audio.renderButton(item.zh, 'Nghe phát âm')}
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" id="modal-fav-btn" data-fav-id="${item.id}">
            ${isFav ? '★ Đã yêu thích' : '☆ Yêu thích'}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="modal-add-note">📝 Ghi chú từ này</button>
        </div>
      </div>

      ${item.ex ? `
        <div class="mt-md">
          <div class="flex items-center justify-between mb-sm">
            <strong>Câu ví dụ trong ngữ cảnh bài học</strong>
            <span class="tag tag-curriculum">KIẾN THỨC GIÁO TRÌNH</span>
          </div>
          <div class="example-item">
            <div>
              <div class="zh" style="font-size:1.12rem;font-weight:600;">${item.ex.zh}</div>
              <div class="pinyin" style="font-size:0.86rem;">${item.ex.py}</div>
              <div class="small-muted">${item.ex.vn}</div>
            </div>
            ${window.TCN.audio.renderButton(item.ex.zh, 'Nghe câu')}
          </div>
        </div>
      ` : ''}

      <div class="mt-md">
        <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
          <strong>Phân tích cấu tạo từng chữ Hán (${charBreakdowns.length} chữ)</strong>
          <span class="tag tag-foundation">Phân tích từng chữ độc lập</span>
        </div>
        ${charCardsHtml}
      </div>

      <div class="mt-md card card-sage">
        <div class="flex flex-wrap items-center justify-between gap-sm">
          <strong>Từ ghép &amp; Cụm từ thường kết hợp</strong>
          <span class="tag tag-extended">KIẾN THỨC MỞ RỘNG</span>
        </div>
        ${collocationsHtml}
        ${item.tip ? `
          <div class="mt-sm" style="padding-top:0.65rem;border-top:1px solid var(--sage);font-size:0.9rem;">
            <strong>Mẹo ghi nhớ &amp; Lưu ý:</strong> ${item.tip}
          </div>
        ` : ''}
      </div>
    `;

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    // Bind favorite toggle inside modal
    const favBtn = bodyEl.querySelector('#modal-fav-btn');
    favBtn.addEventListener('click', () => {
      const added = window.TCN.store.toggleFavorite(item.id);
      favBtn.classList.toggle('active', added);
      favBtn.textContent = added ? '★ Đã yêu thích' : '☆ Yêu thích';
      window.TCN.toast(added ? `Đã lưu “${item.zh}” vào từ yêu thích.` : `Đã bỏ “${item.zh}” khỏi từ yêu thích.`);
      // Sync any visible favorite button on the underlying page
      document.querySelectorAll(`[data-fav-toggle="${item.id}"]`).forEach(b => {
        b.classList.toggle('active', added);
        b.textContent = added ? '★' : '☆';
      });
    });

    // Quick add to personal notes
    bodyEl.querySelector('#modal-add-note').addEventListener('click', () => {
      window.TCN.store.saveNote({
        title: `Từ vựng: ${item.zh} (${item.py})`,
        content: `${item.zh} (${item.py}) [${item.pos}]: ${item.vn}\nVí dụ: ${item.ex ? item.ex.zh + ' — ' + item.ex.vn : ''}${item.tip ? '\nLưu ý: ' + item.tip : ''}`,
        tag: `Bài ${item.lessonId}`
      });
      window.TCN.toast(`Đã thêm ghi chú cho “${item.zh}” vào Công cụ học tập!`);
    });

    // Inline writing pad toggle inside modal (stay on current lesson!)
    bodyEl.querySelectorAll('.js-inline-write-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const ch = btn.getAttribute('data-char');
        const host = bodyEl.querySelector('#' + targetId);
        if (!host) return;
        const willOpen = host.hidden;
        host.hidden = !willOpen;
        btn.textContent = willOpen ? '✕ Đóng ô viết' : '✍ Viết thử ngay';
        if (willOpen && !host.dataset.mounted) {
          host.dataset.mounted = '1';
          window.TCN.strokeCanvas.mountWritingPad(host, ch, { compact: true, hideMeta: true });
        }
      });
    });

    // Close modal when navigating to writing page
    bodyEl.querySelectorAll('.modal-nav-close').forEach(link => {
      link.addEventListener('click', closeVocabModal);
    });
  }

  function closeVocabModal() {
    const backdrop = document.getElementById('vocab-modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  window.TCN.vocabModal = { open: openVocabModal, close: closeVocabModal };
})();
