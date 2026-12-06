/**
 * Tiệm Chữ Nhỏ — Audio & Mandarin TTS Engine
 * Supports single speech, cancellable sequential playback with active-item highlighting,
 * and vocabulary auto-play playlist with configurable pause gap.
 */
window.TCN = window.TCN || {};

(function () {
  const SPEED_LEVELS = [1.0, 0.75, 0.6];
  let speedIdx = 0;
  let zhVoice = null;
  let voicesChecked = false;
  let activeBtn = null;
  let seqToken = 0;
  let seqTimeoutId = null;

  let preferredVoiceName = (typeof localStorage !== 'undefined' && localStorage.getItem('tcn_tts_voice')) || 'auto';

  function getChineseVoices() {
    if (!('speechSynthesis' in window)) return [];
    const voices = window.speechSynthesis.getVoices() || [];
    const list = voices.filter(v => /^zh|^cmn/i.test(v.lang) && !/hk|yue|cantonese/i.test(v.lang + ' ' + v.name));
    // Sắp xếp giọng Natural / Online / Enhanced lên đầu để nghe tự nhiên nhất
    const scoreVoice = (v) => {
      if (/Natural|Online/i.test(v.name)) return 3;
      if (/Enhanced|Premium|Google|Tingting|Meijia/i.test(v.name)) return 2;
      return 1;
    };
    return list.slice().sort((a, b) => scoreVoice(b) - scoreVoice(a));
  }

  function getPreferredVoiceName() {
    return preferredVoiceName || 'auto';
  }

  function setPreferredVoiceName(name) {
    preferredVoiceName = name || 'auto';
    try { localStorage.setItem('tcn_tts_voice', preferredVoiceName); } catch (e) {}
    zhVoice = pickChineseVoice();
  }

  function pickChineseVoice(role = '') {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    voicesChecked = voices.length > 0;
    // Chỉ lấy giọng Phổ Thông (zh-CN / cmn), loại bỏ giọng Quảng Đông (zh-HK / Cantonese)
    const allZh = getChineseVoices();
    if (!allZh.length) return null;

    if (preferredVoiceName && preferredVoiceName !== 'auto') {
      const custom = allZh.find(v => v.name === preferredVoiceName);
      if (custom) return custom;
    }

    const cnVoices = allZh.filter(v => /^zh[-_]CN$/i.test(v.lang) || /普通话|Mandarin|China|Mainland/i.test(v.name));
    const pool = cnVoices.length ? cnVoices : allZh;

    // Ưu tiên giọng Natural / Online (Microsoft Xiaoxiao, Yunxi, Google 普通话) cho phát âm chuẩn & rõ nhất
    const naturalPool = pool.filter(v => /Natural|Online|Google|Xiaoxiao|Yunxi|Xiaoyi|Yunjian/i.test(v.name));
    const searchPool = naturalPool.length ? naturalPool : pool;

    if (role === 'male') {
      const maleRe = /Yunxi|Yunjian|Yunyang|Kangkang|Yushu|Zhiyu|Male|Nam|男/i;
      const mVoice = searchPool.find(v => maleRe.test(v.name)) || pool.find(v => maleRe.test(v.name));
      if (mVoice) return mVoice;
    } else if (role === 'female' || role === 'cute') {
      const femaleRe = /Xiaoxiao|Xiaoyi|Huihui|Yaoyao|Tingting|Meijia|Lili|Female|Nữ|女/i;
      const fVoice = searchPool.find(v => femaleRe.test(v.name)) || pool.find(v => femaleRe.test(v.name));
      if (fVoice) return fVoice;
    }

    return searchPool[0] || pool[0];
  }

  if ('speechSynthesis' in window) {
    zhVoice = pickChineseVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      zhVoice = pickChineseVoice();
    };
  }

  function isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  function getSpeed() {
    return SPEED_LEVELS[speedIdx];
  }

  function setSpeed(rate) {
    const idx = SPEED_LEVELS.indexOf(Number(rate));
    if (idx !== -1) speedIdx = idx;
    const cur = getSpeed();
    const el = document.querySelector('#global-tts-speed .speed-badge');
    if (el) el.textContent = cur.toFixed(cur === 1 ? 1 : 2).replace(/0$/, '') + 'x';
    return cur;
  }

  function cycleSpeed() {
    speedIdx = (speedIdx + 1) % SPEED_LEVELS.length;
    const rate = getSpeed();
    setSpeed(rate);
    if (window.TCN.toast) {
      window.TCN.toast(`Tốc độ đọc tiếng Trung: ${rate}x`);
    }
    return rate;
  }

  function stop() {
    seqToken++;
    if (seqTimeoutId) {
      clearTimeout(seqTimeoutId);
      seqTimeoutId = null;
    }
    if (isSupported()) {
      window.speechSynthesis.cancel();
    }
    if (activeBtn) {
      activeBtn.classList.remove('playing');
      activeBtn = null;
    }
    document.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
  }

  function cleanSpeakText(raw) {
    return String(raw || '')
      .replace(/[～~]/g, '')
      .replace(/\s*\/\s*/g, '，')
      .replace(/[()（）]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function speak(text, options = {}) {
    const clean = cleanSpeakText(text);
    if (!clean) return false;

    if (!isSupported()) {
      if (window.TCN.toast) {
        window.TCN.toast('Trình duyệt hiện tại không hỗ trợ phát âm tự động (Web Speech API).');
      }
      return false;
    }

    if (!options._internalSeq) stop();
    const role = options.voiceRole || '';
    const chosenVoice = role ? pickChineseVoice(role) : (zhVoice || (zhVoice = pickChineseVoice()));

    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'zh-CN';
    if (chosenVoice) utter.voice = chosenVoice;
    const baseRate = options.rate || getSpeed();
    // Với từ đơn 1-2 chữ, đọc chậm nhẹ 0.9x khi ở 1.0x để trình duyệt không nuốt âm đầu
    utter.rate = (clean.length <= 2 && baseRate >= 1) ? 0.9 : baseRate;
    // Giữ pitch chuẩn 1.0 để bảo toàn 4 thanh điệu tiếng Trung không bị méo tiếng
    utter.pitch = typeof options.pitch === 'number' ? options.pitch : 1.0;

    const btn = options.button || null;
    if (btn) {
      activeBtn = btn;
      btn.classList.add('playing');
    }

    utter.onend = () => {
      if (btn) btn.classList.remove('playing');
      if (activeBtn === btn) activeBtn = null;
      if (typeof options.onEnd === 'function') options.onEnd();
    };
    utter.onerror = (ev) => {
      if (btn) btn.classList.remove('playing');
      if (activeBtn === btn) activeBtn = null;
      if (ev && ev.error !== 'canceled' && ev.error !== 'interrupted' && typeof options.onError === 'function') {
        options.onError(ev);
      }
    };

    try {
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      if (window.TCN.toast) {
        window.TCN.toast('Không thể phát âm thanh trên trình duyệt này.');
      }
      return false;
    }
  }

  /**
   * Plays an array of Chinese strings (or { text, voiceRole } items) sequentially
   * with active line/card callbacks & configurable pause gap.
   */
  function speakSequence(lines, onLineIndex, onDone, opts = {}) {
    if (onLineIndex && typeof onLineIndex === 'object' && typeof onDone === 'undefined') {
      opts = onLineIndex;
      onLineIndex = null;
      onDone = null;
    }
    if (!isSupported() || !lines || !lines.length) {
      if (window.TCN.toast) window.TCN.toast('Không có dữ liệu âm thanh hoặc trình duyệt không hỗ trợ TTS.');
      return;
    }
    stop();
    const myToken = seqToken;
    const gapMs = typeof opts.gapMs === 'number' ? opts.gapMs : 420;
    const repeat = Boolean(opts.repeat);
    let idx = 0;

    const playNext = () => {
      if (myToken !== seqToken) return;
      if (idx >= lines.length) {
        if (repeat) {
          idx = 0;
        } else {
          if (typeof onLineIndex === 'function') onLineIndex(-1);
          if (typeof onDone === 'function') onDone();
          return;
        }
      }
      const curIdx = idx;
      if (typeof onLineIndex === 'function') onLineIndex(curIdx);
      const current = lines[curIdx];
      const text = typeof current === 'string' ? current : (current && current.text) || '';
      const voiceRole = (current && typeof current === 'object' && current.voiceRole) || '';
      idx++;
      const ok = speak(text, {
        _internalSeq: true,
        rate: opts.rate,
        voiceRole,
        onEnd: () => {
          if (myToken !== seqToken) return;
          seqTimeoutId = setTimeout(playNext, gapMs);
        },
        onError: () => {
          if (myToken !== seqToken) return;
          seqTimeoutId = setTimeout(playNext, gapMs);
        }
      });
      if (!ok && myToken === seqToken) {
        seqTimeoutId = setTimeout(playNext, 50);
      }
    };
    playNext();
  }

  function renderButton(text, label = 'Nghe', extraClass = '', voiceRole = '') {
    const safeText = String(text || '').replace(/"/g, '&quot;');
    if (!isSupported()) {
      return `<button type="button" class="audio-btn unavailable ${extraClass}" title="Trình duyệt chưa hỗ trợ giọng đọc TTS">🔇 Chưa có audio</button>`;
    }
    const roleAttr = voiceRole ? ` data-voice-role="${voiceRole}"` : '';
    return `<button type="button" class="audio-btn ${extraClass}" data-speak="${safeText}"${roleAttr} aria-label="Phát âm ${safeText}">🔊 <span>${label}</span></button>`;
  }

  function getStatusNote() {
    if (!isSupported()) {
      return 'Trình duyệt của bạn chưa hỗ trợ Web Speech API (TTS).';
    }
    if (!zhVoice) zhVoice = pickChineseVoice();
    if (zhVoice) {
      return `Đang dùng giọng đọc tiếng Trung chuẩn: ${zhVoice.name} (${zhVoice.lang}).`;
    }
    if (voicesChecked) {
      return 'Đang dùng chế độ đọc tiếng Trung (zh-CN). Nếu chưa nghe rõ giọng phổ thông, hãy bật gói giọng Chinese (Simplified) trên hệ điều hành.';
    }
    return 'Hỗ trợ phát âm tiếng Trung (zh-CN) qua Web Speech API của trình duyệt.';
  }

  /**
   * Tone-colored Pinyin formatter (uses subtle editorial tone classes when body.tone-colors-on is active)
   */
  const TONE_1 = /[āēīōūǖĀĒĪŌŪǕ]/;
  const TONE_2 = /[áéíóúǘÁÉÍÓÚǗ]/;
  const TONE_3 = /[ǎěǐǒǔǚǍĚǏǑǓǙ]/;
  const TONE_4 = /[àèìòùǜÀÈÌÒÙǛ]/;

  function detectSyllableTone(syllable) {
    if (TONE_1.test(syllable)) return 1;
    if (TONE_2.test(syllable)) return 2;
    if (TONE_3.test(syllable)) return 3;
    if (TONE_4.test(syllable)) return 4;
    return 5;
  }

  function formatPinyin(py) {
    const str = String(py || '');
    // Wrap Latin/Pinyin word runs cleanly while preserving punctuation & spaces
    return str.replace(/[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛüÜ]+/g, (tok) => {
      const tone = detectSyllableTone(tok);
      return `<span class="tone-${tone}">${tok}</span>`;
    });
  }

  window.TCN.audio = {
    isSupported,
    getSpeed,
    setSpeed,
    cycleSpeed,
    getChineseVoices,
    getPreferredVoiceName,
    setPreferredVoiceName,
    speak,
    stop,
    speakSequence,
    renderButton,
    getStatusNote,
    formatPinyin
  };

  /**
   * Lightweight Web Audio API Sound Effects (SFX) Engine
   * Plays instant UI, Game, Coin, Blind-Box, and Squishy sounds with zero external audio downloads.
   */
  let sfxCtx = null;
  function getSfxCtx() {
    if (sfxCtx) {
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      return sfxCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    sfxCtx = new Ctx();
    return sfxCtx;
  }

  function isSfxEnabled() {
    try {
      if (window.TCN.store && typeof window.TCN.store.getShop === 'function') {
        return window.TCN.store.getShop().soundOn !== false;
      }
    } catch (e) {}
    return true;
  }

  function setSfxEnabled(val) {
    if (window.TCN.store && typeof window.TCN.store.updateShop === 'function') {
      window.TCN.store.updateShop(s => { s.soundOn = Boolean(val); });
    }
  }

  function tone(ctx, freq, startOffset, dur, type = 'sine', gainVal = 0.14, endFreq = null) {
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(gainVal, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playSfx(name) {
    if (!isSfxEnabled()) return;
    const ctx = getSfxCtx();
    if (!ctx) return;
    try {
      switch (name) {
        case 'click':
          tone(ctx, 640, 0, 0.055, 'triangle', 0.08, 420);
          break;
        case 'tick':
          tone(ctx, 880, 0, 0.04, 'sine', 0.06, 700);
          break;
        case 'correct':
          tone(ctx, 523.25, 0, 0.11, 'triangle', 0.13);
          tone(ctx, 659.25, 0.07, 0.14, 'triangle', 0.14);
          tone(ctx, 783.99, 0.14, 0.22, 'sine', 0.15);
          break;
        case 'wrong':
          tone(ctx, 290, 0, 0.14, 'sawtooth', 0.07, 220);
          tone(ctx, 220, 0.11, 0.18, 'triangle', 0.08, 175);
          break;
        case 'coin':
          tone(ctx, 987.77, 0, 0.08, 'sine', 0.12);
          tone(ctx, 1318.5, 0.07, 0.22, 'sine', 0.14);
          break;
        case 'win':
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            tone(ctx, f, i * 0.09, 0.26, 'triangle', 0.14);
          });
          break;
        case 'openBox':
          tone(ctx, 330, 0, 0.1, 'triangle', 0.11, 440);
          tone(ctx, 440, 0.1, 0.12, 'triangle', 0.12, 660);
          tone(ctx, 660, 0.22, 0.25, 'sine', 0.15, 880);
          break;
        case 'secret':
          [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
            tone(ctx, f, i * 0.07, 0.34, 'sine', 0.15);
          });
          break;
        case 'squish':
          tone(ctx, 420, 0, 0.12, 'sine', 0.14, 680);
          tone(ctx, 680, 0.1, 0.13, 'sine', 0.12, 390);
          break;
        case 'pop':
          tone(ctx, 520, 0, 0.06, 'sine', 0.08, 760);
          break;
        case 'bell':
          tone(ctx, 1046.5, 0, 0.28, 'sine', 0.09);
          tone(ctx, 1567.98, 0.05, 0.32, 'sine', 0.07);
          break;
        case 'register':
          tone(ctx, 1174.66, 0, 0.08, 'triangle', 0.11);
          tone(ctx, 1567.98, 0.08, 0.24, 'sine', 0.12);
          break;
      }
    } catch (e) {}
  }

  window.TCN.sfx = {
    play: playSfx,
    isEnabled: isSfxEnabled,
    setEnabled: setSfxEnabled
  };

  /**
   * Gentle Pentatonic Chill BGM for Góc Tiệm Nhỏ (#shop)
   */
  let bgmTimer = null;
  let bgmStep = 0;
  const PENTATONIC_CHILL = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];

  function startBgm() {
    if (!isSfxEnabled() || bgmTimer) return;
    const playStep = () => {
      if (!isSfxEnabled()) {
        stopBgm();
        return;
      }
      const ctx = getSfxCtx();
      if (ctx && ctx.state === 'running') {
        const freq = PENTATONIC_CHILL[bgmStep % PENTATONIC_CHILL.length];
        tone(ctx, freq, 0, 0.55, 'sine', 0.025);
        if (bgmStep % 4 === 0) {
          tone(ctx, freq / 2, 0, 0.9, 'sine', 0.02);
        }
        bgmStep++;
      }
    };
    playStep();
    bgmTimer = setInterval(playStep, 820);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  window.TCN.bgm = {
    start: startBgm,
    stop: stopBgm
  };
})();
