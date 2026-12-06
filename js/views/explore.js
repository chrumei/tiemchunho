/**
 * VIEW 4: KHÁM PHÁ (#explore)
 * All 5 required sub-modules:
 * A. Giao tiếp theo chủ đề (topics)
 * B. Luyện nghe theo chủ đề (listening)
 * C. Khám phá bộ thủ (radicals)
 * D. Từ điển tra cứu (dictionary)
 * E. Khám phá và luyện viết chữ Hán (write)
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.explore = function renderExplore(mount, params) {
  const reg = window.TCN.registry;
  const rawTab = (params && params[0]) || 'expansion';
  if (rawTab === 'radicals') {
    window.location.hash = '#basics';
    return;
  }
  if (rawTab === 'dictionary' || rawTab === 'write') {
    window.location.hash = '#tools';
    return;
  }

  let readingSub = rawTab === 'stories-video' ? 'stories-video' : 'interleaved';
  let speakListenSub = rawTab === 'listening' ? 'listening' : 'topics';

  let activeTab = rawTab;
  if (rawTab === 'interleaved' || rawTab === 'stories-video') activeTab = 'reading';
  else if (rawTab === 'topics' || rawTab === 'listening') activeTab = 'speaking-listening';
  const validTabs = ['expansion', 'reading', 'speaking-listening', 'mindmap'];
  if (!validTabs.includes(activeTab)) activeTab = 'expansion';

  let selectedTopicId = window.TCN.data.exploreTopics[0].id;
  let selectedListenId = window.TCN.data.listeningSets[0].id;
  let roleplayMode = 'all'; // 'all' | 'hideA' | 'hideB'

  function renderShell() {
    mount.innerHTML = `
      <section class="page-header">
        <div class="container">
          <div class="flex flex-wrap gap-sm items-center">
            <span class="tag tag-extended">MỞ RỘNG 30 PHÚT · NGOÀI GIÁO TRÌNH</span>
          </div>
          <h1>Khám phá &amp; Mở rộng</h1>
          <p class="page-lead">Văn hóa – lịch sử, tiếng Trung thực chiến, truyện đọc, nghe nói phản xạ và sơ đồ tư duy.</p>
        </div>
      </section>

      <section class="page-section">
        <div class="container">
          <div class="tabs-bar" role="tablist">
            <button type="button" class="tab-btn ${activeTab === 'expansion' ? 'active' : ''}" data-etab="expansion">🌟 Mở rộng 30p (Văn hóa &amp; Thực chiến)</button>
            <button type="button" class="tab-btn ${activeTab === 'reading' ? 'active' : ''}" data-etab="reading">📖 Đọc truyện &amp; Truyện chêm</button>
            <button type="button" class="tab-btn ${activeTab === 'speaking-listening' ? 'active' : ''}" data-etab="speaking-listening">🎧 Nghe – Nói thực hành</button>
            <button type="button" class="tab-btn ${activeTab === 'mindmap' ? 'active' : ''}" data-etab="mindmap">🧠 Sơ đồ tư duy</button>
          </div>
          <div id="explore-panel"></div>
        </div>
      </section>
    `;

    mount.querySelectorAll('[data-etab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-etab');
        window.history.replaceState(null, '', `#explore/${activeTab}`);
        renderShell();
      });
    });

    const panel = mount.querySelector('#explore-panel');
    if (activeTab === 'expansion') {
      renderExpansion30m(panel);
    } else if (activeTab === 'reading') {
      panel.innerHTML = `
        <div class="flex flex-wrap gap-sm mb-md">
          <button type="button" class="btn btn-sm ${readingSub === 'interleaved' ? 'btn-primary' : 'btn-outline'}" data-rsub="interleaved">📖 Truyện chêm (HSK 1)</button>
          <button type="button" class="btn btn-sm ${readingSub === 'stories-video' ? 'btn-primary' : 'btn-outline'}" data-rsub="stories-video">📚 Đọc truyện &amp; 🎬 Video</button>
        </div>
        <div id="explore-sub-host"></div>
      `;
      panel.querySelectorAll('[data-rsub]').forEach(b => {
        b.addEventListener('click', () => { readingSub = b.getAttribute('data-rsub'); renderShell(); });
      });
      const subHost = panel.querySelector('#explore-sub-host');
      if (readingSub === 'interleaved') renderInterleaved(subHost);
      else renderStoriesAndVideo(subHost);
    } else if (activeTab === 'speaking-listening') {
      panel.innerHTML = `
        <div class="flex flex-wrap gap-sm mb-md">
          <button type="button" class="btn btn-sm ${speakListenSub === 'topics' ? 'btn-primary' : 'btn-outline'}" data-slsub="topics">💬 Hội thoại chủ đề (Đóng vai)</button>
          <button type="button" class="btn btn-sm ${speakListenSub === 'listening' ? 'btn-primary' : 'btn-outline'}" data-slsub="listening">🎧 Luyện nghe phản xạ</button>
        </div>
        <div id="explore-sub-host"></div>
      `;
      panel.querySelectorAll('[data-slsub]').forEach(b => {
        b.addEventListener('click', () => { speakListenSub = b.getAttribute('data-slsub'); renderShell(); });
      });
      const subHost = panel.querySelector('#explore-sub-host');
      if (speakListenSub === 'topics') renderTopics(subHost);
      else renderListening(subHost);
    } else if (activeTab === 'mindmap') {
      renderMindmap(panel);
    }
  }

  /* === 0. MỞ RỘNG 30 PHÚT CUỐI BUỔI (VĂN HÓA, THỰC CHIẾN, THÀNH NGỮ & THƠ) === */
  function renderExpansion30m(panel) {
    const extra = window.TCN.data.exploreExtra || {};
    const list = extra.expansion30m || [];
    let activeGroup = 'all';
    let activeId = list[0] ? list[0].id : '';
    let zoomMode = false;
    let quizPicked = {};

    function draw() {
      const filtered = activeGroup === 'all' ? list : list.filter(x => x.group === activeGroup);
      const cur = filtered.find(x => x.id === activeId) || filtered[0];

      panel.innerHTML = `
        <div class="card ${zoomMode ? 'tcn-teach-zoom' : ''}">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div class="flex flex-wrap gap-xs">
              ${[
                ['all', '🌟 Tất cả (' + list.length + ')'],
                ['culture', '🏮 Lịch sử & Văn hóa'],
                ['practical', '💬 Thực chiến đời sống'],
                ['idioms_poem', '📜 Thành ngữ & Thơ']
              ].map(([gid, glabel]) => `
                <button type="button" class="btn btn-sm ${activeGroup === gid ? 'btn-primary' : 'btn-outline'}" data-exp-grp="${gid}">${glabel}</button>
              `).join('')}
            </div>
            <button type="button" class="btn btn-sm ${zoomMode ? 'btn-secondary' : 'btn-outline'}" id="exp-zoom-btn">
              ${zoomMode ? '🔍 Tắt phóng to' : '🔍 Phóng to trình chiếu'}
            </button>
          </div>

          <div class="flex flex-wrap gap-xs mb-md">
            ${filtered.map(item => `
              <button type="button" class="btn btn-xs ${cur && cur.id === item.id ? 'btn-secondary' : 'btn-outline'}" data-exp-id="${item.id}">${item.badge}</button>
            `).join('')}
          </div>

          ${cur ? `
            <div class="card card-sand" style="padding:1.25rem;">
              <div class="flex flex-wrap items-center gap-xs mb-xs">
                <span class="tag tag-extended">${cur.groupLabel}</span>
                <span class="tag tag-curriculum">${cur.badge}</span>
              </div>
              <h2 class="serif" style="margin:0.25rem 0 0.45rem;">${cur.title}</h2>
              <p class="small-muted" style="margin:0 0 0.85rem;font-size:0.94rem;">${cur.intro}</p>

              ${(cur.storyParagraphs && cur.storyParagraphs.length) ? `
                <div class="card mb-md" style="background:#FFFDF8;padding:0.95rem 1.1rem;border-left:4px solid var(--terracotta);">
                  <strong style="display:block;margin-bottom:0.4rem;color:var(--navy);">📖 Nội dung giảng bài &amp; Câu chuyện mở rộng:</strong>
                  ${cur.storyParagraphs.map(p => `<p style="margin:0 0 0.5rem;line-height:1.65;font-size:0.93rem;">${p}</p>`).join('')}
                </div>
              ` : ''}

              <strong style="display:block;margin-bottom:0.5rem;color:var(--navy);">🔑 Từ khóa &amp; Kiến thức trọng tâm:</strong>
              <div class="grid-2" style="gap:0.75rem;">
                ${(cur.items || []).map(it => `
                  <div class="card" style="background:#FFFDF8;padding:0.9rem 1rem;">
                    <div class="flex justify-between items-start gap-sm">
                      <div>
                        <div class="zh" style="font-size:1.35rem;font-weight:700;color:var(--navy);">${it.zh}</div>
                        <div class="pinyin" style="font-size:0.9rem;">${it.py}</div>
                        <div style="font-weight:700;color:var(--terracotta-dark);margin-top:0.15rem;">${it.vn}</div>
                      </div>
                      ${window.TCN.audio.renderButton(it.zh, 'Nghe', 'btn-xs')}
                    </div>
                    ${it.note ? `<p class="small-muted" style="margin:0.45rem 0 0;font-size:0.84rem;">💡 ${it.note}</p>` : ''}
                  </div>
                `).join('')}
              </div>

              ${(cur.practiceSentences && cur.practiceSentences.length) ? `
                <div class="mt-md">
                  <strong style="display:block;margin-bottom:0.5rem;color:var(--navy);">💬 Câu giao tiếp áp dụng ngay (Đọc theo &amp; Luyện phản xạ):</strong>
                  <div style="display:grid;gap:0.5rem;">
                    ${cur.practiceSentences.map(ps => `
                      <div class="card" style="background:#FFFDF8;padding:0.7rem 0.95rem;">
                        <div class="flex justify-between items-center gap-sm">
                          <div>
                            <div class="zh" style="font-size:1.15rem;font-weight:700;color:var(--navy);">${ps.zh}</div>
                            <div class="pinyin" style="font-size:0.86rem;">${ps.py}</div>
                            <div class="small-muted" style="font-size:0.86rem;">${ps.vn}</div>
                          </div>
                          ${window.TCN.audio.renderButton(ps.zh, 'Nghe', 'btn-xs')}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${(cur.tutorPrompts && cur.tutorPrompts.length && (!window.TCN.auth || !window.TCN.auth.isConfigured() || window.TCN.auth.isTutor())) ? `
                <details class="card mt-md" style="background:#EDF3F7;padding:0.85rem 1rem;border-left:4px solid var(--navy);">
                  <summary style="cursor:pointer;font-weight:700;color:var(--navy);">🗣️ Gợi ý câu hỏi tương tác cho gia sư (bấm để ẩn/hiện khi chia sẻ màn hình)</summary>
                  <ul style="margin:0.5rem 0 0;padding-left:1.2rem;font-size:0.88rem;display:grid;gap:0.25rem;">
                    ${cur.tutorPrompts.map(tp => `<li>${tp}</li>`).join('')}
                  </ul>
                </details>
              ` : ''}

              ${(cur.quiz && cur.quiz.length) ? `
                <div class="mt-md" style="padding-top:0.9rem;border-top:1px dashed #DFD2BD;">
                  <strong style="display:block;margin-bottom:0.5rem;color:var(--navy);">🎯 Đố vui nhanh cuối buổi:</strong>
                  <div style="display:grid;gap:0.65rem;">
                    ${cur.quiz.map((qz, qIdx) => {
                      const qKey = `${cur.id}_${qIdx}`;
                      const picked = quizPicked[qKey];
                      return `
                        <div class="card" style="background:#FFFDF8;padding:0.75rem 0.95rem;">
                          <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.4rem;">${qIdx + 1}. ${qz.q}</div>
                          <div class="flex flex-wrap gap-xs">
                            ${qz.opts.map((op, oIdx) => {
                              let cls = 'btn btn-xs btn-outline';
                              if (picked !== undefined) {
                                if (oIdx === qz.ans) cls = 'btn btn-xs btn-sage';
                                else if (oIdx === picked) cls = 'btn btn-xs btn-soft';
                              }
                              return `<button type="button" class="${cls}" data-exp-q="${qKey}:${oIdx}">${op}</button>`;
                            }).join('')}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;

      panel.querySelectorAll('[data-exp-grp]').forEach(b => {
        b.addEventListener('click', () => {
          activeGroup = b.getAttribute('data-exp-grp');
          const first = (activeGroup === 'all' ? list : list.filter(x => x.group === activeGroup))[0];
          if (first) activeId = first.id;
          draw();
        });
      });
      panel.querySelectorAll('[data-exp-id]').forEach(b => {
        b.addEventListener('click', () => { activeId = b.getAttribute('data-exp-id'); draw(); });
      });
      const zBtn = panel.querySelector('#exp-zoom-btn');
      if (zBtn) zBtn.addEventListener('click', () => { zoomMode = !zoomMode; draw(); });
      panel.querySelectorAll('[data-exp-q]').forEach(b => {
        b.addEventListener('click', () => {
          const [qKey, oIdx] = b.getAttribute('data-exp-q').split(':');
          quizPicked[qKey] = Number(oIdx);
          const idx = Number(qKey.split('_').pop());
          if (cur && cur.quiz && cur.quiz[idx] && window.TCN.sfx) {
            window.TCN.sfx.play(Number(oIdx) === cur.quiz[idx].ans ? 'correct' : 'wrong');
          }
          draw();
        });
      });
    }

    draw();
  }

  /* === A. GIAO TIẾP THEO CHỦ ĐỀ === */
  function renderTopics(panel) {
    const topics = window.TCN.data.exploreTopics;
    const current = topics.find(t => t.id === selectedTopicId) || topics[0];

    panel.innerHTML = `
      <div class="two-col-layout">
        <aside class="sticky-sidebar">
          <h2 class="sidebar-title">8 Chủ đề giao tiếp</h2>
          <div class="sidebar-nav">
            ${topics.map(t => `
              <button type="button" class="sidebar-item ${t.id === current.id ? 'active' : ''}" data-topic="${t.id}">
                <span>${t.icon}</span>
                <span>${t.title}</span>
              </button>
            `).join('')}
          </div>
        </aside>

        <div>
          <div class="card mb-md">
            <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
              <div>
                <span class="tag tag-extended">KIẾN THỨC MỞ RỘNG · GIAO TIẾP THỰC TẾ</span>
                <h2 class="serif" style="margin:0.35rem 0 0.15rem;">${current.icon} ${current.title} <span class="zh" style="font-size:1.1rem;color:var(--terracotta-hover);">${current.zhTitle}</span></h2>
                <p class="small-muted">${current.desc}</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="play-topic-dialogue">▶ Nghe toàn bộ hội thoại</button>
            </div>

            <h3 class="serif mt-md" style="font-size:1.1rem;margin-bottom:0.6rem;">Mẫu câu giao tiếp thường dùng</h3>
            <div style="display:grid;gap:0.55rem;">
              ${current.patterns.map(p => `
                <div class="example-item">
                  <div>
                    <div class="zh" style="font-size:1.08rem;font-weight:600;">${p.zh}</div>
                    <div class="pinyin" style="font-size:0.85rem;">${p.py}</div>
                    <div class="small-muted">${p.vn}</div>
                  </div>
                  ${window.TCN.audio.renderButton(p.zh, 'Nghe', 'btn-xs')}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="dialogue-card">
            <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
              <h3 class="serif" style="margin:0;">Hội thoại tình huống</h3>
              <div class="flex flex-wrap gap-xs">
                <button type="button" class="btn btn-xs ${roleplayMode === 'all' ? 'btn-secondary' : 'btn-outline'}" data-rp-mode="all">Hiện đủ</button>
                <button type="button" class="btn btn-xs ${roleplayMode === 'hideA' ? 'btn-secondary' : 'btn-outline'}" data-rp-mode="hideA">🎭 Ẩn lời A</button>
                <button type="button" class="btn btn-xs ${roleplayMode === 'hideB' ? 'btn-secondary' : 'btn-outline'}" data-rp-mode="hideB">🎭 Ẩn lời B</button>
              </div>
            </div>
            ${(() => {
              const speakers = Array.from(new Set(current.dialogue.map(l => l.sp).filter(Boolean)));
              const spA = speakers[0] || '';
              const spB = speakers[1] || '';
              return current.dialogue.map((line, idx) => {
                const hiddenA = roleplayMode === 'hideA' && (spA ? line.sp === spA : idx % 2 === 0);
                const hiddenB = roleplayMode === 'hideB' && (spB ? line.sp === spB : idx % 2 === 1);
                const isHidden = hiddenA || hiddenB;
                return `
                  <div class="dialogue-line" data-topic-line="${idx}">
                    <span class="speaker-badge">${line.sp}</span>
                    <div>
                      ${isHidden ? `
                        <p class="small-muted" style="font-style:italic;margin:0.2rem 0;">🎤 Lượt của bạn — hãy tự nói câu tiếng Trung (Nghĩa gợi ý: “${line.vn}”)</p>
                      ` : `
                        <p class="line-zh hanzi-scalable">${line.zh}</p>
                        <p class="line-py">${window.TCN.audio.formatPinyin(line.py)}</p>
                        <p class="line-vn">${line.vn}</p>
                      `}
                    </div>
                    <div>${window.TCN.audio.renderButton(line.zh, isHidden ? 'Gợi ý' : 'Nghe', 'btn-xs')}</div>
                  </div>
                `;
              }).join('');
            })()}
          </div>

          <div class="card">
            <h3 class="serif" style="margin:0 0 0.65rem;">Từ vựng liên quan (từ kho tập trung HSK 1)</h3>
            <div class="flex flex-wrap gap-sm">
              ${current.vocabRefs.map(id => {
                const v = reg.vocabById[id];
                if (!v) return '';
                return `<button type="button" class="btn btn-outline btn-sm" data-open-vocab="${v.id}"><span class="zh">${v.zh}</span> <span class="pinyin">${v.py}</span> — ${v.vn}</button>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-rp-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        roleplayMode = btn.getAttribute('data-rp-mode');
        renderTopics(panel);
      });
    });

    panel.querySelectorAll('[data-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTopicId = btn.getAttribute('data-topic');
        renderTopics(panel);
      });
    });

    panel.querySelector('#play-topic-dialogue').addEventListener('click', () => {
      window.TCN.audio.speakSequence(
        current.dialogue.map(l => l.zh),
        (idx) => {
          panel.querySelectorAll('.speaking-active').forEach(el => el.classList.remove('speaking-active'));
          if (idx >= 0) {
            const row = panel.querySelector(`[data-topic-line="${idx}"]`);
            if (row) { row.classList.add('speaking-active'); row.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
          }
        }
      );
    });
  }

  /* === B. LUYỆN NGHE THEO CHỦ ĐỀ === */
  function renderListening(panel) {
    const sets = window.TCN.data.listeningSets;
    const current = sets.find(s => s.id === selectedListenId) || sets[0];
    let showScript = false;

    function draw() {
      panel.innerHTML = `
        <div class="two-col-layout">
          <aside class="sticky-sidebar">
            <h2 class="sidebar-title">6 Bài luyện nghe</h2>
            <div class="sidebar-nav">
              ${sets.map((s, idx) => `
                <button type="button" class="sidebar-item ${s.id === current.id ? 'active' : ''}" data-lset="${s.id}">
                  <span class="num">0${idx + 1}</span>
                  <span>${s.title.replace(/^Bài nghe \d+: /, '')}</span>
                </button>
              `).join('')}
            </div>
            <p class="small-muted mt-md">${window.TCN.audio.getStatusNote()}</p>
          </aside>

          <div>
            <div class="card mb-md">
              <div class="flex flex-wrap items-center justify-between gap-sm">
                <div>
                  <span class="tag tag-extended">${current.level} · LUYỆN NGHE</span>
                  <h2 class="serif" style="margin:0.35rem 0 0;">${current.title}</h2>
                </div>
                <div class="flex flex-wrap gap-sm">
                  <button type="button" class="btn btn-primary btn-sm" id="listen-play-all">🔊 Phát toàn bài nghe</button>
                  <button type="button" class="btn btn-outline btn-sm" id="listen-play-slow">🐢 Nghe chậm (0.7x)</button>
                  <button type="button" class="btn btn-soft btn-sm" id="listen-stop">■ Dừng</button>
                </div>
              </div>

              <div class="mt-md">
                <button type="button" class="btn btn-outline btn-xs" id="toggle-transcript">
                  ${showScript ? '👁 Ẩn nội dung nghe (luyện nghe không phụ đề)' : '👁 Hiện nội dung nghe (chữ Hán + Pinyin + dịch)'}
                </button>
                ${showScript ? `
                  <div class="mt-sm" style="border-top:1px solid var(--sand);padding-top:0.75rem;">
                    ${current.lines.map(l => `
                      <div class="dialogue-line">
                        <span class="speaker-badge">${l.sp}</span>
                        <div>
                          <p class="line-zh">${l.zh}</p>
                          <p class="line-py">${l.py}</p>
                          <p class="line-vn">${l.vn}</p>
                        </div>
                        ${window.TCN.audio.renderButton(l.zh, 'Nghe câu', 'btn-xs')}
                      </div>
                    `).join('')}
                  </div>
                ` : '<p class="small-muted mt-sm">Mẹo: Hãy bấm phát và nghe 2 lượt trước khi mở nội dung phụ đề để rèn phản xạ tai tốt nhất.</p>'}
              </div>
            </div>

            <div id="listening-quiz-mount"></div>
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-lset]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedListenId = btn.getAttribute('data-lset');
          window.TCN.audio.stop();
          renderListening(panel);
        });
      });

      panel.querySelector('#listen-play-all').addEventListener('click', () => {
        window.TCN.audio.speakSequence(current.lines.map(l => l.zh));
      });
      panel.querySelector('#listen-play-slow').addEventListener('click', () => {
        window.TCN.audio.speak(current.lines.map(l => l.zh).join('。 '), { rate: 0.68 });
      });
      panel.querySelector('#listen-stop').addEventListener('click', () => window.TCN.audio.stop());
      panel.querySelector('#toggle-transcript').addEventListener('click', () => {
        showScript = !showScript;
        draw();
      });

      window.TCN.quizEngine.mountQuiz(panel.querySelector('#listening-quiz-mount'), {
        testId: current.id,
        title: 'Câu hỏi nghe hiểu',
        subtitle: 'Chọn đáp án đúng dựa trên đoạn hội thoại bạn vừa nghe.',
        questions: current.questions.map(q => Object.assign({ category: 'Nghe hiểu' }, q)),
        initialMode: 'practice',
        allowModeSwitch: true
      });
    }
    draw();
  }

  /* === TRUYỆN CHÊM (1 CÂU CHUYỆN DÀI XUYÊN SUỐT TỪ VỰNG GIÁO TRÌNH SƠ CẤP) === */
  function renderInterleaved(panel) {
    const extra = window.TCN.data.exploreExtra || {};
    const story = extra.interleavedStory;
    let pickedToken = null;

    function draw() {
      if (!story || !story.chapters || !story.chapters.length) {
        panel.innerHTML = `<div class="card card-sand text-center" style="padding:2rem;"><p class="small-muted" style="margin:0;">Chưa có dữ liệu Truyện chêm.</p></div>`;
        return;
      }

      panel.innerHTML = `
        <div class="card mb-md">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
            <div>
              <div class="flex flex-wrap items-center gap-xs mb-xs">
                <span class="tag tag-extended">HỖ TRỢ NHỚ TỪ VỰNG &amp; NGỮ CẢNH</span>
                <span class="tag tag-curriculum">${story.levelTag || 'Sơ cấp'}</span>
              </div>
              <h2 class="serif" style="margin:0.2rem 0 0;">📖 ${story.title}</h2>
              <p class="small-muted" style="margin:0.25rem 0 0;">${story.desc}</p>
            </div>
          </div>

          ${pickedToken ? `
            <div class="ic-token-card mt-sm mb-md">
              <div class="flex flex-wrap items-center justify-between gap-sm">
                <div>
                  <strong class="zh" style="font-size:1.4rem;color:var(--navy);">${pickedToken.zh}</strong>
                  <span class="pinyin" style="margin-left:0.5rem;">${pickedToken.py}</span>
                  <span style="margin-left:0.5rem;font-weight:600;color:var(--terracotta-dark);">— ${pickedToken.vn}</span>
                </div>
                ${window.TCN.audio.renderButton(pickedToken.zh, 'Nghe lại', 'btn-xs')}
              </div>
            </div>
          ` : `<div class="small-muted mt-sm mb-md">👆 Bấm vào bất kỳ cụm chữ Hán bôi màu nào trong câu chuyện để <strong>nghe phát âm + xem Pinyin &amp; nghĩa</strong>.</div>`}

          <div style="display:grid;gap:1rem;">
            ${story.chapters.map((ch, chIdx) => `
              <div class="ic-chapter-box">
                <h3 class="serif" style="margin:0 0 0.6rem;font-size:1.05rem;color:var(--navy);">${ch.title}</h3>
                <div class="ic-story-body">
                  ${ch.tokens.map((tk, tokIdx) => tk.zh
                    ? `<button type="button" class="ic-zh-chip zh ${pickedToken === tk ? 'is-picked' : ''}" data-ic-tok="${chIdx}:${tokIdx}">${tk.zh}</button>`
                    : `<span>${tk.t}</span>`
                  ).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-ic-tok]').forEach(b => {
        b.addEventListener('click', () => {
          const [cIdx, tIdx] = b.getAttribute('data-ic-tok').split(':').map(Number);
          const ch = story.chapters[cIdx];
          if (ch && ch.tokens[tIdx]) {
            pickedToken = ch.tokens[tIdx];
            if (window.TCN.audio) window.TCN.audio.speak(pickedToken.zh);
            draw();
          }
        });
      });
    }

    draw();
  }

  /* === SƠ ĐỒ TƯ DUY (MINDMAP TỪ VỰNG) === */
  function renderMindmap(panel) {
    const extra = window.TCN.data.exploreExtra || {};
    const maps = extra.mindmaps || [];
    let activeMapId = maps[0] ? maps[0].id : '';
    let selectedNode = null;

    function draw() {
      const cur = maps.find(m => m.id === activeMapId) || maps[0];
      if (!cur) return;

      panel.innerHTML = `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div>
              <h2 class="serif" style="margin:0;">🧠 Sơ đồ tư duy từ vựng theo chủ đề</h2>
              <p class="small-muted" style="margin:0.2rem 0 0;">Ghi nhớ từ vựng theo nhánh liên kết — bấm vào từng từ trên sơ đồ để nghe phát âm.</p>
            </div>
            <div class="flex flex-wrap gap-sm">
              ${maps.map(m => `
                <button type="button" class="btn btn-xs ${m.id === cur.id ? 'btn-primary' : 'btn-outline'}" data-mm-id="${m.id}">${m.title}</button>
              `).join('')}
            </div>
          </div>

          <div class="mm-canvas">
            <div class="mm-center-node">
              <strong class="zh">${cur.centerZh}</strong>
              <span>${cur.centerPy}</span>
              <small>${cur.centerVn}</small>
            </div>

            <div class="mm-branches-grid">
              ${cur.branches.map(br => `
                <div class="mm-branch-box" style="--mm-color:${br.color};">
                  <div class="mm-branch-title" style="background:${br.color};">${br.label}</div>
                  <div class="mm-nodes-wrap">
                    ${br.nodes.map(nd => `
                      <button type="button" class="mm-leaf-btn" data-mm-zh="${nd.zh}" data-mm-py="${nd.py}" data-mm-vn="${nd.vn}">
                        <strong class="zh">${nd.zh}</strong>
                        <small>${nd.vn}</small>
                      </button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          ${selectedNode ? `
            <div class="ic-token-card mt-md">
              <div class="flex flex-wrap items-center justify-between gap-sm">
                <div>
                  <strong class="zh" style="font-size:1.4rem;color:var(--navy);">${selectedNode.zh}</strong>
                  <span class="pinyin" style="margin-left:0.5rem;">${selectedNode.py}</span>
                  <span style="margin-left:0.5rem;font-weight:600;color:var(--terracotta-dark);">— ${selectedNode.vn}</span>
                </div>
                ${window.TCN.audio.renderButton(selectedNode.zh, 'Nghe phát âm', 'btn-xs')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      panel.querySelectorAll('[data-mm-id]').forEach(b => {
        b.addEventListener('click', () => { activeMapId = b.getAttribute('data-mm-id'); selectedNode = null; draw(); });
      });
      panel.querySelectorAll('[data-mm-zh]').forEach(b => {
        b.addEventListener('click', () => {
          selectedNode = {
            zh: b.getAttribute('data-mm-zh'),
            py: b.getAttribute('data-mm-py'),
            vn: b.getAttribute('data-mm-vn')
          };
          if (window.TCN.audio) window.TCN.audio.speak(selectedNode.zh);
          draw();
        });
      });
    }

    draw();
  }

  /* === ĐỌC TRUYỆN & XEM VIDEO (GOM CHUNG SƠ CẤP) === */
  function renderStoriesAndVideo(panel) {
    const extra = window.TCN.data.exploreExtra || {};
    const stories = extra.bilingualStories || [];
    const videos = extra.videos || [];
    let mode = 'story'; // 'story' | 'video'
    let activeStoryId = null; // null = hiện danh sách tên truyện + tag trình độ
    let pickedWord = null;
    let showPy = true;
    let showVn = true;
    let isPlayingAll = false;
    let vidQuizPicked = {};

    function highlightNewWords(zhText, newWords) {
      if (!newWords || !newWords.length) return zhText;
      const escaped = newWords
        .map(w => w.zh.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .sort((a, b) => b.length - a.length);
      const regex = new RegExp(`(${escaped.join('|')})`, 'g');
      return zhText.replace(regex, (match) => {
        const activeCls = pickedWord && pickedWord.zh === match ? ' is-picked' : '';
        return `<button type="button" class="sv-newword-hl zh${activeCls}" data-sv-nw="${match}">${match}</button>`;
      });
    }

    function draw() {
      const curStory = activeStoryId ? stories.find(s => s.id === activeStoryId) : null;

      panel.innerHTML = `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-sm mb-md">
            <div>
              <div class="flex flex-wrap items-center gap-xs mb-xs">
                <span class="tag tag-curriculum">Sơ cấp · HSK 1 (3.0)</span>
              </div>
              <h2 class="serif" style="margin:0;">🎬 Đọc truyện &amp; Xem video</h2>
              <p class="small-muted" style="margin:0.2rem 0 0;">Chọn truyện để đọc (~350–400 chữ), nghe đọc toàn bài và bấm vào các <strong>từ mới bôi màu</strong> để xem giải thích.</p>
            </div>
            <div class="flex gap-sm">
              <button type="button" class="btn btn-sm ${mode === 'story' ? 'btn-primary' : 'btn-outline'}" data-sv-mode="story">📚 Đọc truyện (${stories.length})</button>
              <button type="button" class="btn btn-sm ${mode === 'video' ? 'btn-primary' : 'btn-outline'}" data-sv-mode="video">🎬 Xem video (${videos.length})</button>
            </div>
          </div>

          ${mode === 'story' ? (
            !curStory ? `
              <div style="display:grid;gap:0.85rem;">
                ${stories.map((st, idx) => `
                  <div class="sv-story-card">
                    <div class="flex flex-wrap justify-between items-start gap-sm">
                      <div style="flex:1;min-width:220px;">
                        <div class="flex flex-wrap items-center gap-xs mb-xs">
                          <span class="tag tag-curriculum">${st.levelTag || 'Sơ cấp'}</span>
                          <span class="tag tag-extended">${st.charCount || ''}</span>
                          <span class="small-muted" style="font-size:0.82rem;">+${(st.newWords || []).length} từ mới mở rộng</span>
                        </div>
                        <h3 class="serif" style="margin:0.2rem 0 0.35rem;font-size:1.12rem;color:var(--navy);">${idx + 1}. ${st.title}</h3>
                        <p class="small-muted" style="margin:0;font-size:0.9rem;">${st.summary || ''}</p>
                      </div>
                      <button type="button" class="btn btn-sm btn-secondary" data-sv-open="${st.id}">📖 Đọc truyện</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="card card-sand" style="padding:1.25rem;">
                <div class="flex flex-wrap justify-between items-center gap-sm mb-sm">
                  <button type="button" class="btn btn-xs btn-outline" id="sv-back-list">← Danh sách truyện</button>
                  <div class="flex flex-wrap items-center gap-xs">
                    <span class="tag tag-curriculum">${curStory.levelTag || 'Sơ cấp'}</span>
                    <span class="tag tag-extended">${curStory.charCount || ''}</span>
                  </div>
                </div>

                <h3 class="serif" style="margin:0.25rem 0 0.35rem;font-size:1.25rem;color:var(--navy);">${curStory.title}</h3>
                <p class="small-muted" style="margin:0 0 0.85rem;">${curStory.summary || ''}</p>

                <div class="flex flex-wrap justify-between items-center gap-sm mb-md" style="padding:0.65rem 0.85rem;background:#FFFDF8;border:1px solid #E8DEC8;border-radius:12px;">
                  <div class="flex flex-wrap gap-sm">
                    <button type="button" class="btn btn-sm ${isPlayingAll ? 'btn-soft' : 'btn-primary'}" id="sv-play-all">
                      ${isPlayingAll ? '🔊 Đang đọc toàn bộ câu chuyện...' : '🔊 Nghe toàn bộ câu chuyện'}
                    </button>
                    ${isPlayingAll ? `<button type="button" class="btn btn-sm btn-outline" id="sv-stop-all">⏹ Dừng đọc</button>` : ''}
                  </div>
                  <div class="flex gap-xs">
                    <button type="button" class="btn btn-xs ${showPy ? 'btn-secondary' : 'btn-outline'}" id="sv-toggle-py">${showPy ? '🙈 Ẩn Pinyin' : '👁️ Hiện Pinyin'}</button>
                    <button type="button" class="btn btn-xs ${showVn ? 'btn-secondary' : 'btn-outline'}" id="sv-toggle-vn">${showVn ? '🙈 Ẩn Nghĩa' : '👁️ Hiện Nghĩa'}</button>
                  </div>
                </div>

                ${pickedWord ? `
                  <div class="sv-newword-card mb-md">
                    <div class="flex flex-wrap items-start justify-between gap-sm">
                      <div>
                        <div class="small-muted" style="font-size:0.78rem;font-weight:700;color:var(--terracotta-dark);text-transform:uppercase;">✨ Giải thích từ mới</div>
                        <div class="mt-xs">
                          <strong class="zh" style="font-size:1.45rem;color:var(--navy);">${pickedWord.zh}</strong>
                          <span class="pinyin" style="margin-left:0.5rem;">${pickedWord.py}</span>
                          <span style="margin-left:0.5rem;font-weight:700;color:var(--terracotta-dark);">— ${pickedWord.vn}</span>
                        </div>
                        ${pickedWord.note ? `<p class="small-muted" style="margin:0.35rem 0 0;font-size:0.88rem;">💡 ${pickedWord.note}</p>` : ''}
                      </div>
                      ${window.TCN.audio.renderButton(pickedWord.zh, 'Nghe từ', 'btn-xs')}
                    </div>
                  </div>
                ` : `
                  <div class="small-muted mb-md" style="font-size:0.88rem;">👆 Bấm vào các <strong>từ mới được tô sáng</strong> trong bài để xem giải thích chi tiết &amp; nghe phát âm.</div>
                `}

                <div style="display:grid;gap:0.85rem;">
                  ${(curStory.paragraphs || []).map(p => `
                    <div class="sv-para-box">
                      <div class="zh" style="font-size:1.18rem;line-height:1.95;color:var(--navy);">
                        ${highlightNewWords(p.zh, curStory.newWords)}
                      </div>
                      ${showPy ? `<div class="pinyin" style="font-size:0.88rem;line-height:1.6;margin-top:0.35rem;">${p.py}</div>` : ''}
                      ${showVn ? `<div class="small-muted" style="font-size:0.9rem;line-height:1.6;margin-top:0.3rem;">${p.vn}</div>` : ''}
                    </div>
                  `).join('')}
                </div>

                ${(curStory.newWords && curStory.newWords.length) ? `
                  <div class="mt-md" style="padding-top:0.85rem;border-top:1px dashed #DFD2BD;">
                    <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.45rem;color:var(--navy);">📌 Danh sách ${(curStory.newWords || []).length} từ mới mở rộng trong truyện (bấm để xem):</div>
                    <div class="flex flex-wrap gap-xs">
                      ${curStory.newWords.map(w => `
                        <button type="button" class="sv-newword-hl zh ${pickedWord && pickedWord.zh === w.zh ? 'is-picked' : ''}" data-sv-nw="${w.zh}">${w.zh} · ${w.vn}</button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            `
          ) : (`
            <div class="grid-2">
              ${videos.map(vd => {
                const picked = vidQuizPicked[vd.id];
                return `
                  <div class="card card-sand" style="padding:1rem;">
                    <div class="mb-xs"><span class="tag tag-curriculum">${vd.levelTag || 'Sơ cấp'}</span></div>
                    <h3 class="serif" style="margin:0 0 0.25rem;font-size:1.05rem;">${vd.title}</h3>
                    <p class="small-muted" style="margin:0 0 0.65rem;font-size:0.84rem;">${vd.desc}</p>
                    <div class="sv-video-wrap">
                      <iframe src="${vd.embedUrl}" title="${vd.title}" allowfullscreen loading="lazy"></iframe>
                    </div>
                    ${vd.quiz ? `
                      <div class="mt-sm" style="padding-top:0.6rem;border-top:1px dashed #DFD2BD;">
                        <div style="font-weight:700;font-size:0.86rem;margin-bottom:0.4rem;">❓ ${vd.quiz.q}</div>
                        <div class="flex flex-wrap gap-xs">
                          ${vd.quiz.opts.map((op, oIdx) => {
                            let cls = 'btn btn-xs btn-outline';
                            if (picked !== undefined) {
                              if (oIdx === vd.quiz.ans) cls = 'btn btn-xs btn-sage';
                              else if (oIdx === picked) cls = 'btn btn-xs btn-soft';
                            }
                            return `<button type="button" class="${cls}" data-vq="${vd.id}:${oIdx}">${op}</button>`;
                          }).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `)}
        </div>
      `;

      panel.querySelectorAll('[data-sv-mode]').forEach(b => {
        b.addEventListener('click', () => {
          if (window.TCN.audio) window.TCN.audio.stop();
          isPlayingAll = false;
          mode = b.getAttribute('data-sv-mode');
          draw();
        });
      });

      panel.querySelectorAll('[data-sv-open]').forEach(b => {
        b.addEventListener('click', () => {
          if (window.TCN.audio) window.TCN.audio.stop();
          isPlayingAll = false;
          activeStoryId = b.getAttribute('data-sv-open');
          pickedWord = null;
          draw();
        });
      });

      const backBtn = panel.querySelector('#sv-back-list');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          if (window.TCN.audio) window.TCN.audio.stop();
          isPlayingAll = false;
          activeStoryId = null;
          pickedWord = null;
          draw();
        });
      }

      const playAllBtn = panel.querySelector('#sv-play-all');
      if (playAllBtn && curStory) {
        playAllBtn.addEventListener('click', () => {
          if (!window.TCN.audio) return;
          isPlayingAll = true;
          draw();
          const lines = (curStory.paragraphs || []).map(p => p.zh);
          window.TCN.audio.speakSequence(lines, null, () => {
            isPlayingAll = false;
            draw();
          });
        });
      }

      const stopAllBtn = panel.querySelector('#sv-stop-all');
      if (stopAllBtn) {
        stopAllBtn.addEventListener('click', () => {
          if (window.TCN.audio) window.TCN.audio.stop();
          isPlayingAll = false;
          draw();
        });
      }

      const pyBtn = panel.querySelector('#sv-toggle-py');
      if (pyBtn) pyBtn.addEventListener('click', () => { showPy = !showPy; draw(); });
      const vnBtn = panel.querySelector('#sv-toggle-vn');
      if (vnBtn) vnBtn.addEventListener('click', () => { showVn = !showVn; draw(); });

      panel.querySelectorAll('[data-sv-nw]').forEach(b => {
        b.addEventListener('click', () => {
          const word = b.getAttribute('data-sv-nw');
          if (curStory && curStory.newWords) {
            pickedWord = curStory.newWords.find(w => w.zh === word) || null;
            if (pickedWord && window.TCN.audio) {
              isPlayingAll = false;
              window.TCN.audio.speak(pickedWord.zh);
            }
            draw();
          }
        });
      });

      panel.querySelectorAll('[data-vq]').forEach(b => {
        b.addEventListener('click', () => {
          const [vid, oIdx] = b.getAttribute('data-vq').split(':');
          vidQuizPicked[vid] = Number(oIdx);
          const vObj = videos.find(x => x.id === vid);
          if (vObj && vObj.quiz && window.TCN.sfx) {
            window.TCN.sfx.play(Number(oIdx) === vObj.quiz.ans ? 'correct' : 'wrong');
          }
          draw();
        });
      });
    }

    draw();
  }

  renderShell();
};
