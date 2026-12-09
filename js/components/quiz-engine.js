/**
 * Reusable Quiz Engine supporting:
 * - Practice Mode (Chế độ luyện tập): immediate feedback + explanation after each question
 * - Exam Mode (Chế độ kiểm tra): submit all at once -> score, right/wrong count, full answer review & personalized study recommendations
 */
window.TCN = window.TCN || {};

(function () {
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function formatQuizOption(text) {
    const str = String(text ?? '');
    if (!/[\u4e00-\u9fff]/.test(str)) {
      return `<span>${str}</span>`;
    }
    const trimmed = str.trim();
    if (/^[\u4e00-\u9fff]$/.test(trimmed)) {
      return `<span class="zh quiz-opt-single-zh">${trimmed}</span>`;
    }
    return str.replace(/[\u4e00-\u9fff]+/g, m => `<span class="zh">${m}</span>`);
  }

  function mountQuiz(container, config) {
    const {
      testId = 'custom',
      title = 'Bài kiểm tra',
      subtitle = '',
      questions = [],
      initialMode = 'practice', // 'practice' | 'exam'
      allowModeSwitch = true,
      timeLimitMinutes = 0,
      singleAttempt = false,
      onComplete = null,
      onRetry = null
    } = config;

    if (!questions.length) {
      container.innerHTML = `<div class="empty-state">Chưa đủ câu hỏi cho phạm vi đã chọn. Hãy mở rộng thêm bài học hoặc danh mục kiến thức.</div>`;
      return;
    }

    let mode = initialMode;
    let currentIdx = 0;
    let answers = new Array(questions.length).fill(null);
    let scramblePicks = questions.map(() => []); // array of chosen chunk indices per question
    let audioRecordings = new Array(questions.length).fill(null); // base64 audio data URL per speaking question
    let recordingIdx = -1;
    let activeRecorder = null;
    let activeStream = null;
    let submitted = false;
    const totalSeconds = Math.max(0, Math.round((Number(timeLimitMinutes) || 0) * 60));
    let secondsLeft = totalSeconds;
    let timerId = null;
    const startedAt = Date.now();

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function fmtTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    if (totalSeconds > 0) {
      timerId = setInterval(() => {
        if (!document.body.contains(container) || submitted) {
          stopTimer();
          return;
        }
        secondsLeft = Math.max(0, secondsLeft - 1);
        const el = container.querySelector('#quiz-countdown-badge');
        if (el) {
          el.textContent = `⏱ ${fmtTime(secondsLeft)}`;
          el.classList.toggle('is-urgent', secondsLeft <= 60);
        }
        if (secondsLeft === 0) {
          stopTimer();
          if (window.TCN.toast) window.TCN.toast('⏰ Hết giờ làm bài! Hệ thống đang tự động nộp bài...');
          finalizeQuiz();
        }
      }, 1000);
    }

    function isManualReviewQuestion(q) {
      return Boolean(q && (q.qType === 'speaking' || q.skillId === 'translation' || q.isTranslation));
    }

    function stopActiveRecording() {
      if (activeRecorder && activeRecorder.state !== 'inactive') {
        try { activeRecorder.stop(); } catch (e) {}
      }
      if (activeStream) {
        try { activeStream.getTracks().forEach(t => t.stop()); } catch (e) {}
        activeStream = null;
      }
      recordingIdx = -1;
    }

    async function startRecordingForQuestion(qIdx) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        if (window.TCN.toast) window.TCN.toast('Trình duyệt không hỗ trợ ghi âm micro — bạn có thể bấm nút xác nhận đã đọc to.');
        return;
      }
      stopActiveRecording();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        activeStream = stream;
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
        const recOpts = mime ? { mimeType: mime, audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 };
        let rec;
        try {
          rec = new MediaRecorder(stream, recOpts);
        } catch (optErr) {
          rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        }
        const chunks = [];
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        rec.onstop = () => {
          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          const reader = new FileReader();
          reader.onloadend = () => {
            audioRecordings[qIdx] = reader.result;
            answers[qIdx] = '__RECORDED__';
            if (activeStream) {
              try { activeStream.getTracks().forEach(t => t.stop()); } catch (e) {}
              activeStream = null;
            }
            recordingIdx = -1;
            if (window.TCN.sfx) window.TCN.sfx.play('correct');
            render();
          };
          reader.readAsDataURL(blob);
        };
        activeRecorder = rec;
        recordingIdx = qIdx;
        rec.start();
        render();
      } catch (err) {
        if (window.TCN.toast) window.TCN.toast('Không mở được micro. Hãy cấp quyền micro hoặc dùng nút xác nhận đã đọc.');
      }
    }

    function normalizeAnswerText(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/[.,!?;:'"“”‘’。，！？、\s]+/g, ' ')
        .trim();
    }

    function isQuestionCorrect(q, userAns) {
      if (q.qType === 'scramble') {
        return typeof userAns === 'string' && userAns.length > 0 && userAns === q.targetStr;
      }
      if (q.qType === 'speaking') {
        return Boolean(userAns && (userAns === '__SPOKEN__' || String(userAns).trim().length > 0));
      }
      if (q.qType === 'text') {
        const u = normalizeAnswerText(userAns);
        if (!u) return false;
        const candidates = (q.acceptedTexts && q.acceptedTexts.length ? q.acceptedTexts : [q.expectedText || ''])
          .map(normalizeAnswerText)
          .filter(Boolean);
        if (candidates.includes(u)) return true;
        // Nếu là dịch Trung -> Việt, cho phép khớp từ khóa chính (>= 60% từ trùng khớp)
        if (q.isTranslation && candidates[0]) {
          const refWords = candidates[0].split(' ').filter(w => w.length >= 2);
          if (refWords.length >= 2) {
            const hit = refWords.filter(w => u.includes(w)).length;
            return hit / refWords.length >= 0.6;
          }
        }
        return false;
      }
      return userAns === q.ans;
    }

    function render() {
      if (submitted) {
        renderSummary();
        return;
      }

      if (mode === 'practice') {
        renderPracticeQuestion();
      } else {
        renderExamAll();
      }
    }

    function renderHeaderBar() {
      const answeredCount = answers.filter(a => a !== null).length;
      const pct = Math.round((answeredCount / questions.length) * 100);
      return `
        <div class="flex flex-wrap items-center justify-between gap-sm mb-md" style="padding-bottom:0.9rem;border-bottom:1px solid var(--sand);">
          <div>
            <h3 class="serif" style="margin:0;font-size:1.35rem;">${title}</h3>
            ${subtitle ? `<p class="small-muted">${subtitle}</p>` : ''}
          </div>
          ${allowModeSwitch ? `
            <div class="flex gap-sm">
              <button type="button" class="btn btn-sm ${mode === 'practice' ? 'btn-secondary' : 'btn-outline'}" data-switch-mode="practice">Chế độ luyện tập</button>
              <button type="button" class="btn btn-sm ${mode === 'exam' ? 'btn-secondary' : 'btn-outline'}" data-switch-mode="exam">Chế độ kiểm tra</button>
            </div>
          ` : ''}
        </div>
        <div class="mb-md">
          <div class="flex justify-between items-center small-muted mb-sm">
            <span>Tiến độ: ${answeredCount}/${questions.length} câu</span>
            <div class="flex items-center gap-sm">
              ${totalSeconds > 0 ? `<span class="quiz-countdown-badge ${secondsLeft <= 60 ? 'is-urgent' : ''}" id="quiz-countdown-badge">⏱ ${fmtTime(secondsLeft)}</span>` : ''}
              <span>${mode === 'practice' ? 'Phản hồi ngay từng câu' : 'Nộp bài mới chấm điểm'}</span>
            </div>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }

    function bindModeButtons() {
      container.querySelectorAll('[data-switch-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.getAttribute('data-switch-mode');
          if (nextMode !== mode) {
            mode = nextMode;
            answers = new Array(questions.length).fill(null);
            currentIdx = 0;
            submitted = false;
            render();
          }
        });
      });
    }

    function renderScrambleBlock(q, qIdx, disabled) {
      const picks = scramblePicks[qIdx] || [];
      return `
        <div class="scramble-area">
          <div class="scramble-answer-box">
            ${picks.length
              ? picks.map((chunkIdx, pos) => `<button type="button" class="btn btn-sm btn-secondary scramble-chip" data-scr-remove="${qIdx}:${pos}" ${disabled ? 'disabled' : ''}>${q.chunks[chunkIdx]}</button>`).join('')
              : `<span class="small-muted">Bấm các mảnh từ bên dưới theo đúng thứ tự câu…</span>`
            }
          </div>
          <div class="scramble-bank">
            ${q.chunks.map((txt, cIdx) => {
              const used = picks.includes(cIdx);
              return `<button type="button" class="btn btn-sm btn-outline scramble-chip ${used ? 'used' : ''}" data-scr-pick="${qIdx}:${cIdx}" ${used || disabled ? 'disabled' : ''}>${txt}</button>`;
            }).join('')}
          </div>
          ${picks.length && !disabled ? `<div class="mt-sm"><button type="button" class="btn btn-xs btn-soft" data-scr-clear="${qIdx}">↺ Xóa xếp lại</button></div>` : ''}
        </div>
      `;
    }

    function bindScrambleEvents(onChanged) {
      container.querySelectorAll('[data-scr-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [qi, ci] = btn.getAttribute('data-scr-pick').split(':').map(Number);
          const q = questions[qi];
          if (!scramblePicks[qi].includes(ci)) {
            scramblePicks[qi].push(ci);
            if (window.TCN.sfx) window.TCN.sfx.play('click');
            const built = scramblePicks[qi].map(idx => q.chunks[idx]).join('');
            answers[qi] = scramblePicks[qi].length === q.chunks.length ? built : null;
            if (onChanged) onChanged(qi);
            render();
          }
        });
      });
      container.querySelectorAll('[data-scr-remove]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [qi, pos] = btn.getAttribute('data-scr-remove').split(':').map(Number);
          scramblePicks[qi].splice(pos, 1);
          const q = questions[qi];
          const built = scramblePicks[qi].map(idx => q.chunks[idx]).join('');
          answers[qi] = scramblePicks[qi].length === q.chunks.length ? built : null;
          render();
        });
      });
      container.querySelectorAll('[data-scr-clear]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-scr-clear'));
          scramblePicks[qi] = [];
          answers[qi] = null;
          render();
        });
      });
    }

    function renderPracticeQuestion() {
      const q = questions[currentIdx];
      const chosen = answers[currentIdx];
      const isAnswered = chosen !== null;
      const isCorrect = isAnswered && isQuestionCorrect(q, chosen);

      container.innerHTML = `
        <div class="quiz-box">
          ${renderHeaderBar()}
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <span class="tag tag-pos">Câu ${currentIdx + 1} / ${questions.length}</span>
            ${q.category ? `<span class="tag tag-foundation">${q.category}</span>` : ''}
          </div>

          <p style="font-size:1.1rem;font-weight:600;margin:0.5rem 0 0.85rem;">${q.q}</p>
          ${q.speak ? `<div class="mb-md">${window.TCN.audio.renderButton(q.speak, q.isListening ? 'Bấm để nghe câu hỏi' : 'Nghe phát âm')}</div>` : ''}

          <div>
            ${q.qType === 'scramble'
              ? renderScrambleBlock(q, currentIdx, isAnswered)
              : q.opts.map((opt, idx) => {
                  let cls = 'quiz-option';
                  if (isAnswered) {
                    if (idx === q.ans) cls += ' correct';
                    else if (idx === chosen) cls += ' wrong';
                  }
                  return `
                    <button type="button" class="${cls}" data-opt-idx="${idx}" ${isAnswered ? 'disabled' : ''}>
                      <span class="quiz-opt-letter">${LETTERS[idx]}</span>
                      <span style="font-size:1.02rem;">${formatQuizOption(opt)}</span>
                    </button>
                  `;
                }).join('')}
          </div>

          ${isAnswered ? `
            <div class="feedback-banner ${isCorrect ? 'ok' : 'err'}">
              <strong>${isCorrect ? '✓ Chính xác!' : '✕ Chưa chính xác.'}</strong>
              ${!isCorrect ? ` Đáp án đúng: <strong>${q.qType === 'scramble' ? formatQuizOption(q.targetStr) : `${LETTERS[q.ans]}. ${formatQuizOption(q.opts[q.ans])}`}</strong>.` : ''}
              <div style="margin-top:0.35rem;">${q.exp || ''}</div>
            </div>
          ` : ''}

          <div class="flex justify-between items-center mt-md">
            <button type="button" class="btn btn-outline btn-sm" id="q-prev" ${currentIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
            ${currentIdx < questions.length - 1
              ? `<button type="button" class="btn btn-primary btn-sm" id="q-next" ${!isAnswered ? 'disabled' : ''}>Câu tiếp theo →</button>`
              : `<button type="button" class="btn btn-primary btn-sm" id="q-finish" ${!isAnswered ? 'disabled' : ''}>Xem tổng kết →</button>`}
          </div>
        </div>
      `;

      bindModeButtons();
      bindScrambleEvents((qi) => {
        const curQ = questions[qi];
        if (answers[qi] !== null && window.TCN.sfx) {
          window.TCN.sfx.play(isQuestionCorrect(curQ, answers[qi]) ? 'correct' : 'wrong');
        }
      });
      container.querySelectorAll('[data-opt-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.getAttribute('data-opt-idx'));
          answers[currentIdx] = picked;
          if (window.TCN.sfx) {
            window.TCN.sfx.play(picked === q.ans ? 'correct' : 'wrong');
          }
          if (q.vocabId && picked !== q.ans) {
            window.TCN.store.addMistake(q.vocabId);
          }
          render();
        });
      });
      const prevBtn = container.querySelector('#q-prev');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (currentIdx > 0) { currentIdx--; render(); } });
      const nextBtn = container.querySelector('#q-next');
      if (nextBtn) nextBtn.addEventListener('click', () => { currentIdx++; render(); });
      const finBtn = container.querySelector('#q-finish');
      if (finBtn) finBtn.addEventListener('click', finalizeQuiz);
    }

    function renderExamAll() {
      const answeredCount = answers.filter(a => a !== null && a !== '').length;
      let lastSkill = '';
      container.innerHTML = `
        <div class="quiz-box">
          ${renderHeaderBar()}
          <div style="display:flex;flex-direction:column;gap:1.15rem;">
            ${questions.map((q, qIdx) => {
              let secHeader = '';
              if (q.skillTitle && q.skillTitle !== lastSkill) {
                lastSkill = q.skillTitle;
                secHeader = `<div class="quiz-skill-banner">${q.skillTitle}</div>`;
              }
              let bodyHtml = '';
              if (q.qType === 'scramble') {
                bodyHtml = renderScrambleBlock(q, qIdx, false);
              } else if (q.qType === 'text') {
                const val = typeof answers[qIdx] === 'string' ? answers[qIdx].replace(/"/g, '&quot;') : '';
                bodyHtml = `
                  <input type="text" class="input" data-q-text="${qIdx}" value="${val}" placeholder="${q.placeholder || 'Nhập câu trả lời của bạn...'}" style="width:100%;">
                `;
              } else if (q.qType === 'speaking') {
                const isRec = recordingIdx === qIdx;
                const recUrl = audioRecordings[qIdx];
                const spokenDone = Boolean(answers[qIdx]);
                bodyHtml = `
                  <div class="card card-sand" style="padding:0.85rem 1rem;">
                    ${q.promptZh ? `<div class="zh" style="font-size:1.35rem;font-weight:700;color:var(--navy);">${q.promptZh}</div>` : ''}
                    ${q.promptPy ? `<div class="pinyin" style="font-size:0.9rem;margin-top:0.15rem;">${q.promptPy}</div>` : ''}
                    ${q.promptVn ? `<div class="small-muted" style="font-size:0.86rem;margin-top:0.15rem;">Nghĩa: ${q.promptVn}</div>` : ''}
                    ${recUrl ? `
                      <div class="mt-sm">
                        <audio controls src="${recUrl}" style="width:100%;max-width:340px;height:36px;"></audio>
                      </div>
                    ` : ''}
                    <div class="flex flex-wrap gap-sm mt-sm">
                      ${isRec ? `
                        <button type="button" class="btn btn-sm btn-soft" data-q-rec-stop="${qIdx}">⏹ Dừng ghi âm (đang thu...)</button>
                      ` : `
                        <button type="button" class="btn btn-sm btn-primary" data-q-rec-start="${qIdx}">${recUrl ? '🔄 Ghi âm lại' : '🎙️ Ghi âm câu trả lời'}</button>
                      `}
                      ${!recUrl && !isRec ? `
                        <button type="button" class="btn btn-sm ${spokenDone ? 'btn-sage' : 'btn-outline'}" data-q-speak-done="${qIdx}">
                          ${spokenDone ? '✅ Đã đọc to (không ghi âm)' : '✅ Xác nhận đã đọc to'}
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `;
              } else {
                bodyHtml = (q.opts || []).map((opt, oIdx) => `
                  <button type="button" class="quiz-option ${answers[qIdx] === oIdx ? 'selected' : ''}" data-q="${qIdx}" data-o="${oIdx}">
                    <span class="quiz-opt-letter">${LETTERS[oIdx]}</span>
                    <span>${formatQuizOption(opt)}</span>
                  </button>
                `).join('');
              }

              return `
                ${secHeader}
                <div class="card" style="padding:1.1rem;">
                  <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
                    <strong>Câu ${qIdx + 1}/${questions.length}</strong>
                    ${q.category ? `<span class="tag tag-pos">${q.category}</span>` : ''}
                  </div>
                  <p style="margin:0.25rem 0 0.7rem;font-weight:600;">${q.q}</p>
                  ${q.speak ? `<div class="mb-sm">${window.TCN.audio.renderButton(q.speak, q.qType === 'speaking' ? 'Nghe mẫu' : 'Nghe âm thanh')}</div>` : ''}
                  <div>${bodyHtml}</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap justify-between items-center gap-sm mt-lg">
            <span class="small-muted" id="exam-answered-count">Đã làm ${answeredCount}/${questions.length} câu.</span>
            <button type="button" class="btn btn-primary" id="exam-submit-btn">Nộp bài &amp; Chấm điểm</button>
          </div>
        </div>
      `;

      bindModeButtons();
      bindScrambleEvents();
      container.querySelectorAll('[data-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-q'));
          const oi = Number(btn.getAttribute('data-o'));
          answers[qi] = oi;
          render();
        });
      });
      container.querySelectorAll('[data-q-text]').forEach(inp => {
        inp.addEventListener('input', () => {
          const qi = Number(inp.getAttribute('data-q-text'));
          answers[qi] = inp.value;
          const cntEl = container.querySelector('#exam-answered-count');
          if (cntEl) {
            const cnt = answers.filter(a => a !== null && a !== '').length;
            cntEl.textContent = `Đã làm ${cnt}/${questions.length} câu.`;
          }
        });
      });
      container.querySelectorAll('[data-q-rec-start]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-q-rec-start'));
          startRecordingForQuestion(qi);
        });
      });
      container.querySelectorAll('[data-q-rec-stop]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopActiveRecording();
        });
      });
      container.querySelectorAll('[data-q-speak-done]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-q-speak-done'));
          answers[qi] = '__SPOKEN__';
          if (window.TCN.sfx) window.TCN.sfx.play('correct');
          render();
        });
      });

      container.querySelector('#exam-submit-btn').addEventListener('click', () => {
        const unanswered = answers.filter(a => a === null || a === '').length;
        if (unanswered > 0 && !window.confirm(`Bạn còn ${unanswered} câu chưa làm. Bạn vẫn muốn nộp bài?`)) {
          return;
        }
        finalizeQuiz();
      });
    }

    function finalizeQuiz() {
      stopTimer();
      stopActiveRecording();
      submitted = true;
      let autoScore = 0;
      let autoTotal = 0;
      let manualTotal = 0;
      let savedMistakes = 0;

      const detailedAnswers = questions.map((q, i) => {
        const isManual = isManualReviewQuestion(q);
        const userAns = answers[i];
        let isOk = null;
        if (isManual) {
          manualTotal++;
        } else {
          autoTotal++;
          isOk = isQuestionCorrect(q, userAns);
          if (isOk) {
            autoScore++;
          } else if (q.vocabId) {
            window.TCN.store.addMistake(q.vocabId);
            savedMistakes++;
          }
        }
        return {
          index: i,
          skillId: q.skillId || '',
          skillTitle: q.skillTitle || '',
          category: q.category || '',
          qType: q.qType || 'choice',
          q: q.q,
          userAnswer: userAns,
          userLabel: q.qType === 'scramble'
            ? (userAns || '')
            : (q.qType === 'text' ? (userAns || '') : (q.qType === 'speaking' ? (audioRecordings[i] ? 'Đã ghi âm' : (userAns ? 'Đã xác nhận đọc' : '')) : (userAns !== null && q.opts ? `${LETTERS[userAns]}. ${q.opts[userAns]}` : ''))),
          audioUrl: audioRecordings[i] || null,
          expectedText: q.expectedText || q.targetStr || q.promptZh || (q.opts ? `${LETTERS[q.ans]}. ${q.opts[q.ans]}` : ''),
          isManual,
          isCorrect: isOk,
          tutorScore: isManual ? null : (isOk ? 1 : 0)
        };
      });

      const score = autoScore;
      const total = questions.length;
      const percent = total > 0 ? Math.round((score / total) * 100) : 0;
      const gradingStatus = manualTotal > 0 ? 'pending_review' : 'graded';
      const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      window.TCN.store.recordTestResult({
        testId,
        title,
        score,
        total,
        mode
      });
      if (window.TCN.sfx) {
        window.TCN.sfx.play(autoTotal === 0 || autoScore >= Math.ceil(autoTotal * 0.6) ? 'win' : 'click');
      }
      if (String(testId || '').startsWith('game_') && score >= Math.ceil(questions.length * 0.6) && window.TCN.store.awardGameCoins) {
        window.TCN.store.awardGameCoins(8, 'Hoàn thành trò chơi');
      }
      if (typeof onComplete === 'function') {
        onComplete({
          score,
          total,
          percent,
          durationSec,
          answers: detailedAnswers,
          gradingStatus,
          autoScore,
          autoTotal,
          manualTotal
        });
      }
      if (savedMistakes > 0 && window.TCN.toast) {
        window.TCN.toast(`Đã tự động lưu ${savedMistakes} từ trả lời sai vào Sổ từ hay sai 📌`);
      }
      render();
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderSummary() {
      let autoScore = 0;
      let autoTotal = 0;
      let manualTotal = 0;
      const wrongByCat = {};
      const statsByCat = {};
      const wrongLessons = new Set();

      questions.forEach((q, i) => {
        if (isManualReviewQuestion(q)) {
          manualTotal++;
        } else {
          autoTotal++;
          const cat = q.category || 'Kiến thức chung';
          if (!statsByCat[cat]) statsByCat[cat] = { total: 0, correct: 0 };
          statsByCat[cat].total++;
          if (isQuestionCorrect(q, answers[i])) {
            autoScore++;
            statsByCat[cat].correct++;
          } else {
            wrongByCat[cat] = (wrongByCat[cat] || 0) + 1;
            if (q.lessonId) wrongLessons.add(q.lessonId);
          }
        }
      });

      const catSummaryHtml = Object.keys(statsByCat).length > 1
        ? `<div class="card card-sand mt-md">
            <h4 class="serif" style="margin:0 0 0.5rem;">Đánh giá theo từng phần đã kiểm tra</h4>
            <div style="display:grid;gap:0.4rem;font-size:0.88rem;">
              ${Object.entries(statsByCat).map(([cat, st]) => {
                const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                const badgeCls = pct >= 80 ? 'tag-extended' : (pct >= 60 ? 'tag-foundation' : 'tag-outscope');
                const badgeTxt = pct >= 80 ? '✓ Đã vững' : '↻ Cần ôn lại';
                return `
                  <div class="flex flex-wrap items-center justify-between gap-sm" style="padding:0.35rem 0.55rem;background:var(--paper);border-radius:var(--radius-sm);border:1px solid var(--border);">
                    <span><strong>${cat}</strong> (${st.correct}/${st.total} câu — ${pct}%)</span>
                    <span class="tag ${badgeCls}" style="font-size:0.68rem;">${badgeTxt}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>`
        : '';

      const autoPct = autoTotal > 0 ? Math.round((autoScore / autoTotal) * 100) : 100;
      const isAssignedTask = Boolean(singleAttempt);
      const remark = manualTotal > 0
        ? (isAssignedTask
          ? `Phần Nói & Dịch (${manualTotal} câu) đã được gửi về Góc Gia Sư để chấm và sẽ gửi lại kết quả qua Chuông 🔔.`
          : `Phần Nói & Dịch (${manualTotal} câu) là bài tự luyện — hãy tự đối chiếu với đáp án mẫu bên dưới nhé!`)
        : (autoPct >= 90
          ? 'Xuất sắc! Bạn nắm rất vững phần kiến thức này.'
          : autoPct >= 70
            ? 'Khá tốt! Hãy xem lại vài câu sai để ghi nhớ chắc chắn hơn.'
            : 'Bạn nên ôn lại từ vựng và cấu trúc ngữ pháp của các bài liên quan trước khi làm lại nhé!');

      const reviewTips = Object.keys(wrongByCat).length
        ? `<div class="card card-sage mt-md">
            <h4 class="serif" style="margin:0 0 0.5rem;">Gợi ý nội dung cần ôn tập</h4>
            <ul style="margin:0;padding-left:1.2rem;font-size:0.92rem;">
              ${Object.entries(wrongByCat).map(([cat, n]) => `<li><strong>${cat}:</strong> sai ${n} câu — hãy ôn lại phần kiến thức tương ứng.</li>`).join('')}
            </ul>
            ${wrongLessons.size ? `
              <div class="flex flex-wrap gap-sm mt-sm">
                ${Array.from(wrongLessons).sort((a, b) => a - b).map(lid => `<a href="#curriculum/lesson-${lid}" class="btn btn-outline btn-xs">Ôn lại Bài ${lid}</a>`).join('')}
                <a href="#tools/mistakes" class="btn btn-primary btn-xs">📌 Mở Sổ từ hay sai</a>
              </div>
            ` : ''}
          </div>`
        : (manualTotal > 0 ? '' : `<div class="feedback-banner ok mt-md"><strong>Tuyệt vời!</strong> Không có câu trả lời sai — bạn đã sẵn sàng tiến tới nội dung tiếp theo.</div>`);

      container.innerHTML = `
        <div class="quiz-box">
          <div class="text-center" style="padding-bottom:1.25rem;border-bottom:1px solid var(--sand);">
            <span class="tag tag-curriculum">${mode === 'exam' ? 'Kết quả kiểm tra' : 'Tổng kết luyện tập'}</span>
            ${manualTotal > 0 ? `
              <h3 class="serif" style="font-size:1.7rem;margin:0.6rem 0 0.25rem;">
                Phần tự chấm: ${autoScore} / ${autoTotal} câu đúng ${autoTotal > 0 ? `(${autoPct}%)` : ''}
              </h3>
              <p style="margin:0.25rem 0 0.5rem;"><span class="tag tag-extended">${isAssignedTask ? `⏳ Chờ gia sư chấm ${manualTotal} câu Nói / Dịch` : `📝 Tự luyện ${manualTotal} câu Nói / Dịch (đối chiếu mẫu)`}</span></p>
            ` : `
              <h3 class="serif" style="font-size:2rem;margin:0.6rem 0 0.25rem;">${autoScore} / ${questions.length} câu đúng (${autoPct}%)</h3>
              <p class="small-muted" style="margin:0 0 0.6rem;">Đúng: <strong>${autoScore}</strong> · Sai/Chưa chọn: <strong>${autoTotal - autoScore}</strong></p>
            `}
            <p style="margin:0;font-weight:500;">${remark}</p>
          </div>

          ${catSummaryHtml}
          ${reviewTips}

          <div class="mt-md">
            <h4 class="serif" style="margin:0 0 0.75rem;">Chi tiết đáp án &amp; Giải thích</h4>
            ${questions.map((q, i) => {
              const userAns = answers[i];
              const isManual = isManualReviewQuestion(q);
              const ok = isManual ? null : isQuestionCorrect(q, userAns);
              let userLabel = 'Chưa làm';
              let rightLabel = '';
              if (q.qType === 'scramble') {
                userLabel = userAns || 'Chưa hoàn thành';
                rightLabel = q.targetStr;
              } else if (q.qType === 'text') {
                userLabel = userAns || 'Chưa nhập';
                rightLabel = q.expectedText || '';
              } else if (q.qType === 'speaking') {
                userLabel = audioRecordings[i] ? 'Đã ghi âm' : (userAns ? 'Đã xác nhận đọc' : 'Chưa ghi âm');
                rightLabel = q.promptZh || 'Đọc chuẩn thanh điệu';
              } else {
                userLabel = userAns !== null ? `${LETTERS[userAns]}. ${(q.opts || [])[userAns]}` : 'Chưa chọn';
                rightLabel = `${LETTERS[q.ans]}. ${(q.opts || [])[q.ans]}`;
              }
              const borderCol = isManual ? '#D48A3B' : (ok ? 'var(--sage-deep)' : 'var(--terracotta)');
              const statusTxt = isManual ? '⏳ Chờ gia sư chấm' : (ok ? '✓ Đúng' : '✕ Sai');
              return `
                <div class="card mb-sm" style="border-left:4px solid ${borderCol};padding:0.95rem 1.1rem;">
                  <div class="flex justify-between items-center gap-sm">
                    <strong>Câu ${i + 1}: ${statusTxt}</strong>
                    ${q.category ? `<span class="tag tag-pos">${q.category}</span>` : ''}
                  </div>
                  <p style="margin:0.35rem 0;">${q.q}</p>
                  ${audioRecordings[i] ? `<div class="mb-xs"><audio controls src="${audioRecordings[i]}" style="width:100%;max-width:320px;height:34px;"></audio></div>` : ''}
                  <p class="small-muted" style="margin:0.2rem 0;">
                    Bài làm của bạn: <strong class="zh">${userLabel}</strong> ·
                    ${isManual ? 'Đáp án mẫu' : 'Đáp án đúng'}: <strong class="zh" style="color:var(--sage-deep);">${rightLabel}</strong>
                  </p>
                  ${q.exp ? `<p style="margin:0.3rem 0 0;font-size:0.88rem;color:var(--navy-muted);"><em>Giải thích:</em> ${q.exp}</p>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap gap-sm mt-md" style="justify-content:center;">
            ${singleAttempt
              ? `<span class="tag tag-curriculum">🔒 Bài kiểm tra định kỳ chỉ làm 1 lần lấy điểm</span>`
              : `<button type="button" class="btn btn-primary" id="quiz-retry-btn">↻ Làm lại bài này</button>`}
          </div>
        </div>
      `;

      const retryBtn = container.querySelector('#quiz-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          if (typeof onRetry === 'function') {
            onRetry(mode);
          } else {
            answers = new Array(questions.length).fill(null);
            scramblePicks = questions.map(() => []);
            currentIdx = 0;
            submitted = false;
            render();
          }
        });
      }
    }

    render();
  }

  window.TCN.quizEngine = { mountQuiz };
})();
