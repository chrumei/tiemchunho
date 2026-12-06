/**
 * TIỆM CHỮ NHỎ — KHU VỰC TÚI MÙ SQUISHY THEO BỘ & CẤP TIỆM (#blindbox)
 * - 5 Bộ theo Cấp Tiệm (1..5) + 1 Bộ Sự Kiện Đặc Biệt Giáng Sinh (01/12 – 30/12).
 * - Hiệu ứng mở hộp: rung lắc, bung tia sáng & pháo hoa lấp lánh (đặc biệt khi trúng Secret Pha Lê).
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

(function () {
  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function getEventStatus(sr, ownedMap, previewMode) {
    if (!sr.isLimited || !sr.eventWindow) {
      return { visible: true, active: true, completed: false, note: '' };
    }
    const collected = sr.squishies.filter(sq => (ownedMap[sq.id] || 0) > 0).length;
    const completed = collected >= sr.squishies.length;

    const now = new Date();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const w = sr.eventWindow;
    const inWindow = (m === w.startMonth && d >= w.startDay && d <= w.endDay);
    const beforeWindow = (m < w.startMonth) || (m === w.startMonth && d < w.startDay);

    if (inWindow) {
      const daysLeft = w.endDay - d;
      return {
        visible: true,
        active: true,
        completed,
        note: `Sự kiện 01/12 – 30/12 · Còn ${daysLeft} ngày`
      };
    }
    if (completed) {
      return {
        visible: true,
        active: false,
        completed: true,
        note: '🏆 Đã sưu tầm đủ 8/8 — Lưu giữ vĩnh viễn!'
      };
    }
    if (beforeWindow) {
      return {
        visible: true,
        active: Boolean(previewMode),
        isPrelaunch: true,
        completed: false,
        note: previewMode
          ? 'Đang bật chế độ Xem trước Sự kiện (chính thức mở 01/12 – 30/12)'
          : 'Sắp mở bán từ 01/12 đến 30/12'
      };
    }
    // Past Dec 30 and not completed -> disappears!
    return { visible: false, active: false, completed: false, note: 'Đã kết thúc' };
  }

  function pickWeightedSquishy(list) {
    const total = list.reduce((sum, item) => sum + (item.weight || 1), 0);
    let r = Math.random() * total;
    for (const item of list) {
      r -= (item.weight || 1);
      if (r <= 0) return item;
    }
    return list[0];
  }

  function grantRandomShopDecor() {
    const shopCfg = window.TCN.data && window.TCN.data.shopConfig;
    const shop = window.TCN.store.getShop();
    const itemsList = (shopCfg && Array.isArray(shopCfg.decorItems)) ? shopCfg.decorItems : [];
    if (!itemsList.length) return null;
    const unowned = itemsList.filter(it => !(shop.ownedItems || []).includes(it.id));
    if (!unowned.length) return null;
    const picked = unowned[Math.floor(Math.random() * unowned.length)];
    window.TCN.store.updateShop(s => {
      if (!s.ownedItems.includes(picked.id)) s.ownedItems.push(picked.id);
    });
    return picked;
  }

  function buildChallengeQuestions(count = 6) {
    const reg = window.TCN.registry;
    const allVocab = (reg && typeof reg.getVocabByLessons === 'function')
      ? reg.getVocabByLessons(null).filter(v => v && v.zh && !v.zh.includes('～'))
      : [];
    const pool = allVocab.slice().sort(() => Math.random() - 0.5).slice(0, count);
    return pool.map(v => {
      const wrongs = allVocab
        .filter(x => x.id !== v.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [v, ...wrongs].sort(() => Math.random() - 0.5);
      return {
        vocab: v,
        prompt: v.zh,
        py: v.py,
        options: options.map(o => ({
          id: o.id,
          label: o.vn || o.meaning || ''
        })),
        answerId: v.id
      };
    });
  }

  function buildConfettiHtml(isSecret) {
    const colors = isSecret
      ? ['#FFD54F', '#FF8A65', '#80DEEA', '#CE93D8', '#FFF176']
      : ['#C98268', '#F2B866', '#81C784', '#64B5F6', '#F48FB1'];
    return Array.from({ length: 18 }).map((_, i) => {
      const angle = (i * 20) + (Math.random() * 12 - 6);
      const dist = 62 + Math.round(Math.random() * 48);
      const rad = (angle * Math.PI) / 180;
      const tx = Math.round(Math.cos(rad) * dist);
      const ty = Math.round(Math.sin(rad) * dist);
      const color = colors[i % colors.length];
      return `<span class="bb-spark" style="--tx:${tx}px;--ty:${ty}px;background:${color};"></span>`;
    }).join('');
  }

  function renderBlindBox(mount) {
    const cfg = window.TCN.data.blindBoxConfig;
    const store = window.TCN.store;
    const sfx = window.TCN.sfx;
    const today = todayStr();

    // Check overdue pending challenge from previous days
    let overdueNotice = '';
    const shopCheck = store.getShop();
    if (shopCheck.blindBoxPending && shopCheck.blindBoxPending.date && shopCheck.blindBoxPending.date < today) {
      const pen = Number(shopCheck.blindBoxPending.penaltyCoins) || 15;
      const deducted = store.deductShopCoinsUpTo(pen);
      store.updateShop(s => { s.blindBoxPending = null; });
      overdueNotice = `Hôm qua bạn chưa hoàn thành ${shopCheck.blindBoxPending.title || 'Bộ đề thử thách Túi Mù'} nên hệ thống đã trừ ${deducted} 🪙 Xu Mực.`;
    }

    let activeSeriesId = cfg.series[0].id;
    let previewChristmas = false;
    let selectedPrediction = cfg.series[0].squishies[0].id;
    let isOpening = false;
    let lastResult = null;
    let showRevealModal = false;
    let quizState = null;

    function getVisibleSeries(ownedMap) {
      return cfg.series.filter(sr => getEventStatus(sr, ownedMap, previewChristmas).visible);
    }

    function render() {
      const shop = store.getShop();
      const ownedMap = shop.ownedSquishies || {};
      const visibleSeries = getVisibleSeries(ownedMap);
      let activeSeries = visibleSeries.find(s => s.id === activeSeriesId) || visibleSeries[0];
      if (activeSeries) activeSeriesId = activeSeries.id;

      if (!activeSeries.squishies.some(sq => sq.id === selectedPrediction)) {
        selectedPrediction = activeSeries.squishies[0].id;
      }

      const evStatus = getEventStatus(activeSeries, ownedMap, previewChristmas);
      const levelUnlocked = (shop.shopLevel || 1) >= activeSeries.unlockLevel;
      const canOpenSeries = levelUnlocked && evStatus.active;

      const totalAll = visibleSeries.reduce((sum, s) => sum + s.squishies.length, 0);
      const totalCollected = visibleSeries.reduce(
        (sum, s) => sum + s.squishies.filter(sq => (ownedMap[sq.id] || 0) > 0).length,
        0
      );
      const seriesCollected = activeSeries.squishies.filter(sq => (ownedMap[sq.id] || 0) > 0).length;
      const pending = shop.blindBoxPending;
      const dailyRec = shop.dailyBlindBoxOpens || { date: '', count: 0 };
      const opensToday = dailyRec.date === today ? (Number(dailyRec.count) || 0) : 0;
      const remainingToday = Math.max(0, 2 - opensToday);

      mount.innerHTML = `
        <section class="page-section">
          <div class="container">
            <div class="bb-hero">
              <div class="bb-hero-sparkles" aria-hidden="true">✦ ✧ ★ ✦ ✧</div>
              <div class="bb-hero-top">
                <div>
                  <span class="badge badge-warm" style="margin-bottom:0.45rem;">🎁 Góc Túi Mù · Góc Tiệm Nhỏ Cấp ${shop.shopLevel}/5</span>
                  <h1 class="serif" style="margin:0 0 0.35rem;">Túi Mù Squishy Theo Chủ Đề</h1>
                  <p class="small-muted" style="margin:0;max-width:640px;">
                    Nâng cấp <strong>Góc Tiệm Nhỏ</strong> để mở khóa thêm nhiều Bộ sưu tập mới! Mỗi bộ gồm <strong>6 Squishy Thường + 2 Secret Pha Lê Ánh Kim</strong>.
                  </p>
                </div>
                <div class="bb-stats-pills">
                  <div class="bb-stat-pill"><span>🪙 Xu Mực</span><strong>${shop.coins}</strong></div>
                  <div class="bb-stat-pill"><span>🎁 Lượt hôm nay</span><strong>${remainingToday}/2</strong></div>
                  <div class="bb-stat-pill"><span>🧸 Tổng sưu tầm</span><strong>${totalCollected}/${totalAll}</strong></div>
                  <a href="#shop" class="btn btn-sm btn-outline">🏮 Về Góc Tiệm Nhỏ</a>
                </div>
              </div>
            </div>

            ${overdueNotice ? `
              <div class="bb-alert-banner bb-alert-warn">
                <span>⏰</span>
                <div>${overdueNotice}</div>
              </div>
            ` : ''}

            <!-- Thanh chọn Bộ (Series) -->
            <div class="bb-series-tabs mt-md">
              ${visibleSeries.map((sr, idx) => {
                const st = getEventStatus(sr, ownedMap, previewChristmas);
                const unlocked = (shop.shopLevel || 1) >= sr.unlockLevel;
                const count = sr.squishies.filter(sq => (ownedMap[sq.id] || 0) > 0).length;
                const isActive = sr.id === activeSeries.id;
                return `
                  <button type="button" class="bb-series-tab ${isActive ? 'active' : ''} ${sr.isLimited ? 'is-limited' : ''} ${!unlocked ? 'is-locked' : ''}" data-series-id="${sr.id}">
                    <span class="bb-series-ico">${sr.icon}</span>
                    <span class="bb-series-info">
                      <strong>${sr.isLimited ? 'Đặc Biệt: ' : `Bộ ${idx + 1}: `}${sr.title}</strong>
                      <small>${!unlocked ? `🔒 Cần Tiệm Cấp ${sr.unlockLevel}` : (sr.isLimited ? (st.completed ? '🏆 Đã đủ 8/8' : '🎄 01/12–30/12') : `${count}/${sr.squishies.length} mẫu`)}</small>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>

            ${quizState ? renderChallengeQuizHtml() : renderSeriesStageHtml(shop, activeSeries, evStatus, levelUnlocked, canOpenSeries, pending, remainingToday)}

            <!-- Tủ Kính Squishy của Bộ đang chọn -->
            <div class="bb-showcase-card mt-lg">
              <div class="bb-showcase-head">
                <div>
                  <h2 class="serif" style="margin:0;">🧸 Kho Sưu Tầm: ${activeSeries.icon} ${activeSeries.title} (${seriesCollected}/${activeSeries.squishies.length})</h2>
                  <p class="small-muted" style="margin:0.2rem 0 0;">Bấm vào Squishy để bóp nẩy nẩy! Bạn có thể chọn tối đa <strong>5 con (${(shop.displaySquishies || []).length}/5)</strong> để trưng trong Tủ Kính Trang Chủ.</p>
                </div>
              </div>
              <div class="bb-shelf-grid">
                ${activeSeries.squishies.map(sq => {
                  const count = ownedMap[sq.id] || 0;
                  const unlocked = count > 0;
                  const isDisplayed = (shop.displaySquishies || []).includes(sq.id);
                  return `
                    <div class="bb-shelf-slot ${unlocked ? 'unlocked' : 'locked'} ${sq.rarity === 'secret' ? 'is-secret is-secret-crystal' : ''}" ${unlocked ? `data-squish-id="${sq.id}"` : ''} role="${unlocked ? 'button' : 'presentation'}" tabindex="${unlocked ? '0' : '-1'}">
                      <span class="bb-rarity-tag ${sq.rarity}">${sq.rarityLabel}</span>
                      ${unlocked ? `<span class="bb-count-badge">×${count}</span>` : ''}
                      <div class="bb-squishy-wrap" style="background:${unlocked ? sq.bg : '#F1ECE2'};">
                        ${unlocked ? sq.svg : `<div class="bb-locked-sil">${sq.svg}<span class="bb-qmark">?</span></div>`}
                      </div>
                      <div class="bb-slot-name">${unlocked ? sq.name : '??? (Chưa mở)'}</div>
                      <div class="bb-slot-zh zh">${unlocked ? `${sq.zh} · ${sq.py}` : 'Mẫu bí ẩn'}</div>
                      ${unlocked ? `
                        <button type="button" class="btn btn-xs ${isDisplayed ? 'btn-secondary' : 'btn-outline'} mt-sm bb-pin-btn" data-pin-squishy="${sq.id}">
                          ${isDisplayed ? '✨ Đang trưng (Bỏ)' : '📌 Trưng lên Tiệm'}
                        </button>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </section>
        ${showRevealModal && lastResult ? renderRevealModalHtml(lastResult, activeSeries, shop) : ''}
      `;

      bindEvents(activeSeries);
    }

    function renderSeriesStageHtml(shop, sr, evStatus, levelUnlocked, canOpenSeries, pending, remainingToday) {
      if (pending) {
        const qCount = pending.questionCount || 6;
        const penCoins = pending.penaltyCoins || 15;
        return `
          <div class="bb-stage-card bb-pending-box">
            <div class="bb-pending-icon">📝</div>
            <h2 class="serif" style="margin:0.3rem 0;">Bạn đang có 1 ${pending.title || 'Bộ Đề Thử Thách'} hôm nay!</h2>
            <p class="small-muted" style="max-width:540px;margin:0 auto 1rem;">
              Lần mở trước bạn dự đoán chưa trúng nên hệ thống gửi tặng <strong>Bộ đề ${qCount} câu</strong>. Hoàn thành ít nhất ${Math.ceil(qCount * 0.65)}/${qCount} câu ngay bây giờ để mở khóa lại Túi Mù (qua ngày chưa làm sẽ bị trừ ${penCoins} Xu).
            </p>
            <button type="button" class="btn btn-primary" id="bb-start-challenge-btn">🚀 Làm Bộ Đề Thử Thách Ngay</button>
          </div>
        `;
      }

      if (!levelUnlocked) {
        return `
          <div class="bb-stage-card bb-pending-box">
            <div class="bb-pending-icon">🔒</div>
            <h2 class="serif" style="margin:0.3rem 0;">${sr.icon} ${sr.title} đang khóa</h2>
            <p class="small-muted" style="max-width:520px;margin:0 auto 1rem;">
              Bộ này mở khóa khi <strong>Góc Tiệm Nhỏ đạt Cấp ${sr.unlockLevel}</strong> (hiện tại tiệm của bạn đang ở Cấp ${shop.shopLevel}/5). Hãy vào Góc Tiệm Nhỏ đón khách và nâng cấp tiệm nhé!
            </p>
            <a href="#shop" class="btn btn-primary">🏮 Vào Góc Tiệm Nhỏ nâng cấp →</a>
          </div>
        `;
      }

      if (sr.isLimited && !evStatus.active) {
        return `
          <div class="bb-stage-card bb-pending-box">
            <div class="bb-pending-icon">${evStatus.completed ? '🏆' : '🎄'}</div>
            <h2 class="serif" style="margin:0.3rem 0;">${sr.title}</h2>
            <p class="small-muted" style="max-width:540px;margin:0 auto 1rem;">
              ${evStatus.note}. ${sr.desc}
            </p>
            ${evStatus.isPrelaunch ? `
              <button type="button" class="btn btn-primary" id="bb-preview-xmas-btn">👁️ Bật chế độ Xem trước &amp; Mở thử</button>
            ` : ''}
          </div>
        `;
      }

      const predItem = sr.squishies.find(s => s.id === selectedPrediction) || sr.squishies[0];

      return `
        <div class="bb-stage-card">
          ${sr.isLimited ? `
            <div class="bb-event-strip">
              <span>🎄 <strong>Sự Kiện Đặc Biệt:</strong> ${evStatus.note}</span>
              <span>Giá: <strong>${sr.boxCost} 🪙</strong> · Đoán trúng thưởng <strong>+${sr.predictBonusCoins} 🪙</strong> · Sai làm đề <strong>${sr.challengeQuestionCount} câu</strong></span>
            </div>
          ` : ''}
          <div class="bb-stage-grid">
            <div>
              <div class="bb-step-title"><span>1</span> Chọn mẫu bạn dự đoán trong ${sr.title}</div>
              <div class="bb-predict-grid">
                ${sr.squishies.map(sq => {
                  const active = sq.id === selectedPrediction;
                  return `
                    <button type="button" class="bb-predict-btn ${active ? 'active' : ''} ${sq.rarity === 'secret' ? 'is-secret is-secret-crystal' : ''}" data-predict-id="${sq.id}" ${isOpening ? 'disabled' : ''}>
                      <span class="bb-mini-svg">${sq.svg}</span>
                      <span class="bb-predict-name">${sq.name}</span>
                      <span class="bb-predict-tag">${sq.rarity === 'secret' ? '✨ Secret' : 'Thường'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bb-unbox-zone">
              <div class="bb-step-title"><span>2</span> Khui Túi Mù</div>
              <div class="bb-box-visual ${isOpening ? 'is-shaking' : ''} ${lastResult ? 'has-result' : ''}" style="${!lastResult ? `background:${sr.themeBg};` : ''}">
                ${lastResult ? renderResultHtml(lastResult, sr) : `
                  <div class="bb-mystery-bag ${sr.isLimited ? 'is-limited-bag' : ''}">
                    <div class="bb-bag-glow"></div>
                    <div class="bb-bag-emoji">${sr.isLimited ? '🎄' : '🎁'}</div>
                    <div class="bb-bag-label" style="${sr.id === 'festival' || sr.isLimited ? 'color:#FFF;' : ''}">Dự đoán: <strong>${predItem.name}</strong></div>
                  </div>
                `}
              </div>

              <div class="bb-unbox-actions">
                <button type="button" class="btn btn-primary bb-open-btn" id="bb-open-btn" ${isOpening || !canOpenSeries || remainingToday <= 0 || shop.coins < sr.boxCost ? 'disabled' : ''}>
                  ${isOpening
                    ? '✨ Đang xé túi mù...'
                    : (remainingToday <= 0
                      ? '🌙 Đã hết 2/2 lượt mở hôm nay'
                      : `🎁 Khui Túi Mù (${sr.boxCost} 🪙 · Còn ${remainingToday}/2 lượt)`)}
                </button>
                ${remainingToday <= 0
                  ? `<div class="small-muted mt-sm" style="color:var(--terracotta-dark);">Mỗi ngày chỉ được mở tối đa 2 lần Túi Mù. Hẹn bạn ngày mai quay lại mở tiếp nhé!</div>`
                  : (shop.coins < sr.boxCost ? `<div class="small-muted mt-sm" style="color:var(--terracotta-dark);">Bạn cần thêm ${sr.boxCost - shop.coins} Xu (hãy chơi Game hoặc đón khách ở Tiệm Nhỏ nhé!).</div>` : '')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderResultHtml(res, sr) {
      const sq = res.pulled;
      const isSec = sq.rarity === 'secret';
      return `
        <div class="bb-result-reveal ${isSec ? 'is-secret-win' : ''}">
          <div class="bb-confetti-burst" aria-hidden="true">${buildConfettiHtml(isSec)}</div>
          <div class="bb-result-badge">${isSec ? '🌟 SIÊU HIẾM SECRET PHA LÊ!' : '🎉 MỞ ĐƯỢC SQUISHY!'}</div>
          <div class="bb-result-squishy ${isSec ? 'is-secret-crystal' : ''}" style="background:${sq.bg};">${sq.svg}</div>
          <div class="bb-result-name">${sq.name} <span class="zh">(${sq.zh})</span></div>
          <div class="bb-result-outcome ${res.guessedRight ? 'win' : 'miss'}">
            ${res.guessedRight
              ? `🎯 <strong>Dự đoán chính xác!</strong> ${res.rewardText}`
              : `📝 <strong>Dự đoán lệch rồi!</strong> Bạn nhận Bộ đề ${sr.challengeQuestionCount} câu cần làm trong hôm nay.`
            }
          </div>
          ${!res.guessedRight ? `<button type="button" class="btn btn-sm btn-secondary mt-sm" id="bb-start-challenge-btn">Làm Bộ Đề Ngay →</button>` : ''}
        </div>
      `;
    }

    function renderRevealModalHtml(res, sr, shop) {
      const sq = res.pulled;
      const isSec = sq.rarity === 'secret';
      const displayed = shop.displaySquishies || [];
      const alreadyOnShelf = displayed.includes(sq.id);
      const isFull = displayed.length >= 5;

      let shelfActionHtml = '';
      if (alreadyOnShelf) {
        shelfActionHtml = `<div class="bb-modal-shelf-note">✅ Bé này đã đang được trưng trong Tủ Kính Trang Chủ (${displayed.length}/5)!</div>`;
      } else if (!isFull) {
        shelfActionHtml = `
          <button type="button" class="btn btn-primary" id="bb-modal-display-btn" data-add-display="${sq.id}">
            ✨ Trưng lên Tủ Kính Tiệm (${displayed.length}/5)
          </button>
        `;
      } else {
        shelfActionHtml = `
          <div class="bb-replace-box">
            <div class="small-muted mb-sm">Tủ Kính Trang Chủ đã đủ <strong>5/5 con</strong>. Chọn 1 con muốn đổi chỗ:</div>
            <div class="bb-replace-list">
              ${displayed.map(dId => {
                const dItem = cfg.findSquishyById ? cfg.findSquishyById(dId) : null;
                return dItem ? `
                  <button type="button" class="bb-replace-chip" data-replace-id="${dId}" title="Đổi với ${dItem.name}">
                    <span>${dItem.svg}</span>
                    <small>${dItem.name}</small>
                  </button>
                ` : '';
              }).join('')}
            </div>
          </div>
        `;
      }

      return `
        <div class="bb-reveal-backdrop" id="bb-reveal-backdrop" role="dialog" aria-modal="true" aria-label="Kết quả mở Túi Mù">
          <div class="bb-reveal-card ${isSec ? 'is-secret-win is-secret-crystal' : ''}">
            <div class="bb-confetti-burst" aria-hidden="true">${buildConfettiHtml(isSec)}</div>
            <div class="bb-result-badge">${isSec ? '🌟 SIÊU HIẾM SECRET PHA LÊ!' : `🎁 ${sr.icon} ${sr.title}`}</div>
            <div class="bb-modal-squishy" style="background:${sq.bg};">${sq.svg}</div>
            <h2 class="serif" style="margin:0.2rem 0 0.15rem;">${sq.name}</h2>
            <div class="zh small-muted" style="margin-bottom:0.4rem;">${sq.zh} · ${sq.py}</div>
            <p class="small-muted" style="font-style:italic;margin:0 0 0.7rem;">"${sq.quote}"</p>
            <div class="bb-result-outcome ${res.guessedRight ? 'win' : 'miss'}" style="margin-bottom:0.9rem;">
              ${res.guessedRight
                ? `🎯 <strong>Dự đoán chính xác!</strong> ${res.rewardText}`
                : `📝 <strong>Dự đoán lệch rồi!</strong> Nhận Bộ đề ${sr.challengeQuestionCount} câu cần làm trong hôm nay.`
              }
            </div>
            <div class="bb-modal-actions">
              ${shelfActionHtml}
              <button type="button" class="btn btn-outline" id="bb-modal-close-btn">📦 Cất vào kho &amp; Đóng</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderChallengeQuizHtml() {
      const q = quizState.questions[quizState.idx];
      const passTarget = Math.ceil(quizState.questions.length * 0.65);
      if (!q) {
        const passed = quizState.score >= passTarget;
        return `
          <div class="bb-stage-card bb-quiz-card" style="text-align:center;">
            <div style="font-size:2.4rem;">${passed ? '🎊' : '💪'}</div>
            <h2 class="serif">${passed ? 'Hoàn thành Bộ Đề Thử Thách!' : `Chưa đạt mốc ${passTarget}/${quizState.questions.length} câu`}</h2>
            <p class="small-muted">Kết quả của bạn: <strong>${quizState.score} / ${quizState.questions.length}</strong> câu đúng.</p>
            ${passed
              ? `<p style="color:var(--sage-dark);font-weight:600;">Đã mở khóa lại Túi Mù và thưởng thêm +5 🪙 Xu Mực chăm chỉ!</p>
                 <button type="button" class="btn btn-primary" id="bb-finish-quiz-btn">Quay lại Túi Mù 🎁</button>`
              : `<p style="color:var(--terracotta-dark);">Hãy thử làm lại một lượt nữa để hoàn thành nhiệm vụ trong ngày nhé!</p>
                 <button type="button" class="btn btn-primary" id="bb-retry-quiz-btn">Làm lại Bộ Đề</button>`
            }
          </div>
        `;
      }

      return `
        <div class="bb-stage-card bb-quiz-card">
          <div class="flex items-center justify-between mb-sm">
            <span class="badge badge-warm">📝 Bộ Đề Thử Thách · Câu ${quizState.idx + 1}/${quizState.questions.length}</span>
            <span class="small-muted">Đúng: <strong>${quizState.score}</strong></span>
          </div>
          <div style="text-align:center;padding:1rem 0;">
            <div class="zh" style="font-size:2.6rem;font-weight:700;color:var(--navy);">${q.prompt}</div>
            <div class="small-muted" style="margin-bottom:0.5rem;">${q.py}</div>
            <button type="button" class="btn btn-xs btn-outline" data-speak="${q.prompt}">🔊 Nghe phát âm</button>
          </div>
          <div class="bb-quiz-options">
            ${q.options.map(opt => {
              let cls = 'btn btn-outline bb-quiz-opt';
              if (quizState.answered) {
                if (opt.id === q.answerId) cls += ' is-correct';
                else if (opt.id === quizState.pickedId) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-quiz-opt="${opt.id}" ${quizState.answered ? 'disabled' : ''}>${opt.label}</button>`;
            }).join('')}
          </div>
          ${quizState.answered ? `
            <div style="text-align:right;margin-top:0.9rem;">
              <button type="button" class="btn btn-primary btn-sm" id="bb-next-quiz-btn">
                ${quizState.idx + 1 < quizState.questions.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function bindEvents(activeSeries) {
      mount.querySelectorAll('[data-series-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (isOpening) return;
          activeSeriesId = btn.getAttribute('data-series-id');
          lastResult = null;
          if (sfx) sfx.play('click');
          render();
        });
      });

      const prevXmasBtn = mount.querySelector('#bb-preview-xmas-btn');
      if (prevXmasBtn) {
        prevXmasBtn.addEventListener('click', () => {
          previewChristmas = true;
          if (sfx) sfx.play('openBox');
          render();
        });
      }

      mount.querySelectorAll('[data-predict-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (isOpening) return;
          selectedPrediction = btn.getAttribute('data-predict-id');
          if (sfx) sfx.play('click');
          render();
        });
      });

      const openBtn = mount.querySelector('#bb-open-btn');
      if (openBtn) {
        openBtn.addEventListener('click', () => {
          if (isOpening) return;
          const shopNow = store.getShop();
          if (shopNow.blindBoxPending) return;
          const rec = shopNow.dailyBlindBoxOpens || { date: '', count: 0 };
          const usedToday = rec.date === today ? (Number(rec.count) || 0) : 0;
          if (usedToday >= 2) {
            window.TCN.toast('Hôm nay bạn đã mở hết 2/2 lượt Túi Mù rồi!');
            return;
          }
          if (!store.spendShopCoins(activeSeries.boxCost)) {
            window.TCN.toast('Bạn chưa đủ Xu Mực!');
            return;
          }
          store.updateShop(s => {
            const cur = s.dailyBlindBoxOpens && s.dailyBlindBoxOpens.date === today
              ? (Number(s.dailyBlindBoxOpens.count) || 0)
              : 0;
            s.dailyBlindBoxOpens = { date: today, count: cur + 1 };
          });
          isOpening = true;
          lastResult = null;
          if (sfx) sfx.play('tick');
          render();

          setTimeout(() => {
            const pulled = pickWeightedSquishy(activeSeries.squishies);
            const guessedRight = pulled.id === selectedPrediction;
            let rewardText = '';

            store.updateShop(s => {
              s.ownedSquishies[pulled.id] = (s.ownedSquishies[pulled.id] || 0) + 1;
              s.blindBoxStats.opened = (s.blindBoxStats.opened || 0) + 1;
              if (guessedRight) {
                s.blindBoxStats.predictedRight = (s.blindBoxStats.predictedRight || 0) + 1;
              } else {
                s.blindBoxPending = {
                  id: 'bb-' + Date.now(),
                  date: today,
                  title: `Bộ đề ${activeSeries.title}`,
                  questionCount: activeSeries.challengeQuestionCount,
                  penaltyCoins: activeSeries.missedPenaltyCoins
                };
              }
            });

            if (guessedRight) {
              const decorItem = grantRandomShopDecor();
              if (decorItem) {
                const halfCoins = Math.round(activeSeries.predictBonusCoins / 2);
                store.awardShopCoins(halfCoins);
                rewardText = `Tặng đồ trang trí "${decorItem.name}" cho Góc Tiệm Nhỏ + ${halfCoins} 🪙 Xu!`;
              } else {
                store.awardShopCoins(activeSeries.predictBonusCoins);
                rewardText = `Thưởng +${activeSeries.predictBonusCoins} 🪙 Xu Mực!`;
              }
            }

            if (sfx) {
              sfx.play(pulled.rarity === 'secret' || guessedRight ? 'secret' : 'openBox');
            }
            isOpening = false;
            lastResult = { pulled, guessedRight, rewardText };
            showRevealModal = true;
            render();
          }, 950);
        });
      }

      const closeModalBtn = mount.querySelector('#bb-modal-close-btn');
      if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
          showRevealModal = false;
          render();
        });
      }

      const addDisplayBtn = mount.querySelector('#bb-modal-display-btn');
      if (addDisplayBtn) {
        addDisplayBtn.addEventListener('click', () => {
          const sqId = addDisplayBtn.getAttribute('data-add-display');
          store.updateShop(s => {
            if (!Array.isArray(s.displaySquishies)) s.displaySquishies = [];
            if (!s.displaySquishies.includes(sqId) && s.displaySquishies.length < 5) {
              s.displaySquishies.push(sqId);
            }
          });
          if (sfx) sfx.play('win');
          if (window.TCN.toast) window.TCN.toast('✨ Đã trưng lên Tủ Kính Trang Chủ!');
          showRevealModal = false;
          render();
        });
      }

      mount.querySelectorAll('[data-replace-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const oldId = btn.getAttribute('data-replace-id');
          if (!lastResult || !lastResult.pulled) return;
          const newId = lastResult.pulled.id;
          store.updateShop(s => {
            if (!Array.isArray(s.displaySquishies)) s.displaySquishies = [];
            const idx = s.displaySquishies.indexOf(oldId);
            if (idx !== -1) s.displaySquishies[idx] = newId;
          });
          if (sfx) sfx.play('win');
          if (window.TCN.toast) window.TCN.toast('✨ Đã đổi vị trí lên Tủ Kính Trang Chủ!');
          showRevealModal = false;
          render();
        });
      });

      mount.querySelectorAll('[data-pin-squishy]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const sqId = btn.getAttribute('data-pin-squishy');
          const shopNow = store.getShop();
          const list = shopNow.displaySquishies || [];
          if (list.includes(sqId)) {
            store.updateShop(s => {
              s.displaySquishies = (s.displaySquishies || []).filter(id => id !== sqId);
            });
            if (sfx) sfx.play('click');
            if (window.TCN.toast) window.TCN.toast('Đã cất khỏi Tủ Kính Trang Chủ.');
            render();
          } else if (list.length >= 5) {
            if (sfx) sfx.play('wrong');
            if (window.TCN.toast) window.TCN.toast('Tủ Kính Trang Chủ đã đủ 5/5 con! Hãy bỏ bớt 1 con trước nhé.');
          } else {
            store.updateShop(s => {
              if (!Array.isArray(s.displaySquishies)) s.displaySquishies = [];
              s.displaySquishies.push(sqId);
            });
            if (sfx) sfx.play('coin');
            if (window.TCN.toast) window.TCN.toast('✨ Đã trưng lên Tủ Kính Trang Chủ!');
            render();
          }
        });
      });

      const startChallengeBtn = mount.querySelector('#bb-start-challenge-btn');
      if (startChallengeBtn) {
        startChallengeBtn.addEventListener('click', () => {
          if (sfx) sfx.play('click');
          const pendingNow = store.getShop().blindBoxPending;
          const qCount = (pendingNow && pendingNow.questionCount) || activeSeries.challengeQuestionCount || 6;
          quizState = {
            questions: buildChallengeQuestions(qCount),
            idx: 0,
            score: 0,
            answered: false,
            pickedId: null
          };
          render();
        });
      }

      mount.querySelectorAll('[data-quiz-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!quizState || quizState.answered) return;
          const q = quizState.questions[quizState.idx];
          const picked = btn.getAttribute('data-quiz-opt');
          quizState.answered = true;
          quizState.pickedId = picked;
          if (picked === q.answerId) {
            quizState.score += 1;
            if (sfx) sfx.play('correct');
          } else {
            if (sfx) sfx.play('wrong');
          }
          render();
        });
      });

      const nextQuizBtn = mount.querySelector('#bb-next-quiz-btn');
      if (nextQuizBtn) {
        nextQuizBtn.addEventListener('click', () => {
          quizState.idx += 1;
          quizState.answered = false;
          quizState.pickedId = null;
          render();
        });
      }

      const finishQuizBtn = mount.querySelector('#bb-finish-quiz-btn');
      if (finishQuizBtn) {
        finishQuizBtn.addEventListener('click', () => {
          store.updateShop(s => { s.blindBoxPending = null; });
          store.awardShopCoins(5, 'Hoàn thành Bộ đề Túi Mù');
          if (sfx) sfx.play('win');
          quizState = null;
          lastResult = null;
          render();
        });
      }

      const retryQuizBtn = mount.querySelector('#bb-retry-quiz-btn');
      if (retryQuizBtn) {
        retryQuizBtn.addEventListener('click', () => {
          const pendingNow = store.getShop().blindBoxPending;
          const qCount = (pendingNow && pendingNow.questionCount) || activeSeries.challengeQuestionCount || 6;
          quizState = {
            questions: buildChallengeQuestions(qCount),
            idx: 0,
            score: 0,
            answered: false,
            pickedId: null
          };
          render();
        });
      }

      mount.querySelectorAll('[data-squish-id]').forEach(slot => {
        slot.addEventListener('click', () => {
          const id = slot.getAttribute('data-squish-id');
          const sq = activeSeries.squishies.find(x => x.id === id);
          if (!sq) return;
          if (sfx) sfx.play('squish');
          slot.classList.remove('is-squishing');
          void slot.offsetWidth;
          slot.classList.add('is-squishing');
          if (window.TCN.toast) {
            window.TCN.toast(`${sq.name} (${sq.zh}): "${sq.quote}"`);
          }
        });
      });
    }

    render();
  }

  window.TCN.views.blindbox = renderBlindBox;
})();
