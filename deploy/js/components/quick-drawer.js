/**
 * Quick Utility Slide-over Drawer (Tra từ nhanh & Viết thử nhanh)
 * Accessible from the Header on ANY page (or Ctrl+K) without leaving the current lesson!
 */
window.TCN = window.TCN || {};

(function () {
  let activeTab = 'dict'; // 'dict' | 'write'
  let searchQuery = '';
  let writeChar = '好';

  function getEls() {
    return {
      backdrop: document.getElementById('quick-drawer-backdrop'),
      drawer: document.getElementById('quick-drawer'),
      body: document.getElementById('quick-drawer-body'),
      tabs: document.querySelectorAll('[data-qtab]')
    };
  }

  function open(tab = 'dict', payload = '') {
    activeTab = tab === 'write' ? 'write' : 'dict';
    if (activeTab === 'dict' && typeof payload === 'string' && payload) {
      searchQuery = payload;
    }
    if (activeTab === 'write' && typeof payload === 'string' && payload) {
      const hanzi = window.TCN.registry.extractHanzi(payload);
      if (hanzi.length) writeChar = hanzi[0];
    }

    const { backdrop, drawer } = getEls();
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    const { backdrop, drawer } = getEls();
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    // Restore scroll only if vocab modal isn't open
    const modal = document.getElementById('vocab-modal-backdrop');
    if (!modal || modal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function render() {
    const { body, tabs } = getEls();
    if (!body) return;

    tabs.forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-qtab') === activeTab);
    });

    if (activeTab === 'dict') {
      renderQuickDict(body);
    } else {
      renderQuickWrite(body);
    }
  }

  function renderQuickDict(body) {
    const reg = window.TCN.registry;
    body.innerHTML = `
      <div class="mb-sm">
        <input type="search" class="input" style="width:100%;" id="qd-search" placeholder="Gõ chữ Hán (好), Pinyin (hao, diannao) hoặc nghĩa Việt..." value="${searchQuery.replace(/"/g, '&quot;')}">
        <div class="flex justify-between items-center mt-sm">
          <span class="small-muted" id="qd-count"></span>
          <a href="#tools/summary" class="small-muted qd-nav-close" style="font-weight:600;">Mở bảng từ vựng đầy đủ →</a>
        </div>
      </div>
      <div id="qd-list" style="display:grid;gap:0.65rem;"></div>
    `;

    const input = body.querySelector('#qd-search');
    const listEl = body.querySelector('#qd-list');
    const countEl = body.querySelector('#qd-count');

    function updateList() {
      const q = reg.stripTone(searchQuery.trim());
      const matches = q
        ? reg.allVocab.filter(v => v.searchKey.includes(q))
        : reg.allVocab.slice(0, 12);

      countEl.textContent = q
        ? `Tìm thấy ${matches.length} kết quả`
        : `Gợi ý nhanh (gõ để tìm trong ${reg.allVocab.length} từ HSK 1)`;

      if (!matches.length) {
        listEl.innerHTML = `<div class="empty-state" style="padding:1.5rem 1rem;">Không thấy từ “${searchQuery}” trong kho HSK 1 (3.0).</div>`;
        return;
      }

      listEl.innerHTML = matches.slice(0, 30).map(v => {
        const isFav = window.TCN.store.isFavorite(v.id);
        const chars = reg.extractHanzi(v.zh);
        return `
          <div class="card" style="padding:0.85rem 1rem;">
            <div class="flex items-start justify-between gap-sm">
              <div>
                <span class="zh" style="font-size:1.35rem;font-weight:600;">${v.zh}</span>
                <span class="pinyin" style="margin-left:0.4rem;font-size:0.9rem;">${v.py}</span>
                <span class="tag tag-curriculum" style="margin-left:0.35rem;font-size:0.62rem;">Bài ${v.lessonId}</span>
                <div style="font-size:0.92rem;font-weight:500;margin-top:0.15rem;">${v.vn} <span class="small-muted">(${v.pos})</span></div>
              </div>
              <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-toggle="${v.id}" title="Yêu thích">${isFav ? '★' : '☆'}</button>
            </div>
            <div class="flex flex-wrap gap-sm mt-sm">
              ${window.TCN.audio.renderButton(v.zh, 'Nghe', 'btn-xs')}
              <button type="button" class="btn btn-outline btn-xs" data-open-vocab="${v.id}">Chi tiết 12 mục</button>
              ${chars.length ? `<button type="button" class="btn btn-soft btn-xs" data-qd-write="${chars[0]}">✍ Viết thử “${chars[0]}”</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-qd-write]').forEach(btn => {
        btn.addEventListener('click', () => {
          writeChar = btn.getAttribute('data-qd-write');
          activeTab = 'write';
          render();
        });
      });
    }

    input.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateList();
    });

    body.querySelectorAll('.qd-nav-close').forEach(a => a.addEventListener('click', close));
    updateList();
    setTimeout(() => input.focus(), 40);
  }

  function renderQuickWrite(body) {
    const reg = window.TCN.registry;
    const recentChars = ['好', '你', '我', '学', '家', '国', '明', '休', '吃', '喝', '爱', '谢'];

    body.innerHTML = `
      <div class="mb-sm">
        <div class="flex gap-sm mb-sm">
          <input type="text" class="input" style="flex:1;" id="qw-input" placeholder="Nhập 1 chữ Hán hoặc Pinyin (vd: 好, xue)..." value="${writeChar}">
          <button type="button" class="btn btn-primary btn-sm" id="qw-go">Mở chữ</button>
        </div>
        <div class="flex flex-wrap items-center gap-sm mb-sm">
          <span class="small-muted">Chọn nhanh:</span>
          ${recentChars.map(c => `<button type="button" class="btn ${c === writeChar ? 'btn-secondary' : 'btn-soft'} btn-xs zh" data-qw-pick="${c}">${c}</button>`).join('')}
        </div>
        <div class="flex justify-end">
          <a href="#tools/notebook" class="small-muted qd-nav-close" style="font-weight:600;">Mở Vở luyện viết đầy đủ →</a>
        </div>
      </div>
      <div id="qw-pad-host"></div>
    `;

    window.TCN.strokeCanvas.mountWritingPad(body.querySelector('#qw-pad-host'), writeChar, { compact: true });

    const inp = body.querySelector('#qw-input');
    const applyInput = () => {
      const val = inp.value.trim();
      if (!val) return;
      const hanzi = reg.extractHanzi(val);
      if (hanzi.length) {
        writeChar = hanzi[0];
        render();
        return;
      }
      // Match by Pinyin against charDB
      const norm = reg.stripTone(val);
      const found = Object.keys(reg.charDB).find(ch => reg.stripTone(reg.charDB[ch].py) === norm);
      if (found) {
        writeChar = found;
        render();
      } else {
        window.TCN.toast(`Chưa tìm thấy chữ Hán khớp “${val}”. Hãy nhập trực tiếp chữ Hán.`);
      }
    };

    body.querySelector('#qw-go').addEventListener('click', applyInput);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyInput(); });
    body.querySelectorAll('[data-qw-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        writeChar = btn.getAttribute('data-qw-pick');
        render();
      });
    });
    body.querySelectorAll('.qd-nav-close').forEach(a => a.addEventListener('click', close));
  }

  function init() {
    const { backdrop, tabs } = getEls();
    const closeBtn = document.getElementById('quick-drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) backdrop.addEventListener('click', close);
    tabs.forEach(t => {
      t.addEventListener('click', () => {
        activeTab = t.getAttribute('data-qtab');
        render();
      });
    });
  }

  window.TCN.quickDrawer = { init, open, close };
})();
