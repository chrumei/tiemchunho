/**
 * CENTRALIZED DATA REGISTRY (Mô hình dữ liệu tập trung)
 * Unifies lessons, vocabulary, characters, radicals, grammar, and auto-generated questions
 * so that ALL modules (Curriculum, Dictionary, Writing, Games, Tests, Tutor Corner, Tools)
 * read from ONE single source of truth with zero duplicated vocab records.
 */
window.TCN = window.TCN || {};

(function () {
  const POS_FULL = {
    'dt.': 'Danh từ (名词)',
    'đgt.': 'Động từ (动词)',
    'tt.': 'Tính từ (形容词)',
    'đt.': 'Đại từ (代词)',
    'phó.': 'Phó từ (副词)',
    'giới.': 'Giới từ (介词)',
    'liên.': 'Liên từ (连词)',
    'trợ.': 'Trợ từ (助词)',
    'số.': 'Số từ (数词)',
    'lượng.': 'Lượng từ (量词)',
    'sl.': 'Số lượng từ (数量词)',
    'ct.': 'Thán từ (叹词)',
    'đtnn.': 'Động từ năng nguyện (能愿动词)',
    'ttố.': 'Tiền tố (前缀)',
    'htố.': 'Hậu tố (后缀)',
    'cụm từ': 'Cụm từ giao tiếp',
    'cụm đgt.': 'Cụm động từ',
    'danh từ riêng': 'Danh từ riêng (专有名词)'
  };

  function stripTone(str) {
    return (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function isHanzi(ch) {
    return /[\u4e00-\u9fff]/.test(ch);
  }

  function extractHanzi(text) {
    return Array.from(text || '').filter(isHanzi);
  }

  // Build unified vocab list enriched with lessonId & character breakdown pointers
  const allLessons = (window.TCN.data && window.TCN.data.lessons) || [];
  allLessons.sort((a, b) => a.id - b.id);

  const allVocab = [];
  const vocabById = {};
  const charToVocabIds = {};

  allLessons.forEach(lesson => {
    (lesson.vocab || []).forEach(item => {
      const enriched = Object.assign({}, item, {
        lessonId: lesson.id,
        lessonTitle: lesson.zh,
        sourceLabel: item.outOfSyllabus ? 'KIẾN THỨC GIÁO TRÌNH (★ Vượt khung HSK 1)' : 'KIẾN THỨC GIÁO TRÌNH',
        searchKey: stripTone(`${item.zh} ${item.py} ${item.vn} bai ${lesson.id}`)
      });
      allVocab.push(enriched);
      vocabById[enriched.id] = enriched;
      extractHanzi(enriched.zh).forEach(ch => {
        if (!charToVocabIds[ch]) charToVocabIds[ch] = [];
        if (!charToVocabIds[ch].includes(enriched.id)) charToVocabIds[ch].push(enriched.id);
      });
    });
  });

  // Character lookup (always per-character, never merged!)
  const charDB = (window.TCN.data && window.TCN.data.characters) || {};
  const radicalDB = (window.TCN.data && window.TCN.data.radicals) || [];

  function getCharInfo(ch) {
    const info = charDB[ch];
    if (info) {
      return Object.assign({ char: ch, known: true }, info);
    }
    return {
      char: ch,
      known: false,
      py: '—',
      r: 'Chưa cập nhật',
      rp: '—',
      s: 'Đang cập nhật dữ liệu',
      c: 'Dữ liệu phân tích chi tiết cho chữ này đang được bổ sung.',
      n: null,
      o: 'Chưa có hướng dẫn nét chi tiết.',
      m: 'Chữ Hán trong chương trình.'
    };
  }

  function getVocabCharBreakdowns(vocabItem) {
    const chars = extractHanzi(vocabItem.zh);
    return chars.map(ch => getCharInfo(ch));
  }

  function getLesson(id) {
    return allLessons.find(l => l.id === Number(id)) || null;
  }

  function getVocabByLessons(lessonIds) {
    if (!lessonIds || !lessonIds.length) return allVocab.slice();
    const set = new Set(lessonIds.map(Number));
    return allVocab.filter(v => set.has(v.lessonId));
  }

  function getCharactersByLessons(lessonIds) {
    const vocab = getVocabByLessons(lessonIds);
    const seen = new Set();
    const list = [];
    vocab.forEach(v => {
      extractHanzi(v.zh).forEach(ch => {
        if (!seen.has(ch) && charDB[ch]) {
          seen.add(ch);
          list.push(Object.assign({ char: ch, firstLesson: v.lessonId }, charDB[ch]));
        }
      });
    });
    return list;
  }

  function getRadicalExamples(radicalGlyph) {
    const matches = [];
    Object.keys(charDB).forEach(ch => {
      const info = charDB[ch];
      if (info.r === radicalGlyph || (radicalGlyph === '亻' && info.r === '人') || (radicalGlyph === '心' && info.r === '忄') || (radicalGlyph === '火' && info.r === '灬')) {
        matches.push({ char: ch, py: info.py, m: info.m });
      }
    });
    return matches.slice(0, 8);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickDistractors(pool, correctVal, getter, count = 3) {
    const seen = new Set([correctVal]);
    const res = [];
    for (const item of shuffle(pool)) {
      const val = getter(item);
      if (val && !seen.has(val)) {
        seen.add(val);
        res.push(val);
        if (res.length >= count) break;
      }
    }
    return res;
  }

  /**
   * Centralized Structured Bank Query (8-field schema: extraQuestionBank + sbtQuestions + core exercises)
   */
  function getStructuredQuestions(options = {}) {
    const {
      lessonIds,
      skills,
      difficulty = 'all',
      scopes,
      includeDrafts = true
    } = options;
    const scopeIds = (Array.isArray(lessonIds) && lessonIds.length)
      ? lessonIds.map(Number)
      : allLessons.map(l => l.id);
    const scopeSet = new Set(scopeIds);
    const skillSet = (Array.isArray(skills) && skills.length) ? new Set(skills) : null;
    const scopeTypeSet = (Array.isArray(scopes) && scopes.length) ? new Set(scopes) : null;

    const results = [];

    // 1. Core exercises from lessons
    allLessons.forEach(lesson => {
      if (!scopeSet.has(lesson.id)) return;
      (lesson.exercises || []).forEach((ex, i) => {
        const qSkill = ex.skill || 'reading';
        const qDiff = ex.difficulty || 'medium';
        const qScope = ex.scope || 'core';
        if (skillSet && !skillSet.has(qSkill)) return;
        if (scopeTypeSet && !scopeTypeSet.has(qScope)) return;
        if (difficulty !== 'all' && qDiff !== difficulty) return;
        results.push({
          ...ex,
          id: ex.id || `g_${lesson.id}_${i}`,
          lessonId: lesson.id,
          sourceLesson: ex.sourceLesson || lesson.id,
          skill: qSkill,
          difficulty: qDiff,
          scope: qScope,
          catKey: qSkill === 'reading' ? 'grammar' : qSkill,
          category: ex.category || 'Ngữ pháp & Bài tập',
          qType: ex.qType || ex.type || 'choice',
          q: `[Bài ${lesson.id}] ${ex.q}`
        });
      });
    });

    // 2. SBT Questions
    const sbtBank = (window.TCN.data && Array.isArray(window.TCN.data.sbtQuestions)) ? window.TCN.data.sbtQuestions : [];
    sbtBank.forEach((sq, sIdx) => {
      const lid = sq.sourceLesson || sq.lessonId;
      if (!scopeSet.has(lid)) return;
      const qSkill = sq.skill || 'reading';
      const qDiff = sq.difficulty || 'medium';
      const qScope = sq.scope || 'sbt';
      if (skillSet && !skillSet.has(qSkill)) return;
      if (scopeTypeSet && !scopeTypeSet.has(qScope)) return;
      if (difficulty !== 'all' && qDiff !== difficulty) return;
      const cat = sq.category || 'reading';
      results.push({
        ...sq,
        id: sq.id || `sbt_${lid}_${sIdx}`,
        lessonId: lid,
        sourceLesson: lid,
        skill: qSkill,
        difficulty: qDiff,
        scope: qScope,
        catKey: cat,
        category: sq.type === 'fill' ? 'Điền từ (SBT)' : (cat === 'reading' ? 'Đọc hiểu (SBT)' : 'Ngữ pháp (SBT)'),
        qType: sq.type === 'fill' ? 'choice' : (sq.type || 'choice')
      });
    });

    // 3. Curated 5-skill x 3-difficulty Extra Question Bank
    const extraBank = (window.TCN.data && Array.isArray(window.TCN.data.extraQuestionBank)) ? window.TCN.data.extraQuestionBank : [];
    extraBank.forEach(eq => {
      const lid = eq.sourceLesson || eq.lessonId;
      if (!scopeSet.has(lid)) return;
      if (!includeDrafts && eq.reviewStatus === 'draft') return;
      if (skillSet && !skillSet.has(eq.skill)) return;
      if (scopeTypeSet && !scopeTypeSet.has(eq.scope || 'practice')) return;
      if (difficulty !== 'all' && eq.difficulty !== difficulty) return;
      const catMap = {
        listening: 'listening',
        reading: eq.questionType === 'read_vocab' ? 'vocab' : (eq.questionType === 'read_passage' ? 'reading' : 'grammar'),
        writing: eq.qType === 'scramble' ? 'scramble' : 'writing',
        speaking: 'speaking',
        translation: 'translation'
      };
      results.push({
        ...eq,
        lessonId: lid,
        catKey: catMap[eq.skill] || eq.skill,
        qType: eq.qType || 'choice'
      });
    });

    return results;
  }

  function pickByDifficultyRatio(pool, count, difficulty = 'all', mode = 'practice') {
    const warnings = [];
    const byDiff = {
      easy: shuffle(pool.filter(q => (q.difficulty || 'medium') === 'easy')),
      medium: shuffle(pool.filter(q => (q.difficulty || 'medium') === 'medium')),
      hard: shuffle(pool.filter(q => (q.difficulty || 'medium') === 'hard'))
    };

    if (difficulty !== 'all') {
      const exact = byDiff[difficulty] || [];
      const picked = exact.slice(0, count);
      if (picked.length < count) {
        const diffLabel = difficulty === 'easy' ? 'Dễ' : (difficulty === 'medium' ? 'Trung bình' : 'Khó');
        warnings.push(`Mức ${diffLabel} chỉ có ${picked.length}/${count} câu hợp lệ trong phạm vi bài đã chọn`);
      }
      return { picked, warnings, byDifficulty: { [difficulty]: picked.length } };
    }

    const ratios = mode === 'tutor'
      ? { easy: 0.2, medium: 0.4, hard: 0.4 }
      : { easy: 0.3, medium: 0.4, hard: 0.3 };

    const target = {
      easy: Math.round(count * ratios.easy),
      medium: Math.round(count * ratios.medium),
      hard: Math.max(0, count - Math.round(count * ratios.easy) - Math.round(count * ratios.medium))
    };

    const picked = [];
    const usedIds = new Set();
    const actualByDiff = { easy: 0, medium: 0, hard: 0 };

    ['easy', 'medium', 'hard'].forEach(d => {
      const take = byDiff[d].slice(0, target[d]);
      take.forEach(item => {
        picked.push(item);
        usedIds.add(item.id || item.q);
        actualByDiff[d]++;
      });
      if (take.length < target[d]) {
        const label = d === 'easy' ? 'Dễ' : (d === 'medium' ? 'Trung bình' : 'Khó');
        warnings.push(`Mức ${label} chỉ có ${take.length}/${target[d]} câu`);
      }
    });

    // Bù phần còn thiếu từ các mức còn lại trong cùng phạm vi bài học (không bịa câu ngoài phạm vi)
    if (picked.length < count) {
      const order = mode === 'tutor' ? ['hard', 'medium', 'easy'] : ['medium', 'easy', 'hard'];
      for (const d of order) {
        for (const item of byDiff[d]) {
          if (picked.length >= count) break;
          const key = item.id || item.q;
          if (!usedIds.has(key)) {
            picked.push(item);
            usedIds.add(key);
            actualByDiff[d]++;
          }
        }
      }
    }

    return { picked: shuffle(picked), warnings, byDifficulty: actualByDiff };
  }

  /**
   * Centralized Question Generator used by:
   * - Lesson Tests (1..15)
   * - Cumulative 5-Lesson Tests (1-5, 6-10, 11-15, 1-15)
   * - Tutor Corner (strictly enforces selected lesson scope!)
   */
  function generateQuestions(options = {}) {
    const {
      lessonIds,
      categories,
      skills,
      count = 10,
      difficulty = 'all',
      showPinyin = true,
      mode = 'practice',
      includeExtraBank = true
    } = options;
    const scopeLessons = (lessonIds && lessonIds.length)
      ? allLessons.filter(l => lessonIds.includes(l.id))
      : allLessons;

    const scopeVocab = getVocabByLessons(scopeLessons.map(l => l.id))
      .filter(v => !v.zh.includes('～')); // exclude range summary entry
    const scopeChars = getCharactersByLessons(scopeLessons.map(l => l.id));

    let derivedCats = ['vocab', 'pinyin', 'listening', 'radical', 'structure', 'grammar'];
    if (Array.isArray(categories) && categories.length) {
      derivedCats = categories;
    } else if (Array.isArray(skills) && skills.length) {
      derivedCats = [];
      if (skills.includes('listening')) derivedCats.push('listening');
      if (skills.includes('reading')) derivedCats.push('vocab', 'grammar', 'reading');
      if (skills.includes('writing')) derivedCats.push('scramble');
    }
    const enabledCats = new Set(derivedCats);
    const skillFilterSet = (Array.isArray(skills) && skills.length) ? new Set(skills) : null;

    const candidates = [];

    // 1. Official textbook grammar / exercise items strictly inside scopeLessons
    if (enabledCats.has('grammar')) {
      scopeLessons.forEach(lesson => {
        (lesson.exercises || []).forEach((ex, i) => {
          candidates.push({
            id: `g_${lesson.id}_${i}`,
            lessonId: lesson.id,
            category: 'Ngữ pháp & Bài tập',
            catKey: 'grammar',
            q: `[Bài ${lesson.id}] ${ex.q}`,
            opts: ex.opts,
            ans: ex.ans,
            exp: ex.exp
          });
        });
      });
    }

    // 2. Vocabulary meaning questions (strictly from scopeVocab)
    if (enabledCats.has('vocab') && scopeVocab.length >= 4) {
      shuffle(scopeVocab).slice(0, 18).forEach(v => {
        const distractors = pickDistractors(scopeVocab, v.vn, x => x.vn, 3);
        if (distractors.length === 3) {
          const opts = shuffle([v.vn, ...distractors]);
          candidates.push({
            id: `v_${v.id}`,
            vocabId: v.id,
            lessonId: v.lessonId,
            category: 'Từ vựng',
            catKey: 'vocab',
            q: showPinyin ? `Từ “${v.zh}” (${v.py}) có nghĩa tiếng Việt là gì?` : `Từ “${v.zh}” có nghĩa tiếng Việt là gì?`,
            speak: showPinyin ? v.zh : null,
            opts,
            ans: opts.indexOf(v.vn),
            exp: `${v.zh} (${v.py}) [${v.pos}]: ${v.vn}. (Bài ${v.lessonId})`
          });
        }
      });
    }

    // 3. Pinyin recognition questions
    if (enabledCats.has('pinyin') && scopeVocab.length >= 4) {
      shuffle(scopeVocab).slice(0, 14).forEach(v => {
        const distractors = pickDistractors(scopeVocab, v.py, x => x.py, 3);
        if (distractors.length === 3) {
          const opts = shuffle([v.py, ...distractors]);
          candidates.push({
            id: `p_${v.id}`,
            vocabId: v.id,
            lessonId: v.lessonId,
            category: 'Pinyin & Phát âm',
            catKey: 'pinyin',
            q: `Chọn phiên âm Pinyin đúng của từ “${v.zh}” (${v.vn}):`,
            opts,
            ans: opts.indexOf(v.py),
            exp: `Phiên âm chuẩn của ${v.zh} là “${v.py}”. (Bài ${v.lessonId})`
          });
        }
      });
    }

    // 4. Listening comprehension (TTS word/phrase recognition)
    if (enabledCats.has('listening') && scopeVocab.length >= 4) {
      shuffle(scopeVocab).slice(0, 12).forEach(v => {
        const distractors = pickDistractors(scopeVocab, v.zh, x => x.zh, 3);
        if (distractors.length === 3) {
          const opts = shuffle([v.zh, ...distractors]);
          candidates.push({
            id: `ls_${v.id}`,
            vocabId: v.id,
            lessonId: v.lessonId,
            category: 'Nghe hiểu',
            catKey: 'listening',
            q: 'Bấm nút loa để nghe và chọn chữ Hán tương ứng:',
            speak: v.zh,
            isListening: true,
            opts,
            ans: opts.indexOf(v.zh),
            exp: `Đáp án đúng là ${v.zh} (${v.py}) — ${v.vn}. (Bài ${v.lessonId})`
          });
        }
      });
    }

    // 5. Radical questions (strictly from characters in scopeLessons)
    if (enabledCats.has('radical') && scopeChars.length >= 4) {
      shuffle(scopeChars).slice(0, 10).forEach(ch => {
        const distractors = pickDistractors(scopeChars, ch.r, x => x.r, 3);
        if (distractors.length === 3) {
          const opts = shuffle([ch.r, ...distractors]);
          candidates.push({
            id: `rad_${ch.char}`,
            lessonId: ch.firstLesson,
            category: 'Bộ thủ',
            catKey: 'radical',
            q: `Chữ Hán “${ch.char}” (${ch.py}) thuộc bộ thủ nào sau đây?`,
            opts,
            ans: opts.indexOf(ch.r),
            exp: `Chữ “${ch.char}” có bộ thủ là “${ch.r}” (${ch.rp}). Cấu tạo: ${ch.c}.`
          });
        }
      });
    }

    // 6. Character structure questions
    const allStructures = ['Độc thể', 'Trái – Phải', 'Trên – Dưới', 'Bán bao quanh', 'Bao quanh'];
    if (enabledCats.has('structure') && scopeChars.length >= 4) {
      shuffle(scopeChars.filter(c => allStructures.includes(c.s))).slice(0, 10).forEach(ch => {
        const distractors = shuffle(allStructures.filter(s => s !== ch.s)).slice(0, 3);
        const opts = shuffle([ch.s, ...distractors]);
        candidates.push({
          id: `st_${ch.char}`,
          lessonId: ch.firstLesson,
          category: 'Cấu tạo chữ Hán',
          catKey: 'structure',
          q: `Chữ “${ch.char}” (${ch.py}) thuộc kiểu kết cấu chữ Hán nào?`,
          opts,
          ans: opts.indexOf(ch.s),
          exp: `Chữ “${ch.char}” có kết cấu ${ch.s} (${ch.c}), gồm ${ch.n} nét.`
        });
      });
    }

    const scopeIds = Array.isArray(lessonIds) && lessonIds.length ? lessonIds : allLessons.map(l => l.id);
    const difficultyFilter = difficulty || 'all'; // 'all' | 'easy' | 'medium' | 'hard'

    // 7. SBT HSK 1 (3.0) curated questions (Nối câu, Điền từ, Đọc hiểu)
    const sbtBank = (window.TCN.data && Array.isArray(window.TCN.data.sbtQuestions)) ? window.TCN.data.sbtQuestions : [];
    sbtBank.forEach((sq, sIdx) => {
      if (!scopeIds.includes(sq.lessonId)) return;
      const cat = sq.category || 'grammar';
      if (!enabledCats.has(cat)) return;
      candidates.push({
        id: `sbt_${sq.lessonId}_${sIdx}`,
        lessonId: sq.lessonId,
        category: sq.type === 'fill' ? 'Điền từ (SBT)' : (cat === 'reading' ? 'Đọc hiểu (SBT)' : 'Ngữ pháp (SBT)'),
        catKey: cat,
        difficulty: sq.difficulty || 'medium',
        qType: sq.type || 'choice',
        q: sq.q,
        opts: sq.opts,
        ans: sq.ans,
        exp: sq.exp
      });
    });

    // 8. Sentence scramble questions (Chỉ sinh khi bật 'scramble' — thuộc kỹ năng Viết / Sắp xếp câu)
    if (enabledCats.has('scramble')) {
      const multiWordSet = new Set(
        allVocab
          .map(v => (v.zh || '').replace(/[，。！？、,.!?“”"《》～\s]/g, ''))
          .filter(w => w.length >= 2 && w.length <= 4)
      );
      [
        '对不起', '没关系', '多少钱', '怎么样', '什么时候', '非常', '高兴', '认识',
        '老师', '学生', '同学', '朋友', '中国', '北京', '医院', '出租车', '面条儿',
        '一点儿', '星期天', '星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六',
        '上午', '中午', '下午', '今天', '明天', '昨天', '现在', '喜欢', '喝茶', '吃饭', '看书', '写字',
        '是的', '李文', '一飞', '王丽', '小明', '王老师', '张老师'
      ].forEach(w => multiWordSet.add(w));

      const zhSegmenter = (typeof Intl !== 'undefined' && Intl.Segmenter)
        ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
        : null;

      function segmentChineseSentence(cleanStr) {
        const chars = Array.from(cleanStr);
        const tokens = [];
        let i = 0;
        while (i < chars.length) {
          let matched = '';
          for (let len = Math.min(4, chars.length - i); len >= 2; len--) {
            const sub = chars.slice(i, i + len).join('');
            if (multiWordSet.has(sub)) {
              matched = sub;
              break;
            }
          }
          if (matched) {
            tokens.push(matched);
            i += Array.from(matched).length;
          } else if (zhSegmenter) {
            // Dùng Intl.Segmenter cho phần chưa khớp từ điển, nhưng chỉ lấy token đầu tiên rồi quét tiếp
            const rest = chars.slice(i).join('');
            const segs = Array.from(zhSegmenter.segment(rest));
            const first = segs[0] ? segs[0].segment : chars[i];
            tokens.push(first);
            i += Array.from(first).length;
          } else {
            tokens.push(chars[i]);
            i += 1;
          }
        }
        return tokens;
      }

      scopeLessons.forEach(l => {
        (l.dialogues || []).forEach((d, dIdx) => {
          (d.lines || []).forEach((ln, lnIdx) => {
            const rawZh = (ln.zh || '').trim();
            const clauses = rawZh.split(/[，。！？、,.!?“”"《》\s]+/).filter(Boolean);
            const clean = clauses.join('');
            const charLen = Array.from(clean).length;
            if (charLen >= 4 && charLen <= 12) {
              const chunks = [];
              clauses.forEach(cl => segmentChineseSentence(cl).forEach(tk => chunks.push(tk)));
              if (chunks.length >= 3) {
                candidates.push({
                  id: `scr_${l.id}_${dIdx}_${lnIdx}`,
                  lessonId: l.id,
                  category: 'Sắp xếp câu',
                  catKey: enabledCats.has('scramble') ? 'scramble' : 'grammar',
                  difficulty: charLen >= 8 ? 'hard' : 'medium',
                  qType: 'scramble',
                  q: `Sắp xếp các mảnh sau thành câu tiếng Trung đúng (Nghĩa: “${ln.vn}”):`,
                  speak: ln.zh,
                  chunks: shuffle(chunks.slice()),
                  targetStr: clean,
                  exp: `Câu chuẩn Bài ${l.id}: “${ln.zh}” (${ln.py}) — ${ln.vn}.`
                });
              }
            }
          });
        });
      });
    }

    // 9. Structured 5-skill x 3-difficulty Extra Question Bank
    if (includeExtraBank) {
      const structuredExtra = getStructuredQuestions({
        lessonIds: scopeIds,
        skills,
        difficulty: difficultyFilter,
        scopes: ['practice', 'supplement'],
        includeDrafts: true
      });
      structuredExtra.forEach(eq => {
        if (!skills && !enabledCats.has(eq.catKey)) return;
        // Trong chế độ Tự luyện trắc nghiệm thông thường, chỉ lấy câu có opts hoặc scramble
        if (mode === 'practice' && !skills && eq.qType !== 'choice' && eq.qType !== 'fill' && eq.qType !== 'scramble') return;
        // Tránh câu viết/nghe-viết không gợi ý ở Tự luyện nếu không bật writing/listening
        if (mode === 'practice' && !skills && eq.difficulty === 'hard' && eq.hintLevel === 'none' && eq.skill === 'writing') return;
        candidates.push({
          ...eq,
          chunks: eq.chunks ? shuffle(eq.chunks.slice()) : undefined,
          category: eq.category || (eq.skill === 'listening' ? 'Nghe hiểu' : eq.skill === 'reading' ? 'Đọc hiểu' : 'Luyện tập')
        });
      });
    }

    // Tag default difficulties & skills for auto-generated items & filter if requested
    candidates.forEach(c => {
      if (!c.skill) {
        if (c.catKey === 'listening' || c.isListening) c.skill = 'listening';
        else if (c.catKey === 'scramble' || c.qType === 'scramble' || c.qType === 'text') c.skill = 'writing';
        else if (c.qType === 'speaking') c.skill = 'speaking';
        else if (c.isTranslation) c.skill = 'translation';
        else c.skill = 'reading';
      }
      if (!c.difficulty) {
        if (c.catKey === 'vocab' || c.catKey === 'pinyin' || c.catKey === 'listening') c.difficulty = 'easy';
        else c.difficulty = 'medium';
      }
    });

    const skillFiltered = skillFilterSet
      ? candidates.filter(c => skillFilterSet.has(c.skill))
      : candidates;

    const filtered = difficultyFilter === 'all'
      ? skillFiltered
      : skillFiltered.filter(c => c.difficulty === difficultyFilter);

    // Balanced selection across enabled categories with difficulty ratio policy
    const byCat = {};
    filtered.forEach(c => {
      if (!byCat[c.catKey]) byCat[c.catKey] = [];
      byCat[c.catKey].push(c);
    });
    const catKeys = shuffle(Object.keys(byCat));
    const ratioResult = pickByDifficultyRatio(filtered, count, difficultyFilter, mode);
    const picked = [];
    const usedIds = new Set();

    // Ưu tiên cân bằng kỹ năng/chuyên mục trước, dựa trên kết quả phân tỷ lệ
    if (catKeys.length > 1 && difficultyFilter === 'all') {
      const targetPool = ratioResult.picked;
      const catBuckets = {};
      targetPool.forEach(c => {
        if (!catBuckets[c.catKey]) catBuckets[c.catKey] = [];
        catBuckets[c.catKey].push(c);
      });
      const bKeys = shuffle(Object.keys(catBuckets));
      let safety = 0;
      while (picked.length < count && safety < 200) {
        safety++;
        let added = false;
        for (const k of bKeys) {
          if (catBuckets[k].length && picked.length < count) {
            const item = catBuckets[k].pop();
            const key = item.id || item.q;
            if (!usedIds.has(key)) {
              picked.push(item);
              usedIds.add(key);
              added = true;
            }
          }
        }
        if (!added) break;
      }
    } else {
      ratioResult.picked.forEach(item => {
        if (picked.length < count) picked.push(item);
      });
    }

    picked._meta = {
      requestedCount: count,
      actualCount: picked.length,
      warnings: ratioResult.warnings,
      byDifficulty: ratioResult.byDifficulty
    };

    return picked;
  }

  /**
   * Compact, scalable dropdown lesson picker (auto-adapts when new lessons/HSK levels are added)
   */
  function mountLessonPicker(hostEl, options = {}) {
    if (!hostEl) return null;
    const minSelected = options.minSelected || 0;
    const initialIds = Array.isArray(options.initialIds) && options.initialIds.length
      ? options.initialIds
      : allLessons.map(l => l.id);
    const selected = new Set(initialIds.map(Number));
    let searchKeyword = '';
    let isOpen = false;

    function getSortedIds() {
      return Array.from(selected).sort((a, b) => a - b);
    }

    function formatSummary() {
      const ids = getSortedIds();
      if (ids.length === 0) return 'Chưa chọn bài nào';
      if (ids.length === allLessons.length) return `Tất cả (${allLessons.length} bài)`;
      if (ids.length <= 4) return ids.map(n => `Bài ${n}`).join(', ');
      return `${ids.length} bài (${ids.slice(0, 3).join(', ')}…)`;
    }

    // Tự động chia cụm 5 bài theo tổng số bài hiện có (sau này up thêm HSK 2/3 tự nhận luôn)
    const presetRanges = [];
    for (let start = 1; start <= allLessons.length; start += 5) {
      const end = Math.min(start + 4, allLessons.length);
      presetRanges.push({ label: `${start}–${end}`, start, end });
    }

    const wrap = document.createElement('div');
    wrap.className = 'tcn-lp-wrap';
    hostEl.innerHTML = '';
    hostEl.appendChild(wrap);

    function render() {
      wrap.classList.toggle('open', isOpen);
      const kw = searchKeyword.trim().toLowerCase();
      const filteredLessons = allLessons.filter(l => {
        if (!kw) return true;
        return (`bài ${l.id} ${l.zh || ''} ${l.vn || ''}`).toLowerCase().includes(kw);
      });

      wrap.innerHTML = `
        <button type="button" class="tcn-lp-trigger" aria-expanded="${isOpen}">
          <span class="tcn-lp-summary">📚 ${formatSummary()}</span>
          <span class="tcn-lp-caret">▾</span>
        </button>
        ${isOpen ? `
          <div class="tcn-lp-panel">
            ${allLessons.length > 10 ? `<input type="text" class="input tcn-lp-search" placeholder="Tìm nhanh (ví dụ: 5, 12, thời tiết...)" value="${searchKeyword.replace(/"/g, '&quot;')}">` : ''}
            <div class="tcn-lp-presets">
              <button type="button" class="btn btn-outline btn-xs tcn-lp-preset" data-p="all">Tất cả</button>
              ${presetRanges.map(r => `<button type="button" class="btn btn-outline btn-xs tcn-lp-preset" data-start="${r.start}" data-end="${r.end}">Bài ${r.label}</button>`).join('')}
              <button type="button" class="btn btn-outline btn-xs tcn-lp-preset" data-p="clear">Bỏ chọn</button>
            </div>
            <div class="tcn-lp-grid">
              ${filteredLessons.map(l => {
                const isSel = selected.has(l.id);
                return `
                  <button type="button" class="tcn-lp-chip ${isSel ? 'active' : ''}" data-lid="${l.id}" title="${l.zh || ''}">
                    <span>${isSel ? '☑' : '☐'}</span>
                    <span>Bài ${l.id}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="tcn-lp-foot">
              <span>${selected.size < minSelected ? `<span style="color:var(--terracotta-hover);font-weight:600;">Hãy chọn ít nhất ${minSelected} bài</span>` : `Đã chọn: <strong>${selected.size}/${allLessons.length}</strong> bài`}</span>
              <button type="button" class="btn btn-primary btn-xs tcn-lp-done">Xong</button>
            </div>
          </div>
        ` : ''}
      `;

      const trig = wrap.querySelector('.tcn-lp-trigger');
      trig.addEventListener('click', (e) => {
        e.stopPropagation();
        isOpen = !isOpen;
        render();
      });

      if (!isOpen) return;

      const searchEl = wrap.querySelector('.tcn-lp-search');
      if (searchEl) {
        searchEl.addEventListener('input', (e) => {
          searchKeyword = e.target.value;
          const pos = e.target.selectionStart;
          render();
          const nextSearch = wrap.querySelector('.tcn-lp-search');
          if (nextSearch) {
            nextSearch.focus();
            nextSearch.setSelectionRange(pos, pos);
          }
        });
      }

      wrap.querySelectorAll('.tcn-lp-preset').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const p = btn.getAttribute('data-p');
          selected.clear();
          if (p === 'all') {
            allLessons.forEach(l => selected.add(l.id));
          } else if (p === 'clear') {
            selected.clear();
          } else {
            const st = Number(btn.getAttribute('data-start'));
            const en = Number(btn.getAttribute('data-end'));
            allLessons.forEach(l => {
              if (l.id >= st && l.id <= en) selected.add(l.id);
            });
          }
          render();
          if (selected.size >= minSelected && typeof options.onChange === 'function') {
            options.onChange(getSortedIds());
          }
        });
      });

      wrap.querySelectorAll('.tcn-lp-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const lid = Number(btn.getAttribute('data-lid'));
          if (selected.has(lid)) selected.delete(lid);
          else selected.add(lid);
          render();
          if (selected.size >= minSelected && typeof options.onChange === 'function') {
            options.onChange(getSortedIds());
          }
        });
      });

      const doneBtn = wrap.querySelector('.tcn-lp-done');
      if (doneBtn) {
        doneBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (selected.size < minSelected) {
            if (window.TCN.toast) window.TCN.toast(`Hãy chọn ít nhất ${minSelected} bài học!`);
            return;
          }
          isOpen = false;
          render();
        });
      }
    }

    function onDocClick(e) {
      if (isOpen && !wrap.contains(e.target)) {
        isOpen = false;
        render();
      }
    }
    document.addEventListener('click', onDocClick);
    render();

    return {
      getSelectedIds: getSortedIds,
      destroy: () => document.removeEventListener('click', onDocClick)
    };
  }

  window.TCN.registry = {
    POS_FULL,
    stripTone,
    isHanzi,
    extractHanzi,
    allLessons,
    allVocab,
    vocabById,
    charDB,
    radicalDB,
    getCharInfo,
    getVocabCharBreakdowns,
    getLesson,
    getVocabByLessons,
    getCharactersByLessons,
    getRadicalExamples,
    getStructuredQuestions,
    pickByDifficultyRatio,
    mountLessonPicker,
    shuffle,
    generateQuestions
  };
})();
