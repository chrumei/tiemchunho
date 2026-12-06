/**
 * VOCABULARY & SENTENCE CHALLENGE — SPEED TEST (Kiểm tra từ vựng & câu tính thời gian linh hoạt viết ra giấy)
 * Powered exclusively by Tiệm Chữ Nhỏ's centralized HSK 1 (3.0) data & Modern Editorial palette.
 */
window.TCN = window.TCN || {};

(function () {
  const MODE_LABELS = {
    vi_to_zh: 'Dạng 1: Nghĩa tiếng Việt → Viết chữ Hán ra giấy',
    py_to_zh: 'Dạng 2: Pinyin / Âm thanh → Viết chữ Hán ra giấy',
    zh_to_py_vi: 'Dạng 3: Chữ Hán → Viết Pinyin & Nghĩa Việt ra giấy',
    mixed: 'Trộn ngẫu nhiên cả 3 dạng'
  };

  const ITEM_TYPE_LABELS = {
    vocab: 'Từ vựng',
    sentence: 'Câu (dài / ngắn)',
    mixed: 'Trộn Từ + Câu'
  };

  let activeTimerId = null;

  function cleanup() {
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
    if (window.TCN.audio) window.TCN.audio.stop();
  }

  /**
   * Adaptive per-word timing formula using Tiệm Chữ Nhỏ's exact HSK 1 character DB & learner history
   */
  function calculateWordTime(word, mode, tutorConfig = {}) {
    const reg = window.TCN.registry;
    const st = window.TCN.store;
    const pace = Number(tutorConfig.paceMultiplier ?? 1.0);
    const manualOffset = Number(tutorConfig.manualOffset ?? 0);

    const chars = reg.extractHanzi(word.zh);
    let totalStrokes = 0;
    let maxCharStrokes = 0;
    chars.forEach(ch => {
      const info = reg.charDB[ch];
      const s = (info && info.n) ? info.n : 8;
      totalStrokes += s;
      if (s > maxCharStrokes) maxCharStrokes = s;
    });
    const charCount = Math.max(1, chars.length);

    const breakdown = [];

    // 1. Base time by test mode
    let base = 6.0;
    if (mode === 'vi_to_zh') {
      base = 6.5;
      breakdown.push({ label: 'Nghĩa Việt → Viết Hán', delta: '+6.5s' });
    } else if (mode === 'py_to_zh') {
      base = 5.5;
      breakdown.push({ label: 'Pinyin/Audio → Viết Hán', delta: '+5.5s' });
    } else {
      base = 7.5;
      breakdown.push({ label: 'Chữ Hán → Pinyin & Nghĩa', delta: '+7.5s' });
    }

    // 2. Word length
    let charBonus = 0;
    if (charCount === 2) charBonus = 2.4;
    else if (charCount === 3) charBonus = 4.6;
    else if (charCount >= 4) charBonus = 6.8;
    if (charBonus > 0) {
      breakdown.push({ label: `Độ dài (${charCount} chữ)`, delta: `+${charBonus.toFixed(1)}s` });
    }

    // 3. Stroke complexity
    let strokeBonus = 0;
    if (mode === 'zh_to_py_vi') {
      strokeBonus = totalStrokes >= 24 ? 1.5 : totalStrokes >= 16 ? 0.8 : 0;
    } else {
      strokeBonus = Math.min(5.5, (totalStrokes / 10) * 1.4 + (maxCharStrokes >= 13 ? 1.2 : 0));
    }
    if (strokeBonus > 0.2) {
      breakdown.push({ label: `Độ phức tạp (~${totalStrokes} nét)`, delta: `+${strokeBonus.toFixed(1)}s` });
    }

    // 4. Semantic / memory difficulty
    let memBonus = 0;
    if (word.outOfSyllabus) memBonus += 1.0;
    if (word.tip) memBonus += 0.8;
    if (memBonus > 0) {
      breakdown.push({ label: 'Độ khó ghi nhớ', delta: `+${memBonus.toFixed(1)}s` });
    }

    // 5. Personal familiarity (Mistake Bank / Mastered Flashcards)
    let famDelta = 0;
    if (st.isMistake(word.id)) {
      famDelta = 2.5;
      breakdown.push({ label: 'Từ trong Sổ hay sai', delta: '+2.5s' });
    } else if (st.isMastered(word.id)) {
      famDelta = -1.5;
      breakdown.push({ label: 'Từ đã thuộc vững', delta: '-1.5s' });
    }

    const raw = (base + charBonus + strokeBonus + memBonus + famDelta) * pace + manualOffset;
    if (pace !== 1.0) breakdown.push({ label: `Nhịp độ (×${pace})`, delta: `×${pace}` });
    if (manualOffset !== 0) breakdown.push({ label: 'Điều chỉnh thủ công', delta: `${manualOffset > 0 ? '+' : ''}${manualOffset}s` });

    const seconds = Math.round(Math.max(6, Math.min(32, raw)));
    return { seconds, breakdown };
  }

  /**
   * Adaptive per-sentence timing formula using Hanzi count, total strokes & test mode
   */
  function calculateSentenceTime(sentence, mode, tutorConfig = {}) {
    const reg = window.TCN.registry;
    const pace = Number(tutorConfig.paceMultiplier ?? 1.0);
    const manualOffset = Number(tutorConfig.manualOffset ?? 0);

    const chars = reg.extractHanzi(sentence.zh);
    let totalStrokes = 0;
    chars.forEach(ch => {
      const info = reg.charDB[ch];
      totalStrokes += (info && info.n) ? info.n : 8;
    });
    const charCount = Math.max(2, chars.length);

    const breakdown = [];
    let base = 7.5;
    if (mode === 'vi_to_zh') {
      base = 7.5;
      breakdown.push({ label: 'Nghĩa Việt → Viết câu Hán', delta: '+7.5s' });
    } else if (mode === 'py_to_zh') {
      base = 6.5;
      breakdown.push({ label: 'Pinyin/Audio → Viết câu Hán', delta: '+6.5s' });
    } else {
      base = 8.5;
      breakdown.push({ label: 'Câu Hán → Pinyin & Dịch Việt', delta: '+8.5s' });
    }

    const charBonus = mode === 'zh_to_py_vi' ? charCount * 0.9 : charCount * 1.4;
    breakdown.push({ label: `Độ dài câu (${charCount} chữ)`, delta: `+${charBonus.toFixed(1)}s` });

    const strokeBonus = mode === 'zh_to_py_vi'
      ? Math.min(6, totalStrokes * 0.04)
      : Math.min(18, totalStrokes * 0.14);
    if (strokeBonus >= 0.4) {
      breakdown.push({ label: `Tổng nét (~${totalStrokes} nét)`, delta: `+${strokeBonus.toFixed(1)}s` });
    }

    const raw = (base + charBonus + strokeBonus) * pace + manualOffset;
    if (pace !== 1.0) breakdown.push({ label: `Nhịp độ (×${pace})`, delta: `×${pace}` });
    if (manualOffset !== 0) breakdown.push({ label: 'Điều chỉnh thủ công', delta: `${manualOffset > 0 ? '+' : ''}${manualOffset}s` });

    const seconds = Math.round(Math.max(10, Math.min(90, raw)));
    return { seconds, breakdown };
  }

  /**
   * Collects all unique HSK 1 sentences (curated combined sentences + textbook dialogues/examples)
   * Excludes standalone vocab words and non-sentence noun phrases.
   */
  function buildAllSentences(reg, allCleanVocab) {
    const list = [];
    const seen = new Set();
    const vocabTextSet = new Set(allCleanVocab.map(v => v.zh.replace(/\s+/g, '')));

    function addSentence(obj) {
      const zh = (obj.zh || '').trim();
      const py = (obj.py || '').trim();
      const vn = (obj.vn || '').trim();
      if (!zh || !py || !vn) return;
      if (zh.includes('～') || zh.includes('—')) return;
      if (/[A-Za-z]/.test(zh)) return;

      const pureHanzi = reg.extractHanzi(zh).join('');
      const hanziCount = pureHanzi.length;
      if (hanziCount < 3) return;
      // Exclude standalone vocabulary words / interjections (e.g. 谢谢！, 对不起！, 不客气！, 姐姐！)
      if (vocabTextSet.has(pureHanzi)) return;
      // Exclude grammar noun-phrase fragments that lack end-of-sentence punctuation
      if (obj.source === 'grammar_ex' && !/[。！？!?]$/.test(zh)) return;

      const key = zh.replace(/\s+/g, '');
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        id: obj.id || `sent_${list.length + 1}`,
        lessonId: Number(obj.lessonId) || 1,
        zh,
        py,
        vn,
        charCount: hanziCount,
        source: obj.source || 'textbook'
      });
    }

    // 1. Curated cumulative sentences (long & short)
    const curated = (window.TCN.data && window.TCN.data.speedSentences) || [];
    curated.forEach(s => addSentence(Object.assign({}, s, { source: 'curated' })));

    // 2. Textbook dialogues, vocab examples, grammar examples
    reg.allLessons.forEach(lesson => {
      (lesson.dialogues || []).forEach((dlg, di) => {
        (dlg.lines || []).forEach((line, li) => {
          addSentence({
            id: `dlg_l${lesson.id}_${di}_${li}`,
            lessonId: lesson.id,
            zh: line.zh,
            py: line.py,
            vn: line.vn,
            source: 'dialogue'
          });
        });
      });

      (lesson.vocab || []).forEach(v => {
        if (v.ex && v.ex.zh) {
          addSentence({
            id: `vex_l${lesson.id}_${v.id}`,
            lessonId: lesson.id,
            zh: v.ex.zh,
            py: v.ex.py,
            vn: v.ex.vn,
            source: 'vocab_ex'
          });
        }
      });

      (lesson.grammar || []).forEach((g, gi) => {
        (g.examples || []).forEach((ex, ei) => {
          addSentence({
            id: `gex_l${lesson.id}_${gi}_${ei}`,
            lessonId: lesson.id,
            zh: ex.zh,
            py: ex.py,
            vn: ex.vn,
            source: 'grammar_ex'
          });
        });
      });
    });

    return list;
  }

  /**
   * Mounts the Speed Test arena inside any container (used in #tests/speed and #tutor)
   * Supports URL query presets for shared assignment links!
   */
  function mount(container, preset = {}) {
    cleanup();
    const reg = window.TCN.registry;
    const allCleanVocab = reg.allVocab.filter(v => !v.zh.includes('～'));
    const allSentences = buildAllSentences(reg, allCleanVocab);

    const config = {
      scopeType: preset.scopeType || (preset.lessons ? 'multi' : 'all'),
      singleLessonId: preset.singleLessonId || 1,
      multiLessonIds: new Set(preset.lessons || [1, 2, 3]),
      itemType: ITEM_TYPE_LABELS[preset.itemType] ? preset.itemType : 'vocab',
      sentenceLength: ['all', 'short', 'long'].includes(preset.sentenceLength) ? preset.sentenceLength : 'all',
      count: preset.count || 10,
      mode: MODE_LABELS[preset.mode] ? preset.mode : 'mixed',
      paceMultiplier: preset.paceMultiplier || 1.0,
      manualOffset: preset.manualOffset || 0,
      audioOnlyInMode2: Boolean(preset.audioOnlyInMode2),
      isSharedAssignment: Boolean(preset.isSharedAssignment)
    };

    let phase = 'setup'; // 'setup' | 'running' | 'results'
    let queue = [];
    let currentIdx = 0;
    let remainingSec = 0;
    let totalSec = 0;
    let paused = false;

    function collectVocabPool() {
      if (config.scopeType === 'single') {
        return allCleanVocab.filter(w => w.lessonId === Number(config.singleLessonId));
      }
      if (config.scopeType === 'multi') {
        return allCleanVocab.filter(w => config.multiLessonIds.has(w.lessonId));
      }
      if (config.scopeType === 'mistakes') {
        const ids = new Set(window.TCN.store.getMistakeIds());
        return allCleanVocab.filter(w => ids.has(w.id));
      }
      if (config.scopeType === 'favorites') {
        const ids = new Set(window.TCN.store.getState().favorites);
        return allCleanVocab.filter(w => ids.has(w.id));
      }
      return allCleanVocab;
    }

    function getSelectedLessonSet(vocabPool) {
      if (config.scopeType === 'single') return new Set([Number(config.singleLessonId)]);
      if (config.scopeType === 'multi') return new Set(config.multiLessonIds);
      if (config.scopeType === 'mistakes' || config.scopeType === 'favorites') {
        return new Set(vocabPool.map(w => w.lessonId));
      }
      return new Set(reg.allLessons.map(l => l.id));
    }

    function collectSentencePool(vocabPool) {
      const lessonSet = getSelectedLessonSet(vocabPool);
      if (!lessonSet.size) return [];

      // When inspecting a single lesson N (in 'single' mode or 1 checked box in 'multi'),
      // allow cumulative prior Hanzi (Bài 1..N) so sentences combining old words with Bài N work properly.
      const singleTargetId = (config.scopeType === 'single' || (config.scopeType === 'multi' && lessonSet.size === 1))
        ? Array.from(lessonSet)[0]
        : null;

      const allowedHanzi = new Set();
      allCleanVocab.forEach(w => {
        if (singleTargetId ? w.lessonId <= singleTargetId : lessonSet.has(w.lessonId)) {
          reg.extractHanzi(w.zh).forEach(ch => allowedHanzi.add(ch));
        }
      });

      let filtered = allSentences.filter(s => {
        if (!lessonSet.has(s.lessonId)) return false;
        const chars = reg.extractHanzi(s.zh);
        return chars.length >= 3 && chars.every(ch => allowedHanzi.has(ch));
      });

      // If scoping by mistakes/favorites, prefer sentences containing at least one target word
      if (config.scopeType === 'mistakes' || config.scopeType === 'favorites') {
        const targetWords = vocabPool.map(w => w.zh).filter(Boolean);
        const focused = filtered.filter(s => targetWords.some(zh => s.zh.includes(zh)));
        if (focused.length) filtered = focused;
      }

      if (config.sentenceLength === 'short') {
        filtered = filtered.filter(s => s.charCount <= 7);
      } else if (config.sentenceLength === 'long') {
        filtered = filtered.filter(s => s.charCount >= 8);
      }

      return filtered;
    }

    function getShareLessonList() {
      if (config.scopeType === 'single') return [Number(config.singleLessonId)];
      if (config.scopeType === 'multi') return Array.from(config.multiLessonIds).sort((a, b) => a - b);
      return reg.allLessons.map(l => l.id);
    }

    function pickMode() {
      if (config.mode !== 'mixed') return config.mode;
      const modes = ['vi_to_zh', 'py_to_zh', 'zh_to_py_vi'];
      return modes[Math.floor(Math.random() * modes.length)];
    }

    function startTest() {
      const vocabPool = collectVocabPool();
      const sentencePool = collectSentencePool(vocabPool);

      let rawItems = [];
      if (config.itemType === 'vocab') {
        if (!vocabPool.length) {
          window.TCN.toast('Phạm vi đang chọn chưa có từ vựng nào. Hãy chọn phạm vi khác!');
          return;
        }
        rawItems = reg.shuffle(vocabPool)
          .slice(0, Math.min(config.count, vocabPool.length))
          .map(word => ({ kind: 'vocab', data: word }));
      } else if (config.itemType === 'sentence') {
        if (!sentencePool.length) {
          window.TCN.toast('Phạm vi hoặc độ dài câu đang chọn chưa có câu phù hợp. Hãy chọn thêm bài hoặc chọn "Tất cả độ dài"!');
          return;
        }
        rawItems = reg.shuffle(sentencePool)
          .slice(0, Math.min(config.count, sentencePool.length))
          .map(sentence => ({ kind: 'sentence', data: sentence }));
      } else {
        const combined = [
          ...vocabPool.map(word => ({ kind: 'vocab', data: word })),
          ...sentencePool.map(sentence => ({ kind: 'sentence', data: sentence }))
        ];
        if (!combined.length) {
          window.TCN.toast('Phạm vi đang chọn chưa có từ hoặc câu nào. Hãy chọn phạm vi khác!');
          return;
        }
        rawItems = reg.shuffle(combined).slice(0, Math.min(config.count, combined.length));
      }

      queue = rawItems.map(entry => {
        const qMode = pickMode();
        const timing = entry.kind === 'sentence'
          ? calculateSentenceTime(entry.data, qMode, config)
          : calculateWordTime(entry.data, qMode, config);
        return {
          kind: entry.kind,
          word: entry.kind === 'vocab' ? entry.data : null,
          sentence: entry.kind === 'sentence' ? entry.data : null,
          mode: qMode,
          allocatedSec: timing.seconds,
          breakdown: timing.breakdown
        };
      });

      currentIdx = 0;
      paused = false;
      phase = 'running';
      startQuestion(0);
    }

    function startQuestion(idx) {
      cleanup();
      if (idx >= queue.length) {
        finishTest();
        return;
      }
      currentIdx = idx;
      const item = queue[currentIdx];
      const zhText = item.kind === 'sentence' ? item.sentence.zh : item.word.zh;
      totalSec = item.allocatedSec;
      remainingSec = item.allocatedSec;
      renderRunning();

      if (item.mode === 'py_to_zh') {
        window.TCN.audio.speak(zhText);
      }

      activeTimerId = setInterval(() => {
        if (paused) return;
        remainingSec = Math.max(0, Number((remainingSec - 0.2).toFixed(1)));
        updateTimerDom();
        if (remainingSec <= 0) {
          cleanup();
          startQuestion(currentIdx + 1);
        }
      }, 200);
    }

    function finishTest() {
      cleanup();
      phase = 'results';
      const unitLabel = config.itemType === 'sentence' ? 'câu' : (config.itemType === 'mixed' ? 'mục' : 'từ');
      window.TCN.store.recordTestResult({
        testId: 'speed_test_paper',
        title: `Speed Test viết ra giấy (${queue.length} ${unitLabel} · HSK 1 3.0)`,
        score: queue.length,
        total: queue.length,
        mode: 'speed_paper'
      });
      renderResults();
    }

    function updateTimerDom() {
      const ring = container.querySelector('#tcn-speed-ring');
      const num = container.querySelector('#tcn-speed-sec');
      if (!ring || !num) return;
      const pct = totalSec > 0 ? Math.max(0, (remainingSec / totalSec) * 100) : 0;
      num.textContent = `${Math.ceil(remainingSec)}s`;
      if (remainingSec <= 3) {
        ring.style.background = `conic-gradient(var(--terracotta) ${pct.toFixed(1)}%, var(--terracotta-soft) 0)`;
      } else {
        ring.style.background = `conic-gradient(var(--navy) ${pct.toFixed(1)}%, var(--sand) 0)`;
      }
    }

    function renderSetup() {
      const vocabPool = collectVocabPool();
      const sentencePool = collectSentencePool(vocabPool);
      const activePoolCount = config.itemType === 'vocab'
        ? vocabPool.length
        : (config.itemType === 'sentence' ? sentencePool.length : (vocabPool.length + sentencePool.length));

      const previewMode = config.mode === 'mixed' ? 'vi_to_zh' : config.mode;
      const previewWords = vocabPool.slice(0, 4);
      const previewSentences = sentencePool.slice(0, 3);
      const mistakeCount = window.TCN.store.getMistakeIds().length;
      const favCount = window.TCN.store.getState().favorites.length;

      container.innerHTML = `
        ${config.isSharedAssignment ? `
          <div class="card card-sage mb-md">
            <strong>📩 Bài kiểm tra viết ra giấy do gia sư giao!</strong>
            <p class="small-muted" style="margin:0.2rem 0 0;">Chuẩn bị sẵn giấy và bút, sau đó bấm <strong>“Bắt đầu Speed Test ngay”</strong> bên dưới. Hết giờ mỗi câu sẽ tự chuyển sang mục kế tiếp.</p>
          </div>
        ` : ''}

        <div class="card card-sand mb-md">
          <div class="flex flex-wrap items-center justify-between gap-sm">
            <div>
              <span class="tag tag-curriculum">HSK 1 (3.0) · TIỆM CHỮ NHỎ</span>
              <h2 class="serif" style="margin:0.35rem 0 0.25rem;">⏱ Thiết lập bài viết ra giấy</h2>
              <p class="small-muted" style="margin:0;max-width:760px;">
                Học sinh chuẩn bị giấy bút để viết tay — hỗ trợ cả <strong>từ vựng lẻ</strong> và <strong>câu dài/ngắn ghép từ cũ</strong> trong đúng các bài đã tích chọn. Mỗi mục tự tính thời gian riêng theo độ dài và số nét chữ Hán.
              </p>
            </div>
            ${(!window.TCN.auth || !window.TCN.auth.isConfigured() || window.TCN.auth.isTutor())
              ? '<button type="button" class="btn btn-outline btn-sm" id="st-copy-link">📋 Copy link giao bài</button>'
              : ''}
          </div>
        </div>

        <div class="card">
          <h3 class="serif" style="margin:0 0 0.65rem;">1. Chọn phạm vi bài học HSK 1 (3.0)</h3>
          <div class="flex flex-wrap gap-sm mb-md">
            <button type="button" class="btn btn-xs ${config.scopeType === 'all' ? 'btn-secondary' : 'btn-outline'}" data-scope="all">Toàn bộ 15 bài (${allCleanVocab.length} từ)</button>
            <button type="button" class="btn btn-xs ${config.scopeType === 'single' ? 'btn-secondary' : 'btn-outline'}" data-scope="single">Một bài cụ thể</button>
            <button type="button" class="btn btn-xs ${config.scopeType === 'multi' ? 'btn-secondary' : 'btn-outline'}" data-scope="multi">Chọn nhiều bài</button>
            <button type="button" class="btn btn-xs ${config.scopeType === 'mistakes' ? 'btn-secondary' : 'btn-outline'}" data-scope="mistakes">📌 Sổ từ hay sai (${mistakeCount})</button>
            <button type="button" class="btn btn-xs ${config.scopeType === 'favorites' ? 'btn-secondary' : 'btn-outline'}" data-scope="favorites">★ Từ yêu thích (${favCount})</button>
          </div>

          <div class="card card-sand mb-md" style="padding:0.9rem 1rem;">
            ${config.scopeType === 'single' ? `
              <label><strong>Chọn bài học:</strong>
                <select class="select" id="st-single" style="margin-left:0.5rem;">
                  ${reg.allLessons.map(l => `<option value="${l.id}" ${Number(config.singleLessonId) === l.id ? 'selected' : ''}>Bài ${l.id}: ${l.zh} (${l.vn})</option>`).join('')}
                </select>
              </label>
            ` : config.scopeType === 'multi' ? `
              <div class="flex flex-wrap gap-sm">
                ${reg.allLessons.map(l => {
                  const on = config.multiLessonIds.has(l.id);
                  return `
                    <label class="btn btn-xs ${on ? 'btn-secondary' : 'btn-outline'}" style="cursor:pointer;">
                      <input type="checkbox" data-multi="${l.id}" ${on ? 'checked' : ''} style="margin-right:4px;"> Bài ${l.id}
                    </label>
                  `;
                }).join('')}
              </div>
            ` : config.scopeType === 'mistakes' ? `
              <span class="small-muted">Đang chọn các từ lưu trong <strong>Sổ từ hay sai</strong> (câu sẽ ưu tiên dùng các từ thuộc phạm vi này).</span>
            ` : config.scopeType === 'favorites' ? `
              <span class="small-muted">Đang chọn danh sách <strong>Từ vựng yêu thích</strong> của bạn.</span>
            ` : `
              <span class="small-muted">Đang chọn toàn bộ ${vocabPool.length} từ vựng chuẩn của Giáo trình New HSK 1 (3.0) từ Bài 1 đến Bài 15.</span>
            `}
            <div class="small-muted mt-sm">
              📦 Kho phù hợp phạm vi: <strong>${vocabPool.length} từ vựng</strong> · <strong>${sentencePool.length} câu</strong> (100% chỉ dùng chữ Hán thuộc các bài đang chọn)
            </div>
          </div>

          <div class="grid-2 mb-md">
            <div>
              <h4 class="serif" style="margin:0 0 0.5rem;">2. Nội dung &amp; số lượng kiểm tra</h4>
              <div class="flex flex-wrap gap-sm mb-sm">
                ${Object.entries(ITEM_TYPE_LABELS).map(([k, label]) => `
                  <button type="button" class="btn btn-xs ${config.itemType === k ? 'btn-secondary' : 'btn-outline'}" data-item-type="${k}">${label}</button>
                `).join('')}
              </div>

              ${config.itemType !== 'vocab' ? `
                <div class="flex flex-wrap items-center gap-sm mb-sm">
                  <span class="small-muted">Độ dài câu:</span>
                  <button type="button" class="btn btn-xs ${config.sentenceLength === 'all' ? 'btn-secondary' : 'btn-outline'}" data-sent-len="all">Tất cả (ngắn &amp; dài)</button>
                  <button type="button" class="btn btn-xs ${config.sentenceLength === 'short' ? 'btn-secondary' : 'btn-outline'}" data-sent-len="short">Câu ngắn (≤7 chữ)</button>
                  <button type="button" class="btn btn-xs ${config.sentenceLength === 'long' ? 'btn-secondary' : 'btn-outline'}" data-sent-len="long">Câu vừa &amp; dài (≥8 chữ)</button>
                </div>
              ` : ''}

              <div class="flex flex-wrap gap-sm">
                ${[5, 10, 15, 20, 30].map(n => `
                  <button type="button" class="btn btn-xs ${config.count === n ? 'btn-secondary' : 'btn-outline'}" data-count="${n}">${n} mục</button>
                `).join('')}
              </div>
              ${activePoolCount > 0 && activePoolCount < config.count ? `<p class="small-muted mt-sm">ℹ Phạm vi hiện có ${activePoolCount} mục, lượt kiểm tra sẽ chạy đủ ${activePoolCount} mục.</p>` : ''}
            </div>

            <div>
              <h4 class="serif" style="margin:0 0 0.5rem;">3. Hình thức viết ra giấy</h4>
              <select class="select" id="st-mode" style="width:100%;">
                ${Object.entries(MODE_LABELS).map(([k, v]) => `<option value="${k}" ${config.mode === k ? 'selected' : ''}>${v}</option>`).join('')}
              </select>
              ${(config.mode === 'py_to_zh' || config.mode === 'mixed') ? `
                <label class="flex items-center gap-sm small-muted mt-sm" style="cursor:pointer;">
                  <input type="checkbox" id="st-audio-only" ${config.audioOnlyInMode2 ? 'checked' : ''}>
                  <span>Ở Dạng 2: ẩn Pinyin, chỉ phát âm thanh (nghe viết nâng cao)</span>
                </label>
              ` : ''}
            </div>
          </div>

          <div class="card card-sage mb-md" style="padding:1rem;">
            <h4 class="serif" style="margin:0 0 0.55rem;">4. Điều chỉnh thời gian linh hoạt (Gia sư &amp; Tự học)</h4>
            <div class="flex flex-wrap items-center gap-md">
              <div class="flex flex-wrap items-center gap-sm">
                <span class="small-muted">Nhịp độ:</span>
                <button type="button" class="btn btn-xs ${config.paceMultiplier === 1.25 ? 'btn-secondary' : 'btn-outline'}" data-pace="1.25">Thư thả (×1.25)</button>
                <button type="button" class="btn btn-xs ${config.paceMultiplier === 1.0 ? 'btn-secondary' : 'btn-outline'}" data-pace="1.0">Chuẩn (×1.0)</button>
                <button type="button" class="btn btn-xs ${config.paceMultiplier === 0.8 ? 'btn-secondary' : 'btn-outline'}" data-pace="0.8">Tăng tốc (×0.8)</button>
              </div>
              <div class="flex items-center gap-sm">
                <label for="st-offset" class="small-muted">Cộng/trừ mỗi mục:</label>
                <input type="range" id="st-offset" min="-5" max="15" step="1" value="${config.manualOffset}">
                <strong>${config.manualOffset > 0 ? '+' : ''}${config.manualOffset}s</strong>
              </div>
            </div>

            ${(config.itemType !== 'sentence' && previewWords.length) ? `
              <div class="mt-sm" style="font-size:0.86rem;">
                <strong>Xem trước thời gian cho từ vựng:</strong>
                <div class="flex flex-wrap gap-sm mt-sm">
                  ${previewWords.map(pw => {
                    const t = calculateWordTime(pw, previewMode, config);
                    return `<span class="tag tag-pos" style="background:var(--ivory-light);border:1px solid var(--sage);"><span class="zh">${pw.zh}</span> → <strong>${t.seconds}s</strong></span>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${(config.itemType !== 'vocab' && previewSentences.length) ? `
              <div class="mt-sm" style="font-size:0.86rem;">
                <strong>Xem trước thời gian cho câu:</strong>
                <div class="flex flex-wrap gap-sm mt-sm">
                  ${previewSentences.map(ps => {
                    const t = calculateSentenceTime(ps, previewMode, config);
                    return `<span class="tag tag-pos" style="background:var(--ivory-light);border:1px solid var(--sage);"><span class="zh">${ps.zh}</span> → <strong>${t.seconds}s</strong></span>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="text-center">
            <button type="button" class="btn btn-primary" id="st-start-btn" style="padding:0.8rem 2rem;font-size:1.02rem;">
              🚀 Bắt đầu Speed Test viết ra giấy
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-scope]').forEach(b => b.addEventListener('click', () => { config.scopeType = b.getAttribute('data-scope'); renderSetup(); }));
      container.querySelectorAll('[data-item-type]').forEach(b => b.addEventListener('click', () => { config.itemType = b.getAttribute('data-item-type'); renderSetup(); }));
      container.querySelectorAll('[data-sent-len]').forEach(b => b.addEventListener('click', () => { config.sentenceLength = b.getAttribute('data-sent-len'); renderSetup(); }));
      container.querySelectorAll('[data-count]').forEach(b => b.addEventListener('click', () => { config.count = Number(b.getAttribute('data-count')); renderSetup(); }));
      container.querySelectorAll('[data-pace]').forEach(b => b.addEventListener('click', () => { config.paceMultiplier = Number(b.getAttribute('data-pace')); renderSetup(); }));

      const singleEl = container.querySelector('#st-single');
      if (singleEl) singleEl.addEventListener('change', e => { config.singleLessonId = Number(e.target.value); renderSetup(); });

      container.querySelectorAll('[data-multi]').forEach(cb => {
        cb.addEventListener('change', () => {
          const id = Number(cb.getAttribute('data-multi'));
          if (cb.checked) config.multiLessonIds.add(id);
          else config.multiLessonIds.delete(id);
          renderSetup();
        });
      });

      container.querySelector('#st-mode').addEventListener('change', e => { config.mode = e.target.value; renderSetup(); });
      const audioOnlyEl = container.querySelector('#st-audio-only');
      if (audioOnlyEl) audioOnlyEl.addEventListener('change', e => { config.audioOnlyInMode2 = e.target.checked; });
      container.querySelector('#st-offset').addEventListener('input', e => { config.manualOffset = Number(e.target.value); renderSetup(); });

      container.querySelector('#st-start-btn').addEventListener('click', startTest);

      const copyLinkBtn = container.querySelector('#st-copy-link');
      if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
          const lessons = getShareLessonList();
          const hash = `#tests/speed?lessons=${lessons.join(',')}&itemType=${config.itemType}&len=${config.sentenceLength}&count=${config.count}&mode=${config.mode}&pace=${config.paceMultiplier}&offset=${config.manualOffset}`;
          window.TCN.shareLink.copyHash(hash, `Đã sao chép link giao bài Speed Test (${lessons.length} bài, ${config.count} mục)!`);
        });
      }
    }

    function renderRunning() {
      const item = queue[currentIdx];
      const isSentence = item.kind === 'sentence';
      const entry = isSentence ? item.sentence : item.word;
      const pct = Math.round(((currentIdx + 1) / queue.length) * 100);

      let promptHtml = '';
      let taskHint = '';
      if (item.mode === 'vi_to_zh') {
        taskHint = isSentence
          ? 'Dạng 1: Nhìn nghĩa tiếng Việt → Viết CÂU CHỮ HÁN ra giấy'
          : 'Dạng 1: Nhìn nghĩa tiếng Việt → Viết CHỮ HÁN ra giấy';
        const subBadge = isSentence
          ? `Câu (${entry.charCount} chữ) · Bài ${entry.lessonId}`
          : `${reg.POS_FULL[entry.pos] || entry.pos} · Bài ${entry.lessonId}`;
        promptHtml = `
          <div class="speed-prompt-main" style="${isSentence ? 'font-size:1.35rem;line-height:1.45;' : ''}">${entry.vn}</div>
          <span class="tag tag-pos">${subBadge}</span>
        `;
      } else if (item.mode === 'py_to_zh') {
        taskHint = isSentence
          ? 'Dạng 2: Nghe / nhìn Pinyin → Viết CÂU CHỮ HÁN ra giấy'
          : 'Dạng 2: Nghe / nhìn Pinyin → Viết CHỮ HÁN ra giấy';
        promptHtml = config.audioOnlyInMode2
          ? `<div class="speed-prompt-main">🔊 Nghe âm thanh &amp; viết ${isSentence ? 'câu chữ Hán' : 'chữ Hán'}</div>`
          : `<div class="speed-prompt-main pinyin" style="${isSentence ? 'font-size:1.35rem;line-height:1.45;' : ''}">${window.TCN.audio.formatPinyin(entry.py)}</div>`;
        promptHtml += `<div class="mt-sm">${window.TCN.audio.renderButton(entry.zh, 'Phát lại âm thanh')}</div>`;
      } else {
        taskHint = isSentence
          ? 'Dạng 3: Nhìn câu chữ Hán → Viết PINYIN & DỊCH NGHĨA ra giấy'
          : 'Dạng 3: Nhìn chữ Hán → Viết PINYIN & NGHĨA TIẾNG VIỆT ra giấy';
        const zhFontSize = isSentence
          ? (entry.charCount >= 11 ? 'calc(1.75rem * var(--hanzi-scale, 1))' : 'calc(2.2rem * var(--hanzi-scale, 1))')
          : 'calc(3.1rem * var(--hanzi-scale, 1))';
        promptHtml = `<div class="speed-prompt-main zh hanzi-scalable" style="font-size:${zhFontSize};line-height:1.45;">${entry.zh}</div>`;
      }

      container.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
            <strong>Mục ${currentIdx + 1} / ${queue.length}</strong>
            <span class="tag tag-foundation">${taskHint}</span>
          </div>
          <div class="progress-bar-wrap mb-md"><div class="progress-bar-fill" style="width:${pct}%"></div></div>

          <div class="speed-stage">
            <div class="speed-timer-ring" id="tcn-speed-ring">
              <div class="speed-timer-inner">
                <div class="speed-timer-num" id="tcn-speed-sec">${Math.ceil(remainingSec)}s</div>
                <div class="small-muted" style="font-size:0.74rem;">/ ${item.allocatedSec}s</div>
              </div>
            </div>

            ${promptHtml}

            <div class="speed-formula-chips">
              ${item.breakdown.map(b => `<span class="tag tag-pos">${b.label}: <strong>${b.delta}</strong></span>`).join('')}
            </div>

            <div class="flex flex-wrap gap-sm mt-lg" style="justify-content:center;">
              <button type="button" class="btn btn-soft btn-sm" id="st-pause">${paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>
              <button type="button" class="btn btn-outline btn-sm" id="st-add5">+5 giây</button>
              <button type="button" class="btn btn-primary btn-sm" id="st-next">Mục tiếp →</button>
              <button type="button" class="btn btn-outline btn-sm" id="st-restart">↻ Làm lại</button>
              <button type="button" class="btn btn-secondary btn-sm" id="st-finish">⏹ Kết thúc &amp; Đối chiếu đáp án</button>
            </div>
          </div>
        </div>
      `;

      updateTimerDom();
      container.querySelector('#st-pause').addEventListener('click', () => { paused = !paused; renderRunning(); });
      container.querySelector('#st-add5').addEventListener('click', () => {
        remainingSec += 5;
        totalSec += 5;
        item.allocatedSec += 5;
        updateTimerDom();
        window.TCN.toast('Đã cộng thêm +5 giây cho mục này.');
      });
      container.querySelector('#st-next').addEventListener('click', () => startQuestion(currentIdx + 1));
      container.querySelector('#st-restart').addEventListener('click', () => { cleanup(); phase = 'setup'; renderSetup(); });
      container.querySelector('#st-finish').addEventListener('click', finishTest);
    }

    function renderResults() {
      const unitLabel = config.itemType === 'sentence' ? 'câu' : (config.itemType === 'mixed' ? 'mục' : 'từ');
      container.innerHTML = `
        <div class="card card-sage mb-md">
          <div class="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h2 class="serif" style="margin:0 0 0.25rem;">🎉 Hoàn thành Speed Test viết ra giấy (${queue.length} ${unitLabel})!</h2>
              <p class="small-muted" style="margin:0;">
                Đối chiếu bài viết trên giấy với bảng đáp án chuẩn HSK 1 (3.0) bên dưới. Bấm <strong>“+ Lưu Sổ hay sai”</strong> cho những từ viết nhầm hoặc chưa kịp nhớ để ôn tập riêng!
              </p>
            </div>
            <div class="flex flex-wrap gap-sm">
              <button type="button" class="btn btn-primary btn-sm" id="st-new">↻ Làm lượt mới</button>
              <a href="#tools/mistakes" class="btn btn-outline btn-sm">📌 Mở Sổ từ hay sai</a>
            </div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Chữ Hán</th>
                <th>Pinyin</th>
                <th>Nghĩa tiếng Việt</th>
                <th>Thời gian</th>
                <th>Sổ từ hay sai</th>
              </tr>
            </thead>
            <tbody>
              ${queue.map((item, idx) => {
                if (item.kind === 'sentence') {
                  const s = item.sentence;
                  return `
                    <tr>
                      <td>${idx + 1}</td>
                      <td>
                        <div class="flex items-center gap-sm">
                          <span class="zh hanzi-scalable" style="font-size:calc(1.18rem * var(--hanzi-scale, 1));font-weight:600;">${s.zh}</span>
                          ${window.TCN.audio.renderButton(s.zh, '', 'btn-xs')}
                        </div>
                      </td>
                      <td class="pinyin">${window.TCN.audio.formatPinyin(s.py)}</td>
                      <td>
                        <span class="tag tag-pos">Câu · ${s.charCount} chữ</span>
                        <strong>${s.vn}</strong>
                        <span class="small-muted">(Bài ${s.lessonId})</span>
                      </td>
                      <td><strong>${item.allocatedSec}s</strong></td>
                      <td><span class="small-muted">—</span></td>
                    </tr>
                  `;
                }
                const w = item.word;
                const isWrong = window.TCN.store.isMistake(w.id);
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td>
                      <div class="flex items-center gap-sm">
                        <button type="button" class="zh-token zh hanzi-scalable" style="font-size:calc(1.3rem * var(--hanzi-scale, 1));font-weight:600;" data-open-vocab="${w.id}">${w.zh}</button>
                        ${window.TCN.audio.renderButton(w.zh, '', 'btn-xs')}
                      </div>
                    </td>
                    <td class="pinyin">${window.TCN.audio.formatPinyin(w.py)}</td>
                    <td>
                      <span class="tag tag-pos">${w.pos}</span>
                      <strong>${w.vn}</strong>
                      <span class="small-muted">(Bài ${w.lessonId})</span>
                    </td>
                    <td><strong>${item.allocatedSec}s</strong></td>
                    <td>
                      <button type="button" class="btn btn-xs ${isWrong ? 'btn-primary' : 'btn-outline'}" data-mark-mistake="${w.id}">
                        ${isWrong ? '📌 Đã lưu Hay sai' : '+ Lưu Sổ hay sai'}
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      container.querySelector('#st-new').addEventListener('click', () => { phase = 'setup'; renderSetup(); });
      container.querySelectorAll('[data-mark-mistake]').forEach(btn => {
        btn.addEventListener('click', () => {
          const vid = btn.getAttribute('data-mark-mistake');
          const added = window.TCN.store.toggleMistake(vid);
          window.TCN.toast(added ? 'Đã đưa từ này vào Sổ từ hay sai 📌' : 'Đã gỡ khỏi Sổ từ hay sai.');
          renderResults();
        });
      });
    }

    renderSetup();
  }

  window.TCN.speedTest = { mount, cleanup, calculateWordTime, calculateSentenceTime };
})();
