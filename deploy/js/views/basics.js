/**
 * VIEW 2: KIẾN THỨC CĂN BẢN — NHẬP MÔN TIẾNG TRUNG (#basics)
 * Independent foundational module clearly labeled KIẾN THỨC NỀN TẢNG (distinct from HSK curriculum).
 * Contains ALL 13 required sections.
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.basics = function renderBasics(mount, params) {
  const b = window.TCN.data.basics;
  const reg = window.TCN.registry;

  const SECTIONS = [
    { id: 1, title: 'Tổng quan về tiếng Trung & chữ Hán' },
    { id: 2, title: 'Khái niệm Pinyin' },
    { id: 3, title: 'Thanh mẫu (21 + y, w)' },
    { id: 4, title: 'Vận mẫu (Đơn, kép, mũi)' },
    { id: 5, title: 'Thanh điệu (4 thanh + thanh nhẹ)' },
    { id: 6, title: 'Quy tắc phát âm & biến điệu cơ bản' },
    { id: 7, title: 'Khái niệm bộ thủ' },
    { id: 8, title: 'Các bộ thủ thường gặp' },
    { id: 9, title: 'Các nét cơ bản trong chữ Hán' },
    { id: 10, title: 'Quy tắc viết & thứ tự nét' },
    { id: 11, title: 'Phân tích cấu tạo chữ Hán' },
    { id: 12, title: 'Bài tập thực hành' },
    { id: 13, title: 'Bài kiểm tra kiến thức nhập môn' }
  ];

  let activeSec = Number(params && params[0]) || 1;
  if (activeSec < 1 || activeSec > 13) activeSec = 1;
  let teachZoom = false;

  function syncBasicsUrl() {
    try {
      const next = activeSec > 1 ? `#basics/${activeSec}` : '#basics';
      if (window.location.hash !== next && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', next);
      }
    } catch (e) {}
  }

  function renderView() {
    const doneList = window.TCN.store.getState().basicsDoneSections;
    const isDone = doneList.includes(activeSec);
    const isTutorOrLocal = !window.TCN.auth || !window.TCN.auth.isConfigured() || window.TCN.auth.isTutor();

    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap gap-sm items-center">
            <span class="tag tag-foundation">KIẾN THỨC NỀN TẢNG · ĐỘC LẬP</span>
            <span class="tag tag-pos">Không gộp vào giáo trình HSK 1</span>
            <span class="small-muted">Đã hoàn thành ${doneList.length}/13 mục</span>
          </div>
          <h1>${b.title}</h1>
          <p class="page-lead">${b.subtitle}</p>
        </div>
      </section>

      <section class="page-section ${teachZoom ? 'tcn-teach-zoom' : ''}">
        <div class="container two-col-layout">
          <aside class="sticky-sidebar">
            <h2 class="sidebar-title">Mục lục 13 phần</h2>
            <div class="sidebar-nav">
              ${SECTIONS.map(s => {
                const checked = doneList.includes(s.id);
                return `
                  <button type="button" class="sidebar-item ${s.id === activeSec ? 'active' : ''}" data-sec="${s.id}">
                    <span class="num">${String(s.id).padStart(2, '0')}</span>
                    <span style="flex:1;">${s.title}</span>
                    ${checked ? '<span title="Đã hoàn thành">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </aside>

          <div id="basics-content-area">
            <div class="card">
              <div class="flex flex-wrap items-center justify-between gap-sm mb-md" style="padding-bottom:0.85rem;border-bottom:1px solid var(--sand);">
                <div>
                  <span class="section-kicker">Phần ${activeSec} / 13 · Kiến thức nền tảng</span>
                  <h2 class="serif" style="margin:0;">${SECTIONS[activeSec - 1].title}</h2>
                </div>
                <div class="flex flex-wrap gap-xs">
                  ${isTutorOrLocal ? `<button type="button" class="btn btn-xs ${teachZoom ? 'btn-secondary' : 'btn-outline'}" id="basics-zoom-btn">${teachZoom ? '🔍 Tắt phóng to' : '🔍 Phóng to dạy học'}</button>` : ''}
                  <button type="button" class="btn btn-xs btn-outline" id="basics-share-btn" title="Copy link mở thẳng mục này">🔗 Copy link</button>
                  <button type="button" class="btn btn-sm ${isDone ? 'btn-sage' : 'btn-outline'}" id="toggle-sec-done">
                    ${isDone ? '✓ Đã học xong mục này' : 'Đánh dấu đã học'}
                  </button>
                </div>
              </div>
              <div id="basics-section-body"></div>

              <div class="flex flex-wrap justify-between items-center gap-sm mt-lg" style="padding-top:1rem;border-top:1px solid var(--sand);">
                <button type="button" class="btn btn-outline btn-sm" id="basics-prev" ${activeSec === 1 ? 'disabled' : ''}>← Phần trước</button>
                <div class="flex gap-sm">
                  ${activeSec === 13
                    ? `<a href="#curriculum/lesson-1" class="btn btn-primary btn-sm">Bắt đầu Bài 1 HSK 1 →</a>`
                    : `<button type="button" class="btn btn-primary btn-sm" id="basics-next">Phần tiếp theo →</button>`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    renderSectionBody(mount.querySelector('#basics-section-body'), activeSec);

    mount.querySelectorAll('[data-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSec = Number(btn.getAttribute('data-sec'));
        syncBasicsUrl();
        renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const bZoomBtn = mount.querySelector('#basics-zoom-btn');
    if (bZoomBtn) {
      bZoomBtn.addEventListener('click', () => { teachZoom = !teachZoom; renderView(); });
    }
    const bShareBtn = mount.querySelector('#basics-share-btn');
    if (bShareBtn) {
      bShareBtn.addEventListener('click', () => {
        if (window.TCN.shareLink) window.TCN.shareLink.copyHash(`#basics/${activeSec}`, `Đã copy link Nhập môn Mục ${activeSec}!`);
      });
    }

    mount.querySelector('#toggle-sec-done').addEventListener('click', () => {
      window.TCN.store.toggleBasicsSection(activeSec);
      renderView();
    });

    const prevBtn = mount.querySelector('#basics-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (activeSec > 1) { activeSec--; syncBasicsUrl(); renderView(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
    const nextBtn = mount.querySelector('#basics-next');
    if (nextBtn) nextBtn.addEventListener('click', () => { if (activeSec < 13) { activeSec++; syncBasicsUrl(); renderView(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
  }

  function renderSectionBody(el, id) {
    if (id === 1) {
      el.innerHTML = `
        <p>Tiếng Trung hiện đại tiêu chuẩn gọi là <strong>Tiếng phổ thông (普通话 — Pǔtōnghuà)</strong>, lấy ngữ âm Bắc Kinh làm chuẩn và chữ Hán giản thể làm văn tự tiêu chuẩn trong chương trình thi HSK quốc tế.</p>
        <div class="grid-2 mt-md">
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">1. Chữ Hán là chữ biểu ý</h3>
            <p class="small-muted">Mỗi chữ Hán (<span class="zh">汉字</span>) nằm gọn trong một ô vuông, thường mang cả yếu tố gợi nghĩa (bộ thủ) và yếu tố gợi âm. Khác với chữ Latinh, nhìn chữ Hán không thể đánh vần trực tiếp — đó là lý do người mới bắt đầu cần học <strong>Pinyin</strong>.</p>
          </div>
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">2. Chữ Giản thể &amp; Phồn thể</h3>
            <p class="small-muted">Kỳ thi <strong>HSK 1 (3.0)</strong> sử dụng <strong>chữ Hán giản thể (简体字)</strong> — ít nét hơn, dễ học và phổ biến rộng rãi tại Trung Quốc đại lục, Singapore và trong giảng dạy quốc tế.</p>
          </div>
        </div>
        <div class="card card-sage mt-md">
          <strong>Lộ trình khuyến nghị tại Tiệm Chữ Nhỏ:</strong>
          <ol style="margin:0.45rem 0 0;padding-left:1.25rem;font-size:0.92rem;">
            <li>Nắm chắc <strong>Pinyin &amp; 4 thanh điệu</strong> (Phần 2–6) để đọc chuẩn và tra từ điển.</li>
            <li>Hiểu <strong>Bộ thủ, Nét cơ bản &amp; Cấu tạo chữ</strong> (Phần 7–11) để nhớ chữ Hán bằng tư duy logic thay vì học vẹt.</li>
            <li>Chuyển sang <strong>Giáo trình HSK 1 (3.0)</strong> từ Bài 1 đến Bài 15.</li>
          </ol>
        </div>
      `;
    } else if (id === 2) {
      el.innerHTML = `
        <p><strong>Pinyin (<span class="zh">汉语拼音</span> — Hànyǔ Pīnyīn)</strong> là hệ thống phiên âm dùng bảng chữ cái Latinh để ghi lại cách phát âm chuẩn của chữ Hán. Một âm tiết Pinyin đầy đủ gồm 3 thành phần:</p>
        <div class="card card-sand text-center mt-md">
          <div style="font-size:1.45rem;font-weight:700;color:var(--navy);">
            <span style="color:var(--terracotta-hover);">h</span> (Thanh mẫu) +
            <span style="color:var(--sage-deep);">ao</span> (Vận mẫu) +
            <span style="color:var(--navy);">ˇ</span> (Thanh 3) =
            <span class="pinyin" style="font-size:1.7rem;">hǎo</span> (<span class="zh">好</span> — tốt)
          </div>
          <div class="mt-sm">${window.TCN.audio.renderButton('好', 'Nghe ví dụ: hǎo (好)')}</div>
        </div>
        <ul class="mt-md" style="padding-left:1.25rem;">
          <li><strong>Thanh mẫu (声母):</strong> Phụ âm đứng đầu âm tiết (21 thanh mẫu + bán nguyên âm y, w).</li>
          <li><strong>Vận mẫu (韵母):</strong> Phần vần đứng sau thanh mẫu (nguyên âm đơn, kép, vần mũi).</li>
          <li><strong>Thanh điệu (声调):</strong> Độ cao và hướng đi của giọng đọc (4 thanh chính + thanh nhẹ), quyết định trực tiếp ý nghĩa của từ.</li>
        </ul>
      `;
    } else if (id === 3) {
      el.innerHTML = `
        <p>Bấm vào từng ô thanh mẫu bên dưới để nghe âm mẫu chuẩn. Chú ý sự khác biệt giữa nhóm <strong>không bật hơi</strong> (b, d, g, j, z, zh) và nhóm <strong>bật hơi</strong> (p, t, k, q, c, ch).</p>
        ${b.initials.map(g => `
          <div class="mt-md">
            <h3 class="serif" style="margin:0 0 0.6rem;font-size:1.08rem;">${g.group}</h3>
            <div class="pinyin-grid">
              ${g.items.map(it => `
                <button type="button" class="pinyin-tile" data-speak="${it.speak}">
                  <span class="py-main">${it.py}</span>
                  <span class="py-ex">${it.ex}</span>
                  <span class="py-hint">${it.hint}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `;
    } else if (id === 4) {
      el.innerHTML = `
        <p>Bấm vào từng ô vận mẫu để nghe âm minh họa. Chú ý phân biệt vần mũi trước <code>-n</code> (an, en, in) và vần mũi sau <code>-ng</code> (ang, eng, ing, ong).</p>
        ${b.finals.map(g => `
          <div class="mt-md">
            <h3 class="serif" style="margin:0 0 0.6rem;font-size:1.08rem;">${g.group}</h3>
            <div class="pinyin-grid">
              ${g.items.map(it => `
                <button type="button" class="pinyin-tile" data-speak="${it.speak}">
                  <span class="py-main">${it.py}</span>
                  <span class="py-ex">${it.ex}</span>
                  <span class="py-hint">${it.hint}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `;
    } else if (id === 5) {
      el.innerHTML = `
        <p>Thanh điệu quyết định nghĩa của từ trong tiếng Trung. Cùng một âm tiết <code>ma</code> nhưng thay đổi thanh điệu sẽ cho ra 4 nghĩa hoàn toàn khác nhau:</p>
        <div class="card card-sand mt-md text-center">
          <svg viewBox="0 0 560 150" style="max-width:560px;width:100%;margin:0 auto;" aria-label="Biểu đồ cao độ 4 thanh điệu tiếng Trung">
            <line x1="30" y1="25" x2="540" y2="25" stroke="#DDD0BC" stroke-dasharray="4,4"/>
            <line x1="30" y1="75" x2="540" y2="75" stroke="#DDD0BC" stroke-dasharray="4,4"/>
            <line x1="30" y1="125" x2="540" y2="125" stroke="#DDD0BC" stroke-dasharray="4,4"/>
            <text x="10" y="30" font-size="11" fill="#52667A">5</text>
            <text x="10" y="80" font-size="11" fill="#52667A">3</text>
            <text x="10" y="130" font-size="11" fill="#52667A">1</text>
            <!-- Tone 1: 55 -->
            <path d="M 55 25 L 145 25" stroke="#C98268" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="100" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#263B50">Thanh 1 (mā · 55)</text>
            <!-- Tone 2: 35 -->
            <path d="M 185 75 L 275 25" stroke="#263B50" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="230" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#263B50">Thanh 2 (má · 35)</text>
            <!-- Tone 3: 214 -->
            <path d="M 315 100 Q 350 132 405 50" stroke="#4A5E43" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="360" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#263B50">Thanh 3 (mǎ · 214)</text>
            <!-- Tone 4: 51 -->
            <path d="M 445 25 L 530 125" stroke="#B46D53" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="488" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#263B50">Thanh 4 (mà · 51)</text>
          </svg>
          <div class="mt-sm">${window.TCN.audio.renderButton('妈，麻，马，骂', 'Nghe liên tiếp 4 thanh: mā, má, mǎ, mà')}</div>
        </div>
        <div class="table-wrap mt-md">
          <table class="data-table">
            <thead><tr><th>Thanh điệu</th><th>Ký hiệu</th><th>Cao độ</th><th>Cách đọc</th><th>Ví dụ &amp; Audio</th></tr></thead>
            <tbody>
              ${b.tones.map(t => `
                <tr>
                  <td><strong>${t.name}</strong></td>
                  <td class="pinyin" style="font-size:1.15rem;">${t.mark}</td>
                  <td>${t.pitch}</td>
                  <td>${t.desc}</td>
                  <td><div class="flex items-center gap-sm"><span class="zh">${t.ex}</span> ${window.TCN.audio.renderButton(t.speak, 'Nghe', 'btn-xs')}</div></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (id === 6) {
      el.innerHTML = `
        <div style="display:grid;gap:1rem;">
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">1. Biến điệu hai thanh 3 đi liền nhau (3 + 3 → 2 + 3)</h3>
            <p style="margin:0 0 0.5rem;">Khi hai âm tiết thanh 3 đứng cạnh nhau, âm tiết thứ nhất đọc thành <strong>thanh 2</strong> (khi viết Pinyin vẫn giữ nguyên thanh 3 gốc).</p>
            <div class="flex flex-wrap gap-sm">
              ${window.TCN.audio.renderButton('你好', '你好 (nǐ hǎo → ní hǎo)')}
              ${window.TCN.audio.renderButton('很好', '很好 (hěn hǎo → hén hǎo)')}
              ${window.TCN.audio.renderButton('可以', '可以 (kěyǐ → kéyǐ)')}
            </div>
          </div>
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">2. Biến điệu của “不” (bù)</h3>
            <p style="margin:0 0 0.5rem;">Thanh gốc của “不” là thanh 4 (bù). Khi đứng trước một âm tiết thanh 4 khác, “不” biến điệu thành <strong>thanh 2 (bú)</strong>.</p>
            <div class="flex flex-wrap gap-sm">
              ${window.TCN.audio.renderButton('不是', '不是 (bú shì)')}
              ${window.TCN.audio.renderButton('不客气', '不客气 (bú kèqi)')}
              ${window.TCN.audio.renderButton('不要', '不要 (búyào)')}
            </div>
          </div>
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">3. Biến điệu của “一” (yī)</h3>
            <ul style="margin:0 0 0.5rem;padding-left:1.25rem;font-size:0.92rem;">
              <li>Đứng một mình, đếm số, số thứ tự: đọc thanh 1 (<strong>yī</strong> — 第一, 一二三).</li>
              <li>Trước thanh 4: đọc thanh 2 (<strong>yí</strong> — 一个 yí gè, 一下 yíxià, 一半 yíbàn).</li>
              <li>Trước thanh 1, 2, 3: đọc thanh 4 (<strong>yì</strong> — 一杯 yì bēi, 一年 yì nián, 一起 yìqǐ).</li>
            </ul>
            <div class="flex flex-wrap gap-sm">
              ${window.TCN.audio.renderButton('一个', '一个 (yí gè)')}
              ${window.TCN.audio.renderButton('一杯茶', '一杯茶 (yì bēi chá)')}
              ${window.TCN.audio.renderButton('第一', '第一 (dì-yī)')}
            </div>
          </div>
          <div class="card card-sand">
            <h3 class="serif" style="margin:0 0 0.4rem;">4. Quy tắc viết “ü” và vị trí đặt dấu thanh điệu</h3>
            <ul style="margin:0;padding-left:1.25rem;font-size:0.92rem;">
              <li><strong>Quy tắc ü:</strong> Sau <code>j, q, x, y</code> bỏ hai dấu chấm (去 qù, 学 xué, 月 yuè), nhưng đọc vẫn là âm ü. Sau <code>n, l</code> giữ nguyên hai dấu chấm (女 nǚ).</li>
              <li><strong>Vị trí đặt dấu thanh:</strong> Ưu tiên theo thứ tự <code>a &gt; o &gt; e &gt; i &gt; u &gt; ü</code>. Riêng cặp <code>iu</code> và <code>ui</code> luôn đặt dấu vào nguyên âm đứng sau (liù, duì, huì).</li>
            </ul>
          </div>
        </div>
      `;
    } else if (id === 7) {
      el.innerHTML = `
        <p><strong>Bộ thủ (<span class="zh">部首</span> — bùshǒu)</strong> là thành phần cơ bản giúp phân loại chữ Hán trong từ điển và thường mang <strong>gợi ý về mặt ý nghĩa</strong> cho cả chữ.</p>
        <div class="grid-3 mt-md">
          <div class="card card-sand">
            <div class="zh" style="font-size:2rem;color:var(--terracotta-hover);">女</div>
            <strong>Bộ Nữ (phụ nữ)</strong>
            <p class="small-muted mt-sm">好 (tốt), 她 (cô ấy), 妈 (mẹ), 姐 (chị gái), 妹 (em gái)</p>
          </div>
          <div class="card card-sand">
            <div class="zh" style="font-size:2rem;color:var(--terracotta-hover);">讠</div>
            <strong>Bộ Ngôn (lời nói)</strong>
            <p class="small-muted mt-sm">请 (xin), 谢 (cảm ơn), 说 (nói), 读 (đọc), 谁 (ai), 课 (bài học)</p>
          </div>
          <div class="card card-sand">
            <div class="zh" style="font-size:2rem;color:var(--terracotta-hover);">口</div>
            <strong>Bộ Khẩu (miệng)</strong>
            <p class="small-muted mt-sm">吃 (ăn), 喝 (uống), 叫 (gọi), 唱 (hát), 听 (nghe), 吗 (không?)</p>
          </div>
        </div>
        <p class="mt-md small-muted">Hiểu 30–50 bộ thủ thường gặp giúp bạn đoán nghĩa và ghi nhớ hàng trăm chữ Hán HSK 1–3 một cách cực kỳ nhẹ nhàng.</p>
      `;
    } else if (id === 8) {
      let radQuery = '';
      let radShowQuiz = false;

      function renderRadicalsInBasics() {
        const filtered = reg.radicalDB.filter(r => {
          if (!radQuery) return true;
          const k = reg.stripTone(`${r.glyph} ${r.base} ${r.pinyin} ${r.name} ${r.meaning} ${r.position}`);
          return k.includes(reg.stripTone(radQuery));
        });

        el.innerHTML = `
          <p>Trọn bộ <strong>${reg.radicalDB.length} bộ thủ thường gặp</strong> trong giai đoạn nhập môn &amp; New HSK 1 (3.0) — có tìm kiếm, mẹo ghi nhớ và bài tập nhận diện.</p>
          <div class="filter-bar mt-sm">
            <input type="search" class="input input-grow" id="basics-rad-search" placeholder="Tìm bộ thủ theo chữ (亻, 口...), tên hoặc nghĩa..." value="${radQuery.replace(/"/g, '&quot;')}">
            <span class="small-muted">${filtered.length} / ${reg.radicalDB.length} bộ thủ</span>
            <button type="button" class="btn btn-primary btn-sm" id="basics-rad-quiz-toggle">
              ${radShowQuiz ? '← Quay lại danh sách bộ thủ' : '🎯 Bài tập nhận diện bộ thủ'}
            </button>
          </div>
          <div id="basics-rad-body" class="mt-md"></div>
        `;

        const body = el.querySelector('#basics-rad-body');
        el.querySelector('#basics-rad-quiz-toggle').addEventListener('click', () => {
          radShowQuiz = !radShowQuiz;
          renderRadicalsInBasics();
        });

        if (radShowQuiz) {
          const qs = reg.shuffle(reg.radicalDB).slice(0, 8).map(r => {
            const others = reg.shuffle(reg.radicalDB.filter(x => x.id !== r.id)).slice(0, 3).map(x => x.meaning);
            const opts = reg.shuffle([r.meaning, ...others]);
            return {
              category: 'Bộ thủ',
              q: `Bộ thủ “${r.glyph}” (${r.name} · ${r.pinyin}) mang ý nghĩa cốt lõi nào?`,
              opts,
              ans: opts.indexOf(r.meaning),
              exp: `${r.glyph} (${r.name}) nghĩa là “${r.meaning}”. Vị trí: ${r.position}. ${r.tip}`
            };
          });
          window.TCN.quizEngine.mountQuiz(body, {
            testId: 'radical_recognition',
            title: 'Bài tập nhận diện bộ thủ thường gặp',
            subtitle: 'Nhận biết ý nghĩa và vai trò gợi nghĩa của các bộ thủ HSK 1.',
            questions: qs,
            initialMode: 'practice',
            allowModeSwitch: true
          });
          return;
        }

        const searchEl = el.querySelector('#basics-rad-search');
        searchEl.addEventListener('input', (e) => {
          radQuery = e.target.value;
          renderRadicalsInBasics();
          const nextInput = el.querySelector('#basics-rad-search');
          if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(radQuery.length, radQuery.length); }
        });

        body.innerHTML = filtered.length
          ? `<div class="grid-3">
              ${filtered.map(r => {
                const exs = reg.getRadicalExamples(r.glyph);
                return `
                  <div class="card card-sand" style="padding:0.95rem;">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-sm">
                        <span class="zh" style="font-size:2.1rem;color:var(--terracotta-hover);line-height:1;">${r.glyph}</span>
                        ${r.base !== r.glyph ? `<span class="small-muted zh">(gốc: ${r.base})</span>` : ''}
                      </div>
                      <span class="tag tag-pos">${r.strokes} nét</span>
                    </div>
                    <h3 class="serif" style="margin:0.45rem 0 0.2rem;font-size:1.05rem;">Bộ ${r.name} <span class="pinyin">(${r.pinyin})</span></h3>
                    <p style="margin:0 0 0.25rem;font-size:0.9rem;"><strong>Nghĩa:</strong> ${r.meaning}</p>
                    <p class="small-muted" style="margin:0 0 0.4rem;"><strong>Vị trí:</strong> ${r.position}</p>
                    <p class="small-muted" style="font-size:0.83rem;margin:0 0 0.55rem;">${r.tip}</p>
                    ${exs.length ? `
                      <div style="border-top:1px solid var(--sand);padding-top:0.45rem;">
                        <span class="small-muted" style="display:block;font-size:0.78rem;margin-bottom:0.3rem;">Chữ Hán trong HSK 1:</span>
                        <div class="flex flex-wrap gap-xs">
                          ${exs.map(e => `<span class="tag tag-pos zh" title="${e.py}: ${e.m}">${e.char}</span>`).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>`
          : `<div class="empty-state">Không tìm thấy bộ thủ phù hợp với “${radQuery}”.</div>`;
      }

      renderRadicalsInBasics();
    } else if (id === 9) {
      el.innerHTML = `
        <p>Mọi chữ Hán dù phức tạp đến đâu cũng đều được tạo thành từ các <strong>nét cơ bản (<span class="zh">基本笔画</span>)</strong> sau đây:</p>
        <div class="grid-4 mt-md">
          ${b.strokes.map(st => `
            <div class="card text-center" style="padding:1rem;">
              <svg viewBox="0 0 100 100" width="76" height="76" style="margin:0 auto 0.4rem;border:1px solid var(--sand);border-radius:8px;background:var(--ivory);">
                <line x1="50" y1="0" x2="50" y2="100" stroke="#EFE7DA" stroke-dasharray="3,3"/>
                <line x1="0" y1="50" x2="100" y2="50" stroke="#EFE7DA" stroke-dasharray="3,3"/>
                <path d="${st.path}" stroke="#263B50" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <strong style="display:block;font-size:0.92rem;">${st.name}</strong>
              <p class="small-muted" style="margin:0.2rem 0;">${st.dir}</p>
              <div class="zh" style="color:var(--terracotta-hover);font-weight:600;">${st.ex}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (id === 10) {
      el.innerHTML = `
        <p>Viết đúng <strong>thứ tự nét (<span class="zh">笔顺</span> — bǐshùn)</strong> giúp chữ Hán cân đối, viết nhanh hơn và dễ dàng tra từ điển viết tay.</p>
        <div class="table-wrap mt-md">
          <table class="data-table">
            <thead><tr><th>7 Quy tắc vàng</th><th>Chữ ví dụ</th><th>Giải thích</th></tr></thead>
            <tbody>
              ${b.strokeRules.map(r => `
                <tr>
                  <td><strong>${r.rule}</strong></td>
                  <td class="zh" style="font-size:1.1rem;color:var(--terracotta-hover);">${r.ex}</td>
                  <td>${r.note}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="mt-md">
          <button type="button" class="btn btn-primary btn-sm" data-basics-write="好">✍ Thực hành viết chữ trên ô 米字格 →</button>
        </div>
      `;
    } else if (id === 11) {
      el.innerHTML = `
        <p>Để nhìn chữ Hán không còn thấy "rối mắt", hãy quan sát <strong>6 kiểu kết cấu không gian</strong> của chữ Hán. Bấm vào bất kỳ chữ ví dụ nào để mở khu luyện viết &amp; phân tích chi tiết:</p>
        <div class="grid-2 mt-md">
          ${b.structures.map(st => `
            <div class="card card-sand">
              <h3 class="serif" style="margin:0 0 0.3rem;font-size:1.08rem;">${st.type}</h3>
              <p class="small-muted" style="margin:0 0 0.65rem;">${st.desc}</p>
              <div class="flex flex-wrap gap-sm">
                ${st.examples.map(ch => `<button type="button" class="btn btn-outline btn-xs zh" style="font-size:1.05rem;" data-basics-write="${ch}">${ch}</button>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="card card-sage mt-md">
          <strong>4 Phương pháp tạo chữ phổ biến (Lục thư rút gọn):</strong>
          <ul style="margin:0.45rem 0 0;padding-left:1.2rem;font-size:0.9rem;">
            <li><strong>Tượng hình (象形):</strong> Mô phỏng hình dáng sự vật (日 mặt trời, 月 mặt trăng, 人 người, 水 nước, 山 núi).</li>
            <li><strong>Chỉ sự (指事):</strong> Dùng ký hiệu trừu tượng chỉ khái niệm (一, 二, 三, 上 trên, 下 dưới).</li>
            <li><strong>Hội ý (会意):</strong> Ghép 2 chữ gợi ý nghĩa mới (休 = 亻 người + 木 cây → nghỉ ngơi; 好 = 女 + 子 → tốt; 明 = 日 + 月 → sáng).</li>
            <li><strong>Hình thanh (形声 — chiếm ~80% chữ Hán):</strong> 1 phần chỉ nghĩa (bộ thủ) + 1 phần chỉ âm đọc (妈 = 女 nghĩa + 马 âm; 吗 = 口 nghĩa + 马 âm; 请 = 讠 nghĩa + 青 âm).</li>
          </ul>
        </div>
      `;
    } else if (id === 12) {
      el.innerHTML = `<div id="basics-practice-mount"></div>`;
      window.TCN.quizEngine.mountQuiz(el.querySelector('#basics-practice-mount'), {
        testId: 'basics_practice',
        title: 'Bài tập thực hành Nhập môn tiếng Trung',
        subtitle: 'Chấm ngay từng câu kèm giải thích chi tiết (Kiến thức nền tảng).',
        questions: b.practiceQuestions,
        initialMode: 'practice',
        allowModeSwitch: false
      });
    } else if (id === 13) {
      el.innerHTML = `<div id="basics-exam-mount"></div>`;
      window.TCN.quizEngine.mountQuiz(el.querySelector('#basics-exam-mount'), {
        testId: 'basics_exam',
        title: 'Bài kiểm tra kiến thức Nhập môn tiếng Trung',
        subtitle: '10 câu hỏi tổng hợp toàn bộ Pinyin, thanh điệu, bộ thủ, thứ tự nét và cấu tạo chữ Hán.',
        questions: b.examQuestions,
        initialMode: 'exam',
        allowModeSwitch: true
      });
    }
    el.querySelectorAll('[data-basics-write]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.getAttribute('data-basics-write') || '好';
        if (window.TCN.quickDrawer) window.TCN.quickDrawer.open('write', ch);
      });
    });
  }

  renderView();
};
