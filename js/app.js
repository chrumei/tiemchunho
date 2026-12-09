/**
 * Tiệm Chữ Nhỏ — Application Router & Global Event Orchestrator
 */
window.TCN = window.TCN || {};

(function () {
  const ROUTES = ['home', 'basics', 'curriculum', 'explore', 'games', 'tests', 'shop', 'blindbox', 'tutor', 'tools'];

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container || !msg) return;
    while (container.children.length >= 2) {
      container.firstElementChild.remove();
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }
  window.TCN.toast = showToast;

  /* Shareable Assignment / Practice Link helper (zero backend needed) */
  window.TCN.shareLink = {
    copyHash(hashPath, successMsg) {
      const base = window.location.href.split('#')[0];
      const fullUrl = base + (hashPath.startsWith('#') ? hashPath : '#' + hashPath);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullUrl).then(() => {
          showToast(successMsg || 'Đã sao chép đường link giao bài!');
        }).catch(() => {
          window.prompt('Sao chép đường link giao bài cho học sinh:', fullUrl);
        });
      } else {
        window.prompt('Sao chép đường link giao bài cho học sinh:', fullUrl);
      }
    }
  };

  function parseHash() {
    const raw = (window.location.hash || '#home').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const parts = (pathPart || '').split('/').filter(Boolean);
    const route = ROUTES.includes(parts[0]) ? parts[0] : 'home';
    const query = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((v, k) => { query[k] = v; });
    }
    return { route, params: parts.slice(1), query };
  }

  function updateActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-route') === route);
    });
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const btn = document.getElementById('hamburger-btn');
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const btn = document.getElementById('hamburger-btn');
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function renderCurrentRoute() {
    window.TCN.audio.stop();
    if (window.TCN.speedTest) window.TCN.speedTest.cleanup();
    if (window.TCN.tinyShop) window.TCN.tinyShop.cleanup();
    closeMobileDrawer();
    const prefsPop = document.getElementById('reading-popover');
    if (prefsPop) prefsPop.hidden = true;
    const notifPop = document.getElementById('notif-popover');
    if (notifPop) notifPop.hidden = true;
    if (window.TCN.quickDrawer) window.TCN.quickDrawer.close();
    const { route, params, query } = parseHash();
    document.body.classList.toggle('tcn-game-mode', route === 'shop');
    document.body.classList.toggle('tcn-season-paused', route === 'tests');
    updateActiveNav(route);

    const mount = document.getElementById('main-content');
    const viewFn = window.TCN.views && window.TCN.views[route];
    if (mount && typeof viewFn === 'function') {
      viewFn(mount, params, query);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function initGlobalDelegation() {
    // 1. Mobile Drawer Controls
    const hamBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('drawer-close');
    const backdrop = document.getElementById('drawer-backdrop');
    if (hamBtn) hamBtn.addEventListener('click', openMobileDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
    if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);

    // 1b. Quick Utility Drawer (Tra từ & Viết thử không rời trang)
    if (window.TCN.quickDrawer) {
      window.TCN.quickDrawer.init();
      const qDictBtn = document.getElementById('quick-dict-btn');
      const qWriteBtn = document.getElementById('quick-write-btn');
      if (qDictBtn) qDictBtn.addEventListener('click', () => window.TCN.quickDrawer.open('dict'));
      if (qWriteBtn) qWriteBtn.addEventListener('click', () => window.TCN.quickDrawer.open('write'));
    }

    // 2. Global Settings Popover (SFX, TTS Speed, Hanzi scale, Tone colors)
    window.TCN.store.applyPrefsToDOM();
    if (window.TCN.store.recordDailyActivity) {
      window.TCN.store.recordDailyActivity();
    }

    function refreshStreakBadge() {
      const btn = document.getElementById('streak-header-btn');
      const cnt = document.getElementById('streak-header-count');
      if (!btn || !cnt) return;
      const auth = window.TCN.auth;
      const isTutorUser = Boolean(auth && typeof auth.isTutor === 'function' && auth.isTutor());
      if (isTutorUser) {
        btn.hidden = true;
        return;
      }
      const stats = window.TCN.store && window.TCN.store.getActivityStats
        ? window.TCN.store.getActivityStats()
        : { streakCount: 0, totalDays: 0, longestStreak: 0 };
      cnt.textContent = stats.streakCount;
      btn.title = `Chuỗi học liên tiếp: ${stats.streakCount} ngày · Tổng: ${stats.totalDays} ngày · Kỷ lục: ${stats.longestStreak} ngày`;
      btn.hidden = false;
    }
    refreshStreakBadge();
    window.TCN.refreshStreakBadge = refreshStreakBadge;
    const streakHeaderBtn = document.getElementById('streak-header-btn');
    if (streakHeaderBtn) {
      streakHeaderBtn.addEventListener('click', () => {
        const stats = window.TCN.store.getActivityStats ? window.TCN.store.getActivityStats() : { streakCount: 0, totalDays: 0, longestStreak: 0 };
        showToast(`🔥 Chuỗi học liên tiếp: ${stats.streakCount} ngày · 📅 Tổng: ${stats.totalDays} ngày đã học · 🏆 Kỷ lục: ${stats.longestStreak} ngày`);
      });
    }
    const prefsBtn = document.getElementById('reading-prefs-btn');
    const prefsPop = document.getElementById('reading-popover');
    const toneToggle = document.getElementById('tone-colors-toggle');
    const toneRow = document.getElementById('tone-toggle-row');
    const sfxToggle = document.getElementById('sfx-sound-toggle');
    const sfxRow = document.getElementById('sfx-toggle-row');

    function setToggleVisual(btn, on) {
      if (!btn) return;
      const active = Boolean(on);
      btn.classList.toggle('is-on', active);
      btn.setAttribute('aria-checked', String(active));
    }

    function syncPrefsUI() {
      const p = window.TCN.store.getPrefs();
      setToggleVisual(toneToggle, Boolean(p.toneColors));
      if (sfxToggle && window.TCN.sfx) setToggleVisual(sfxToggle, window.TCN.sfx.isEnabled());
      document.querySelectorAll('[data-hanzi-scale]').forEach(btn => {
        const active = Number(btn.getAttribute('data-hanzi-scale')) === Number(p.hanziScale);
        btn.classList.toggle('btn-secondary', active);
        btn.classList.toggle('btn-outline', !active);
      });
      const curSpd = window.TCN.audio ? window.TCN.audio.getSpeed() : 1;
      document.querySelectorAll('[data-tts-speed]').forEach(btn => {
        const active = Math.abs(Number(btn.getAttribute('data-tts-speed')) - curSpd) < 0.02;
        btn.classList.toggle('btn-secondary', active);
        btn.classList.toggle('btn-outline', !active);
      });
      document.querySelectorAll('[data-theme-mode]').forEach(btn => {
        const active = btn.getAttribute('data-theme-mode') === (p.themeMode || 'light');
        btn.classList.toggle('btn-secondary', active);
        btn.classList.toggle('btn-outline', !active);
      });
      document.querySelectorAll('[data-hanzi-font]').forEach(btn => {
        const active = btn.getAttribute('data-hanzi-font') === (p.hanziFont || 'kaiti');
        btn.classList.toggle('btn-secondary', active);
        btn.classList.toggle('btn-outline', !active);
      });
      document.querySelectorAll('[data-pastel-theme]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-pastel-theme') === (p.pastelTheme || 'default'));
      });
      const seasonSel = document.getElementById('season-effect-select');
      if (seasonSel) seasonSel.value = p.seasonEffect || 'off';
      populateVoiceSelect();
    }

    function populateVoiceSelect() {
      const sel = document.getElementById('tts-voice-select');
      if (!sel || !window.TCN.audio || !window.TCN.audio.getChineseVoices) return;
      const voices = window.TCN.audio.getChineseVoices();
      const cur = window.TCN.audio.getPreferredVoiceName ? window.TCN.audio.getPreferredVoiceName() : 'auto';
      sel.innerHTML = `<option value="auto">✨ Tự chọn giọng tự nhiên nhất</option>` +
        voices.map(v => {
          const isNatural = /Natural|Online|Enhanced|Premium|Google/i.test(v.name);
          const prefix = isNatural ? '⭐ ' : '';
          return `<option value="${v.name.replace(/"/g, '&quot;')}" ${cur === v.name ? 'selected' : ''}>${prefix}${v.name} (${v.lang})</option>`;
        }).join('');
      sel.value = cur;
    }

    const SEASON_GLYPHS = {
      sakura: ['🌸'],
      spring_sakura: ['🌸'],
      spring_plum: ['🌼', '✨'],
      spring_leaf: ['🍃', '🌱'],
      summer: ['☀️', '✨'],
      summer_sun: ['☀️', '✨'],
      summer_daisy: ['🌻'],
      summer_bubble: ['🫧'],
      autumn: ['🍁'],
      autumn_maple: ['🍁'],
      autumn_yellow: ['🍂'],
      snow: ['❄️'],
      winter_snow: ['❄️'],
      winter_xmas: ['🎄', '🔔', '❄️', '🎁'],
      winter_snowman: ['⛄', '❄️']
    };

    function renderSeasonLayer(mode) {
      let layer = document.getElementById('tcn-season-layer');
      if (!mode || mode === 'off') {
        if (layer) layer.remove();
        return;
      }
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'tcn-season-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
      }
      const glyphs = SEASON_GLYPHS[mode] || ['✨'];
      let html = '';
      for (let i = 0; i < 14; i++) {
        const g = glyphs[i % glyphs.length];
        const left = Math.round((i * 7.2 + (i % 3) * 2.1) % 98);
        const dur = (7 + (i % 5) * 1.8).toFixed(1);
        const delay = ((i * 0.65) % 6).toFixed(2);
        const size = (13 + (i % 4) * 3);
        html += `<span class="tcn-season-flake" style="left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:-${delay}s;">${g}</span>`;
      }
      layer.innerHTML = html;
    }
    renderSeasonLayer((window.TCN.store.getPrefs() || {}).seasonEffect || 'off');
    syncPrefsUI();

    function handleSfxClick(e) {
      e.stopPropagation();
      const current = window.TCN.sfx ? window.TCN.sfx.isEnabled() : true;
      const next = !current;
      if (window.TCN.sfx) {
        window.TCN.sfx.setEnabled(next);
        if (next) window.TCN.sfx.play('correct');
      }
      setToggleVisual(sfxToggle, next);
      showToast(next ? 'Đã bật âm thanh hiệu ứng' : 'Đã tắt âm thanh hiệu ứng');
    }
    if (sfxRow) sfxRow.addEventListener('click', handleSfxClick);
    else if (sfxToggle) sfxToggle.addEventListener('click', handleSfxClick);

    document.querySelectorAll('[data-tts-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.getAttribute('data-tts-speed')) || 1;
        if (window.TCN.audio && window.TCN.audio.setSpeed) {
          window.TCN.audio.setSpeed(rate);
        }
        if (window.TCN.sfx) window.TCN.sfx.play('click');
        syncPrefsUI();
        showToast(`Tốc độ đọc tiếng Trung: ${rate}x`);
      });
    });

    if (prefsBtn && prefsPop) {
      prefsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        syncPrefsUI();
        const nextHidden = !prefsPop.hidden;
        prefsPop.hidden = nextHidden;
        prefsBtn.setAttribute('aria-expanded', String(!nextHidden));
      });
      document.addEventListener('click', (e) => {
        if (!prefsPop.hidden && !prefsPop.contains(e.target) && !prefsBtn.contains(e.target)) {
          prefsPop.hidden = true;
          prefsBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    document.querySelectorAll('[data-hanzi-scale]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = Number(btn.getAttribute('data-hanzi-scale')) || 1;
        window.TCN.store.setPref('hanziScale', s);
        syncPrefsUI();
        showToast(s === 1 ? 'Cỡ chữ Hán: Vừa' : s === 1.15 ? 'Cỡ chữ Hán: Lớn' : 'Cỡ chữ Hán: Rất lớn');
      });
    });

    document.querySelectorAll('[data-theme-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-theme-mode') || 'light';
        const cur = (window.TCN.store.getPrefs() || {}).themeMode || 'light';
        window.TCN.store.setPref('themeMode', mode);
        syncPrefsUI();
        if (cur !== mode) showToast(mode === 'dark' ? '🌙 Đã bật giao diện Tối' : '☀️ Đã bật giao diện Sáng');
      });
    });

    document.querySelectorAll('[data-hanzi-font]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ft = btn.getAttribute('data-hanzi-font') || 'kaiti';
        const cur = (window.TCN.store.getPrefs() || {}).hanziFont || 'kaiti';
        window.TCN.store.setPref('hanziFont', ft);
        syncPrefsUI();
        if (cur !== ft) showToast(ft === 'kaiti' ? '🖌️ Kiểu chữ: Chữ Khải (Chuẩn nét viết)' : '🔤 Kiểu chữ: Hiện đại');
      });
    });

    document.querySelectorAll('[data-pastel-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pt = btn.getAttribute('data-pastel-theme') || 'default';
        const cur = (window.TCN.store.getPrefs() || {}).pastelTheme || 'default';
        window.TCN.store.setPref('pastelTheme', pt);
        syncPrefsUI();
        const names = { default: 'Mặc định', honey: 'Mật ong', peach: 'Đào sữa', matcha: 'Matcha', sky: 'Mây xanh', lavender: 'Oải hương' };
        if (cur !== pt) showToast(`🎨 Đã đổi màu giao diện: ${names[pt] || pt}`);
      });
    });

    const ttsTestBtn = document.getElementById('tts-test-btn');
    if (ttsTestBtn) {
      ttsTestBtn.addEventListener('click', () => {
        if (window.TCN.audio) window.TCN.audio.speak('你好，欢迎来到小字馆！');
      });
    }

    const ttsVoiceSel = document.getElementById('tts-voice-select');
    if (ttsVoiceSel) {
      ttsVoiceSel.addEventListener('change', () => {
        if (window.TCN.audio && window.TCN.audio.setPreferredVoiceName) {
          window.TCN.audio.setPreferredVoiceName(ttsVoiceSel.value);
          showToast(ttsVoiceSel.value === 'auto' ? '✨ Đã bật chế độ tự chọn giọng hay nhất' : `🗣️ Đã chọn giọng: ${ttsVoiceSel.value}`);
        }
      });
    }

    const seasonSel = document.getElementById('season-effect-select');
    if (seasonSel) {
      seasonSel.addEventListener('change', () => {
        const val = seasonSel.value || 'off';
        window.TCN.store.setPref('seasonEffect', val);
        renderSeasonLayer(val);
        const sNames = {
          off: 'Đã tắt hiệu ứng mùa',
          spring_sakura: '🌸 Mùa Xuân: Hoa đào rơi',
          spring_plum: '🌼 Mùa Xuân: Hoa mai vàng',
          spring_leaf: '🍃 Mùa Xuân: Lá non bay',
          summer_sun: '☀️ Mùa Hạ: Hoa nắng',
          summer_daisy: '🌻 Mùa Hạ: Hoa hướng dương',
          summer_bubble: '🫧 Mùa Hạ: Bong bóng nhẹ',
          autumn_maple: '🍁 Mùa Thu: Lá phong đỏ',
          autumn_yellow: '🍂 Mùa Thu: Lá vàng rơi',
          winter_snow: '❄️ Mùa Đông: Tuyết rơi',
          winter_xmas: '🎄 Mùa Đông: Giáng sinh (Thông & Chuông)',
          winter_snowman: '⛄ Mùa Đông: Tuyết & Người tuyết'
        };
        showToast(sNames[val] || 'Đã đổi hiệu ứng mùa');
      });
    }

    function handleToneClick(e) {
      e.stopPropagation();
      const cur = Boolean((window.TCN.store.getPrefs() || {}).toneColors);
      const next = !cur;
      window.TCN.store.setPref('toneColors', next);
      setToggleVisual(toneToggle, next);
      showToast(next ? 'Đã bật màu phân biệt 4 thanh điệu' : 'Đã tắt màu thanh điệu');
    }
    if (toneRow) toneRow.addEventListener('click', handleToneClick);
    else if (toneToggle) toneToggle.addEventListener('click', handleToneClick);

    // 2b. Notification Bell Popover (Periodic Assignments + Tutor/Student Alerts)
    const notifBtn = document.getElementById('notif-btn');
    const notifPop = document.getElementById('notif-popover');
    const notifBadge = document.getElementById('notif-badge');
    const notifList = document.getElementById('notif-list');
    let lastUnreadCount = null;
    let lastGradedKeys = [];
    let lastTutorSubIds = [];
    let lastAssignIds = [];
    let cachedNotifData = null;
    let notifInFlight = null;

    function getSeenSet(storageKey) {
      try {
        const raw = localStorage.getItem(storageKey);
        return new Set(raw ? JSON.parse(raw) : []);
      } catch (e) {
        return new Set();
      }
    }

    function addSeenIds(storageKey, ids) {
      if (!ids || !ids.length) return;
      try {
        const set = getSeenSet(storageKey);
        ids.forEach(id => set.add(String(id)));
        localStorage.setItem(storageKey, JSON.stringify(Array.from(set).slice(-100)));
      } catch (e) {}
    }

    function renderNotificationsUI(data, opts) {
      if (!notifBadge || !notifList || !data) return;
      let unreadCount = 0;

      if (data.isTutor) {
        const subs = data.subs || [];
        const seenTutor = getSeenSet('tcn_seen_tutor_subs');
        lastTutorSubIds = subs.map(s => String(s.submissionId || `${s.assignmentId}_${s.studentId}`));
        const unreadSubs = subs.filter(s => {
          const key = String(s.submissionId || `${s.assignmentId}_${s.studentId}`);
          return !seenTutor.has(key);
        });
        unreadCount = unreadSubs.length;

        if (unreadCount > 0) {
          notifBadge.textContent = String(unreadCount);
          notifBadge.hidden = false;
        } else {
          notifBadge.hidden = true;
        }

        if (!subs.length) {
          notifList.innerHTML = 'Chưa có học sinh nào nộp bài kiểm tra.';
        } else {
          notifList.innerHTML = subs.slice(0, 8).map(s => {
            const isPend = s.gradingStatus === 'pending_review';
            const key = String(s.submissionId || `${s.assignmentId}_${s.studentId}`);
            const isNew = !seenTutor.has(key);
            return `
              <a href="#tutor" class="notif-item ${isNew ? 'pending' : 'done'}" data-notif-tutor-key="${key}">
                <div>
                  <strong>📩 ${s.studentName} vừa nộp bài</strong>
                  <div style="font-size:0.74rem;opacity:0.85;">${s.assignmentTitle}</div>
                </div>
                <span class="tag ${isPend ? 'tag-curriculum' : 'tag-foundation'}" style="font-size:0.7rem;">
                  ${isPend ? '⏳ Cần chấm' : `✅ ${s.score}/${s.total} (${s.percent}%)`}
                </span>
              </a>
            `;
          }).join('');
        }
      } else {
        const items = data.items || [];
        const gifts = data.gifts || [];
        const seenGraded = getSeenSet('tcn_seen_graded_subs');
        const seenAssigns = getSeenSet('tcn_seen_student_assigns');
        const currentGradedKeys = [];
        const currentAssignIds = [];
        const unreadItems = items.filter(a => {
          if (!a.submission) {
            currentAssignIds.push(String(a.id));
            return !seenAssigns.has(String(a.id));
          }
          if (a.submission.grading_status === 'graded') {
            const gKey = `${a.id}_${a.submission.score}_${a.submission.percent}`;
            currentGradedKeys.push(gKey);
            return !seenGraded.has(gKey);
          }
          return false;
        });
        lastGradedKeys = currentGradedKeys;
        lastAssignIds = currentAssignIds;
        unreadCount = unreadItems.length + gifts.length;

        if (unreadCount > 0) {
          notifBadge.textContent = String(unreadCount);
          notifBadge.hidden = false;
        } else {
          notifBadge.hidden = true;
        }

        const giftHtml = gifts.map(g => `
          <a href="#shop" class="notif-item pending">
            <div>
              <strong>🎁 Gia sư tặng +${g.coins} 🪙 Xu Mực</strong>
              <div style="font-size:0.74rem;opacity:0.85;">“${String(g.message || 'Gia sư khen bạn chăm chỉ!').replace(/</g, '&lt;')}”</div>
            </div>
            <span class="tag tag-curriculum" style="font-size:0.7rem;">Mở quà →</span>
          </a>
        `).join('');

        if (!items.length && !gifts.length) {
          notifList.innerHTML = 'Hiện chưa có thông báo mới nào.';
        } else {
          const assignHtml = items.slice(0, 8).map(a => {
            const sub = a.submission;
            const done = Boolean(sub);
            const isPendingReview = done && sub.grading_status === 'pending_review';
            const gKey = done ? `${a.id}_${sub.score}_${sub.percent}` : '';
            const isNewlyGraded = done && !isPendingReview && !seenGraded.has(gKey);
            const statusBadge = !done
              ? 'Làm ngay →'
              : (isPendingReview ? '⏳ Chờ chấm' : (isNewlyGraded ? `🆕 Đã chấm ${sub.percent}%` : `✅ ${sub.percent}%`));
            return `
              <a href="#tests/assignment/${a.id}" class="notif-item ${(!done || isNewlyGraded) ? 'pending' : 'done'}" ${gKey ? `data-notif-graded-key="${gKey}"` : ''}>
                <div>
                  <strong>${isNewlyGraded ? '🎉 Gia sư đã chấm: ' : ''}${a.title}</strong>
                  <div style="font-size:0.74rem;opacity:0.8;">
                    ${a.question_count} câu · ${a.time_limit_minutes > 0 ? `${a.time_limit_minutes} phút` : 'Không giới hạn'}${a.due_date ? ` · Hạn ${String(a.due_date).replace('T', ' ')}` : ''}
                  </div>
                </div>
                <span class="tag ${(!done || isNewlyGraded) ? 'tag-curriculum' : (isPendingReview ? 'tag-extended' : 'tag-foundation')}" style="font-size:0.7rem;">
                  ${statusBadge}
                </span>
              </a>
            `;
          }).join('');
          notifList.innerHTML = giftHtml + assignHtml;
        }
      }

      if (opts && opts.fromPoll && lastUnreadCount !== null && unreadCount > lastUnreadCount) {
        if (window.TCN.sfx) window.TCN.sfx.play('win');
        if (window.TCN.toast) window.TCN.toast('🔔 Bạn có thông báo mới ở biểu tượng Chuông!');
      }
      lastUnreadCount = unreadCount;
    }

    async function refreshNotifications(options) {
      if (!notifBadge || !notifList) return;
      const opts = options || {};
      const auth = window.TCN.auth;
      if (auth && typeof auth.isConfigured === 'function' && auth.isConfigured() && !auth.isLoggedIn()) {
        return;
      }
      if (opts.localOnly && cachedNotifData) {
        renderNotificationsUI(cachedNotifData, opts);
        return;
      }
      if (notifInFlight) return notifInFlight;

      notifInFlight = (async () => {
        try {
          const isTutorUser = Boolean(auth && typeof auth.isTutor === 'function' && auth.isTutor());
          if (isTutorUser && typeof auth.fetchTutorNotifications === 'function') {
            const subs = await auth.fetchTutorNotifications();
            cachedNotifData = { isTutor: true, subs };
          } else {
            let items = [];
            if (auth && typeof auth.fetchMyAssignments === 'function') {
              items = await auth.fetchMyAssignments();
            } else if (window.TCN.store && typeof window.TCN.store.getLocalAssignments === 'function') {
              items = window.TCN.store.getLocalAssignments();
            }
            let gifts = [];
            if (auth && typeof auth.fetchPendingGifts === 'function') {
              try { gifts = await auth.fetchPendingGifts(); } catch (e) { gifts = []; }
            }
            cachedNotifData = { isTutor: false, items, gifts };
          }
          renderNotificationsUI(cachedNotifData, opts);
        } finally {
          notifInFlight = null;
        }
      })();
      return notifInFlight;
    }
    window.TCN.refreshNotifications = refreshNotifications;

    if (notifBtn && notifPop) {
      notifBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const nextHidden = !notifPop.hidden;
        notifPop.hidden = nextHidden;
        notifBtn.setAttribute('aria-expanded', String(!nextHidden));
        if (!nextHidden) {
          await refreshNotifications();
          const auth = window.TCN.auth;
          if (auth && typeof auth.isTutor === 'function' && auth.isTutor()) {
            addSeenIds('tcn_seen_tutor_subs', lastTutorSubIds);
          } else {
            addSeenIds('tcn_seen_graded_subs', lastGradedKeys);
            addSeenIds('tcn_seen_student_assigns', lastAssignIds);
          }
          renderNotificationsUI(cachedNotifData, { fromPoll: false });
        }
      });
      notifPop.addEventListener('click', (e) => {
        const link = e.target.closest('a.notif-item');
        if (link) {
          const gKey = link.getAttribute('data-notif-graded-key');
          const tKey = link.getAttribute('data-notif-tutor-key');
          if (gKey) addSeenIds('tcn_seen_graded_subs', [gKey]);
          if (tKey) addSeenIds('tcn_seen_tutor_subs', [tKey]);
          notifPop.hidden = true;
          notifBtn.setAttribute('aria-expanded', 'false');
          renderNotificationsUI(cachedNotifData, { fromPoll: false });
        }
      });
      document.addEventListener('click', (e) => {
        if (!notifPop.hidden && !notifPop.contains(e.target) && !notifBtn.contains(e.target)) {
          notifPop.hidden = true;
          notifBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    setInterval(() => {
      if (document.hidden) return;
      if (window.TCN.auth && window.TCN.auth.isLoggedIn()) {
        refreshNotifications({ fromPoll: true });
      }
    }, 180000);

    // 3. Vocab Modal, Auth Modal Close Controls & Keyboard Shortcuts
    const accountBtn = document.getElementById('account-btn');
    const authClose = document.getElementById('auth-modal-close');
    const authBackdrop = document.getElementById('auth-modal-backdrop');
    if (accountBtn && window.TCN.auth) accountBtn.addEventListener('click', () => window.TCN.auth.openAuthModal('login'));
    if (authClose && window.TCN.auth) authClose.addEventListener('click', () => window.TCN.auth.closeAuthModal());
    if (authBackdrop && window.TCN.auth) {
      authBackdrop.addEventListener('click', (e) => {
        if (e.target === authBackdrop) window.TCN.auth.closeAuthModal();
      });
    }

    const modalClose = document.getElementById('vocab-modal-close');
    const modalBackdrop = document.getElementById('vocab-modal-backdrop');
    if (modalClose) modalClose.addEventListener('click', () => window.TCN.vocabModal.close());
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) window.TCN.vocabModal.close();
      });
    }
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.TCN.quickDrawer) window.TCN.quickDrawer.open('dict');
      } else if (e.key === 'Escape') {
        window.TCN.vocabModal.close();
        if (window.TCN.auth) window.TCN.auth.closeAuthModal();
        if (window.TCN.quickDrawer) window.TCN.quickDrawer.close();
        closeMobileDrawer();
      }
    });

    // 4. Delegated click listeners for [data-speak], [data-open-vocab], [data-fav-toggle]
    document.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        const text = speakBtn.getAttribute('data-speak');
        const voiceRole = speakBtn.getAttribute('data-voice-role') || '';
        window.TCN.audio.speak(text, { button: speakBtn, voiceRole });
        return;
      }

      const vocabBtn = e.target.closest('[data-open-vocab]');
      if (vocabBtn) {
        const vid = vocabBtn.getAttribute('data-open-vocab');
        window.TCN.vocabModal.open(vid);
        return;
      }

      const favBtn = e.target.closest('[data-fav-toggle]');
      if (favBtn) {
        const vid = favBtn.getAttribute('data-fav-toggle');
        const added = window.TCN.store.toggleFavorite(vid);
        favBtn.classList.toggle('active', added);
        favBtn.textContent = added ? '★' : '☆';
        const item = window.TCN.registry.vocabById[vid];
        showToast(added ? `Đã lưu “${item ? item.zh : ''}” vào từ yêu thích.` : `Đã bỏ khỏi từ yêu thích.`);
      }
    });
  }

  window.TCN.refreshView = renderCurrentRoute;
  window.addEventListener('hashchange', renderCurrentRoute);
  window.addEventListener('DOMContentLoaded', async () => {
    initGlobalDelegation();
    if (window.TCN.auth) {
      await window.TCN.auth.init();
      window.TCN.auth.onAuthChange(() => {
        if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
        if (window.TCN.auth.isLoggedIn() || !window.TCN.auth.isConfigured()) {
          renderCurrentRoute();
        }
      });
      if (window.TCN.refreshNotifications) window.TCN.refreshNotifications();
      if (window.TCN.auth.isLoggedIn() || !window.TCN.auth.isConfigured()) {
        renderCurrentRoute();
      }
    } else {
      document.body.classList.remove('tcn-auth-locked');
      renderCurrentRoute();
    }
  });
})();
