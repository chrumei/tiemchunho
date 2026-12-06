/**
 * TIỆM CHỮ NHỎ — BỘ SINH ĐỀ 5 KỸ NĂNG (NGHE · NÓI · ĐỌC · VIẾT · DỊCH) & XEM TRƯỚC PDF
 */
window.TCN = window.TCN || {};

(function () {
  const SKILLS = [
    {
      id: 'listening',
      roman: 'I',
      name: 'Nghe',
      zhName: '听力',
      icon: '🎧',
      desc: 'Nghe phát âm tiếng Trung và chọn đáp án đúng.',
      defaultCount: 3,
      types: [
        { id: 'listen_meaning', label: 'Nghe từ/câu → chọn nghĩa đúng' },
        { id: 'listen_hanzi', label: 'Nghe phát âm → chọn chữ Hán đúng' }
      ]
    },
    {
      id: 'speaking',
      roman: 'II',
      name: 'Nói',
      zhName: '口语',
      icon: '🎙️',
      desc: 'Đọc thành tiếng hoặc trả lời câu hỏi giao tiếp ngắn.',
      defaultCount: 2,
      types: [
        { id: 'speak_read', label: 'Đọc thành tiếng từ / câu chữ Hán' },
        { id: 'speak_qa', label: 'Trả lời câu hỏi giao tiếp ngắn' }
      ]
    },
    {
      id: 'reading',
      roman: 'III',
      name: 'Đọc',
      zhName: '阅读',
      icon: '📖',
      desc: 'Nhận diện từ vựng, ngữ pháp điền từ và đọc hiểu SBT.',
      defaultCount: 4,
      types: [
        { id: 'read_vocab', label: 'Chọn nghĩa / chữ Hán đúng' },
        { id: 'read_grammar', label: 'Ngữ pháp & Điền từ vào chỗ trống' },
        { id: 'read_passage', label: 'Đọc hiểu câu / hội thoại ngắn' }
      ]
    },
    {
      id: 'writing',
      roman: 'IV',
      name: 'Viết',
      zhName: '书写',
      icon: '✍️',
      desc: 'Sắp xếp từ thành câu hoặc nhìn Pinyin viết chữ Hán.',
      defaultCount: 3,
      types: [
        { id: 'write_scramble', label: 'Sắp xếp từ thành câu hoàn chỉnh' },
        { id: 'write_pinyin', label: 'Nhìn Pinyin & nghĩa → gõ/viết chữ Hán' }
      ]
    },
    {
      id: 'translation',
      roman: 'V',
      name: 'Dịch',
      zhName: '翻译',
      icon: '🌐',
      desc: 'Dịch câu giữa tiếng Trung và tiếng Việt theo bài đã học.',
      defaultCount: 2,
      types: [
        { id: 'trans_zh_vn', label: 'Dịch Trung → Việt' },
        { id: 'trans_vn_zh', label: 'Dịch Việt → Trung' }
      ]
    }
  ];

  const DIFFICULTIES = [
    { id: 'all', label: '🎲 Trộn đều (Dễ → Khó)', desc: 'Phân hóa ~30% Cơ bản · ~40% Trung bình · ~30% Nâng cao.' },
    { id: 'easy', label: '🌱 Cơ bản (Dễ)', desc: 'Ưu tiên từ đơn ngắn & câu giao tiếp đơn giản, dễ nhận biết.' },
    { id: 'medium', label: '🔥 Trung bình (Chuẩn SBT)', desc: 'Câu giao tiếp hoàn chỉnh & ngữ pháp điền từ chuẩn SBT HSK 1.' },
    { id: 'hard', label: '👑 Nâng cao (Khó)', desc: 'Câu dài nhiều thành phần, đọc hiểu hội thoại & câu dịch nâng cao.' }
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function collectPool(lessonIds) {
    const reg = window.TCN.registry;
    const ids = (lessonIds && lessonIds.length) ? lessonIds : [1];
    const vocab = [];
    const sentences = [];
    ids.forEach(id => {
      const l = reg.getLesson(id);
      if (!l) return;
      (l.vocab || []).forEach(v => vocab.push({ ...v, lessonId: id }));
      (l.dialogues || []).forEach(d => {
        (d.lines || []).forEach(ln => {
          if (ln.zh && ln.vn && ln.zh.length >= 4) {
            sentences.push({ zh: ln.zh, py: ln.py || '', vn: ln.vn, lessonId: id });
          }
        });
      });
      (l.sentences || []).forEach(s => {
        if (s.zh && s.vn) sentences.push({ zh: s.zh, py: s.py || '', vn: s.vn, lessonId: id });
      });
    });
    return { vocab, sentences };
  }

  function makeDistractors(pool, correctVal, field, count) {
    const others = shuffle(pool.filter(x => x[field] && x[field] !== correctVal));
    const picked = [];
    const seen = new Set([correctVal]);
    for (const item of others) {
      if (!seen.has(item[field])) {
        seen.add(item[field]);
        picked.push(item[field]);
        if (picked.length >= count) break;
      }
    }
    return picked;
  }

  function getDifficultyPool(items, difficulty) {
    if (!items || !items.length) return [];
    const sorted = items.slice().sort((a, b) => (a.zh || '').length - (b.zh || '').length);
    const n = sorted.length;
    if (difficulty === 'easy') {
      return shuffle(sorted.slice(0, Math.max(3, Math.ceil(n * 0.45))));
    }
    if (difficulty === 'medium') {
      const start = Math.floor(n * 0.25);
      const end = Math.max(start + 3, Math.ceil(n * 0.78));
      return shuffle(sorted.slice(start, end));
    }
    if (difficulty === 'hard') {
      return shuffle(sorted.slice(Math.max(0, n - Math.max(3, Math.ceil(n * 0.45)))));
    }
    // 'all': giữ độ đa dạng từ ngắn -> vừa -> dài
    const third = Math.max(1, Math.floor(n / 3));
    return [
      ...shuffle(sorted.slice(0, third)),
      ...shuffle(sorted.slice(third, third * 2)),
      ...shuffle(sorted.slice(third * 2))
    ];
  }

  function mapTypeToStructured(skillId, t) {
    if (skillId === 'listening') {
      if (t === 'listen_hanzi') return ['listen_sentence', 'listen_dialogue', 'listen_word'];
      return ['listen_word', 'listen_sentence', 'listen_dialogue'];
    }
    if (skillId === 'speaking') {
      if (t === 'speak_qa') return ['speak_qa', 'speak_situation'];
      return ['speak_read', 'speak_situation'];
    }
    if (skillId === 'reading') {
      if (t === 'read_vocab') return ['read_vocab'];
      if (t === 'read_grammar') return ['read_fill', 'read_grammar', 'read_grammar_order', 'read_dialogue_match', 'read_situation'];
      return ['read_passage'];
    }
    if (skillId === 'writing') {
      if (t === 'write_scramble') return ['write_scramble'];
      return ['write_pinyin_hanzi', 'write_dictation'];
    }
    if (skillId === 'translation') {
      return [t];
    }
    return [t];
  }

  function formatStructuredForExam(q, skillId, skillTitle, displayOpts) {
    const showPinyin = displayOpts ? displayOpts.showPinyin !== false : true;
    const showMeaning = displayOpts ? displayOpts.showMeaning !== false : true;
    const copy = {
      ...q,
      skillId,
      skillTitle,
      chunks: q.chunks ? shuffle(q.chunks.slice()) : undefined,
      category: q.category || (
        skillId === 'listening' ? 'Nghe hiểu' :
        skillId === 'speaking' ? 'Nói · Giao tiếp' :
        skillId === 'reading' ? 'Đọc hiểu' :
        skillId === 'writing' ? (q.qType === 'scramble' ? 'Viết · Sắp xếp câu' : 'Viết · Chữ Hán') :
        (q.questionType === 'trans_vn_zh' ? 'Dịch · Việt → Trung' : 'Dịch · Trung → Việt')
      )
    };
    if (skillId === 'speaking') {
      if (!showPinyin) copy.promptPy = '';
      if (!showMeaning) copy.promptVn = '';
    }
    if (copy.qType === 'text' && !copy.placeholder) {
      copy.placeholder = copy.isTranslation ? 'Nhập nghĩa tiếng Việt...' : 'Nhập câu / chữ Hán...';
    }
    return copy;
  }

  function buildSkillQuestions(skillId, cfg, lessonIds, difficulty, pool, displayOpts) {
    const reg = window.TCN.registry;
    const count = Math.max(1, Math.min(20, Number(cfg.count) || 2));
    const types = (cfg.types && cfg.types.length) ? cfg.types : [SKILLS.find(s => s.id === skillId).types[0].id];
    const skillMeta = SKILLS.find(s => s.id === skillId);
    const skillTitle = `Phần ${skillMeta.roman}: ${skillMeta.name} (${skillMeta.zhName})`;
    const showPinyin = displayOpts ? displayOpts.showPinyin !== false : true;
    const showMeaning = displayOpts ? displayOpts.showMeaning !== false : true;
    const out = [];
    const usedIds = new Set();

    // 0. Ưu tiên lấy từ ngân hàng chuẩn 8 trường (extraQuestionBank + sbtQuestions + core exercises)
    if (typeof reg.getStructuredQuestions === 'function') {
      const allowedQTypes = new Set();
      types.forEach(t => mapTypeToStructured(skillId, t).forEach(qt => allowedQTypes.add(qt)));
      let structuredPool = reg.getStructuredQuestions({
        lessonIds,
        skills: [skillId],
        difficulty,
        includeDrafts: true
      }).filter(item => !item.questionType || allowedQTypes.has(item.questionType));

      // Trong chế độ Gia sư giao bài (tutor), ưu tiên practice/sbt trước core đơn giản
      if (structuredPool.length) {
        const pickedRes = (typeof reg.pickByDifficultyRatio === 'function')
          ? reg.pickByDifficultyRatio(structuredPool, count, difficulty, 'tutor')
          : { picked: shuffle(structuredPool).slice(0, count), warnings: [] };
        pickedRes.picked.forEach(item => {
          const key = item.id || item.q;
          if (!usedIds.has(key) && out.length < count) {
            usedIds.add(key);
            out.push(formatStructuredForExam(item, skillId, skillTitle, displayOpts));
          }
        });
      }
    }

    if (out.length >= count) {
      return out.slice(0, count);
    }

    if (skillId === 'listening') {
      const rawSource = (difficulty === 'hard' && pool.sentences.length >= 4)
        ? pool.sentences
        : (difficulty === 'medium' && pool.sentences.length >= 4)
          ? [...pool.vocab.slice(0, 6), ...pool.sentences]
          : pool.vocab;
      const basePool = getDifficultyPool(rawSource, difficulty);
      const usedZh = new Set();
      for (let i = 0; i < basePool.length && out.length < count; i++) {
        const t = types[out.length % types.length];
        const v = basePool[i];
        if (!v || !v.zh || usedZh.has(v.zh)) continue;
        if (t === 'listen_hanzi') {
          const wrongs = makeDistractors(rawSource, v.zh, 'zh', 3);
          if (wrongs.length < 3) continue;
          const opts = shuffle([v.zh, ...wrongs]);
          usedZh.add(v.zh);
          out.push({
            skillId, skillTitle,
            category: 'Nghe · Chọn chữ Hán',
            qType: 'choice',
            isListening: true,
            speak: v.zh,
            q: `Nghe phát âm và chọn chữ Hán đúng:`,
            opts,
            ans: opts.indexOf(v.zh),
            vocabId: v.id,
            exp: `${v.zh}${v.py ? ` (${v.py})` : ''}: ${v.vn}`
          });
        } else {
          const wrongs = makeDistractors(rawSource, v.vn, 'vn', 3);
          if (wrongs.length < 3) continue;
          const opts = shuffle([v.vn, ...wrongs]);
          usedZh.add(v.zh);
          out.push({
            skillId, skillTitle,
            category: 'Nghe · Chọn nghĩa',
            qType: 'choice',
            isListening: true,
            speak: v.zh,
            q: `Nghe phát âm và chọn nghĩa tiếng Việt đúng:`,
            opts,
            ans: opts.indexOf(v.vn),
            vocabId: v.id,
            exp: `${v.zh}${v.py ? ` (${v.py})` : ''} nghĩa là "${v.vn}"`
          });
        }
      }
      return out;
    }

    if (skillId === 'speaking') {
      const rawSents = (difficulty === 'easy')
        ? [...pool.vocab, ...pool.sentences]
        : (pool.sentences.length ? pool.sentences : pool.vocab);
      const sents = getDifficultyPool(rawSents, difficulty);
      const usedZh = new Set();
      for (let i = 0; i < sents.length && out.length < count; i++) {
        const t = types[out.length % types.length];
        const item = sents[i];
        if (!item || !item.zh || usedZh.has(item.zh)) continue;
        usedZh.add(item.zh);
        out.push({
          skillId, skillTitle,
          category: t === 'speak_qa' ? 'Nói · Giao tiếp' : 'Nói · Đọc thành tiếng',
          qType: 'speaking',
          speak: item.zh,
          q: t === 'speak_qa' ? `Hãy đọc và trả lời theo mẫu câu sau:` : `Hãy đọc to và chuẩn thanh điệu câu/từ sau:`,
          promptZh: item.zh,
          promptPy: showPinyin ? (item.py || '') : '',
          promptVn: showMeaning ? (item.vn || '') : '',
          exp: `${t === 'speak_qa' ? 'Mẫu gợi ý' : 'Đọc đúng'}: ${item.zh}${item.py ? ` (${item.py})` : ''} — ${item.vn}`
        });
      }
      return out;
    }

    if (skillId === 'reading') {
      const catMap = {
        read_vocab: 'vocab',
        read_grammar: 'grammar',
        read_passage: 'reading'
      };
      const cats = Array.from(new Set(types.map(t => catMap[t] || 'vocab')));
      const qs = reg.generateQuestions({ lessonIds, categories: cats, count: count - out.length, difficulty, showPinyin, mode: 'tutor' })
        .filter(q => q.qType !== 'scramble' && q.qType !== 'text');

      qs.forEach(q => {
        const key = q.id || q.q;
        if (usedIds.has(key) || out.length >= count) return;
        usedIds.add(key);
        out.push({
          ...q,
          skillId,
          skillTitle,
          category: `Đọc · ${q.category || 'Đọc hiểu'}`
        });
      });

      // Bổ sung câu Đọc hiểu câu/hội thoại ngắn từ bài khóa nếu ngân hàng chưa đủ số lượng
      if (out.length < count && pool.sentences.length) {
        const usedQs = new Set(out.map(x => x.q));
        const sentPool = getDifficultyPool(pool.sentences, difficulty);
        for (const s of sentPool) {
          if (out.length >= count) break;
          const pyText = showPinyin && s.py ? ` (${s.py})` : '';
          const qText = `Đọc câu sau và chọn nghĩa tiếng Việt đúng: “${s.zh}”${pyText}`;
          if (usedQs.has(qText)) continue;
          const wrongs = makeDistractors(pool.sentences, s.vn, 'vn', 3);
          if (wrongs.length < 3) continue;
          const opts = shuffle([s.vn, ...wrongs]);
          out.push({
            skillId,
            skillTitle,
            category: 'Đọc · Đọc hiểu câu',
            qType: 'choice',
            difficulty: difficulty === 'all' ? 'medium' : difficulty,
            q: qText,
            opts,
            ans: opts.indexOf(s.vn),
            exp: `${s.zh}${s.py ? ` (${s.py})` : ''} — ${s.vn}`
          });
          usedQs.add(qText);
        }
      }

      return out.slice(0, count);
    }

    if (skillId === 'writing') {
      const scrambleNeeded = types.includes('write_scramble');
      const pinyinNeeded = types.includes('write_pinyin');
      const vocabPool = getDifficultyPool(pool.vocab, difficulty);
      let scrPool = scrambleNeeded ? reg.generateQuestions({ lessonIds, categories: ['scramble'], count: count * 2, difficulty }) : [];
      if (scrPool.length && difficulty !== 'all') {
        scrPool.sort((a, b) => (a.chunks || []).length - (b.chunks || []).length);
        if (difficulty === 'hard') scrPool.reverse();
      }
      const usedWriteZh = new Set();
      let vCursor = 0;

      for (let i = 0; i < count; i++) {
        const useScramble = scrambleNeeded && (!pinyinNeeded || i % 2 === 0) && scrPool.length > 0;
        if (useScramble) {
          const sq = scrPool.shift();
          if (sq && !usedWriteZh.has(sq.targetStr || sq.q)) {
            usedWriteZh.add(sq.targetStr || sq.q);
            out.push({
              ...sq,
              skillId,
              skillTitle,
              category: 'Viết · Sắp xếp câu'
            });
            continue;
          }
        }
        while (vCursor < vocabPool.length && usedWriteZh.has(vocabPool[vCursor].zh)) vCursor++;
        const v = vocabPool[vCursor++];
        if (!v) break;
        usedWriteZh.add(v.zh);
        let promptText = '';
        let speakHint = null;
        if (showPinyin && showMeaning) {
          promptText = `Nhìn Pinyin "${v.py}" (nghĩa: ${v.vn}), hãy viết/gõ chữ Hán tương ứng:`;
        } else if (showPinyin) {
          promptText = `Nhìn Pinyin "${v.py}", hãy viết/gõ chữ Hán tương ứng:`;
        } else if (showMeaning) {
          promptText = `Nhìn nghĩa tiếng Việt "${v.vn}", hãy viết/gõ chữ Hán tương ứng:`;
        } else {
          promptText = `Nghe phát âm và viết/gõ lại chữ Hán đúng:`;
          speakHint = v.zh;
        }
        out.push({
          skillId, skillTitle,
          category: 'Viết · Gõ chữ Hán',
          qType: 'text',
          speak: speakHint,
          q: promptText,
          placeholder: 'Gõ chữ Hán (ví dụ: 你好)...',
          expectedText: v.zh,
          acceptedTexts: [v.zh],
          vocabId: v.id,
          exp: `Đáp án đúng: ${v.zh} (${v.py}) — ${v.vn}`
        });
      }
      return out;
    }

    if (skillId === 'translation') {
      const rawSents = (difficulty === 'easy')
        ? [...pool.vocab, ...pool.sentences]
        : (pool.sentences.length ? pool.sentences : pool.vocab);
      const sents = getDifficultyPool(rawSents, difficulty);
      const usedZh = new Set();
      for (let i = 0; i < sents.length && out.length < count; i++) {
        const t = types[out.length % types.length];
        const item = sents[i];
        if (!item || !item.zh || usedZh.has(item.zh)) continue;
        usedZh.add(item.zh);
        if (t === 'trans_vn_zh') {
          out.push({
            skillId, skillTitle,
            category: 'Dịch · Việt → Trung',
            qType: 'text',
            q: `Dịch câu sau sang tiếng Trung (chữ Hán): "${item.vn}"`,
            placeholder: 'Nhập câu tiếng Trung...',
            expectedText: item.zh,
            acceptedTexts: [item.zh],
            exp: `Đáp án mẫu: ${item.zh}${item.py ? ` (${item.py})` : ''}`
          });
        } else {
          const pyPart = showPinyin && item.py ? ` (${item.py})` : '';
          out.push({
            skillId, skillTitle,
            category: 'Dịch · Trung → Việt',
            qType: 'text',
            isTranslation: true,
            speak: item.zh,
            q: `Dịch câu tiếng Trung sau sang tiếng Việt: "${item.zh}"${pyPart}`,
            placeholder: 'Nhập nghĩa tiếng Việt...',
            expectedText: item.vn,
            acceptedTexts: [item.vn],
            exp: `Đáp án mẫu: "${item.vn}"${item.py ? ` (${item.py})` : ''}`
          });
        }
      }
      return out;
    }

    return out;
  }

  function generateExam({ lessonIds, sections, difficulty, showPinyin = true, showMeaning = true }) {
    const pool = collectPool(lessonIds);
    const all = [];
    const warnings = [];
    let requestedCount = 0;
    const displayOpts = { showPinyin, showMeaning };
    (sections || []).forEach(sec => {
      if (!sec.enabled) return;
      const req = Math.max(1, Math.min(20, Number(sec.count) || 2));
      requestedCount += req;
      const qs = buildSkillQuestions(sec.skillId, sec, lessonIds, difficulty || 'all', pool, displayOpts);
      if (qs.length < req) {
        const meta = SKILLS.find(s => s.id === sec.skillId);
        warnings.push(`${meta ? meta.name : sec.skillId}: chỉ đủ tạo ${qs.length}/${req} câu không trùng`);
      }
      qs.forEach(q => all.push(q));
    });
    all._meta = { requestedCount, actualCount: all.length, warnings };
    return all;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openPdfPreview({ title, targetLabel, lessons, timeLimitMinutes, dueDate, difficultyLabel, questions }) {
    const existing = document.getElementById('tcn-pdf-modal');
    if (existing) existing.remove();

    let includeAnswers = false;
    const LETTERS = ['A', 'B', 'C', 'D'];

    // Nhóm câu hỏi theo Phần (giữ thứ tự xuất hiện)
    const groups = [];
    (questions || []).forEach((q, idx) => {
      const gTitle = q.skillTitle || q.category || 'Câu hỏi kiểm tra';
      let g = groups.find(x => x.title === gTitle);
      if (!g) {
        g = { title: gTitle, items: [] };
        groups.push(g);
      }
      g.items.push({ q, num: idx + 1 });
    });

    const overlay = document.createElement('div');
    overlay.id = 'tcn-pdf-modal';
    overlay.className = 'tcn-pdf-overlay';

    function renderSheet() {
      overlay.innerHTML = `
        <div class="tcn-pdf-toolbar no-print">
          <div class="flex flex-wrap items-center gap-sm">
            <strong>📄 Xem trước đề kiểm tra (Bản in / PDF)</strong>
            <label class="flex items-center gap-xs" style="cursor:pointer;font-size:0.88rem;background:#FFFDF8;padding:0.3rem 0.65rem;border-radius:8px;border:1px solid #DFD2BD;">
              <input type="checkbox" id="pdf-toggle-ans" ${includeAnswers ? 'checked' : ''}> Kèm đáp án &amp; hướng dẫn chấm
            </label>
          </div>
          <div class="flex gap-sm">
            <button type="button" class="btn btn-sm btn-primary" id="pdf-print-btn">🖨️ In / Lưu PDF</button>
            <button type="button" class="btn btn-sm btn-outline" id="pdf-close-btn">✕ Đóng</button>
          </div>
        </div>

        <div class="tcn-pdf-sheet" id="tcn-pdf-sheet">
          <div class="tcn-pdf-header">
            <div>
              <div style="font-size:0.85rem;font-weight:700;color:#8A5A44;">TIỆM CHỮ NHỎ · NEW HSK 1 (3.0)</div>
              <h1 style="margin:0.2rem 0 0;font-size:1.45rem;color:#1C2B39;">${escapeHtml(title || 'BÀI KIỂM TRA TIẾNG TRUNG')}</h1>
            </div>
            <div style="text-align:right;font-size:0.85rem;line-height:1.5;">
              <div><strong>Phạm vi:</strong> Bài ${(lessons || [1]).join(', ')}</div>
              ${difficultyLabel ? `<div><strong>Mức độ:</strong> ${escapeHtml(difficultyLabel)}</div>` : ''}
              <div><strong>Thời gian:</strong> ${timeLimitMinutes > 0 ? `${timeLimitMinutes} phút` : 'Không giới hạn'}</div>
              ${dueDate ? `<div><strong>Hạn nộp:</strong> ${escapeHtml(dueDate)}</div>` : ''}
            </div>
          </div>

          <div class="tcn-pdf-meta">
            <div><strong>Họ và tên học sinh:</strong> .....................................................</div>
            <div><strong>Đối tượng giao:</strong> ${escapeHtml(targetLabel || 'Học sinh')}</div>
            <div><strong>Tổng số câu:</strong> ${(questions || []).length} câu</div>
            <div><strong>Điểm số:</strong> ......... / ${(questions || []).length}</div>
          </div>

          ${groups.map(g => `
            <div class="tcn-pdf-section">
              <h2 class="tcn-pdf-sec-title">${escapeHtml(g.title)}</h2>
              ${g.items.map(({ q, num }) => `
                <div class="tcn-pdf-q">
                  <div class="tcn-pdf-q-stem">
                    <strong>Câu ${num}:</strong> ${escapeHtml(q.q)}
                    ${q.isListening && q.speak ? `<span class="tcn-pdf-audio-tag">[File nghe: "${escapeHtml(q.speak)}"]</span>` : ''}
                  </div>
                  ${q.qType === 'speaking' ? `
                    <div class="tcn-pdf-prompt-box">
                      <div class="zh" style="font-size:1.15rem;font-weight:700;">${escapeHtml(q.promptZh || q.speak || '')}</div>
                      ${q.promptPy ? `<div style="font-size:0.86rem;color:#5A6B7C;">${escapeHtml(q.promptPy)}</div>` : ''}
                    </div>
                  ` : q.qType === 'scramble' ? `
                    <div style="margin:0.35rem 0 0 1rem;font-size:0.92rem;">
                      Từ gợi ý: <span class="zh" style="font-weight:600;">${(q.chunks || []).map(c => `[ ${escapeHtml(c)} ]`).join('  ')}</span>
                      <div class="tcn-pdf-blank-line">→ Câu trả lời: ........................................................................................................</div>
                    </div>
                  ` : q.qType === 'text' ? `
                    <div class="tcn-pdf-blank-line">→ Trả lời: ..................................................................................................................</div>
                  ` : `
                    <div class="tcn-pdf-opts">
                      ${(q.opts || []).map((o, oi) => `<div><strong>${LETTERS[oi]}.</strong> <span class="zh">${escapeHtml(o)}</span></div>`).join('')}
                    </div>
                  `}
                </div>
              `).join('')}
            </div>
          `).join('')}

          ${includeAnswers ? `
            <div class="tcn-pdf-answers">
              <h2 class="tcn-pdf-sec-title">ĐÁP ÁN &amp; HƯỚNG DẪN CHẤM (DÀNH CHO GIA SƯ)</h2>
              <div class="tcn-pdf-ans-grid">
                ${(questions || []).map((q, idx) => {
                  let ansText = '';
                  if (q.qType === 'scramble') ansText = q.targetStr || q.answer || '';
                  else if (q.qType === 'text') ansText = q.expectedText || q.answer || '';
                  else if (q.qType === 'speaking') ansText = `${q.answer || q.promptZh || ''} ${q.promptVn ? `(${q.promptVn})` : ''}`.trim();
                  else ansText = `${LETTERS[q.ans] || ''}. ${(q.opts || [])[q.ans] || ''}`;
                  const rubricNote = q.rubric ? `<div style="font-size:0.78rem;color:#5A6B7C;"><em>Tiêu chí: ${escapeHtml(q.rubric)}</em></div>` : '';
                  return `<div><strong>Câu ${idx + 1}:</strong> <span class="zh">${escapeHtml(ansText)}</span>${rubricNote}</div>`;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      overlay.querySelector('#pdf-toggle-ans').addEventListener('change', (e) => {
        includeAnswers = e.target.checked;
        renderSheet();
      });
      overlay.querySelector('#pdf-print-btn').addEventListener('click', () => {
        window.print();
      });
      overlay.querySelector('#pdf-close-btn').addEventListener('click', () => {
        overlay.remove();
        document.body.classList.remove('tcn-printing-pdf');
      });
    }

    document.body.classList.add('tcn-printing-pdf');
    document.body.appendChild(overlay);
    renderSheet();
  }

  window.TCN.examBuilder = {
    SKILLS,
    DIFFICULTIES,
    generateExam,
    openPdfPreview
  };
})();
