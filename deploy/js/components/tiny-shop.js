/**
 * 🏮 GÓC TIỆM NHỎ — FULL-SCREEN APP GAME VIEW (#shop)
 * - Zero vertical page scrolling: panoramic animated SVG shop stage fills viewport with floating Top HUD,
 *   Bottom Game Dock, and crisp in-game overlay panels for Shift / Store / Characters & Themes / Seals / Level-Up.
 * - Uses window.TCN.shopArt for 100% illustrated animated artwork across all 15 characters, 4 pets & 20 decor items.
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

(function () {
  let activeCleanup = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCfg() {
    return window.TCN.data.shopConfig;
  }

  function getHelpers(shop) {
    const cfg = getCfg();
    const reg = window.TCN.registry;
    const theme = cfg.themes.find(t => t.id === shop.themeId) || cfg.themes[0];
    const character = cfg.characters.find(c => c.id === shop.characterId) || cfg.characters[0];
    const tier = cfg.tiers[character.tier] || cfg.tiers[0];
    const pet = shop.petId ? (cfg.pets.find(p => p.id === shop.petId) || null) : null;
    const levelObj = cfg.levels.find(l => l.level === shop.shopLevel) || cfg.levels[0];
    const nextLevelObj = cfg.levels.find(l => l.level === shop.shopLevel + 1) || null;
    const totalLessons = Math.max(1, reg.allLessons.length);
    const passedCount = (shop.passedLessons || []).length;
    const passedPct = Math.round((passedCount / totalLessons) * 100);
    const ownedDecorAndPets = (shop.ownedItems || []).length + (shop.ownedPets || []).length;
    const hasSpecialChar = (shop.ownedCharacters || []).some(cid => {
      const c = cfg.characters.find(x => x.id === cid);
      return c && c.tier >= 1;
    });
    const maxGuests = Math.min(35, tier.guests + levelObj.bonusGuests);

    let levelProgress = null;
    if (nextLevelObj) {
      const reqLessons = Math.max(1, Math.ceil((totalLessons * nextLevelObj.minLessonPct) / 100));
      const cLessons = passedCount >= reqLessons;
      const cOrders = shop.ordersServed >= nextLevelObj.minOrders;
      const cOwned = ownedDecorAndPets >= nextLevelObj.minOwnedCount;
      const cSpecial = !nextLevelObj.requireSpecialChar || hasSpecialChar;
      const cPet = !nextLevelObj.requirePet || (shop.ownedPets || []).length >= 1;
      levelProgress = {
        next: nextLevelObj,
        reqLessons,
        passedCount,
        cLessons, cOrders, cOwned, cSpecial, cPet,
        canUpgrade: cLessons && cOrders && cOwned && cSpecial && cPet
      };
    }

    return {
      theme, character, tier, pet, levelObj, nextLevelObj,
      totalLessons, passedCount, passedPct, ownedDecorAndPets, hasSpecialChar,
      maxGuests, levelProgress
    };
  }

  /* ============================================================
     ORDER GENERATOR (3 SEPARATE ORDER TYPES · DYNAMIC FROM LESSONS)
     ============================================================ */
  function buildDialogueOrders(lessonIds, difficulty) {
    const reg = window.TCN.registry;
    const scopeLessons = (lessonIds && lessonIds.length)
      ? reg.allLessons.filter(l => lessonIds.includes(l.id))
      : reg.allLessons;

    const orders = [];
    const allDialogueLines = [];
    scopeLessons.forEach(l => {
      (l.dialogues || []).forEach(d => {
        const lines = d.lines || [];
        lines.forEach(ln => allDialogueLines.push({ lessonId: l.id, zh: ln.zh, py: ln.py, vn: ln.vn }));
        for (let i = 0; i < lines.length - 1; i++) {
          const prompt = lines[i];
          const reply = lines[i + 1];
          if (prompt.zh && reply.zh && prompt.zh !== reply.zh) {
            orders.push({ lessonId: l.id, prompt, reply });
          }
        }
      });
    });

    if (difficulty === 'easy') {
      return reg.shuffle(orders).map(o => {
        const distractors = [];
        const seen = new Set([o.reply.zh]);
        for (const cand of reg.shuffle(allDialogueLines)) {
          if (!seen.has(cand.zh) && cand.zh !== o.prompt.zh) {
            seen.add(cand.zh);
            distractors.push(cand);
            if (distractors.length >= 3) break;
          }
        }
        if (distractors.length < 3) return null;
        const opts = reg.shuffle([o.reply, ...distractors]);
        return {
          type: 'grammar', subtype: 'dialogue_easy', lessonId: o.lessonId,
          baseCoins: 14, fastLimitSec: 16,
          promptZh: o.prompt.zh, promptPy: o.prompt.py, promptVn: o.prompt.vn, speak: o.prompt.zh,
          opts: opts.map(x => ({ zh: x.zh, sub: x.py })),
          ans: opts.findIndex(x => x.zh === o.reply.zh),
          exp: `Đáp lại đúng trong bài khóa Bài ${o.lessonId}: “${o.reply.zh}” (${o.reply.py}) — ${o.reply.vn}`
        };
      }).filter(Boolean);
    }

    if (difficulty === 'medium') {
      const exList = [];
      scopeLessons.forEach(l => {
        (l.exercises || []).forEach(ex => {
          exList.push({
            type: 'grammar', subtype: 'exercise_medium', lessonId: l.id,
            baseCoins: 24, fastLimitSec: 18,
            questionText: ex.q,
            opts: ex.opts.map(txt => ({ zh: txt, sub: '' })),
            ans: ex.ans,
            exp: ex.exp || `Ngữ pháp Bài ${l.id}.`
          });
        });
      });
      return reg.shuffle(exList);
    }

    const hardScramble = [];
    scopeLessons.forEach(l => {
      (l.dialogues || []).forEach(d => {
        (d.lines || []).forEach(ln => {
          const clean = (ln.zh || '').replace(/[，。！？、,.!?“”"《》]/g, '').trim();
          const chars = Array.from(clean);
          if (chars.length >= 4 && chars.length <= 9) {
            const chunks = [];
            let i = 0;
            while (i < chars.length) {
              const step = (chars.length - i >= 5 && i % 2 === 0) ? 2 : 1;
              chunks.push(chars.slice(i, i + step).join(''));
              i += step;
            }
            if (chunks.length >= 3) {
              hardScramble.push({
                type: 'grammar', subtype: 'scramble_hard', lessonId: l.id,
                baseCoins: 36, fastLimitSec: 22,
                targetStr: clean, chunks, py: ln.py, vn: ln.vn, speak: ln.zh,
                exp: `Câu chuẩn Bài ${l.id}: “${ln.zh}” (${ln.py}) — ${ln.vn}`
              });
            }
          }
        });
      });
    });
    return reg.shuffle(hardScramble);
  }

  function generateShiftOrders(lessonIds, difficulty, totalCount) {
    const reg = window.TCN.registry;
    const cfg = getCfg();
    const vocabPool = reg.getVocabByLessons(lessonIds).filter(v => !v.zh.includes('～'));
    const charPool = reg.getCharactersByLessons(lessonIds);
    const grammarPool = buildDialogueOrders(lessonIds, difficulty);

    const safeVocab = vocabPool.length >= 6 ? vocabPool : reg.allVocab.filter(v => !v.zh.includes('～'));
    const safeChars = charPool.length >= 4 ? charPool : reg.getCharactersByLessons(null);

    let vCursor = 0, cCursor = 0, gCursor = 0;
    const shufVocab = reg.shuffle(safeVocab);
    const shufChars = reg.shuffle(safeChars);
    const shufGrammar = grammarPool.slice();
    const shufGuests = reg.shuffle(cfg.guests);
    const pattern = ['vocab', 'calligraphy', 'grammar', 'vocab', 'calligraphy', 'grammar', 'vocab', 'calligraphy', 'vocab', 'grammar'];
    const orders = [];

    for (let i = 0; i < totalCount; i++) {
      const isVip = (i + 1) % 5 === 0;
      let wantType = isVip ? ((i % 10 === 4) ? 'calligraphy' : 'grammar') : pattern[i % pattern.length];
      if (wantType === 'grammar' && !shufGrammar.length) wantType = 'vocab';
      const guest = shufGuests[i % shufGuests.length];
      let order = null;

      if (wantType === 'calligraphy') {
        const cObj = shufChars[cCursor % shufChars.length]; cCursor++;
        order = {
          type: 'calligraphy', char: cObj.char, py: cObj.py,
          vn: String(cObj.m || '').split('—')[0].trim(),
          radical: cObj.r, strokes: cObj.n || 6, lessonId: cObj.firstLesson || 1,
          baseCoins: difficulty === 'hard' ? 40 : (difficulty === 'medium' ? 25 : 15),
          fastLimitSec: difficulty === 'hard' ? 28 : 22
        };
      } else if (wantType === 'grammar') {
        order = Object.assign({}, shufGrammar[gCursor % shufGrammar.length]); gCursor++;
      } else {
        const v = shufVocab[vCursor % shufVocab.length]; vCursor++;
        const optCount = difficulty === 'hard' ? 6 : 4;
        const distractors = reg.shuffle(safeVocab.filter(x => x.id !== v.id && x.zh !== v.zh)).slice(0, optCount - 1);
        const opts = reg.shuffle([v, ...distractors]);
        order = {
          type: 'vocab', vocabId: v.id, lessonId: v.lessonId,
          zh: v.zh, py: v.py, vn: v.vn, speak: v.zh,
          baseCoins: difficulty === 'hard' ? 28 : (difficulty === 'medium' ? 18 : 10),
          fastLimitSec: difficulty === 'hard' ? 14 : 12,
          opts: opts.map(x => ({ zh: x.zh, py: x.py, vn: x.vn })),
          ans: opts.findIndex(x => x.id === v.id),
          exp: `${v.zh} (${v.py}) — ${v.vn} (Bài ${v.lessonId})`
        };
      }

      order.index = i;
      order.isVip = isVip;
      order.guest = guest;
      order.difficulty = difficulty;
      orders.push(order);
    }
    return orders;
  }

  /* ============================================================
     APP GAME MOUNT ENGINE
     ============================================================ */
  function mount(container, options = {}) {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }

    const reg = window.TCN.registry;
    const cfg = getCfg();
    const art = window.TCN.shopArt;
    const isTutorPreview = Boolean(options.tutorPreview);

    // Active Game Overlay: null (full-screen stage) | 'shift' | 'store' | 'customize' | 'seals' | 'level' | 'gifts'
    let activeOverlay = null;
    let storeSubFilter = 'decor'; // 'decor' | 'pets'
    let customSubFilter = 'chars'; // 'chars' | 'themes' | 'name'
    let scopeMode = 'all';
    let petBubbleText = '';
    let pendingGifts = [];
    let shift = null;
    let speedTimerId = null;

    function clearShiftTimer() {
      if (speedTimerId) { clearInterval(speedTimerId); speedTimerId = null; }
    }

    function cleanup() {
      clearShiftTimer();
      if (window.TCN.bgm) window.TCN.bgm.stop();
    }
    activeCleanup = cleanup;

    function getScopeLessonIds() {
      const shop = window.TCN.store.getShop();
      if (scopeMode === 'passed' && shop.passedLessons.length) return shop.passedLessons.slice();
      if (scopeMode === '1-5') return reg.allLessons.filter(l => l.id >= 1 && l.id <= 5).map(l => l.id);
      if (scopeMode === '6-10') return reg.allLessons.filter(l => l.id >= 6 && l.id <= 10).map(l => l.id);
      if (scopeMode === '11-15') return reg.allLessons.filter(l => l.id >= 11 && l.id <= 15).map(l => l.id);
      return null;
    }

    async function loadPendingGifts() {
      if (isTutorPreview) return;
      if (window.TCN.auth && window.TCN.auth.isLoggedIn() && !window.TCN.auth.isTutor()) {
        const list = await window.TCN.auth.fetchPendingGifts();
        const shop = window.TCN.store.getShop();
        pendingGifts = list.filter(g => !shop.claimedGiftIds.includes(g.id));
        if (pendingGifts.length) render();
      }
    }

    function render() {
      clearShiftTimer();
      const shop = window.TCN.store.getShop();
      const h = getHelpers(shop);
      const dustInfo = window.TCN.store.getShopDustInfo ? window.TCN.store.getShopDustInfo() : { daysAway: 0, dustLevel: 0 };
      const canUpgrade = Boolean(h.levelProgress && h.levelProgress.canUpgrade);
      const activeGuestObj = (shift && !shift.finished && shift.orders[shift.idx]) ? shift.orders[shift.idx].guest : null;
      const guestPhase = activeGuestObj ? (shift.answered ? 'leaving' : 'arriving') : 'idle';
      const isLiveShift = (activeOverlay === 'shift' && shift && !shift.finished);
      const activeOrder = isLiveShift ? shift.orders[shift.idx] : null;

      if (shop.soundOn && window.TCN.bgm) {
        window.TCN.bgm.start();
      } else if (!shop.soundOn && window.TCN.bgm) {
        window.TCN.bgm.stop();
      }

      container.innerHTML = `
        <div class="ts-app-shell ${isLiveShift ? 'is-sales-view' : ''}" style="--ts-accent:${h.theme.accent};">
          ${isLiveShift && activeOrder ? `
            <!-- GIAO DIỆN BÁN HÀNG TRỰC DIỆN: Chỉ hiện rõ Khách hàng + Quầy bán hàng -->
            <div class="ts-sales-stage">
              <div class="ts-sales-awning" aria-hidden="true"></div>
              <div class="ts-sales-lanterns" aria-hidden="true">🏮 &nbsp;&nbsp;&nbsp;&nbsp; 🏮 &nbsp;&nbsp;&nbsp;&nbsp; 🏮</div>

              <!-- Bong bóng thoại gọi món của khách -->
              <div class="ts-sales-bubble">
                <span class="ts-sob-badge">GỌI MÓN · KHÁCH ${shift.idx + 1}/${shift.orders.length}</span>
                <div style="margin-top:0.2rem;">
                  <strong>${esc(activeOrder.guest.name)} (${esc(activeOrder.guest.zh)}):</strong>
                  ${activeOrder.type === 'calligraphy'
                    ? `“Cho tôi xin 1 chữ <strong class="zh">${esc(activeOrder.char || '')}</strong> (${esc(activeOrder.vn || '')}) viết tay nhé!”`
                    : (activeOrder.type === 'grammar'
                      ? `“Giúp tôi giải bài khóa &amp; ngữ pháp Bài ${activeOrder.lessonId} nhé!”`
                      : (activeOrder.difficulty === 'hard'
                        ? `“Nghe thật kỹ từ tôi đọc rồi lấy đúng thẻ chữ Hán nhé!”`
                        : `“Cho tôi tìm từ <strong>${esc((activeOrder.target && activeOrder.target.vn) || activeOrder.vn || 'tiếng Trung')}</strong> nha!”`))}
                </div>
              </div>

              <!-- Chân dung khách hàng rõ ràng đứng trực diện trước quầy -->
              <div class="ts-sales-guest-wrap ${guestPhase === 'leaving' ? 'is-leaving' : 'is-arriving'}">
                ${art.renderFrontGuestPortrait(activeOrder.guest, { happy: Boolean(shift.answered && shift.lastResult && shift.lastResult.ok) })}
              </div>

              <!-- Chiếc chuông quầy vàng nhỏ -->
              <div class="ts-sales-bell" aria-hidden="true">🔔</div>

              <!-- Mặt quầy gỗ -->
              <div class="ts-sales-counter-rail"></div>
            </div>
          ` : `
            <!-- Full-Bleed Soft-3D Animated SVG Shop Stage (Chế độ ngắm quán) -->
            <div class="ts-stage-viewport">
              ${art.renderShopScene(shop, h, { dustLevel: dustInfo.dustLevel, activeGuest: null, guestPhase: 'idle' })}
              ${!activeOverlay ? (() => {
                const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
                const displayed = Array.isArray(shop.displaySquishies) ? shop.displaySquishies : [];
                const items = displayed
                  .map(id => (bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(id) : null)
                  .filter(Boolean)
                  .slice(0, 5);
                return `
                  <button type="button" class="ts-real-cabinet-btn" data-ts-open="cabinet" aria-label="Mở Tủ Kính Squishy (${items.length}/5)" title="Tủ Kính Squishy (${items.length}/5) — Bấm để xem &amp; bóp!">
                    <svg viewBox="0 0 210 130" class="ts-real-cabinet-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="cabGlassGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="rgba(255,255,255,0.68)"/>
                          <stop offset="50%" stop-color="rgba(235,246,255,0.28)"/>
                          <stop offset="100%" stop-color="rgba(255,244,210,0.52)"/>
                        </linearGradient>
                        <linearGradient id="cabGlowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="rgba(255,226,130,0.62)"/>
                          <stop offset="100%" stop-color="rgba(255,226,130,0)"/>
                        </linearGradient>
                      </defs>
                      <rect x="14" y="108" width="182" height="12" rx="4" fill="#7D5037" stroke="#263B50" stroke-width="2.4"/>
                      <rect x="24" y="120" width="14" height="7" rx="2" fill="#5A3724"/>
                      <rect x="172" y="120" width="14" height="7" rx="2" fill="#5A3724"/>
                      <rect x="18" y="20" width="174" height="88" rx="8" fill="url(#cabGlassGrad)" stroke="#9B6B4F" stroke-width="3.2"/>
                      <polygon points="24,24 186,24 176,104 34,104" fill="url(#cabGlowGrad)"/>
                      <rect x="34" y="23" width="142" height="4" rx="2" fill="#FFE57F"/>
                      <path d="M10 22 Q105 8 200 22 L194 28 L16 28 Z" fill="#8C5B40" stroke="#263B50" stroke-width="2.4" stroke-linejoin="round"/>
                      <line x1="22" y1="67" x2="188" y2="67" stroke="rgba(255,255,255,0.75)" stroke-width="2.5"/>
                      <polygon points="30,28 54,28 36,104 22,104" fill="rgba(255,255,255,0.34)"/>
                      <polygon points="62,28 72,28 54,104 44,104" fill="rgba(255,255,255,0.2)"/>
                      <path d="M196 14 L198 9 L200 14 L205 16 L200 18 L198 23 L196 18 L191 16 Z" fill="#FFD54F"/>
                      <circle cx="14" cy="16" r="2.6" fill="#FFE082"/>
                    </svg>
                    <div class="ts-real-cabinet-items">
                      ${items.map(sq => `<span class="ts-cab-mini-sq ${sq.rarity === 'secret' ? 'is-sec' : ''}">${sq.svg}</span>`).join('')}
                      ${items.length === 0 ? `<span class="ts-cab-empty-hint">✨ Trưng Squishy</span>` : ''}
                    </div>
                  </button>
                `;
              })() : ''}
              ${petBubbleText ? `<div class="ts-floating-bubble">${esc(petBubbleText)}</div>` : ''}
              ${dustInfo.dustLevel > 0 && !activeOverlay ? `
                <button type="button" class="ts-dust-clean-btn" id="ts-clean-dust-btn">
                  🧹 Quét bụi dọn tiệm (${dustInfo.daysAway} ngày chưa ghé)
                </button>
              ` : ''}
            </div>
          `}

          <!-- Floating Top Game HUD -->
          <div class="ts-hud-top">
            <div class="ts-hud-cluster">
              <button type="button" class="ts-hud-pill ts-hud-shopinfo" data-ts-open="level" title="Xem điều kiện nâng cấp Tiệm">
                <span class="ts-hud-lv-badge">Lv.${h.levelObj.level}</span>
                <span class="ts-hud-shopmeta">
                  <strong>${esc(shop.name)}</strong>
                  <small>${esc(h.character.name)} · Tối đa ${h.maxGuests} khách · ×${h.tier.mult} Xu${h.tier.tip > 0 ? ` · Boa +${h.tier.tip}` : ''}</small>
                </span>
                ${canUpgrade ? '<span class="ts-notify-dot" title="Đủ điều kiện nâng cấp Tiệm!"></span>' : ''}
              </button>
              ${isTutorPreview ? `<span class="ts-hud-pill ts-preview-tag">👁️ Chế độ xem thử Gia sư</span>` : ''}
            </div>

            <div class="ts-hud-cluster">
              ${pendingGifts.length ? `
                <button type="button" class="ts-hud-pill ts-hud-gift-btn" data-ts-open="gifts">
                  🎁 Quà Gia sư (${pendingGifts.length})
                </button>
              ` : ''}
              <div class="ts-hud-pill ts-hud-coins" title="Số Xu Mực hiện có">
                <span>🪙</span>
                <strong id="ts-coin-display">${shop.coins}</strong>
                <small>Xu</small>
              </div>
              <button type="button" class="ts-hud-icon-btn" id="ts-sound-toggle" title="Bật/tắt tiếng khách">
                ${shop.soundOn ? '🔊' : '🔇'}
              </button>
              <a href="${isTutorPreview ? '#tutor/students' : '#home'}" class="ts-hud-pill ts-hud-exit" id="ts-exit-game-btn">
                ← Về trang học
              </a>
            </div>
          </div>

          <!-- Subtle Ambient Tip Pill (bottom-left above dock, only when no overlay) -->
          ${!activeOverlay ? `
            <div class="ts-stage-hint">
              🌸 Hoa mai: <strong>${h.passedCount}/${h.totalLessons} bài đạt ≥70%</strong> · 👤 Bấm <strong>${esc(h.character.name)}</strong> để nghe chào · 🖼️ Bấm chữ <strong>“${esc(shop.wallChar)}”</strong>${h.pet ? ` · 🐾 Bấm <strong>${esc(h.pet.name)}</strong>` : ''}
            </div>
          ` : ''}

          ${!isLiveShift ? `
            <!-- Floating Bottom Game Dock -->
            <nav class="ts-game-dock" aria-label="Thanh điều khiển Góc Tiệm Nhỏ">
              <button type="button" class="ts-dock-btn ${activeOverlay === 'store' ? 'active' : ''}" data-ts-open="store">
                <span class="ts-dock-ico">🛍️</span>
                <span>Cửa hàng</span>
              </button>
              <a href="#blindbox" class="ts-dock-btn" style="text-decoration:none;">
                <span class="ts-dock-ico">🎁</span>
                <span>Túi Mù</span>
              </a>
              <button type="button" class="ts-dock-btn ${activeOverlay === 'customize' ? 'active' : ''}" data-ts-open="customize">
                <span class="ts-dock-ico">✨</span>
                <span>Nhân vật &amp; Quán</span>
              </button>

              <button type="button" class="ts-dock-play ${activeOverlay === 'shift' ? 'active' : ''}" data-ts-open="shift">
                <span class="ts-dock-play-glow"></span>
                <span class="ts-dock-play-ico">🏮</span>
                <span class="ts-dock-play-txt">
                  <strong>MỞ CA ĐÓN KHÁCH</strong>
                  <small>${h.maxGuests} khách · Random độ khó</small>
                </span>
              </button>

              <button type="button" class="ts-dock-btn ${activeOverlay === 'seals' ? 'active' : ''}" data-ts-open="seals">
                <span class="ts-dock-ico">📜</span>
                <span>Ấn triện (${h.passedCount}/${h.totalLessons})</span>
              </button>
              <button type="button" class="ts-dock-btn ${activeOverlay === 'level' ? 'active' : ''}" data-ts-open="level">
                <span class="ts-dock-ico">🏆</span>
                <span>Cấp tiệm</span>
                ${canUpgrade ? '<span class="ts-notify-dot"></span>' : ''}
              </button>
            </nav>
          ` : ''}

          ${isLiveShift ? `
            <!-- Tầng dưới: Bàn pha chế & Phiếu đơn hàng (2 tầng liền mạch) -->
            <div class="ts-shift-counter-desk">
              <div id="ts-overlay-title" style="display:none;"></div>
              <div class="ts-desk-inner" id="ts-overlay-body"></div>
            </div>
          ` : (activeOverlay ? `
            <!-- In-Game Floating Overlay Window -->
            <div class="ts-overlay-backdrop" id="ts-overlay-backdrop">
              <div class="ts-overlay-window ${activeOverlay === 'shift' ? 'ts-overlay-shift' : ''}" role="dialog" aria-modal="true">
                <div class="ts-overlay-head">
                  <div id="ts-overlay-title" class="ts-overlay-title"></div>
                  <div class="flex items-center gap-sm">
                    <span class="ts-overlay-coin">🪙 <strong>${shop.coins}</strong></span>
                    <button type="button" class="ts-overlay-close" id="ts-overlay-close" aria-label="Đóng bảng">&times;</button>
                  </div>
                </div>
                <div class="ts-overlay-body" id="ts-overlay-body"></div>
              </div>
            </div>
          ` : '')}
        </div>
      `;

      // Bind stage interactions (Wall scroll, Shopkeeper voice greeting, Pet voice, Dust cleaning!)
      const wallNode = container.querySelector('[data-ts-wall-speak]');
      if (wallNode) {
        wallNode.addEventListener('click', () => {
          window.TCN.audio.speak(shop.wallChar, { voiceRole: h.character.voice || '' });
          window.TCN.toast(`Chữ treo tường: ${shop.wallChar} (${reg.getCharInfo(shop.wallChar).py})`);
        });
      }
      const charNode = container.querySelector('[data-ts-char-click]');
      if (charNode) {
        charNode.addEventListener('click', () => {
          const quotes = cfg.cuteQuotes || [];
          const pick = quotes.length
            ? quotes[Math.floor(Math.random() * quotes.length)]
            : { zh: h.character.greetZh || '你好！欢迎来到小字馆！', vn: h.character.greetVn || 'Chào mừng đến Góc Tiệm Nhỏ!' };
          const customName = (shop.customAvatar && shop.customAvatar.displayName) ? shop.customAvatar.displayName : h.character.name;
          petBubbleText = `${customName}: “${pick.zh}” (${pick.vn})`;
          if (shop.soundOn) window.TCN.audio.speak(pick.zh, { voiceRole: h.character.voice || '' });
          const animG = charNode.querySelector('.ts-char-anim');
          if (animG) {
            animG.classList.remove('is-happy');
            void animG.offsetWidth;
            animG.classList.add('is-happy');
          }
          const bubbleEl = container.querySelector('.ts-pet-bubble');
          if (bubbleEl) bubbleEl.innerHTML = `${esc(petBubbleText)}`;
          else render();
        });
      }
      const petNode = container.querySelector('[data-ts-pet-click]');
      if (petNode && h.pet) {
        petNode.addEventListener('click', () => {
          const pQuotes = cfg.petQuotes || [];
          const pick = Math.random() < 0.7 && pQuotes.length
            ? pQuotes[Math.floor(Math.random() * pQuotes.length)]
            : { zh: h.pet.sayZh, vn: h.pet.sayVn };
          petBubbleText = `💖 ${h.pet.name}: “${pick.zh}” (${pick.vn})`;
          if (shop.soundOn) window.TCN.audio.speak(pick.zh, { voiceRole: 'cute' });
          const roamG = petNode.querySelector('.ts-pet-roam');
          if (roamG) {
            roamG.classList.remove('is-happy');
            void roamG.offsetWidth;
            roamG.classList.add('is-happy');
          }
          const bubbleEl = container.querySelector('.ts-pet-bubble');
          if (bubbleEl) bubbleEl.innerHTML = `${esc(petBubbleText)}`;
          else render();
        });
      }
      const handleCleanDust = () => {
        const bonus = window.TCN.store.cleanShopDust ? window.TCN.store.cleanShopDust() : 0;
        petBubbleText = `✨ Quán sạch bóng rồi! ${bonus > 0 ? `(+${bonus} 🪙 Xu chăm chỉ)` : ''}`;
        if (shop.soundOn) window.TCN.audio.speak('太干净了！欢迎回来！', { voiceRole: h.character.voice || '' });
        window.TCN.toast(bonus > 0 ? `✨ Đã quét sạch bụi tiệm! Tặng +${bonus} 🪙 Xu chăm chỉ!` : '✨ Đã lau dọn tiệm sạch bóng trở lại!');
        render();
      };
      const cleanBtn = container.querySelector('#ts-clean-dust-btn');
      if (cleanBtn) cleanBtn.addEventListener('click', handleCleanDust);
      const dustLayer = container.querySelector('[data-ts-clean-dust]');
      if (dustLayer) dustLayer.addEventListener('click', handleCleanDust);

      container.querySelector('#ts-sound-toggle').addEventListener('click', () => {
        window.TCN.store.updateShop(s => { s.soundOn = !s.soundOn; });
        const nowOn = window.TCN.store.getShop().soundOn;
        if (window.TCN.bgm) {
          if (nowOn) window.TCN.bgm.start();
          else window.TCN.bgm.stop();
        }
        if (nowOn && window.TCN.sfx) window.TCN.sfx.play('pop');
        render();
      });

      container.querySelectorAll('[data-ts-squishy]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ts-squishy');
          const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
          const sq = (bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(id) : null;
          if (!sq) return;
          if (window.TCN.sfx) window.TCN.sfx.play('squish');
          btn.classList.remove('is-squishing');
          void btn.offsetWidth;
          btn.classList.add('is-squishing');
          if (window.TCN.toast) window.TCN.toast(`${sq.name} (${sq.zh}): "${sq.quote}"`);
        });
      });

      container.querySelectorAll('[data-ts-open]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-ts-open');
          if (shop.soundOn && window.TCN.bgm) window.TCN.bgm.start();
          if (target === 'shift') {
            if (window.TCN.sfx) window.TCN.sfx.play('bell');
            if (!shift || shift.finished) {
              const diffs = ['easy', 'medium', 'hard'];
              const rolled = diffs[Math.floor(Math.random() * diffs.length)];
              shift = {
                difficulty: rolled,
                orders: generateShiftOrders(getScopeLessonIds(), rolled, h.maxGuests),
                idx: 0, earnedTotal: 0, servedCount: 0, correctCount: 0, combo: 0,
                orderStartAt: Date.now(), answered: false, lastResult: null,
                finished: false, earlyEnded: false, hintCount: 0,
                scrambleChosen: [], scrambleBank: []
              };
              prepareOrderState();
            }
            activeOverlay = 'shift';
          } else {
            if (window.TCN.sfx) window.TCN.sfx.play('pop');
            activeOverlay = (activeOverlay === target) ? null : target;
          }
          render();
        });
      });

      // Bind overlay close
      const closeBtn = container.querySelector('#ts-overlay-close');
      const backdrop = container.querySelector('#ts-overlay-backdrop');
      if (closeBtn) closeBtn.addEventListener('click', () => { activeOverlay = null; render(); });
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop && !(activeOverlay === 'shift' && shift && !shift.finished)) {
            activeOverlay = null;
            render();
          }
        });
      }

      if (activeOverlay) {
        const titleEl = container.querySelector('#ts-overlay-title');
        const bodyEl = container.querySelector('#ts-overlay-body');
        if (activeOverlay === 'shift') renderShiftOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'store') renderStoreOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'customize') renderCustomizeOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'seals') renderSealsOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'level') renderLevelOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'gifts') renderGiftsOverlay(titleEl, bodyEl, shop, h);
        else if (activeOverlay === 'cabinet') renderCabinetOverlay(titleEl, bodyEl, shop);
      }
    }

    function renderCabinetOverlay(titleEl, bodyEl, shop) {
      titleEl.innerHTML = '✨ <strong>Tủ Kính Trưng Bày Squishy</strong>';
      const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
      const displayed = Array.isArray(shop.displaySquishies) ? shop.displaySquishies : [];
      bodyEl.innerHTML = `
        <div style="text-align:center;">
          <p class="small-muted" style="margin:0 0 0.85rem;">
            Tủ kính trưng bày tối đa <strong>5 bé Squishy (${displayed.length}/5)</strong>. Bấm vào từng bé để bóp nẩy nẩy và nghe âm thanh vui tai!
          </p>
          <div class="ts-cab-modal-grid">
            ${Array.from({ length: 5 }).map((_, i) => {
              const sqId = displayed[i];
              const sq = (sqId && bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(sqId) : null;
              if (!sq) {
                return `
                  <a href="#blindbox" class="ts-cab-modal-slot empty">
                    <span class="ts-cab-plus">+</span>
                    <small>Ô trống ${i + 1}</small>
                  </a>
                `;
              }
              return `
                <button type="button" class="ts-cab-modal-slot filled ${sq.rarity === 'secret' ? 'is-secret-crystal' : ''}" data-ts-squishy="${sq.id}">
                  <div class="ts-cab-modal-svg" style="background:${sq.bg};">${sq.svg}</div>
                  <strong>${esc(sq.name)}</strong>
                  <small class="zh">${esc(sq.zh)}</small>
                </button>
              `;
            }).join('')}
          </div>
          <div class="mt-md">
            <a href="#blindbox" class="btn btn-primary">🎁 Vào Góc Túi Mù để mở thêm &amp; đổi mẫu trưng →</a>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-ts-squishy]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ts-squishy');
          const sq = (bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(id) : null;
          if (!sq) return;
          if (window.TCN.sfx) window.TCN.sfx.play('squish');
          btn.classList.remove('is-squishing');
          void btn.offsetWidth;
          btn.classList.add('is-squishing');
          if (window.TCN.toast) window.TCN.toast(`${sq.name} (${sq.zh}): "${sq.quote}"`);
        });
      });
    }

    /* ============================================================
       OVERLAY 1: MỞ CA ĐÓN KHÁCH (3 SEPARATE ORDERS · RANDOM DIFFICULTY)
       ============================================================ */
    function renderShiftOverlay(titleEl, bodyEl, shop, h) {
      titleEl.innerHTML = `🏮 <strong>Mở ca đón khách</strong> <span class="small-muted">(${esc(h.character.name)} · Tối đa ${h.maxGuests} khách)</span>`;

      if (!shift) {
        bodyEl.innerHTML = `
          <div class="ts-shift-lobby">
            <div class="ts-shift-hero">
              <div class="ts-shift-hero-art">${art.renderCharacterCardSvg(h.character)}</div>
              <div>
                <span class="tag tag-curriculum">${esc(h.tier.badge)} · ×${h.tier.mult} Xu · ${h.tier.tip > 0 ? `⚡ Boa +${h.tier.tip} 🪙` : 'Chưa mở tiền boa'}</span>
                <h3 class="serif" style="margin:0.35rem 0 0.3rem;">Sẵn sàng mở cửa đón ${h.maxGuests} vị khách!</h3>
                <p class="small-muted" style="margin:0 0 0.7rem;">
                  Độ khó <strong>🌱 Dễ / 🔥 Vừa / 👑 Khó</strong> sẽ <strong>tự quay ngẫu nhiên (Random)</strong> mỗi ca. Mỗi vị khách đặt 1 trong 3 loại đơn riêng: <em>Chọn chữ · Chạm tay viết thư pháp từng nét · Bài khóa &amp; Ngữ pháp</em>.
                </p>
                <div class="flex flex-wrap gap-sm items-center">
                  <select class="select" id="ts-scope-select" style="font-size:0.84rem;">
                    <option value="all" ${scopeMode === 'all' ? 'selected' : ''}>Toàn bộ giáo trình (${reg.allLessons.length} bài)</option>
                    ${shop.passedLessons.length ? `<option value="passed" ${scopeMode === 'passed' ? 'selected' : ''}>Chỉ bài đã vượt kiểm tra (${shop.passedLessons.length} bài)</option>` : ''}
                    <option value="1-5" ${scopeMode === '1-5' ? 'selected' : ''}>Chặng 1: Bài 1–5</option>
                    <option value="6-10" ${scopeMode === '6-10' ? 'selected' : ''}>Chặng 2: Bài 6–10</option>
                    <option value="11-15" ${scopeMode === '11-15' ? 'selected' : ''}>Chặng 3: Bài 11–15</option>
                  </select>
                  <button type="button" class="btn btn-primary" id="ts-start-shift-btn">🎲 Quay độ khó &amp; Mở ca ngay!</button>
                </div>
              </div>
            </div>

            <div class="grid-3 mt-md">
              <div class="card card-sand" style="padding:0.75rem;">
                <strong>🏮 Đơn 1: Chọn chữ</strong>
                <p class="small-muted" style="margin:0.25rem 0 0;font-size:0.8rem;">Dễ +10 · Vừa +18 · Khó chỉ nghe loa 6 đáp án +28 🪙.</p>
              </div>
              <div class="card card-sand" style="padding:0.75rem;">
                <strong>🖌️ Đơn 2: Viết thư pháp tay</strong>
                <p class="small-muted" style="margin:0.25rem 0 0;font-size:0.8rem;">Chạm tay viết từng nét: Có nét mờ +15 · Thoáng 2s +25 · Không nét mờ +40 🪙.</p>
              </div>
              <div class="card card-sand" style="padding:0.75rem;">
                <strong>💬 Đơn 3: Bài khóa &amp; Ngữ pháp</strong>
                <p class="small-muted" style="margin:0.25rem 0 0;font-size:0.8rem;">Đối đáp +14 · Ngữ pháp +24 · Ghép câu +36 🪙 · 🌟 VIP mỗi 5 khách (+20 🪙).</p>
              </div>
            </div>
          </div>
        `;

        bodyEl.querySelector('#ts-scope-select').addEventListener('change', (e) => { scopeMode = e.target.value; });
        bodyEl.querySelector('#ts-start-shift-btn').addEventListener('click', () => {
          if (window.TCN.sfx) window.TCN.sfx.play('bell');
          if (shop.soundOn && window.TCN.bgm) window.TCN.bgm.start();
          const diffs = ['easy', 'medium', 'hard'];
          const rolled = diffs[Math.floor(Math.random() * diffs.length)];
          shift = {
            difficulty: rolled,
            orders: generateShiftOrders(getScopeLessonIds(), rolled, h.maxGuests),
            idx: 0, earnedTotal: 0, servedCount: 0, correctCount: 0, combo: 0,
            orderStartAt: Date.now(), answered: false, lastResult: null,
            finished: false, earlyEnded: false, hintCount: 0,
            scrambleChosen: [], scrambleBank: []
          };
          prepareOrderState();
          render();
        });
        return;
      }

      const diffMeta = shift.difficulty === 'hard'
        ? { label: '👑 Mức Khó (Đại sư)', cls: 'tag-outscope', fullBonus: 60 }
        : (shift.difficulty === 'medium'
          ? { label: '🔥 Mức Vừa (Thợ chữ)', cls: 'tag-extended', fullBonus: 40 }
          : { label: '🌱 Mức Dễ (Tập sự)', cls: 'tag-foundation', fullBonus: 25 });

      if (shift.finished) {
        const acc = shift.servedCount ? Math.round((shift.correctCount / shift.servedCount) * 100) : 0;
        bodyEl.innerHTML = `
          <div class="text-center" style="padding:1rem 0;">
            <div style="font-size:2.4rem;">${shift.earlyEnded ? '🏁' : '🎉'}</div>
            <span class="tag ${diffMeta.cls}">${diffMeta.label}</span>
            <h3 class="serif" style="margin:0.45rem 0 0.25rem;font-size:1.55rem;">
              ${shift.earlyEnded ? 'Đã chốt ca sớm!' : 'Xuất sắc! Hoàn thành trọn ca đón khách!'}
            </h3>
            <p class="small-muted">Phục vụ <strong>${shift.servedCount}/${shift.orders.length} khách</strong> · Chính xác <strong>${shift.correctCount}/${shift.servedCount} (${acc}%)</strong></p>
            <div class="ts-summary-coins mt-md mb-md">
              <div>Tổng thu nhập ca này</div>
              <strong>+${shift.earnedTotal} 🪙 Xu Mực</strong>
              ${!shift.earlyEnded ? `<div class="small-muted">(Đã cộng quà hoàn thành trọn ca +${diffMeta.fullBonus} 🪙)</div>` : ''}
            </div>
            <div class="flex flex-wrap gap-sm" style="justify-content:center;">
              <button type="button" class="btn btn-primary" id="ts-new-shift-btn">🎲 Mở ca mới</button>
              <button type="button" class="btn btn-outline" id="ts-goto-store-btn">🛍️ Mua đồ &amp; thú cưng</button>
              <button type="button" class="btn btn-soft" id="ts-back-stage-btn">🏮 Ngắm tiệm</button>
            </div>
          </div>
        `;
        bodyEl.querySelector('#ts-new-shift-btn').addEventListener('click', () => { shift = null; render(); });
        bodyEl.querySelector('#ts-goto-store-btn').addEventListener('click', () => { shift = null; activeOverlay = 'store'; render(); });
        bodyEl.querySelector('#ts-back-stage-btn').addEventListener('click', () => { shift = null; activeOverlay = null; render(); });
        return;
      }

      const order = shift.orders[shift.idx];
      const typeLabel = order.type === 'calligraphy'
        ? '🖌️ Đơn 2 · Viết thư pháp tay'
        : (order.type === 'grammar' ? '💬 Đơn 3 · Bài khóa & Ngữ pháp' : '🏮 Đơn 1 · Chọn chữ nhanh');

      bodyEl.innerHTML = `
        <div class="ts-desk-grid">
          <div class="ts-desk-work-col">
            <div class="ts-guest-box mb-sm">
              <div class="ts-guest-avatar" style="background:${order.guest.color}20;border-color:${order.guest.color};">
                <span>${order.guest.icon}</span>
              </div>
              <div style="flex:1;min-width:0;">
                <div class="flex flex-wrap items-center gap-sm">
                  <strong>${esc(order.guest.name)} <span class="zh">(${esc(order.guest.zh)})</span></strong>
                  <span class="tag tag-foundation">${typeLabel}</span>
                </div>
                <div class="ts-guest-speech" id="ts-guest-speech"></div>
              </div>
            </div>

            <div id="ts-order-body"></div>

            ${shift.answered && shift.lastResult ? `
              <div class="feedback-banner ${shift.lastResult.ok ? 'ok' : 'err'} mt-sm">
                <strong>${esc(shift.lastResult.headline)}</strong>
                <div style="margin-top:0.2rem;font-size:0.86rem;">${esc(shift.lastResult.detail)}</div>
                ${shift.lastResult.coinsEarned > 0 ? `
                  <div style="margin-top:0.25rem;font-weight:700;color:var(--terracotta-hover);">
                    +${shift.lastResult.coinsEarned} 🪙 Xu Mực ${esc(shift.lastResult.breakdown)}
                  </div>
                ` : ''}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-sm mt-sm">
                ${shift.lastResult.hangChar ? `<button type="button" class="btn btn-outline btn-sm" id="ts-hang-char-btn">🖼️ Treo chữ “${esc(shift.lastResult.hangChar)}” lên tường</button>` : '<span></span>'}
                <button type="button" class="btn btn-primary" id="ts-next-guest-btn">
                  ${shift.idx < shift.orders.length - 1 ? '🔔 Đón khách tiếp theo →' : '🎉 Tổng kết ca bán hàng →'}
                </button>
              </div>
            ` : ''}
          </div>

          <aside class="ts-order-ticket" aria-label="Phiếu đơn hàng">
            <div class="ts-ticket-head">
              <strong>🧾 PHIẾU ĐƠN HÀNG</strong>
              <span class="tag ${diffMeta.cls}">${diffMeta.label}</span>
            </div>
            <div class="ts-ticket-rows">
              <div><span>Khách số</span><strong>${shift.idx + 1} / ${shift.orders.length}</strong></div>
              <div><span>Bài học</span><strong>Bài ${order.lessonId}</strong></div>
              <div><span>Thưởng gốc</span><strong>+${order.baseCoins} 🪙</strong></div>
              <div><span>Thời gian</span><strong id="ts-elapsed-label">0s</strong></div>
              <div><span>Thu nhập ca</span><strong style="color:var(--terracotta-hover);">+${shift.earnedTotal} 🪙</strong></div>
            </div>
            ${order.isVip ? `<div class="ts-ticket-vip">🌟 KHÁCH VIP (+20 🪙)</div>` : ''}
            ${shift.combo >= 2 ? `<div class="ts-ticket-combo">🔥 Combo x${shift.combo}</div>` : ''}
            <div class="small-muted" style="font-size:0.75rem;margin-top:0.35rem;">
              ${h.tier.tip > 0
                ? `⚡ Giao dưới ${order.fastLimitSec}s nhận boa +${h.tier.tip} 🪙`
                : `💡 Mở khóa nhân vật đặc biệt để nhận tiền boa!`}
            </div>
            <select class="select mt-sm" id="ts-live-scope-select" style="width:100%;font-size:0.78rem;padding:0.3rem 0.5rem;">
              <option value="all" ${scopeMode === 'all' ? 'selected' : ''}>Phạm vi: Toàn bộ (15 bài)</option>
              ${shop.passedLessons.length ? `<option value="passed" ${scopeMode === 'passed' ? 'selected' : ''}>Chỉ bài đã vượt (${shop.passedLessons.length} bài)</option>` : ''}
              <option value="1-5" ${scopeMode === '1-5' ? 'selected' : ''}>Chặng 1: Bài 1–5</option>
              <option value="6-10" ${scopeMode === '6-10' ? 'selected' : ''}>Chặng 2: Bài 6–10</option>
              <option value="11-15" ${scopeMode === '11-15' ? 'selected' : ''}>Chặng 3: Bài 11–15</option>
            </select>
            <button type="button" class="btn btn-soft btn-xs mt-sm" style="width:100%;" id="ts-end-early-btn">🏁 Chốt ca sớm</button>
          </aside>
        </div>
      `;

      const liveScope = bodyEl.querySelector('#ts-live-scope-select');
      if (liveScope) {
        liveScope.addEventListener('change', (e) => {
          scopeMode = e.target.value;
          const diffs = ['easy', 'medium', 'hard'];
          const rolled = diffs[Math.floor(Math.random() * diffs.length)];
          shift = {
            difficulty: rolled,
            orders: generateShiftOrders(getScopeLessonIds(), rolled, h.maxGuests),
            idx: 0, earnedTotal: 0, servedCount: 0, correctCount: 0, combo: 0,
            orderStartAt: Date.now(), answered: false, lastResult: null,
            finished: false, earlyEnded: false, hintCount: 0,
            scrambleChosen: [], scrambleBank: []
          };
          prepareOrderState();
          render();
        });
      }

      if (!shift.answered) {
        const elLbl = bodyEl.querySelector('#ts-elapsed-label');
        speedTimerId = setInterval(() => {
          const sec = Math.floor((Date.now() - shift.orderStartAt) / 1000);
          if (elLbl) elLbl.textContent = sec + 's';
        }, 500);
      }

      bodyEl.querySelector('#ts-end-early-btn').addEventListener('click', () => {
        shift.finished = true; shift.earlyEnded = true; render();
      });

      const hangBtn = bodyEl.querySelector('#ts-hang-char-btn');
      if (hangBtn && shift.lastResult && shift.lastResult.hangChar) {
        hangBtn.addEventListener('click', () => {
          const ch = shift.lastResult.hangChar;
          window.TCN.store.updateShop(s => { s.wallChar = ch; });
          window.TCN.toast(`Đã treo bức thư pháp “${ch}” lên giữa tường tiệm!`);
          render();
        });
      }

      const nextBtn = bodyEl.querySelector('#ts-next-guest-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (shift.idx < shift.orders.length - 1) {
            if (window.TCN.sfx) window.TCN.sfx.play('bell');
            shift.idx++; prepareOrderState(); render();
          } else {
            if (window.TCN.sfx) window.TCN.sfx.play('win');
            const bonus = diffMeta.fullBonus;
            shift.earnedTotal += bonus; shift.finished = true; shift.earlyEnded = false;
            window.TCN.store.awardShopCoins(bonus, 'Hoàn thành trọn ca đón khách');
            render();
          }
        });
      }

      renderOrderBody(bodyEl.querySelector('#ts-guest-speech'), bodyEl.querySelector('#ts-order-body'), order, shop, h);
    }

    function prepareOrderState() {
      if (!shift) return;
      const order = shift.orders[shift.idx];
      shift.orderStartAt = Date.now();
      shift.answered = false;
      shift.lastResult = null;
      shift.hintCount = 0;
      if (order && order.type === 'grammar' && order.subtype === 'scramble_hard') {
        shift.scrambleChosen = [];
        shift.scrambleBank = window.TCN.registry.shuffle(order.chunks.map((text, idx) => ({ id: idx, text })));
      }
    }

    function completeOrder({ ok, detail, hangChar = null, reducedPenalty = false, wrongVocabId = null }) {
      if (!shift || shift.answered) return;
      clearShiftTimer();
      const shop = window.TCN.store.getShop();
      const h = getHelpers(shop);
      const order = shift.orders[shift.idx];
      const elapsedSec = (Date.now() - shift.orderStartAt) / 1000;

      shift.answered = true;
      shift.servedCount++;

      let coinsEarned = 0;
      const breakdownParts = [];

      if (ok) {
        shift.correctCount++;
        shift.combo++;
        const effectiveBase = reducedPenalty ? Math.max(12, Math.round(order.baseCoins * 0.55)) : order.baseCoins;
        const lvMult = 1 + (h.levelObj.bonusCoinPct / 100);
        const scaledBase = Math.round(effectiveBase * h.tier.mult * lvMult);
        coinsEarned += scaledBase;
        breakdownParts.push(`Đơn ×${h.tier.mult}${h.levelObj.bonusCoinPct ? ` (+${h.levelObj.bonusCoinPct}%)` : ''}: +${scaledBase}`);

        if (h.tier.tip > 0 && !reducedPenalty && elapsedSec <= order.fastLimitSec) {
          coinsEarned += h.tier.tip;
          breakdownParts.push(`⚡ Boa bán nhanh (${Math.round(elapsedSec)}s): +${h.tier.tip}`);
        }
        if (order.isVip) {
          coinsEarned += 20;
          breakdownParts.push('🌟 Khách VIP: +20');
        }
        shift.earnedTotal += coinsEarned;

        window.TCN.store.updateShop(s => {
          s.coins += coinsEarned;
          s.totalEarned += coinsEarned;
          s.ordersServed += 1;
          s.ordersCorrect += 1;
          if (order.type === 'calligraphy') {
            s.calligraphyDone += 1;
            if (order.char && !s.writtenChars.includes(order.char)) {
              s.writtenChars.unshift(order.char);
              if (s.writtenChars.length > 60) s.writtenChars.length = 60;
            }
          }
        });
        if (window.TCN.sfx) window.TCN.sfx.play('register');
        if (shop.soundOn) {
          window.TCN.audio.speak(
            order.type === 'calligraphy' ? '写得真好看！谢谢你！' : '谢谢！太好了！',
            { voiceRole: (order.guest && order.guest.voice) || '' }
          );
        }
      } else {
        shift.combo = 0;
        if (window.TCN.sfx) window.TCN.sfx.play('wrong');
        window.TCN.store.updateShop(s => { s.ordersServed += 1; });
        if (wrongVocabId) window.TCN.store.addMistake(wrongVocabId);
      }

      shift.lastResult = {
        ok,
        headline: ok
          ? (order.type === 'calligraphy' ? '💮 Đóng dấu đỏ 小字! Khách rất hài lòng với bức thư pháp!' : '✓ Giao đơn thành công! Khách khen rối rít!')
          : '✕ Chưa chính xác — ghi nhớ đáp án cho đơn sau nhé!',
        detail, coinsEarned,
        breakdown: breakdownParts.length ? `(${breakdownParts.join(' · ')})` : '',
        hangChar
      };
      render();
    }

    function renderOrderBody(speechEl, bodyEl, order, shop, h) {
      const gVoice = (order.guest && order.guest.voice) || '';
      if (order.type === 'vocab') {
        if (order.difficulty === 'easy') {
          speechEl.innerHTML = `“Chủ tiệm ơi, cho mình mua thẻ chữ nghĩa là <strong>“${esc(order.vn)}”</strong> (<span class="pinyin">${esc(order.py)}</span>) nhé!” ${window.TCN.audio.renderButton(order.speak, 'Nghe', 'btn-xs', gVoice)}`;
        } else if (order.difficulty === 'medium') {
          speechEl.innerHTML = `“Cho mình tìm thẻ chữ có nghĩa là <strong>“${esc(order.vn)}”</strong> nhé!” ${window.TCN.audio.renderButton(order.speak, 'Nghe', 'btn-xs', gVoice)}`;
        } else {
          speechEl.innerHTML = `“Nghe thật kỹ từ mình đọc rồi lấy đúng thẻ chữ nhé!” ${window.TCN.audio.renderButton(order.speak, '🔊 Nghe khách đọc', 'btn-xs', gVoice)}`;
          if (!shift.answered && shop.soundOn) setTimeout(() => window.TCN.audio.speak(order.speak, { voiceRole: gVoice }), 180);
        }
        bodyEl.innerHTML = `
          <div class="${order.opts.length > 4 ? 'grid-3' : 'grid-2'}" style="gap:0.6rem;">
            ${order.opts.map((o, i) => `
              <button type="button" class="card card-interactive ts-choice-btn ${shift.answered && i === order.ans ? 'ts-choice-ok' : ''}" data-ts-pick-opt="${i}" ${shift.answered ? 'disabled' : ''}>
                <span class="zh" style="font-size:1.5rem;font-weight:600;display:block;">${esc(o.zh)}</span>
              </button>
            `).join('')}
          </div>
        `;
        bodyEl.querySelectorAll('[data-ts-pick-opt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const picked = Number(btn.getAttribute('data-ts-pick-opt'));
            const ok = picked === order.ans;
            completeOrder({ ok, detail: order.exp, wrongVocabId: ok ? null : order.vocabId });
          });
        });
        return;
      }

      if (order.type === 'calligraphy') {
        const diffHint = order.difficulty === 'hard'
          ? 'Mức Khó: Không nét mờ — tự nhớ và chạm tay/chuột viết từng nét!'
          : (order.difficulty === 'medium'
            ? 'Mức Vừa: Nét mờ thoáng 2 giây đầu rồi tắt — viết từng nét theo trí nhớ!'
            : 'Mức Dễ: Chạm tay/chuột tô từng nét theo chữ mờ dẫn đường!');
        speechEl.innerHTML = `“Chủ tiệm viết tay giúp mình chữ <strong>${esc(order.py)}</strong> (<em>${esc(order.vn)}</em> · ${order.strokes} nét) nhé!” ${window.TCN.audio.renderButton(order.char, 'Nghe', 'btn-xs', gVoice)}`;

        if (shift.answered) {
          bodyEl.innerHTML = `<div class="ts-xuan-paper ts-xuan-done"><div class="ts-xuan-char">${esc(order.char)}</div><div class="ts-red-seal-stamp">小字</div></div>`;
          return;
        }
        bodyEl.innerHTML = `
          <div class="ts-calligraphy-wrap">
            <div class="ts-xuan-paper">
              <svg class="ts-xuan-grid" viewBox="0 0 240 240" aria-hidden="true">
                <line x1="120" y1="0" x2="120" y2="240" stroke="#D8C7B2" stroke-dasharray="5,5" stroke-width="1.2"/>
                <line x1="0" y1="120" x2="240" y2="120" stroke="#D8C7B2" stroke-dasharray="5,5" stroke-width="1.2"/>
                <line x1="0" y1="0" x2="240" y2="240" stroke="#E5D7C4" stroke-dasharray="4,5" stroke-width="1"/>
                <line x1="240" y1="0" x2="0" y2="240" stroke="#E5D7C4" stroke-dasharray="4,5" stroke-width="1"/>
              </svg>
              <div id="ts-hw-box" class="ts-hw-box"></div>
            </div>
            <div class="ts-calligraphy-side">
              <span class="tag tag-foundation mb-sm">${esc(diffHint)}</span>
              <p id="ts-hw-feedback" style="font-weight:600;margin:0.35rem 0;color:var(--navy);">Chạm tay / kéo chuột vẽ nét 1 ngay trong ô giấy xuyến chỉ!</p>
              <div class="small-muted mb-sm">Bộ thủ: <strong class="zh">${esc(order.radical)}</strong> · <strong>${order.strokes} nét</strong></div>
              <button type="button" class="btn btn-outline btn-xs" id="ts-hw-peek-btn">👁️ Xem nhanh nét (hạ thưởng)</button>
              <p class="small-muted mt-sm" style="font-size:0.75rem;">* Kéo sai 3 lần ở 1 nét sẽ tự nháy gợi ý nhẹ để không bị kẹt đơn.</p>
            </div>
          </div>
        `;
        const hwBox = bodyEl.querySelector('#ts-hw-box');
        const fbEl = bodyEl.querySelector('#ts-hw-feedback');
        const peekBtn = bodyEl.querySelector('#ts-hw-peek-btn');

        if (typeof window.HanziWriter !== 'undefined') {
          try {
            const writer = window.HanziWriter.create(hwBox, order.char, {
              width: 224, height: 224, padding: 12,
              strokeColor: '#263B50', radicalColor: '#263B50', outlineColor: '#D6C8B6',
              highlightColor: '#C98268', drawingColor: '#1E2D3E', drawingWidth: 16,
              showOutline: order.difficulty !== 'hard', showCharacter: false,
              showHintAfterMisses: 3, highlightOnComplete: true,
              onLoadCharDataError: () => mountOfflineCalligraphyFallback(hwBox, fbEl, order)
            });
            if (order.difficulty === 'medium') {
              setTimeout(() => { try { writer.hideOutline(); } catch (e) {} }, 2000);
            }
            writer.quiz({
              showHintAfterMisses: 3,
              onMistake: (sd) => {
                if (sd && sd.mistakesOnStroke >= 3) {
                  shift.hintCount++;
                  if (fbEl) fbEl.textContent = `Đã nháy gợi ý nét ${sd.strokeNum + 1} — kéo theo nét nâu đất nhé!`;
                } else if (fbEl) {
                  fbEl.textContent = `Nét chưa đúng thứ tự/hướng — thử lại nét ${sd.strokeNum + 1}!`;
                }
              },
              onCorrectStroke: (sd) => {
                if (fbEl) fbEl.textContent = sd.strokesRemaining > 0 ? `✓ Đúng nét ${sd.strokeNum + 1}! Còn ${sd.strokesRemaining} nét...` : `✓ Xuất sắc! Đang đóng dấu đỏ 小字...`;
              },
              onComplete: () => {
                completeOrder({
                  ok: true,
                  detail: `Đã hoàn thành thư pháp chữ “${order.char}” (${order.py} — ${order.vn}).${shift.hintCount >= 2 ? ' (Có dùng gợi ý nét nên hạ thưởng nhẹ.)' : ''}`,
                  hangChar: order.char, reducedPenalty: shift.hintCount >= 2
                });
              }
            });
            if (peekBtn) {
              peekBtn.addEventListener('click', () => {
                shift.hintCount += 2;
                try {
                  writer.showOutline();
                  setTimeout(() => { if (order.difficulty !== 'easy') { try { writer.hideOutline(); } catch (e) {} } }, 1800);
                } catch (e) {}
                if (fbEl) fbEl.textContent = 'Đã bật nét mờ 1.8 giây (thưởng đơn hạ nhẹ).';
              });
            }
          } catch (e) { mountOfflineCalligraphyFallback(hwBox, fbEl, order); }
        } else {
          mountOfflineCalligraphyFallback(hwBox, fbEl, order);
        }
        return;
      }

      if (order.subtype === 'dialogue_easy') {
        speechEl.innerHTML = `
          <div>“<span class="zh" style="font-size:1.12rem;font-weight:600;">${esc(order.promptZh)}</span>” ${window.TCN.audio.renderButton(order.speak, 'Nghe', 'btn-xs', gVoice)}</div>
          <div class="pinyin" style="font-size:0.82rem;">${esc(order.promptPy)}</div>
          <div class="small-muted">(${esc(order.promptVn)}) — Chọn câu đáp lại đúng theo bài khóa!</div>
        `;
        bodyEl.innerHTML = `
          <div style="display:grid;gap:0.5rem;">
            ${order.opts.map((o, i) => `
              <button type="button" class="card card-interactive text-left ts-choice-btn ${shift.answered && i === order.ans ? 'ts-choice-ok' : ''}" data-ts-pick-opt="${i}" ${shift.answered ? 'disabled' : ''}>
                <div class="zh" style="font-size:1.05rem;font-weight:600;">${esc(o.zh)}</div>
                ${o.sub ? `<div class="pinyin" style="font-size:0.8rem;">${esc(o.sub)}</div>` : ''}
              </button>
            `).join('')}
          </div>
        `;
        bodyEl.querySelectorAll('[data-ts-pick-opt]').forEach(btn => {
          btn.addEventListener('click', () => completeOrder({ ok: Number(btn.getAttribute('data-ts-pick-opt')) === order.ans, detail: order.exp }));
        });
        return;
      }

      if (order.subtype === 'exercise_medium') {
        speechEl.innerHTML = `“Chủ tiệm ơi, giúp mình chọn đáp án đúng ngữ pháp cho câu này nhé!”`;
        bodyEl.innerHTML = `
          <div class="card card-sand mb-sm" style="padding:0.85rem;"><strong>${esc(order.questionText)}</strong></div>
          <div class="grid-2" style="gap:0.55rem;">
            ${order.opts.map((o, i) => `
              <button type="button" class="card card-interactive text-left ts-choice-btn ${shift.answered && i === order.ans ? 'ts-choice-ok' : ''}" data-ts-pick-opt="${i}" ${shift.answered ? 'disabled' : ''}>
                <strong>${['A', 'B', 'C', 'D'][i] || (i + 1)}.</strong> <span class="zh">${esc(o.zh)}</span>
              </button>
            `).join('')}
          </div>
        `;
        bodyEl.querySelectorAll('[data-ts-pick-opt]').forEach(btn => {
          btn.addEventListener('click', () => completeOrder({ ok: Number(btn.getAttribute('data-ts-pick-opt')) === order.ans, detail: order.exp }));
        });
        return;
      }

      // Hard scramble
      speechEl.innerHTML = `“Ghép đúng trật tự câu tiếng Trung mang nghĩa: <strong>“${esc(order.vn)}”</strong>!” ${window.TCN.audio.renderButton(order.speak, 'Nghe câu', 'btn-xs', gVoice)}`;
      bodyEl.innerHTML = `
        <div class="answer-tray mb-sm">
          ${shift.scrambleChosen.length
            ? shift.scrambleChosen.map((c, idx) => `<button type="button" class="word-chip" data-ts-sc-rem="${idx}" ${shift.answered ? 'disabled' : ''}>${esc(c.text)}</button>`).join('')
            : '<span class="small-muted">Bấm lần lượt các mảnh chữ bên dưới…</span>'}
        </div>
        <div class="word-bank mb-sm">
          ${shift.scrambleBank.map((c, idx) => `<button type="button" class="word-chip" data-ts-sc-pick="${idx}" ${shift.answered ? 'disabled' : ''}>${esc(c.text)}</button>`).join('')}
        </div>
        ${!shift.answered ? `
          <div class="flex flex-wrap justify-between gap-sm">
            <button type="button" class="btn btn-outline btn-xs" id="ts-sc-reset">↺ Xếp lại</button>
            <button type="button" class="btn btn-primary btn-sm" id="ts-sc-submit" ${shift.scrambleBank.length > 0 ? 'disabled' : ''}>✓ Giao câu cho khách</button>
          </div>
        ` : ''}
      `;
      bodyEl.querySelectorAll('[data-ts-sc-pick]').forEach(btn => {
        btn.addEventListener('click', () => { shift.scrambleChosen.push(shift.scrambleBank.splice(Number(btn.getAttribute('data-ts-sc-pick')), 1)[0]); render(); });
      });
      bodyEl.querySelectorAll('[data-ts-sc-rem]').forEach(btn => {
        btn.addEventListener('click', () => { shift.scrambleBank.push(shift.scrambleChosen.splice(Number(btn.getAttribute('data-ts-sc-rem')), 1)[0]); render(); });
      });
      const scReset = bodyEl.querySelector('#ts-sc-reset');
      if (scReset) scReset.addEventListener('click', () => { shift.scrambleBank = reg.shuffle(order.chunks.map((text, idx) => ({ id: idx, text }))); shift.scrambleChosen = []; render(); });
      const scSubmit = bodyEl.querySelector('#ts-sc-submit');
      if (scSubmit) scSubmit.addEventListener('click', () => completeOrder({ ok: shift.scrambleChosen.map(c => c.text).join('') === order.targetStr, detail: order.exp }));
    }

    function mountOfflineCalligraphyFallback(hwBox, fbEl, order) {
      hwBox.innerHTML = `<div style="position:relative;width:224px;height:224px;">${order.difficulty !== 'hard' ? `<div class="ts-xuan-ghost">${esc(order.char)}</div>` : ''}<canvas id="ts-offline-canvas" width="224" height="224" style="position:relative;z-index:2;touch-action:none;cursor:crosshair;"></canvas></div>`;
      const canvas = hwBox.querySelector('#ts-offline-canvas');
      const ctx = canvas.getContext('2d');
      let strokesDrawn = 0, drawing = false;
      const reqStrokes = Math.max(2, Math.min(order.strokes, 6));
      if (fbEl) fbEl.textContent = `Chế độ ngoại tuyến: vẽ đủ ít nhất ${reqStrokes} nét chữ “${order.char}”!`;
      const getPos = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (224 / r.width), y: (e.clientY - r.top) * (224 / r.height) }; };
      canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); drawing = true; strokesDrawn++; const p = getPos(e); ctx.beginPath(); ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = '#263B50'; ctx.moveTo(p.x, p.y); });
      canvas.addEventListener('pointermove', (e) => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
      const done = () => { if (!drawing) return; drawing = false; if (strokesDrawn >= reqStrokes) completeOrder({ ok: true, detail: `Đã hoàn thành thư pháp chữ “${order.char}” (${order.py} — ${order.vn}).`, hangChar: order.char }); else if (fbEl) fbEl.textContent = `Đã vẽ ${strokesDrawn}/${reqStrokes} nét...`; };
      canvas.addEventListener('pointerup', done);
      canvas.addEventListener('pointercancel', done);
    }

    /* ============================================================
       OVERLAY 2: CỬA HÀNG ĐỒ TRANG TRÍ (20 HÌNH ĐỘNG) & 🐾 THÚ CƯNG (4 HÌNH ĐỘNG)
       ============================================================ */
    function renderStoreOverlay(titleEl, bodyEl, shop, h) {
      titleEl.innerHTML = `🛍️ <strong>Cửa hàng Đồ trang trí &amp; Thú cưng</strong>`;
      bodyEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
          <div class="flex gap-sm">
            <button type="button" class="btn ${storeSubFilter === 'decor' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-sfilter="decor">🪴 Đồ trang trí (20 món · 6 khu)</button>
            <button type="button" class="btn ${storeSubFilter === 'pets' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-sfilter="pets">🐾 Thú cưng giữ tiệm (4 bé)</button>
          </div>
          <span class="small-muted">Mua món nào thấy bày sống động ngay trong quán!</span>
        </div>

        ${storeSubFilter === 'pets' ? `
          <div class="grid-2" style="gap:0.85rem;">
            ${cfg.pets.map(p => {
              const owned = shop.ownedPets.includes(p.id);
              const active = shop.petId === p.id;
              return `
                <div class="card ts-illustrated-card ${active ? 'ts-item-equipped' : ''}">
                  <div class="ts-art-thumb ts-art-pet">${art.renderPetCardSvg(p.id)}</div>
                  <div style="flex:1;">
                    <div class="flex items-center justify-between gap-sm">
                      <span class="tag ${owned ? 'tag-curriculum' : 'tag-pos'}">${owned ? '✓ Đã sở hữu' : `🪙 ${p.price} Xu`}</span>
                      <span class="zh small-muted">${esc(p.zh)}</span>
                    </div>
                    <h4 class="serif" style="margin:0.35rem 0 0.15rem;">🐾 ${esc(p.name)}</h4>
                    <p class="small-muted" style="margin:0 0 0.35rem;font-size:0.8rem;">${esc(p.desc)}</p>
                    <div class="small-muted mb-sm" style="font-size:0.76rem;">“<strong class="zh">${esc(p.sayZh)}</strong>” — ${esc(p.sayVn)}</div>
                    ${owned
                      ? `<button type="button" class="btn ${active ? 'btn-soft' : 'btn-primary'} btn-xs" style="width:100%;" data-ts-equip-pet="${p.id}">${active ? '✓ Đang đồng hành (Bấm cho nghỉ)' : '🐾 Cho ra giữ tiệm'}</button>`
                      : `<button type="button" class="btn btn-primary btn-xs" style="width:100%;" data-ts-buy-pet="${p.id}" ${shop.coins < p.price ? 'disabled' : ''}>${shop.coins < p.price ? `Cần thêm ${p.price - shop.coins} 🪙` : `Mua ngay (${p.price} 🪙)`}</button>`}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div style="display:grid;gap:1rem;">
            ${cfg.decorSlots.map(slot => {
              const items = cfg.decorItems.filter(it => it.slot === slot.id);
              const equippedId = shop.equippedItems[slot.id];
              return `
                <div class="card" style="padding:0.9rem;">
                  <div class="flex items-center justify-between gap-sm mb-sm">
                    <h4 class="serif" style="margin:0;">${slot.icon} ${esc(slot.name)}</h4>
                    ${equippedId ? `<button type="button" class="btn btn-soft btn-xs" data-ts-unequip-slot="${slot.id}">Cất đồ khu này</button>` : '<span class="small-muted" style="font-size:0.78rem;">Chưa bày</span>'}
                  </div>
                  <div class="grid-${items.length === 4 ? '4' : '3'}" style="gap:0.65rem;">
                    ${items.map(it => {
                      const owned = shop.ownedItems.includes(it.id);
                      const equipped = equippedId === it.id;
                      return `
                        <div class="card card-sand ts-decor-card ${equipped ? 'ts-item-equipped' : ''} ${it.rank >= 3 ? 'ts-decor-premium' : ''}">
                          <div class="ts-art-thumb ts-art-decor">${art.renderDecorCardSvg(it.id)}</div>
                          <div class="flex items-center justify-between gap-sm mt-sm">
                            <span class="tag tag-foundation" style="font-size:0.66rem;">Bậc ${it.rank} ${'★'.repeat(it.rank)}</span>
                            <span class="small-muted" style="font-weight:700;font-size:0.78rem;">${owned ? '✓ Đã mua' : `🪙 ${it.price}`}</span>
                          </div>
                          <strong style="display:block;margin:0.25rem 0 0.15rem;font-size:0.86rem;">${esc(it.name)}</strong>
                          <p class="small-muted" style="margin:0 0 0.5rem;font-size:0.75rem;flex:1;">${esc(it.desc)}</p>
                          ${owned
                            ? `<button type="button" class="btn ${equipped ? 'btn-sage' : 'btn-outline'} btn-xs" style="width:100%;" data-ts-equip-item="${it.id}">${equipped ? '✓ Đang bày' : 'Bày lên quán'}</button>`
                            : `<button type="button" class="btn btn-primary btn-xs" style="width:100%;" data-ts-buy-item="${it.id}" ${shop.coins < it.price ? 'disabled' : ''}>${shop.coins < it.price ? `Thiếu ${it.price - shop.coins} 🪙` : `Mua (${it.price} 🪙)`}</button>`}
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;

      bodyEl.querySelectorAll('[data-ts-sfilter]').forEach(btn => {
        btn.addEventListener('click', () => { storeSubFilter = btn.getAttribute('data-ts-sfilter'); render(); });
      });
      bodyEl.querySelectorAll('[data-ts-buy-pet]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = cfg.pets.find(x => x.id === btn.getAttribute('data-ts-buy-pet'));
          if (!p || shop.coins < p.price) return;
          window.TCN.store.updateShop(s => { s.coins -= p.price; if (!s.ownedPets.includes(p.id)) s.ownedPets.push(p.id); s.petId = p.id; });
          petBubbleText = `${p.name}: “${p.sayZh}” (${p.sayVn})`;
          if (shop.soundOn) window.TCN.audio.speak(p.sayZh);
          window.TCN.toast(`🐾 Đã đón ${p.name} về quán!`);
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-equip-pet]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-ts-equip-pet');
          window.TCN.store.updateShop(s => { s.petId = s.petId === pid ? null : pid; });
          petBubbleText = '';
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-buy-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = cfg.decorItems.find(x => x.id === btn.getAttribute('data-ts-buy-item'));
          if (!it || shop.coins < it.price) return;
          window.TCN.store.updateShop(s => { s.coins -= it.price; if (!s.ownedItems.includes(it.id)) s.ownedItems.push(it.id); s.equippedItems[it.slot] = it.id; });
          window.TCN.toast(`Đã mua & bày “${it.name}” trong quán!`);
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-equip-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = cfg.decorItems.find(x => x.id === btn.getAttribute('data-ts-equip-item'));
          if (!it) return;
          window.TCN.store.updateShop(s => { s.equippedItems[it.slot] = s.equippedItems[it.slot] === it.id ? null : it.id; });
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-unequip-slot]').forEach(btn => {
        btn.addEventListener('click', () => {
          const slot = btn.getAttribute('data-ts-unequip-slot');
          window.TCN.store.updateShop(s => { s.equippedItems[slot] = null; });
          render();
        });
      });
    }

    /* ============================================================
       OVERLAY 3: 15 NHÂN VẬT PHÁT SÁNG, 7 MÀU QUÁN & TÊN BIỂN HIỆU
       ============================================================ */
    function renderCustomizeOverlay(titleEl, bodyEl, shop, h) {
      titleEl.innerHTML = `✨ <strong>Nhân vật Chủ tiệm, Màu quán &amp; Tên biển hiệu</strong>`;
      const tierOrder = [0, 1, 2, 3, 4];
      const wallCharPool = Array.from(new Set([...(shop.writtenChars || []), '好', '学', '家', '友', '乐', '安', '茶', '中', '国', '爱', '福', '文']));

      bodyEl.innerHTML = `
        <div class="flex flex-wrap gap-sm mb-md">
          <button type="button" class="btn ${customSubFilter === 'chars' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-cfilter="chars">✨ 15 Nhân vật</button>
          <button type="button" class="btn ${customSubFilter === 'avatar' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-cfilter="avatar">🎀 Tùy chỉnh ngoại hình &amp; Tên</button>
          <button type="button" class="btn ${customSubFilter === 'themes' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-cfilter="themes">🎨 7 Màu chủ đạo quán</button>
          <button type="button" class="btn ${customSubFilter === 'name' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ts-cfilter="name">🪵 Tên quán &amp; Tranh tường</button>
        </div>

        ${customSubFilter === 'chars' ? `
          <p class="small-muted mb-md" style="font-size:0.83rem;">
            Chỉ <strong>10 Nhân vật đặc biệt (Bậc 1–4)</strong> mới có <strong>hiệu ứng hào quang phát sáng</strong>, <strong>khách đông dần tới 35 người/ca</strong>, <strong>nhân Xu</strong> và mở khóa <strong>⚡ Tiền boa bán nhanh</strong>!
          </p>
          ${tierOrder.map(tKey => {
            const tInfo = cfg.tiers[tKey];
            const list = cfg.characters.filter(c => c.tier === tKey);
            return `
              <div class="mb-md">
                <div class="ts-tier-header" style="border-left:4px solid ${tInfo.color};">
                  <strong style="color:${tInfo.color};">${esc(tInfo.label)}</strong>
                  <span class="small-muted">${tInfo.guests} khách/ca · Nhân <strong>×${tInfo.mult} Xu</strong> · Boa nhanh: <strong>${tInfo.tip > 0 ? `+${tInfo.tip} 🪙` : 'Chưa mở'}</strong></span>
                </div>
                <div class="grid-${list.length >= 4 ? '3' : list.length}" style="gap:0.7rem;">
                  ${list.map(c => {
                    const owned = shop.ownedCharacters.includes(c.id);
                    const active = shop.characterId === c.id;
                    return `
                      <div class="card ts-char-card-v2 ${active ? 'ts-item-equipped' : ''} ${c.tier >= 1 ? 'ts-char-special ts-glow-tier-' + c.tier : ''}">
                        <div class="ts-char-thumb-v2">${art.renderCharacterCardSvg(c)}</div>
                        <div class="flex items-center justify-between gap-sm mt-sm">
                          <strong style="font-size:0.9rem;">${esc(c.name)}</strong>
                          <span class="zh small-muted" style="font-size:0.78rem;">${esc(c.zh)}</span>
                        </div>
                        <p class="small-muted" style="margin:0.2rem 0 0.55rem;font-size:0.76rem;flex:1;">${esc(c.desc)}</p>
                        ${owned
                          ? `<button type="button" class="btn ${active ? 'btn-sage' : 'btn-outline'} btn-xs" style="width:100%;" data-ts-use-char="${c.id}">${active ? '✓ Đang làm Chủ tiệm' : 'Chọn nhân vật'}</button>`
                          : `<button type="button" class="btn btn-primary btn-xs" style="width:100%;" data-ts-buy-char="${c.id}" ${shop.coins < c.price ? 'disabled' : ''}>${shop.coins < c.price ? `Cần thêm ${c.price - shop.coins} 🪙` : `✨ Mở khóa (${c.price} 🪙)`}</button>`}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        ` : (customSubFilter === 'avatar' ? (() => {
          const av = shop.customAvatar || { displayName: '', hairStyle: 'default', outfitColor: 'default' };
          return `
            <div class="grid-2" style="gap:0.9rem;">
              <div class="card">
                <h4 class="serif" style="margin:0 0 0.5rem;">🎀 Kiểu tóc &amp; Phụ kiện</h4>
                <div class="flex flex-wrap gap-xs mb-md">
                  ${[
                    ['default', 'Mặc định'],
                    ['twintail', 'Hai búi nơ hồng'],
                    ['long', 'Tóc dài thướt tha'],
                    ['highbun', 'Búi cao cài trâm'],
                    ['flower', 'Vòng hoa rực rỡ']
                  ].map(([k, lbl]) => `
                    <button type="button" class="btn btn-xs ${av.hairStyle === k ? 'btn-primary' : 'btn-outline'}" data-av-hair="${k}">${lbl}</button>
                  `).join('')}
                </div>
                <h4 class="serif" style="margin:0 0 0.5rem;">👘 Màu vải trang phục (giữ nguyên màu da)</h4>
                <div class="flex flex-wrap gap-xs">
                  ${[
                    ['default', 'Mặc định'],
                    ['peach', '🌸 Hoa đào'],
                    ['jade', '🌿 Ngọc bích'],
                    ['gold', '☀️ Nắng vàng'],
                    ['violet', '💜 Tử đằng'],
                    ['sky', '🌊 Xanh trời']
                  ].map(([k, lbl]) => `
                    <button type="button" class="btn btn-xs ${av.outfitColor === k ? 'btn-primary' : 'btn-outline'}" data-av-outfit="${k}">${lbl}</button>
                  `).join('')}
                </div>
              </div>
              <div class="card">
                <h4 class="serif" style="margin:0 0 0.5rem;">🏷️ Xem trước &amp; Đặt tên riêng</h4>
                <div class="flex items-center gap-md mb-sm">
                  <div style="width:92px;height:92px;background:var(--sand-light);border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    <svg viewBox="0 0 160 140" width="88" height="82">${art.renderCharacterArt(h.character, 80, 92, 'avprev', false, av)}</svg>
                  </div>
                  <p class="small-muted" style="margin:0;font-size:0.83rem;">Mọi thay đổi màu áo &amp; kiểu tóc áp dụng ngay lên chủ tiệm!</p>
                </div>
                <div class="flex gap-sm">
                  <input type="text" class="input input-grow" id="ts-av-name-input" maxlength="24" value="${esc(av.displayName || '')}" placeholder="Ví dụ: Tiểu Trà, Bé Mây...">
                  <button type="button" class="btn btn-primary btn-sm" id="ts-av-save-btn">Lưu tên</button>
                </div>
              </div>
            </div>
          `;
        })() : (customSubFilter === 'themes' ? `
          <div class="grid-3" style="gap:0.75rem;">
            ${cfg.themes.map(th => {
              const owned = shop.ownedThemes.includes(th.id);
              const active = shop.themeId === th.id;
              return `
                <div class="card card-sand ${active ? 'ts-item-equipped' : ''}" style="padding:0.85rem;">
                  <div class="ts-theme-swatch mb-sm" style="background:linear-gradient(135deg,${th.wallTop} 0%,${th.wallBot} 60%,${th.roof} 100%);border-color:${th.accent};">
                    <span class="ts-swatch-dot" style="background:${th.accent};"></span>
                    <span class="ts-swatch-dot" style="background:${th.counter};"></span>
                  </div>
                  <strong style="display:block;font-size:0.9rem;margin-bottom:0.45rem;">${esc(th.name)}</strong>
                  ${owned
                    ? `<button type="button" class="btn ${active ? 'btn-sage' : 'btn-outline'} btn-xs" style="width:100%;" data-ts-use-theme="${th.id}">${active ? '✓ Đang dùng' : 'Áp dụng màu này'}</button>`
                    : `<button type="button" class="btn btn-primary btn-xs" style="width:100%;" data-ts-buy-theme="${th.id}" ${shop.coins < th.price ? 'disabled' : ''}>${shop.coins < th.price ? `Thiếu ${th.price - shop.coins} 🪙` : `Mở khóa (${th.price} 🪙)`}</button>`}
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="grid-2" style="gap:0.9rem;">
            <div class="card">
              <h4 class="serif" style="margin:0 0 0.45rem;">🪵 Biển hiệu quán (5 tên gợi ý hoặc tự sáng tạo)</h4>
              <div class="flex flex-wrap gap-sm mb-sm">
                ${cfg.defaultNames.map(d => `<button type="button" class="btn ${shop.name === d.name ? 'btn-primary' : 'btn-soft'} btn-xs" data-ts-preset-name="${esc(d.name)}">${esc(d.name)}</button>`).join('')}
              </div>
              <div class="flex gap-sm">
                <input type="text" class="input input-grow" id="ts-custom-name-input" maxlength="28" value="${esc(shop.name)}" placeholder="Tự đặt tên quán (tối đa 28 ký tự)...">
                <button type="button" class="btn btn-primary btn-sm" id="ts-save-name-btn">Lưu tên</button>
              </div>
            </div>
            <div class="card">
              <h4 class="serif" style="margin:0 0 0.45rem;">🖼️ Tranh thư pháp treo giữa tường</h4>
              <div class="flex flex-wrap gap-sm">
                ${wallCharPool.slice(0, 18).map(ch => `<button type="button" class="btn ${shop.wallChar === ch ? 'btn-primary' : 'btn-soft'} btn-xs zh" style="font-size:1.2rem;min-width:40px;" data-ts-wall-char="${esc(ch)}">${esc(ch)}</button>`).join('')}
              </div>
            </div>
          </div>
        `))}
      `;

      bodyEl.querySelectorAll('[data-av-hair]').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-av-hair');
          window.TCN.store.updateShop(s => { s.customAvatar = Object.assign({ displayName: '', hairStyle: 'default', outfitColor: 'default' }, s.customAvatar, { hairStyle: val }); });
          render();
        });
      });
      bodyEl.querySelectorAll('[data-av-outfit]').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-av-outfit');
          window.TCN.store.updateShop(s => { s.customAvatar = Object.assign({ displayName: '', hairStyle: 'default', outfitColor: 'default' }, s.customAvatar, { outfitColor: val }); });
          render();
        });
      });
      const avSaveBtn = bodyEl.querySelector('#ts-av-save-btn');
      if (avSaveBtn) {
        avSaveBtn.addEventListener('click', () => {
          const inp = bodyEl.querySelector('#ts-av-name-input');
          const val = inp ? inp.value.trim() : '';
          window.TCN.store.updateShop(s => { s.customAvatar = Object.assign({ displayName: '', hairStyle: 'default', outfitColor: 'default' }, s.customAvatar, { displayName: val }); });
          window.TCN.toast(val ? `✨ Đã đặt tên nhân vật là “${val}”!` : '✨ Đã khôi phục tên nhân vật mặc định.');
          render();
        });
      }

      bodyEl.querySelectorAll('[data-ts-cfilter]').forEach(btn => {
        btn.addEventListener('click', () => { customSubFilter = btn.getAttribute('data-ts-cfilter'); render(); });
      });
      bodyEl.querySelectorAll('[data-ts-use-char]').forEach(btn => {
        btn.addEventListener('click', () => { window.TCN.store.updateShop(s => { s.characterId = btn.getAttribute('data-ts-use-char'); }); render(); });
      });
      bodyEl.querySelectorAll('[data-ts-buy-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = cfg.characters.find(x => x.id === btn.getAttribute('data-ts-buy-char'));
          if (!c || shop.coins < c.price) return;
          window.TCN.store.updateShop(s => { s.coins -= c.price; if (!s.ownedCharacters.includes(c.id)) s.ownedCharacters.push(c.id); s.characterId = c.id; });
          if (shop.soundOn) window.TCN.audio.speak('太棒了！欢迎新掌柜！');
          window.TCN.toast(`✨ Đã mở khóa Nhân vật đặc biệt: ${c.name}!`);
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-use-theme]').forEach(btn => {
        btn.addEventListener('click', () => { window.TCN.store.updateShop(s => { s.themeId = btn.getAttribute('data-ts-use-theme'); }); render(); });
      });
      bodyEl.querySelectorAll('[data-ts-buy-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          const th = cfg.themes.find(x => x.id === btn.getAttribute('data-ts-buy-theme'));
          if (!th || shop.coins < th.price) return;
          window.TCN.store.updateShop(s => { s.coins -= th.price; if (!s.ownedThemes.includes(th.id)) s.ownedThemes.push(th.id); s.themeId = th.id; });
          window.TCN.toast(`🎨 Đã mở khóa màu quán “${th.name}”!`);
          render();
        });
      });
      bodyEl.querySelectorAll('[data-ts-preset-name]').forEach(btn => {
        btn.addEventListener('click', () => { const nm = btn.getAttribute('data-ts-preset-name'); window.TCN.store.updateShop(s => { s.name = nm; }); window.TCN.toast(`Đã đổi tên quán thành “${nm}”!`); render(); });
      });
      const saveBtn = bodyEl.querySelector('#ts-save-name-btn');
      if (saveBtn) saveBtn.addEventListener('click', () => {
        const val = (bodyEl.querySelector('#ts-custom-name-input').value || '').trim().slice(0, 28);
        if (!val) { window.TCN.toast('Hãy nhập tên quán bạn muốn đặt!'); return; }
        window.TCN.store.updateShop(s => { s.name = val; });
        window.TCN.toast(`Đã treo biển hiệu mới: “${val}”!`);
        render();
      });
      bodyEl.querySelectorAll('[data-ts-wall-char]').forEach(btn => {
        btn.addEventListener('click', () => { window.TCN.store.updateShop(s => { s.wallChar = btn.getAttribute('data-ts-wall-char'); }); render(); });
      });
    }

    /* ============================================================
       OVERLAY 4: ẤN TRIỆN BÀI HỌC (ANTI-CHEAT >= 70% TEST)
       ============================================================ */
    function renderSealsOverlay(titleEl, bodyEl, shop, h) {
      const passedSet = new Set(shop.passedLessons || []);
      titleEl.innerHTML = `📜 <strong>Cuốn Sổ Ấn Triện Đỏ (${h.passedCount}/${h.totalLessons})</strong>`;
      bodyEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
          <p class="small-muted" style="margin:0;font-size:0.84rem;">
            Vượt qua <strong>Bài kiểm tra cuối Bài ≥ 70%</strong> để tự động đóng dấu đỏ + nhận <strong>+40 🪙 Xu Mực</strong>! *(Nút đánh dấu đọc xong = 0 Xu.)*
          </p>
          <a href="#tests" class="btn btn-primary btn-xs">Làm bài kiểm tra →</a>
        </div>
        <div class="ts-seals-grid">
          ${reg.allLessons.map(l => {
            const unlocked = passedSet.has(l.id);
            const glyph = cfg.lessonSealGlyphs[l.id] || (reg.extractHanzi(l.zh)[0] || '字');
            const best = window.TCN.store.getBestScore(`lesson_${l.id}`);
            return `
              <a href="#tests/lesson-${l.id}" class="ts-seal-card ${unlocked ? 'unlocked' : ''}">
                <div class="ts-seal-stamp ${unlocked ? 'lit' : ''}"><span>${esc(glyph)}</span></div>
                <strong>Bài ${l.id}</strong>
                <span class="small-muted" style="font-size:0.72rem;">${unlocked ? `✓ Đã đóng dấu${best ? ` (${best.percent}%)` : ''}` : (best ? `Cao nhất: ${best.percent}%` : 'Chưa mở')}</span>
              </a>
            `;
          }).join('')}
        </div>
      `;
    }

    /* ============================================================
       OVERLAY 5: CẤP ĐỘ TIỆM & NÂNG CẤP (1 -> 5)
       ============================================================ */
    function renderLevelOverlay(titleEl, bodyEl, shop, h) {
      titleEl.innerHTML = `🏆 <strong>Cấp độ Tiệm &amp; Lộ trình nâng cấp</strong>`;
      bodyEl.innerHTML = `
        ${h.levelProgress ? `
          <div class="card mb-md ts-level-card ${h.levelProgress.canUpgrade ? 'ts-can-upgrade' : ''}">
            <div class="flex flex-wrap items-center justify-between gap-sm">
              <div>
                <h4 class="serif" style="margin:0 0 0.2rem;">Mục tiêu tiếp theo: Cấp ${h.levelProgress.next.level} — ${esc(h.levelProgress.next.name)}</h4>
                <div class="small-muted" style="font-size:0.82rem;">
                  Quà lên cấp: <strong>+${h.levelProgress.next.rewardCoins} 🪙 Xu Mực</strong> · <strong>+${h.levelProgress.next.bonusGuests} khách/ca</strong>${h.levelProgress.next.bonusCoinPct ? ` · <strong>+${h.levelProgress.next.bonusCoinPct}% Xu mọi đơn</strong>` : ''}
                </div>
              </div>
              <button type="button" class="btn ${h.levelProgress.canUpgrade ? 'btn-primary ts-pulse-btn' : 'btn-soft'} btn-sm" id="ts-upgrade-btn" ${h.levelProgress.canUpgrade ? '' : 'disabled'}>
                ${h.levelProgress.canUpgrade ? `✨ Nâng cấp ngay (+${h.levelProgress.next.rewardCoins} 🪙)` : `Chưa đủ điều kiện`}
              </button>
            </div>
            <div class="ts-req-chips mt-sm">
              <span class="ts-req-chip ${h.levelProgress.cLessons ? 'done' : ''}">${h.levelProgress.cLessons ? '✓' : '○'} Vượt kiểm tra ≥70%: ${h.levelProgress.passedCount}/${h.levelProgress.reqLessons} bài</span>
              <span class="ts-req-chip ${h.levelProgress.cOrders ? 'done' : ''}">${h.levelProgress.cOrders ? '✓' : '○'} Phục vụ khách: ${shop.ordersServed}/${h.levelProgress.next.minOrders} đơn</span>
              <span class="ts-req-chip ${h.levelProgress.cOwned ? 'done' : ''}">${h.levelProgress.cOwned ? '✓' : '○'} Đồ &amp; Thú cưng: ${h.ownedDecorAndPets}/${h.levelProgress.next.minOwnedCount} món</span>
              ${h.levelProgress.next.requireSpecialChar ? `<span class="ts-req-chip ${h.levelProgress.cSpecial ? 'done' : ''}">${h.levelProgress.cSpecial ? '✓' : '○'} Có ≥1 Nhân vật đặc biệt</span>` : ''}
              ${h.levelProgress.next.requirePet ? `<span class="ts-req-chip ${h.levelProgress.cPet ? 'done' : ''}">${h.levelProgress.cPet ? '✓' : '○'} Có ≥1 Thú cưng</span>` : ''}
            </div>
          </div>
        ` : `<div class="card card-sage mb-md"><strong>👑 Đỉnh cao Đại Chưởng Quỹ (Cấp 5/5)!</strong> +25% Xu mọi đơn · tối đa 35 khách/ca!</div>`}

        <div style="display:grid;gap:0.55rem;">
          ${cfg.levels.map(lv => `
            <div class="card card-sand flex flex-wrap items-center justify-between gap-sm" style="padding:0.7rem 0.9rem;${lv.level === h.levelObj.level ? 'border:1.8px solid var(--terracotta);' : ''}">
              <div>
                <strong>Cấp ${lv.level}: ${esc(lv.name)}</strong> <span class="zh small-muted">(${esc(lv.zh)})</span>
                <div class="small-muted" style="font-size:0.78rem;">${esc(lv.badge)}${lv.bonusGuests ? ` · +${lv.bonusGuests} khách/ca` : ''}</div>
              </div>
              <span class="tag ${lv.level <= h.levelObj.level ? 'tag-curriculum' : 'tag-pos'}">
                ${lv.level <= h.levelObj.level ? '✓ Đã đạt' : `Quà +${lv.rewardCoins} 🪙`}
              </span>
            </div>
          `).join('')}
        </div>
      `;

      const upBtn = bodyEl.querySelector('#ts-upgrade-btn');
      if (upBtn && h.levelProgress && h.levelProgress.canUpgrade) {
        upBtn.addEventListener('click', () => {
          const next = h.levelProgress.next;
          window.TCN.store.updateShop(s => { s.shopLevel = next.level; s.coins += next.rewardCoins; s.totalEarned += next.rewardCoins; });
          if (shop.soundOn) window.TCN.audio.speak('太棒了！恭喜升级！');
          window.TCN.toast(`🎉 Lên Cấp ${next.level}: ${next.name}! Nhận +${next.rewardCoins} 🪙 Xu Mực!`);
          render();
        });
      }
    }

    /* ============================================================
       OVERLAY 6: HỘP QUÀ TỪ GIA SƯ
       ============================================================ */
    function renderGiftsOverlay(titleEl, bodyEl) {
      titleEl.innerHTML = `🎁 <strong>Hộp quà thưởng từ Gia sư</strong>`;
      bodyEl.innerHTML = pendingGifts.length
        ? `<div class="ts-gift-banner">${pendingGifts.map(g => `
            <div class="ts-gift-card">
              <div>
                <span class="tag tag-curriculum">🎁 QUÀ TẶNG TỪ GIA SƯ</span>
                <div style="font-weight:700;margin-top:0.3rem;">“${esc(g.message)}”</div>
                <div class="small-muted">Tặng <strong>+${g.coins} 🪙 Xu Mực</strong> vào tiệm!</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-ts-claim-gift="${esc(g.id)}">🎁 Mở quà (+${g.coins} 🪙)</button>
            </div>
          `).join('')}</div>`
        : `<div class="empty-state">Hiện không có hộp quà mới nào.</div>`;

      bodyEl.querySelectorAll('[data-ts-claim-gift]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const g = pendingGifts.find(x => x.id === btn.getAttribute('data-ts-claim-gift'));
          if (!g) return;
          if (window.TCN.store.claimTutorGift(g)) {
            if (window.TCN.auth) await window.TCN.auth.markGiftClaimed(g.id);
            if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
            pendingGifts = pendingGifts.filter(x => x.id !== g.id);
            window.TCN.toast(`🎁 Đã nhận +${g.coins} 🪙 Xu Mực từ Gia sư!`);
            if (!pendingGifts.length) activeOverlay = null;
            render();
          }
        });
      });
    }

    if (window.TCN.store.markShopVisited) window.TCN.store.markShopVisited();
    render();
    loadPendingGifts();
    return { cleanup };
  }

  // Standalone Route View: #shop (and #shop/preview for Tutor)
  window.TCN.views.shop = function renderShopRoute(mountEl, params) {
    const isTutor = Boolean(window.TCN.auth && window.TCN.auth.isTutor());
    const previewMode = isTutor || (params && params[0] === 'preview');
    mount(mountEl, { tutorPreview: previewMode });
  };

  window.TCN.tinyShop = {
    mount,
    getHelpers,
    cleanup() {
      if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    }
  };
})();
