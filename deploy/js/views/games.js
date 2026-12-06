/**
 * VIEW 5: VUI HỌC (#games)
 * 8 Interactive Games powered by centralized HSK 1 (3.0) data:
 * 1. Ghép từ tiếng Trung với nghĩa tiếng Việt (match)
 * 2. Chọn Pinyin đúng (pinyin)
 * 3. Nghe và chọn chữ (listen)
 * 4. Nhận diện chữ Hán (hanzi)
 * 5. Sắp xếp từ thành câu (sentence)
 * 6. Ghép bộ thủ với chữ (radical)
 * 7. Nhận diện cấu tạo chữ (structure)
 * 8. Ôn tập từ vựng nhanh - Phản xạ chuỗi (reflex)
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.games = function renderGames(mount, params, query) {
  const reg = window.TCN.registry;

  const GAME_LIST = [
    { id: 'match', icon: '🃏', title: 'Ghép chữ với nghĩa', desc: 'Chọn đúng cặp từ tiếng Trung và nghĩa tiếng Việt.' },
    { id: 'pinyin', icon: '🔤', title: 'Chọn Pinyin đúng', desc: 'Nhìn chữ Hán và chọn đúng phiên âm Pinyin kèm thanh điệu.' },
    { id: 'listen', icon: '🎧', title: 'Nghe và chọn chữ', desc: 'Nghe phát âm tiếng Trung và chọn nhanh chữ Hán tương ứng.' },
    { id: 'hanzi', icon: '漢', title: 'Nhận diện chữ Hán', desc: 'Đọc nghĩa tiếng Việt và chọn đúng chữ Hán chuẩn xác.' },
    { id: 'sentence', icon: '🧱', title: 'Sắp xếp từ thành câu', desc: 'Bấm chọn các mảnh từ đúng thứ tự ngữ pháp tiếng Trung.' },
    { id: 'radical', icon: '🧩', title: 'Ghép bộ thủ với chữ', desc: 'Nhận diện đúng bộ thủ tạo nên chữ Hán.' },
    { id: 'structure', icon: '🏛️', title: 'Nhận diện cấu tạo chữ', desc: 'Phân loại chữ độc thể, trái–phải, trên–dưới, bao quanh…' },
    { id: 'reflex', icon: '⚡', title: 'Ôn tập từ vựng nhanh', desc: 'Trả lời liên tiếp 10 câu kết hợp nghe & nghĩa để lập kỷ lục chuỗi đúng!' },
    { id: 'memory', icon: '🎴', title: 'Lật thẻ nhớ', desc: 'Tìm 6 cặp chữ Hán – nghĩa tiếng Việt với ít lượt lật nhất.' },
    { id: 'rain', icon: '🌧️', title: 'Mưa chữ Hán', desc: 'Chọn nhanh nghĩa đúng trước khi chữ Hán rơi chạm đáy!' }
  ];

  const SENTENCE_BANK = [
    { lesson: 1, words: ['王老师', '，', '您好', '！'], py: 'Wáng lǎoshī, nín hǎo!', vn: 'Chào cô Vương ạ!' },
    { lesson: 2, words: ['请问', '，', '你', '叫', '什么', '名字', '？'], py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, bạn tên là gì?' },
    { lesson: 2, words: ['很高兴', '认识', '你', '。'], py: 'Hěn gāoxìng rènshi nǐ.', vn: 'Rất vui được làm quen với bạn.' },
    { lesson: 3, words: ['我的', '中文老师', '也是', '中国人', '。'], py: 'Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.', vn: 'Giáo viên tiếng Trung của tôi cũng là người Trung Quốc.' },
    { lesson: 4, words: ['我家', '有', '四口', '人', '。'], py: 'Wǒ jiā yǒu sì kǒu rén.', vn: 'Nhà tôi có bốn người.' },
    { lesson: 5, words: ['我', '会', '做', '面条儿', '和', '饺子', '。'], py: 'Wǒ huì zuò miàntiáor hé jiǎozi.', vn: 'Tôi biết nấu mì và sủi cảo.' },
    { lesson: 6, words: ['我', '想', '去', '超市', '买', '牛奶', '。'], py: 'Wǒ xiǎng qù chāoshì mǎi niúnǎi.', vn: 'Tôi muốn đi siêu thị mua sữa.' },
    { lesson: 7, words: ['我', '晚上', '六点半', '下班', '。'], py: 'Wǒ wǎnshang liù diǎn bàn xiàbān.', vn: 'Tôi tan làm lúc 6 rưỡi tối.' },
    { lesson: 8, words: ['我爸爸', '也', '在', '医院', '工作', '。'], py: 'Wǒ bàba yě zài yīyuàn gōngzuò.', vn: 'Bố tôi cũng làm việc ở bệnh viện.' },
    { lesson: 9, words: ['我', '明天上午', '在学校', '学习', '。'], py: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.', vn: 'Sáng mai tôi học ở trường.' },
    { lesson: 10, words: ['这儿的', '苹果', '真', '便宜', '！'], py: 'Zhèr de píngguǒ zhēn piányi!', vn: 'Táo ở đây rẻ thật!' },
    { lesson: 11, words: ['弟弟', '还在', '睡觉', '呢', '。'], py: 'Dìdi hái zài shuìjiào ne.', vn: 'Em trai vẫn đang ngủ.' },
    { lesson: 12, words: ['昨天', '下雪', '了', '，', '太冷了', '！'], py: 'Zuótiān xià xuě le, tài lěng le!', vn: 'Hôm qua tuyết rơi rồi, lạnh quá!' },
    { lesson: 13, words: ['请', '给', '我', '一杯', '茶', '吧', '。'], py: 'Qǐng gěi wǒ yì bēi chá ba.', vn: 'Xin cho tôi một cốc trà nhé.' },
    { lesson: 14, words: ['我', '看了', '一个', '电影', '。'], py: 'Wǒ kànle yí gè diànyǐng.', vn: 'Tôi đã xem một bộ phim.' },
    { lesson: 15, words: ['我们', '在', '大兴机场', '见', '！'], py: 'Wǒmen zài Dàxīng Jīchǎng jiàn!', vn: 'Chúng ta hẹn gặp ở sân bay Đại Hưng!' }
  ];

  let activeGame = (params && params[0]) || 'match';
  if (!GAME_LIST.find(g => g.id === activeGame)) activeGame = 'match';
  const allLessonIds = reg.allLessons.map(l => l.id);
  const selectedLessons = new Set(allLessonIds);

  if (query && query.scope) {
    const sc = String(query.scope).trim();
    if (sc === '1-5') { selectedLessons.clear(); [1, 2, 3, 4, 5].forEach(n => selectedLessons.add(n)); }
    else if (sc === '6-10') { selectedLessons.clear(); [6, 7, 8, 9, 10].forEach(n => selectedLessons.add(n)); }
    else if (sc === '11-15') { selectedLessons.clear(); [11, 12, 13, 14, 15].forEach(n => selectedLessons.add(n)); }
    else if (sc !== 'all') {
      const nums = sc.split(',').map(Number).filter(n => n >= 1 && n <= 15);
      if (nums.length) { selectedLessons.clear(); nums.forEach(n => selectedLessons.add(n)); }
    }
  }

  function getScopeLessonIds() {
    if (selectedLessons.size === 0 || selectedLessons.size === allLessonIds.length) return null;
    return Array.from(selectedLessons).sort((a, b) => a - b);
  }

  function getScopeQueryString() {
    if (selectedLessons.size === 0 || selectedLessons.size === allLessonIds.length) return 'all';
    return Array.from(selectedLessons).sort((a, b) => a - b).join(',');
  }

  function renderLayout() {
    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap gap-sm items-center">
            <span class="tag tag-extended">VUI HỌC TƯƠNG TÁC</span>
            <span class="tag tag-pos">10 trò chơi ôn tập kiến thức HSK 1 (3.0)</span>
            <span class="tag tag-foundation">🪙 Thưởng Xu mỗi ván thắng</span>
          </div>
          <h1>Vui học tiếng Trung</h1>
          <p class="page-lead">10 trò chơi tương tác giúp nhớ từ, thanh điệu và cấu trúc câu (tối đa 60 Xu/ngày).</p>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="filter-bar">
            <strong>Phạm vi kiến thức:</strong>
            <div id="game-lesson-picker" style="min-width:0;width:min(280px, 100%);flex:1 1 220px;"></div>
            <button type="button" class="btn btn-outline btn-xs" id="game-share-btn" title="Sao chép link gửi trò chơi này cho học sinh">🔗 Copy link trò chơi</button>
            <span class="small-muted">Dữ liệu lấy trực tiếp từ kho tập trung — chọn từng bài bạn muốn ôn.</span>
          </div>

          <div class="tabs-bar">
            ${GAME_LIST.map(g => `
              <button type="button" class="tab-btn ${g.id === activeGame ? 'active' : ''}" data-gid="${g.id}">
                ${g.icon} ${g.title}
              </button>
            `).join('')}
          </div>

          <div id="game-stage"></div>
        </div>
      </section>
    `;

    reg.mountLessonPicker(mount.querySelector('#game-lesson-picker'), {
      minSelected: 1,
      initialIds: Array.from(selectedLessons),
      onChange: (ids) => {
        selectedLessons.clear();
        ids.forEach(n => selectedLessons.add(n));
        launchGame(mount.querySelector('#game-stage'));
      }
    });

    const gShareBtn = mount.querySelector('#game-share-btn');
    if (gShareBtn) {
      gShareBtn.addEventListener('click', () => {
        if (window.TCN.shareLink) {
          window.TCN.shareLink.copyHash(`#games/${activeGame}?scope=${getScopeQueryString()}`, 'Đã copy link trò chơi để gửi học sinh!');
        }
      });
    }

    mount.querySelectorAll('[data-gid]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGame = btn.getAttribute('data-gid');
        window.history.replaceState(null, '', `#games/${activeGame}`);
        renderLayout();
      });
    });

    launchGame(mount.querySelector('#game-stage'));
  }

  function launchGame(stage) {
    const lessonIds = getScopeLessonIds();
    const pool = reg.getVocabByLessons(lessonIds).filter(v => !v.zh.includes('～'));

    if (activeGame === 'match') {
      runMatchingGame(stage, pool);
    } else if (activeGame === 'sentence') {
      runSentenceGame(stage, lessonIds);
    } else if (activeGame === 'memory') {
      runMemoryGame(stage, pool);
    } else if (activeGame === 'rain') {
      runRainGame(stage, pool);
    } else if (activeGame === 'pinyin') {
      runChoiceGame(stage, {
        title: 'Trò chơi: Chọn Pinyin đúng',
        guide: 'Nhìn chữ Hán và chọn đúng phiên âm Pinyin có thanh điệu chính xác.',
        questions: reg.generateQuestions({ lessonIds, categories: ['pinyin'], count: 8 })
      });
    } else if (activeGame === 'listen') {
      runChoiceGame(stage, {
        title: 'Trò chơi: Nghe và phản xạ chọn chữ',
        guide: 'Bấm nút loa để nghe giọng đọc tiếng Trung và chọn chữ Hán khớp với âm thanh.',
        questions: reg.generateQuestions({ lessonIds, categories: ['listening'], count: 8 })
      });
    } else if (activeGame === 'hanzi') {
      const qs = reg.shuffle(pool).slice(0, 8).map(v => {
        const distractors = reg.shuffle(pool.filter(x => x.id !== v.id)).slice(0, 3).map(x => x.zh);
        const opts = reg.shuffle([v.zh, ...distractors]);
        return {
          category: `Bài ${v.lessonId}`,
          q: `Nghĩa tiếng Việt: “${v.vn}” (${v.py}) — Chữ Hán nào đúng?`,
          opts,
          ans: opts.indexOf(v.zh),
          exp: `${v.zh} (${v.py}) nghĩa là “${v.vn}”.`
        };
      });
      runChoiceGame(stage, {
        title: 'Trò chơi: Nhận diện chữ Hán',
        guide: 'Đọc nghĩa tiếng Việt và chọn đúng chữ Hán tương ứng.',
        questions: qs
      });
    } else if (activeGame === 'radical') {
      runChoiceGame(stage, {
        title: 'Trò chơi: Ghép bộ thủ với chữ Hán',
        guide: 'Quan sát chữ Hán và chọn đúng bộ thủ cấu tạo nên chữ đó.',
        questions: reg.generateQuestions({ lessonIds, categories: ['radical'], count: 8 })
      });
    } else if (activeGame === 'structure') {
      runChoiceGame(stage, {
        title: 'Trò chơi: Nhận diện cấu tạo chữ Hán',
        guide: 'Phân loại kết cấu không gian của chữ Hán (Độc thể, Trái – Phải, Trên – Dưới, Bao quanh...).',
        questions: reg.generateQuestions({ lessonIds, categories: ['structure'], count: 8 })
      });
    } else if (activeGame === 'reflex') {
      runChoiceGame(stage, {
        title: 'Trò chơi: Ôn tập từ vựng nhanh (10 câu hỗn hợp)',
        guide: 'Kết hợp nghĩa từ, Pinyin và nghe hiểu — thử đạt trọn vẹn 10/10 câu đúng!',
        questions: reg.generateQuestions({ lessonIds, categories: ['vocab', 'pinyin', 'listening'], count: 10 })
      });
    }
  }

  /* Game 1: Matching Pairs */
  function runMatchingGame(stage, pool) {
    const pairs = reg.shuffle(pool).slice(0, 6);
    const leftCards = reg.shuffle(pairs.map(p => ({ id: p.id, label: p.zh, sub: p.py })));
    const rightCards = reg.shuffle(pairs.map(p => ({ id: p.id, label: p.vn })));

    let selectedLeft = null;
    let selectedRight = null;
    let matchedIds = new Set();
    let score = 0;
    let mistakes = 0;
    let feedback = 'Chọn 1 thẻ chữ Hán bên trái và 1 thẻ nghĩa tiếng Việt bên phải để ghép đôi.';
    let feedbackOk = true;

    function draw() {
      const done = matchedIds.size === pairs.length;
      stage.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
            <div>
              <h3 class="serif" style="margin:0;">🃏 Ghép từ tiếng Trung với nghĩa tiếng Việt</h3>
              <p class="small-muted">Hướng dẫn: Chọn lần lượt một thẻ bên trái và thẻ nghĩa tương ứng bên phải.</p>
            </div>
            <div class="flex gap-sm items-center">
              <span class="tag tag-curriculum">Điểm: ${score}</span>
              <span class="tag tag-pos">Đã ghép: ${matchedIds.size}/${pairs.length}</span>
              <span class="tag tag-outscope">Sai: ${mistakes}</span>
            </div>
          </div>

          <div class="feedback-banner ${feedbackOk ? 'ok' : 'err'} mb-md" style="margin-top:0;">${feedback}</div>

          ${done ? `
            <div class="text-center" style="padding:1.5rem 0;">
              <h3 class="serif" style="font-size:1.7rem;margin:0 0 0.4rem;">🎉 Hoàn thành vòng ghép thẻ!</h3>
              <p class="small-muted">Tổng điểm: <strong>${score}</strong> · Số lần ghép nhầm: <strong>${mistakes}</strong></p>
              <button type="button" class="btn btn-primary mt-sm" id="match-replay">↻ Chơi ván mới</button>
            </div>
          ` : `
            <div class="match-grid">
              <div style="display:grid;gap:0.65rem;">
                ${leftCards.map(c => {
                  const isM = matchedIds.has(c.id);
                  const isS = selectedLeft === c.id;
                  return `
                    <button type="button" class="match-card ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-left="${c.id}" ${isM ? 'disabled' : ''}>
                      <span class="zh" style="font-size:1.35rem;font-weight:600;">${c.label}</span>
                      <span style="font-size:0.8rem;opacity:0.8;">${c.sub}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <div style="display:grid;gap:0.65rem;">
                ${rightCards.map(c => {
                  const isM = matchedIds.has(c.id);
                  const isS = selectedRight === c.id;
                  return `
                    <button type="button" class="match-card ${isM ? 'matched' : ''} ${isS ? 'selected' : ''}" data-right="${c.id}" ${isM ? 'disabled' : ''}>
                      <span style="font-size:0.95rem;font-weight:500;">${c.label}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
            <div class="text-center mt-md">
              <button type="button" class="btn btn-outline btn-sm" id="match-replay">↻ Đổi bộ thẻ mới</button>
            </div>
          `}
        </div>
      `;

      stage.querySelectorAll('[data-left]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedLeft = btn.getAttribute('data-left');
          const word = pairs.find(p => p.id === selectedLeft);
          if (word) window.TCN.audio.speak(word.zh);
          checkPair();
        });
      });

      stage.querySelectorAll('[data-right]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedRight = btn.getAttribute('data-right');
          checkPair();
        });
      });

      const replay = stage.querySelector('#match-replay');
      if (replay) replay.addEventListener('click', () => runMatchingGame(stage, pool));
    }

    function checkPair() {
      if (selectedLeft && selectedRight) {
        if (selectedLeft === selectedRight) {
          matchedIds.add(selectedLeft);
          const item = pairs.find(p => p.id === selectedLeft);
          score += 10;
          feedback = `✓ Chính xác! ${item.zh} (${item.py}) = ${item.vn}`;
          feedbackOk = true;
          if (window.TCN.sfx) window.TCN.sfx.play('correct');
          if (matchedIds.size === pairs.length) {
            const accScore = Math.max(0, pairs.length - Math.floor(mistakes / 2));
            window.TCN.store.recordTestResult({
              testId: 'game_match',
              title: 'Vui học: Ghép chữ với nghĩa',
              score: accScore,
              total: pairs.length,
              mode: 'practice'
            });
            if (window.TCN.sfx) window.TCN.sfx.play('win');
            if (accScore >= 4 && window.TCN.store.awardGameCoins) window.TCN.store.awardGameCoins(10, 'Ghép chữ với nghĩa');
          }
        } else {
          mistakes++;
          score = Math.max(0, score - 2);
          feedback = '✕ Hai thẻ chưa khớp nghĩa nhau, hãy thử lại nhé!';
          feedbackOk = false;
          if (window.TCN.sfx) window.TCN.sfx.play('wrong');
        }
        selectedLeft = null;
        selectedRight = null;
      }
      draw();
    }

    draw();
  }

  /* Game 5: Sentence Ordering */
  function runSentenceGame(stage, lessonIds) {
    const scrQs = reg.generateQuestions({ lessonIds: lessonIds || null, categories: ['scramble'], count: 6 });
    let roundList = scrQs.map(q => ({
      lesson: q.lessonId,
      words: q.chunks || [],
      zh: q.targetStr,
      py: '',
      vn: (q.q || '').replace(/^Sắp xếp các mảnh sau thành câu tiếng Trung đúng \(Nghĩa:\s*“?/, '').replace(/”\):?$/, '')
    })).filter(x => x.words.length >= 2);
    if (roundList.length < 6) {
      const filtered = lessonIds
        ? SENTENCE_BANK.filter(s => lessonIds.includes(s.lesson))
        : SENTENCE_BANK;
      const usedZh = new Set(roundList.map(r => r.zh));
      reg.shuffle(filtered).forEach(s => {
        if (roundList.length < 6 && !usedZh.has(s.zh)) {
          usedZh.add(s.zh);
          roundList.push(s);
        }
      });
    }
    roundList = reg.shuffle(roundList).slice(0, 6);
    let idx = 0;
    let score = 0;
    let bank = [];
    let chosen = [];
    let checked = false;
    let isCorrect = false;

    function loadRound() {
      const cur = roundList[idx];
      bank = reg.shuffle(cur.words.map((w, i) => ({ id: i, text: w })));
      chosen = [];
      checked = false;
      isCorrect = false;
      draw();
    }

    function draw() {
      if (idx >= roundList.length) {
        stage.innerHTML = `
          <div class="quiz-box text-center">
            <h3 class="serif" style="font-size:1.8rem;margin:0 0 0.5rem;">🎉 Hoàn thành sắp xếp câu!</h3>
            <p>Bạn xếp đúng <strong>${score} / ${roundList.length}</strong> câu tiếng Trung.</p>
            <button type="button" class="btn btn-primary mt-sm" id="sent-replay">↻ Chơi lại vòng mới</button>
          </div>
        `;
        stage.querySelector('#sent-replay').addEventListener('click', () => runSentenceGame(stage, lessonIds));
        return;
      }

      const cur = roundList[idx];
      const targetStr = cur.words.join('');

      stage.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-md">
            <div>
              <h3 class="serif" style="margin:0;">🧱 Sắp xếp từ thành câu hoàn chỉnh</h3>
              <p class="small-muted">Hướng dẫn: Bấm vào từng mảnh từ bên dưới để ghép thành câu đúng nghĩa tiếng Việt.</p>
            </div>
            <div class="flex gap-sm">
              <span class="tag tag-pos">Câu ${idx + 1}/${roundList.length}</span>
              <span class="tag tag-curriculum">Đúng: ${score}</span>
            </div>
          </div>

          <div class="card card-sand mb-md">
            <span class="tag tag-foundation">Bài ${cur.lesson}</span>
            <p style="font-size:1.05rem;font-weight:600;margin:0.45rem 0 0.25rem;">Nghĩa tiếng Việt: “${cur.vn}”</p>
            <div class="mt-sm">${window.TCN.audio.renderButton(targetStr, 'Gợi ý: Nghe câu mẫu', 'btn-xs')}</div>
          </div>

          <strong class="small-muted">Câu bạn đang ghép (bấm vào từ để trả lại):</strong>
          <div class="answer-tray" id="sent-answer">
            ${chosen.length
              ? chosen.map((c, i) => `<button type="button" class="word-chip" data-remove="${i}" ${checked ? 'disabled' : ''}>${c.text}</button>`).join('')
              : '<span class="small-muted">Chưa chọn từ nào…</span>'}
          </div>

          <strong class="small-muted">Kho từ gợi ý:</strong>
          <div class="word-bank" id="sent-bank">
            ${bank.map((c, i) => `<button type="button" class="word-chip" data-pick="${i}" ${checked ? 'disabled' : ''}>${c.text}</button>`).join('')}
          </div>

          ${checked ? `
            <div class="feedback-banner ${isCorrect ? 'ok' : 'err'}">
              <strong>${isCorrect ? '✓ Chính xác!' : '✕ Chưa đúng thứ tự.'}</strong>
              <div class="zh" style="font-size:1.15rem;margin-top:0.3rem;">Đáp án chuẩn: ${targetStr}</div>
              <div class="pinyin" style="font-size:0.86rem;">${cur.py}</div>
            </div>
          ` : ''}

          <div class="flex flex-wrap justify-between gap-sm mt-md">
            <button type="button" class="btn btn-outline btn-sm" id="sent-reset" ${checked ? 'disabled' : ''}>Xếp lại câu này</button>
            ${!checked
              ? `<button type="button" class="btn btn-primary btn-sm" id="sent-check" ${bank.length > 0 ? 'disabled' : ''}>Kiểm tra đáp án</button>`
              : `<button type="button" class="btn btn-primary btn-sm" id="sent-next">${idx < roundList.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả →'}</button>`}
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-pick'));
          chosen.push(bank.splice(i, 1)[0]);
          draw();
        });
      });

      stage.querySelectorAll('[data-remove]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-remove'));
          bank.push(chosen.splice(i, 1)[0]);
          draw();
        });
      });

      const resetBtn = stage.querySelector('#sent-reset');
      if (resetBtn) resetBtn.addEventListener('click', loadRound);

      const checkBtn = stage.querySelector('#sent-check');
      if (checkBtn) checkBtn.addEventListener('click', () => {
        const built = chosen.map(c => c.text).join('');
        isCorrect = built === targetStr;
        if (isCorrect) score++;
        checked = true;
        window.TCN.audio.speak(targetStr);
        draw();
      });

      const nextBtn = stage.querySelector('#sent-next');
      if (nextBtn) nextBtn.addEventListener('click', () => {
        idx++;
        if (idx < roundList.length) loadRound();
        else {
          window.TCN.store.recordTestResult({
            testId: 'game_sentence',
            title: 'Vui học: Sắp xếp từ thành câu',
            score,
            total: roundList.length,
            mode: 'practice'
          });
          if (window.TCN.sfx) window.TCN.sfx.play(score >= 4 ? 'win' : 'click');
          if (score >= 4 && window.TCN.store.awardGameCoins) {
            window.TCN.store.awardGameCoins(10, 'Sắp xếp câu');
          }
          draw();
        }
      });
    }

    loadRound();
  }

  /* Reusable Fast Interactive Choice Game (Games 2, 3, 4, 6, 7, 8) */
  function runChoiceGame(stage, { title, guide, questions }) {
    window.TCN.quizEngine.mountQuiz(stage, {
      testId: `game_${activeGame}`,
      title,
      subtitle: guide,
      questions,
      initialMode: 'practice',
      allowModeSwitch: false,
      onRetry: () => launchGame(stage)
    });
  }

  /* Game 9: Lật thẻ nhớ (Memory Flip) */
  function runMemoryGame(stage, pool) {
    const picked = reg.shuffle(pool).slice(0, 6);
    const cards = reg.shuffle(
      picked.flatMap(v => [
        { uid: `${v.id}_zh`, pairId: v.id, label: v.zh, sub: v.py, isZh: true },
        { uid: `${v.id}_vn`, pairId: v.id, label: v.vn || v.meaning || '', sub: '', isZh: false }
      ])
    );
    let flipped = [];
    let matched = new Set();
    let moves = 0;
    let locked = false;

    function draw() {
      const done = matched.size === picked.length;
      stage.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div>
              <h3 class="serif" style="margin:0;">🎴 Trò chơi 9: Lật thẻ nhớ (6 cặp)</h3>
              <span class="small-muted">Tìm cặp Chữ Hán – Nghĩa tiếng Việt trùng khớp nhau.</span>
            </div>
            <div class="flex gap-sm items-center">
              <span class="tag tag-pos">Lượt lật: <strong>${moves}</strong></span>
              <span class="tag tag-foundation">Đã ghép: <strong>${matched.size}/${picked.length}</strong></span>
              <button type="button" class="btn btn-xs btn-outline" id="mem-replay">↻ Chơi mới</button>
            </div>
          </div>
          ${done ? `
            <div class="feedback-banner ok" style="margin-bottom:1rem;">
              <strong>🎉 Tuyệt vời!</strong> Bạn đã lật xong 6 cặp thẻ sau ${moves} lượt!
            </div>
          ` : ''}
          <div class="mem-grid">
            ${cards.map(c => {
              const isOpen = flipped.includes(c.uid) || matched.has(c.pairId);
              const isMatched = matched.has(c.pairId);
              return `
                <button type="button" class="mem-card ${isOpen ? 'open' : ''} ${isMatched ? 'matched' : ''}" data-uid="${c.uid}" ${isOpen || locked ? 'disabled' : ''}>
                  ${isOpen
                    ? `<span class="${c.isZh ? 'zh mem-zh' : 'mem-vn'}">${c.label}</span>${c.sub ? `<span class="mem-py">${c.sub}</span>` : ''}`
                    : `<span class="mem-back">小字</span>`
                  }
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      const replay = stage.querySelector('#mem-replay');
      if (replay) replay.addEventListener('click', () => runMemoryGame(stage, pool));

      stage.querySelectorAll('[data-uid]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          const uid = btn.getAttribute('data-uid');
          if (flipped.includes(uid)) return;
          if (window.TCN.sfx) window.TCN.sfx.play('click');
          flipped.push(uid);
          if (flipped.length === 2) {
            moves++;
            const c1 = cards.find(x => x.uid === flipped[0]);
            const c2 = cards.find(x => x.uid === flipped[1]);
            if (c1 && c2 && c1.pairId === c2.pairId) {
              matched.add(c1.pairId);
              flipped = [];
              if (window.TCN.sfx) window.TCN.sfx.play('correct');
              if (matched.size === picked.length) {
                window.TCN.store.recordTestResult({
                  testId: 'game_memory',
                  title: 'Vui học: Lật thẻ nhớ',
                  score: picked.length,
                  total: picked.length,
                  mode: 'practice'
                });
                if (window.TCN.sfx) window.TCN.sfx.play('win');
                if (window.TCN.store.awardGameCoins) window.TCN.store.awardGameCoins(10, 'Lật thẻ nhớ');
              }
              draw();
            } else {
              locked = true;
              if (window.TCN.sfx) window.TCN.sfx.play('wrong');
              draw();
              setTimeout(() => {
                flipped = [];
                locked = false;
                draw();
              }, 750);
            }
          } else {
            draw();
          }
        });
      });
    }

    draw();
  }

  /* Game 10: Mưa chữ Hán (Hanzi Rain) */
  function runRainGame(stage, pool) {
    const rounds = reg.shuffle(pool).slice(0, 8);
    let idx = 0;
    let score = 0;
    let dropY = 0;
    let timerId = null;
    let finished = false;
    let currentOpts = [];

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function loadDrop() {
      stopTimer();
      if (idx >= rounds.length) {
        finished = true;
        window.TCN.store.recordTestResult({
          testId: 'game_rain',
          title: 'Vui học: Mưa chữ Hán',
          score,
          total: rounds.length,
          mode: 'practice'
        });
        if (window.TCN.sfx) window.TCN.sfx.play(score >= 5 ? 'win' : 'click');
        if (score >= 5 && window.TCN.store.awardGameCoins) {
          window.TCN.store.awardGameCoins(10, 'Mưa chữ Hán');
        }
        draw();
        return;
      }
      const cur = rounds[idx];
      const wrongs = reg.shuffle(pool.filter(x => x.id !== cur.id)).slice(0, 3);
      currentOpts = reg.shuffle([cur, ...wrongs]);
      dropY = 0;
      draw();
      timerId = setInterval(() => {
        if (!document.body.contains(stage)) {
          stopTimer();
          return;
        }
        if (paused) return;
        dropY += 2.6;
        const dropEl = stage.querySelector('#rain-drop-word');
        if (dropEl) dropEl.style.top = `${Math.min(82, dropY)}%`;
        if (dropY >= 82) {
          stopTimer();
          if (window.TCN.sfx) window.TCN.sfx.play('wrong');
          if (window.TCN.toast) window.TCN.toast(`Hụt mất rồi! ${cur.zh} = ${cur.vn || cur.meaning || ''}`);
          idx++;
          loadDrop();
        }
      }, 150);
    }

    function draw() {
      if (finished) {
        stage.innerHTML = `
          <div class="quiz-box text-center">
            <h3 class="serif" style="font-size:1.75rem;margin:0 0 0.5rem;">🌧️ Kết thúc Mưa chữ Hán!</h3>
            <p>Bạn bắt đúng <strong>${score} / ${rounds.length}</strong> chữ trước khi chạm đáy.</p>
            <button type="button" class="btn btn-primary mt-sm" id="rain-replay">↻ Chơi lại lượt mới</button>
          </div>
        `;
        const replay = stage.querySelector('#rain-replay');
        if (replay) replay.addEventListener('click', () => runRainGame(stage, pool));
        return;
      }

      const cur = rounds[idx];
      stage.innerHTML = `
        <div class="quiz-box">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
            <div>
              <h3 class="serif" style="margin:0;">🌧️ Trò chơi 10: Mưa chữ Hán</h3>
              <span class="small-muted">Chọn nhanh nghĩa đúng trước khi chữ rơi chạm đáy!</span>
            </div>
            <div class="flex flex-wrap gap-sm items-center">
              <button type="button" class="btn btn-xs ${paused ? 'btn-primary' : 'btn-outline'}" id="rain-pause-btn">${paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>
              <span class="tag tag-pos">Chữ: ${idx + 1}/${rounds.length}</span>
              <span class="tag tag-foundation">Đúng: ${score}</span>
            </div>
          </div>

          <div class="rain-arena">
            <div class="rain-drop-word" id="rain-drop-word" style="top:${dropY}%;">
              <span class="zh">${cur.zh}</span>
              <span class="rain-py">${cur.py}</span>
            </div>
            <div class="rain-floor">Vùng chạm đáy</div>
          </div>

          <div class="rain-opts">
            ${currentOpts.map(o => `
              <button type="button" class="btn btn-outline rain-opt-btn" data-rain-id="${o.id}">${o.vn || o.meaning || ''}</button>
            `).join('')}
          </div>
        </div>
      `;

      const pauseBtn = stage.querySelector('#rain-pause-btn');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          paused = !paused;
          pauseBtn.textContent = paused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
          pauseBtn.className = `btn btn-xs ${paused ? 'btn-primary' : 'btn-outline'}`;
        });
      }

      stage.querySelectorAll('[data-rain-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (paused) return;
          stopTimer();
          const picked = btn.getAttribute('data-rain-id');
          if (picked === cur.id) {
            score++;
            if (window.TCN.sfx) window.TCN.sfx.play('correct');
          } else {
            if (window.TCN.sfx) window.TCN.sfx.play('wrong');
            if (window.TCN.toast) window.TCN.toast(`Chưa đúng! ${cur.zh} = ${cur.vn || cur.meaning || ''}`);
          }
          idx++;
          loadDrop();
        });
      });
    }

    loadDrop();
  }

  renderLayout();
};
