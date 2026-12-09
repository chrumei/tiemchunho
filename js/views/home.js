/**
 * VIEW 1: TRANG CHỦ (#home)
 * Includes all 7 required homepage sections:
 * 1. Hero · 2. Học theo giáo trình · 3. Khám phá · 4. Vui học · 5. Ôn tập & kiểm tra · 6. Góc gia sư · 7. Công cụ học tập
 */
window.TCN = window.TCN || {};
window.TCN.views = window.TCN.views || {};

window.TCN.views.home = function renderHome(mount) {
  const reg = window.TCN.registry;
  const st = window.TCN.store.getState();
  const completedCount = st.completedLessons.length;
  const totalLessons = reg.allLessons.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const auth = window.TCN.auth;
  const isTutor = Boolean(auth && auth.isTutor());
  const showTutorSection = !auth || (typeof auth.canAccessTutor === 'function' ? auth.canAccessTutor() : (!auth.isConfigured() || isTutor));
  const shop = window.TCN.store.getShop ? window.TCN.store.getShop() : null;
  const actStats = window.TCN.store.getActivityStats ? window.TCN.store.getActivityStats() : { streakCount: 0, longestStreak: 0, totalDays: 0 };
  const shopH = (shop && window.TCN.tinyShop) ? window.TCN.tinyShop.getHelpers(shop) : null;
  const dustInfo = window.TCN.store.getShopDustInfo ? window.TCN.store.getShopDustInfo() : { daysAway: 0, dustLevel: 0 };
  const gentleReminder = (!isTutor && window.TCN.store.shouldShowGentleShopReminder)
    ? window.TCN.store.shouldShowGentleShopReminder()
    : null;

  mount.innerHTML = `
    <!-- KHU VỰC 1: HERO -->
    <section class="hero-section">
      <div class="container hero-grid">
        <div>
          <span class="hero-kicker">
            <span class="zh" style="color:var(--terracotta);">小字</span>
            <span>Không gian tự học &amp; giảng dạy tiếng Trung</span>
          </span>
          <h1 class="hero-title">Tiệm Chữ Nhỏ</h1>
          <p class="hero-slogan-vn">Mỗi ngày một chút tiếng Trung ♡</p>
          <p class="hero-slogan-zh">
            <span>每天进步一点点，中文越来越好！</span>
            ${window.TCN.audio.renderButton('每天进步一点点，中文越来越好！', 'Nghe câu khẩu hiệu', 'btn-xs')}
          </p>
          <p class="hero-message">
            Một góc nhỏ để học tiếng Trung theo cách nhẹ nhàng và vui vẻ. Phù hợp cho người tự học tại nhà, học sinh – sinh viên và gia sư giảng dạy theo chương trình <strong>New HSK 1 (3.0)</strong>.
          </p>
          <div class="hero-cta">
            ${isTutor ? `
              <a href="#tutor" class="btn btn-primary">🎓 Vào Góc gia sư</a>
              <a href="#tutor/assignments" class="btn btn-outline">📋 Giao bài kiểm tra 5 kỹ năng</a>
            ` : `
              <a href="#curriculum/lesson-${st.lastVisitedLesson || 1}" class="btn btn-primary">Bắt đầu học HSK 1</a>
              <a href="#basics" class="btn btn-outline">Khám phá kiến thức căn bản</a>
            `}
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <strong>15 bài</strong>
              <span>Giáo trình New HSK 1 (3.0)</span>
            </div>
            <div class="hero-stat">
              <strong>${reg.allVocab.length}+ từ</strong>
              <span>Phân tích từng chữ Hán</span>
            </div>
            <div class="hero-stat">
              <strong>13 mục</strong>
              <span>Nhập môn tiếng Trung</span>
            </div>
            <div class="hero-stat">
              <strong>10 trò chơi</strong>
              <span>Tương tác &amp; ghi nhớ</span>
            </div>
          </div>
        </div>

        <div class="hero-art-frame">
          <img src="assets/hero-illustration.jpg" alt="Minh họa góc học tập Tiệm Chữ Nhỏ với sách, chữ Hán, bút lông và tách trà ấm">
          <div class="hero-art-caption">
            <span>Góc học tập nhẹ nhàng · Modern Editorial</span>
            <span class="zh">好 · 学 · 文</span>
          </div>
        </div>
      </div>
    </section>

    <div id="home-priority-banner"></div>

    <!-- KHU VỰC 2: HỌC THEO GIÁO TRÌNH HSK 1 3.0 -->
    <section class="page-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="section-kicker">Khu vực 02 · Trọng tâm chương trình</span>
            <h2>Học theo giáo trình HSK 1 (3.0)</h2>
            <p class="section-sub">
              Biên soạn bám sát 15 bài học chính thức của <em>Giáo trình New HSK 1 (新HSK教程1)</em>. Phân biệt rõ <strong>Kiến thức giáo trình</strong> và <strong>Kiến thức mở rộng</strong>.
            </p>
          </div>
          <a href="#curriculum" class="btn btn-outline btn-sm">Xem tất cả 15 bài →</a>
        </div>

        <!-- Local / Cloud Progress Card -->
        <div class="card card-sand mb-md">
          <div class="flex flex-wrap items-center justify-between gap-sm mb-sm">
            <div>
              <div class="flex flex-wrap items-center gap-sm">
                <strong>Tiến trình học của bạn: ${completedCount} / ${totalLessons} bài (${progressPct}%)</strong>
                ${!isTutor ? `<span class="tag tag-pos">🔥 Chuỗi ${actStats.streakCount} ngày · 📅 ${actStats.totalDays} ngày đã học</span>` : ''}
              </div>
              <span class="small-muted" style="display:block;">
                ${window.TCN.auth && window.TCN.auth.isLoggedIn()
                  ? `☁ Đang đồng bộ tự động cho tài khoản <strong>${window.TCN.auth.getProfile().full_name}</strong>.`
                  : 'Đang lưu cục bộ trên trình duyệt này — đăng nhập tài khoản ở góc trên phải để đồng bộ giữa các thiết bị.'}
              </span>
            </div>
            <div class="flex gap-sm">
              <a href="#basics" class="btn btn-soft btn-sm">Nhập môn tiếng Trung (${st.basicsDoneSections.length}/13)</a>
              <a href="#curriculum/lesson-${st.lastVisitedLesson || 1}" class="btn btn-primary btn-sm">Tiếp tục Bài ${st.lastVisitedLesson || 1}</a>
            </div>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${progressPct}%"></div></div>
        </div>

        <div class="grid-3">
          ${reg.allLessons.slice(0, 6).map(l => {
            const done = window.TCN.store.isLessonComplete(l.id);
            return `
              <a href="#curriculum/lesson-${l.id}" class="card card-interactive lesson-card" style="color:inherit;">
                <div>
                  <div class="lesson-card-top">
                    <span class="lesson-num">Bài ${l.id}</span>
                    ${done ? '<span class="lesson-done-pill">✓ Đã học</span>' : '<span class="tag tag-curriculum" style="font-size:0.65rem;">HSK 1 3.0</span>'}
                  </div>
                  <div class="lesson-zh">${l.zh}</div>
                  <p class="lesson-py">${l.pinyin}</p>
                  <p class="lesson-vn">${l.vn}</p>
                </div>
                <div class="lesson-meta">
                  <span>📖 ${l.dialogues.length} bài khóa</span>
                  <span>🔤 ${l.vocab.length} từ mới</span>
                  <span>📐 ${l.grammar.length} ngữ pháp</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>
        <div class="text-center mt-md">
          <a href="#curriculum" class="btn btn-secondary">Mở toàn bộ lộ trình 15 bài HSK 1 (3.0)</a>
        </div>
      </div>
    </section>

    <!-- KHU VỰC 3: KHÁM PHÁ TIẾNG TRUNG -->
    <section class="page-section alt-bg">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="section-kicker">Khu vực 03 · Mở rộng &amp; Ứng dụng</span>
            <h2>Khám phá &amp; Mở rộng</h2>
            <p class="section-sub">4 chuyên mục mở rộng: Văn hóa – Thực chiến 30 phút, Đọc truyện, Nghe – Nói thực hành và Sơ đồ tư duy.</p>
          </div>
          <a href="#explore" class="btn btn-outline btn-sm">Vào khu Khám phá →</a>
        </div>

        <div class="grid-4">
          <a href="#explore/expansion" class="card card-interactive" style="color:inherit;">
            <div style="font-size:1.6rem;">🌟</div>
            <h3 class="serif" style="margin:0.45rem 0 0.3rem;font-size:1.1rem;">Mở rộng 30 phút</h3>
            <p class="small-muted">12 chuyên đề Lịch sử – Văn hóa, Tiếng Trung thực chiến, Thành ngữ &amp; Thơ.</p>
          </a>
          <a href="#explore/reading" class="card card-interactive" style="color:inherit;">
            <div style="font-size:1.6rem;">📖</div>
            <h3 class="serif" style="margin:0.45rem 0 0.3rem;font-size:1.1rem;">Đọc truyện &amp; Truyện chêm</h3>
            <p class="small-muted">Truyện chêm xuyên suốt giáo trình, truyện đọc ~360 chữ &amp; video bài giảng.</p>
          </a>
          <a href="#explore/speaking-listening" class="card card-interactive" style="color:inherit;">
            <div style="font-size:1.6rem;">🎧</div>
            <h3 class="serif" style="margin:0.45rem 0 0.3rem;font-size:1.1rem;">Nghe – Nói thực hành</h3>
            <p class="small-muted">8 chủ đề hội thoại (chế độ Đóng vai) &amp; luyện nghe phản xạ.</p>
          </a>
          <a href="#explore/mindmap" class="card card-interactive" style="color:inherit;">
            <div style="font-size:1.6rem;">🧠</div>
            <h3 class="serif" style="margin:0.45rem 0 0.3rem;font-size:1.1rem;">Sơ đồ tư duy</h3>
            <p class="small-muted">Hệ thống hóa từ vựng theo nhánh chủ đề trực quan, dễ nhớ.</p>
          </a>
        </div>
      </div>
    </section>

    <!-- KHU VỰC 4: VUI HỌC TIẾNG TRUNG (Ẩn trên Trang chủ của Gia sư cho gọn) -->
    ${!isTutor ? `<section class="page-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="section-kicker">Khu vực 04 · Học qua tương tác</span>
            <h2>Vui học tiếng Trung</h2>
            <p class="section-sub">Ghi nhớ từ vựng, viết thư pháp, bài khóa và ngữ pháp tự nhiên qua <strong>Góc Tiệm Nhỏ</strong> cùng 10 trò chơi tương tác.</p>
          </div>
          <a href="#games" class="btn btn-primary btn-sm">Vào Vui học →</a>
        </div>

        ${(!isTutor && shop && shopH) ? `
          <div class="card card-sand mb-md" style="border-left:4px solid var(--terracotta);">
            <div class="flex flex-wrap items-center justify-between gap-md">
              <div>
                <div class="flex flex-wrap items-center gap-sm mb-sm">
                  <span class="tag tag-curriculum">🏮 GÓC TIỆM NHỎ CỦA BẠN</span>
                  <span class="tag tag-pos">Cấp ${shopH.levelObj.level}/5 · ${shopH.levelObj.name}</span>
                  <span class="tag tag-foundation">🪙 ${shop.coins} Xu Mực</span>
                  <span class="tag tag-pos">🔥 Chuỗi ${actStats.streakCount} ngày · 📅 ${actStats.totalDays} ngày đã học</span>
                </div>
                <h3 class="serif" style="margin:0 0 0.25rem;font-size:1.25rem;">${shop.name} · Chủ tiệm: ${shopH.character.name}</h3>
                <p class="small-muted" style="margin:0;">
                  Mở ca đón tối đa <strong>${shopH.maxGuests} khách</strong> (chọn chữ, chạm tay viết thư pháp &amp; bài khóa) để tích Xu Mực mua thú cưng, đồ trang trí và 10 nhân vật phát sáng!
                </p>
              </div>
              <a href="#shop" class="btn btn-primary">🏮 Ghé Góc Tiệm Nhỏ →</a>
            </div>

            <!-- Tủ Kính Trưng Bày Squishy (Giới hạn 5 con) -->
            <div class="home-glass-cabinet mt-md">
              <div class="home-cabinet-top">
                <div class="home-cabinet-title">
                  <span>✨</span>
                  <strong>Tủ Kính Squishy Của Tiệm (${(shop.displaySquishies || []).length}/5)</strong>
                </div>
                <span class="small-muted" style="font-size:0.78rem;">Bấm vào Squishy để bóp nẩy · Đổi mẫu trưng trong Góc Túi Mù</span>
              </div>
              <div class="home-cabinet-lights" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
              <div class="home-cabinet-shelf">
                ${Array.from({ length: 5 }).map((_, i) => {
                  const sqId = (shop.displaySquishies || [])[i];
                  const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
                  const sq = (sqId && bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(sqId) : null;
                  if (!sq) {
                    return `
                      <a href="#shop" class="home-cabinet-slot empty" title="Vào Góc Tiệm Nhỏ -> Túi Mù để trưng bày Squishy">
                        <div class="home-slot-pedestal"></div>
                        <span class="home-slot-empty-ico">+</span>
                        <span class="home-slot-label">Ô trống ${i + 1}</span>
                      </a>
                    `;
                  }
                  return `
                    <button type="button" class="home-cabinet-slot filled ${sq.rarity === 'secret' ? 'is-secret-crystal' : ''}" data-home-squishy="${sq.id}" title="${sq.name} (${sq.zh}) — Bấm để bóp!">
                      <span class="home-slot-badge">${sq.rarity === 'secret' ? '✨ SECRET' : sq.seriesIcon}</span>
                      <div class="home-slot-squishy">${sq.svg}</div>
                      <div class="home-slot-pedestal"></div>
                      <span class="home-slot-label">${sq.name}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        <div class="grid-4">
          <a href="#games/match" class="card card-interactive" style="color:inherit;">
            <span class="tag tag-foundation">Trò chơi 01</span>
            <h3 class="serif" style="margin:0.6rem 0 0.3rem;">Ghép chữ với nghĩa</h3>
            <p class="small-muted">Nối nhanh các cặp từ tiếng Trung và nghĩa tiếng Việt theo phạm vi bài bạn chọn.</p>
          </a>
          <a href="#games/pinyin" class="card card-interactive" style="color:inherit;">
            <span class="tag tag-foundation">Trò chơi 02</span>
            <h3 class="serif" style="margin:0.6rem 0 0.3rem;">Chọn Pinyin &amp; Nhận diện chữ</h3>
            <p class="small-muted">Rèn phản xạ nhận diện chữ Hán chính xác với thanh điệu chuẩn.</p>
          </a>
          <a href="#games/listen" class="card card-interactive" style="color:inherit;">
            <span class="tag tag-foundation">Trò chơi 03</span>
            <h3 class="serif" style="margin:0.6rem 0 0.3rem;">Nghe và phản xạ</h3>
            <p class="small-muted">Nghe giọng đọc tiếng Trung phổ thông và chọn nhanh chữ Hán tương ứng.</p>
          </a>
          <a href="#games/sentence" class="card card-interactive" style="color:inherit;">
            <span class="tag tag-foundation">Trò chơi 04</span>
            <h3 class="serif" style="margin:0.6rem 0 0.3rem;">Sắp xếp câu &amp; Bộ thủ</h3>
            <p class="small-muted">Lắp ghép trật tự câu HSK 1, ghép bộ thủ và nhận diện kết cấu chữ Hán.</p>
          </a>
        </div>
      </div>
    </section>` : ''}

    <!-- KHU VỰC 5: ÔN TẬP VÀ KIỂM TRA -->
    <section class="page-section alt-bg">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="section-kicker">Khu vực 05 · Đánh giá theo lộ trình</span>
            <h2>Ôn tập &amp; kiểm tra</h2>
            <p class="section-sub">Hỗ trợ cả 2 chế độ: <strong>Luyện tập</strong> (chấm ngay từng câu) và <strong>Kiểm tra</strong> (nộp bài xem điểm, giải thích &amp; gợi ý ôn tập).</p>
          </div>
          <a href="#tests" class="btn btn-outline btn-sm">Mở trung tâm kiểm tra →</a>
        </div>

        <div class="grid-3">
          <div class="card">
            <span class="tag tag-foundation">Kiến thức căn bản</span>
            <h3 class="serif" style="margin:0.6rem 0 0.35rem;">Kiểm tra Nhập môn</h3>
            <p class="small-muted">Đánh giá Pinyin, thanh điệu, quy tắc phát âm, bộ thủ, thứ tự nét và cấu tạo chữ.</p>
            <a href="#tests/basics" class="btn btn-outline btn-sm mt-sm">Làm bài nhập môn</a>
          </div>
          <div class="card">
            <span class="tag tag-curriculum">Theo từng bài học</span>
            <h3 class="serif" style="margin:0.6rem 0 0.35rem;">Kiểm tra Bài 1 → Bài 15</h3>
            <p class="small-muted">Mỗi bài học đều có đề kiểm tra riêng bao gồm từ vựng, nghe, ngữ pháp và cấu tạo chữ.</p>
            <a href="#tests/lesson-1" class="btn btn-outline btn-sm mt-sm">Chọn bài kiểm tra</a>
          </div>
          <div class="card">
            <span class="tag tag-extended">Viết ra giấy · Speed Test</span>
            <h3 class="serif" style="margin:0.6rem 0 0.35rem;">Kiểm tra từ vựng bấm giờ</h3>
            <p class="small-muted">Mỗi từ tự tính thời gian riêng theo số nét &amp; độ khó để học sinh viết ra giấy rồi đối chiếu đáp án.</p>
            <a href="#tests/speed" class="btn btn-primary btn-sm mt-sm">Mở Speed Test →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- KHU VỰC 6 & 7: GÓC GIA SƯ (CHỈ HIỆN VỚI GIA SƯ) + CÔNG CỤ HỌC TẬP -->
    <section class="page-section">
      <div class="container ${showTutorSection ? 'grid-2' : ''}">
        ${showTutorSection ? `
          <div class="card" style="border-top:4px solid var(--navy);">
            <div class="flex flex-wrap items-center justify-between gap-sm">
              <span class="section-kicker" style="margin-bottom:0;">Khu vực 06 · Dành cho giảng dạy</span>
              <span class="tag tag-curriculum">🎓 Quyền Gia sư</span>
            </div>
            <h2 class="serif" style="margin:0.3rem 0 0.5rem;">Góc gia sư</h2>
            <p class="small-muted" style="margin-bottom:1rem;">
              Bộ công cụ thực tế dành riêng cho giáo viên khi giảng dạy — bảo mật hoàn toàn tiến độ của từng học sinh và chỉ lấy câu hỏi trong đúng phạm vi đã học.
            </p>
            <ul style="padding-left:1.2rem;margin:0 0 1.25rem;font-size:0.92rem;display:grid;gap:0.35rem;">
              <li><strong>Khởi động đầu buổi &amp; Hỏi nhanh:</strong> Ôn bài cũ đúng phạm vi học sinh đã học.</li>
              <li><strong>Tạo bài kiểm tra ngắn &amp; Viết ra giấy (Speed Test):</strong> Giao đề nhanh bằng đường link hoặc in giấy.</li>
              <li><strong>Theo dõi tiến độ &amp; Tặng Xu Mực:</strong> Xem bài đã học, Góc Tiệm Nhỏ, Sổ từ hay sai và điểm kiểm tra của từng học sinh.</li>
            </ul>
            <div class="flex flex-wrap gap-sm">
              <a href="#tutor" class="btn btn-secondary">Mở Góc gia sư →</a>
              ${isTutor ? '<a href="#tutor/students" class="btn btn-outline">📊 Theo dõi học sinh</a>' : ''}
            </div>
          </div>
        ` : ''}

        <div class="card" style="border-top:4px solid var(--terracotta);">
          <span class="section-kicker">${showTutorSection ? 'Khu vực 07' : 'Khu vực 06'} · Cá nhân hóa trên trình duyệt</span>
          <h2 class="serif" style="margin:0.2rem 0 0.5rem;">Công cụ học tập</h2>
          <p class="small-muted" style="margin-bottom:1rem;">
            Lưu lại những từ khó nhớ, ghi chép bài giảng cá nhân và luyện tập bằng thẻ ghi nhớ (Flashcard) ngay trên trình duyệt.
          </p>
          <div class="grid-2" style="gap:0.75rem;margin-bottom:1.25rem;">
            <div class="card card-sand" style="padding:0.85rem;">
              <strong style="font-size:1.35rem;font-family:var(--font-serif);">${st.favorites.length}</strong>
              <div class="small-muted">Từ vựng yêu thích</div>
            </div>
            <div class="card card-sand" style="padding:0.85rem;">
              <strong style="font-size:1.35rem;font-family:var(--font-serif);">${st.notes.length}</strong>
              <div class="small-muted">Ghi chú cá nhân</div>
            </div>
            <div class="card card-sand" style="padding:0.85rem;">
              <strong style="font-size:1.35rem;font-family:var(--font-serif);">${st.flashcardMastered.length}</strong>
              <div class="small-muted">Thẻ Flashcard đã thuộc</div>
            </div>
            <div class="card card-sand" style="padding:0.85rem;">
              <strong style="font-size:1.35rem;font-family:var(--font-serif);">${st.mistakes.length}</strong>
              <div class="small-muted">Từ trong Sổ hay sai</div>
            </div>
          </div>
          <a href="#tools" class="btn btn-primary">Mở Công cụ học tập →</a>
        </div>
      </div>
    </section>

    ${(!isTutor && shop && shopH) ? `
      <!-- Glowing Floating Corner Badge for Góc Tiệm Nhỏ (Home right corner · Students & Self-learners only) -->
      <div class="home-shop-float-wrap" id="home-shop-float-wrap">
        ${gentleReminder ? `
          <div class="home-shop-reminder" id="home-shop-reminder">
            <span>
              ${gentleReminder.dustLevel >= 2
                ? `🧹 ${gentleReminder.daysAway} ngày rồi bạn chưa ghé tiệm — tiệm hơi đóng bụi rồi nè, vào lau dọn chút nha!`
                : `✨ Đã ${gentleReminder.daysAway} ngày chưa ghé quán — vào quét bụi và đón vài vị khách nhé!`}
            </span>
            <button type="button" class="home-reminder-close" id="home-reminder-close" aria-label="Ẩn nhắc nhở hôm nay">&times;</button>
          </div>
        ` : ''}
        <a href="#shop" class="home-shop-orb" aria-label="Mở Góc Tiệm Nhỏ">
          <span class="home-orb-ring" aria-hidden="true"></span>
          <span class="home-orb-sparkle s1" aria-hidden="true">✦</span>
          <span class="home-orb-sparkle s2" aria-hidden="true">✦</span>
          <span class="home-orb-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 36 36">
              <defs>
                <radialGradient id="homeOrbLantern" cx="42%" cy="35%" r="60%">
                  <stop offset="0%" stop-color="#FFF5C4"/>
                  <stop offset="55%" stop-color="#F29F4B"/>
                  <stop offset="100%" stop-color="#C84B31"/>
                </radialGradient>
              </defs>
              <line x1="18" y1="2" x2="18" y2="7" stroke="#FFE07D" stroke-width="2.4"/>
              <ellipse cx="18" cy="18" rx="11.5" ry="12" fill="url(#homeOrbLantern)" stroke="#FFE8A3" stroke-width="1.6"/>
              <rect x="13" y="6" width="10" height="3" rx="1.4" fill="#263B50"/>
              <rect x="13" y="27.5" width="10" height="3" rx="1.4" fill="#263B50"/>
              <line x1="18" y1="30.5" x2="18" y2="35" stroke="#FFE07D" stroke-width="2.4" stroke-linecap="round"/>
              <text x="18" y="21.5" text-anchor="middle" fill="#263B50" font-size="11.5" font-weight="700" font-family="'Noto Serif SC',serif">馆</text>
            </svg>
          </span>
          <span class="home-orb-text">
            <strong>Góc Tiệm Nhỏ</strong>
            <small>${dustInfo.dustLevel > 0 ? '🧹 Tiệm có bụi · ' : ''}🪙 ${shop.coins} Xu</small>
          </span>
        </a>
      </div>
    ` : ''}
  `;

  const dismissBtn = mount.querySelector('#home-reminder-close');
  if (dismissBtn) {
    dismissBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (window.TCN.store.dismissShopReminderToday) {
        window.TCN.store.dismissShopReminderToday();
      }
      const box = mount.querySelector('#home-shop-reminder');
      if (box) box.remove();
    });
  }

  mount.querySelectorAll('[data-home-squishy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-home-squishy');
      const bbCfg = window.TCN.data && window.TCN.data.blindBoxConfig;
      const sq = (bbCfg && bbCfg.findSquishyById) ? bbCfg.findSquishyById(id) : null;
      if (!sq) return;
      if (window.TCN.sfx) window.TCN.sfx.play('squish');
      btn.classList.remove('is-squishing');
      void btn.offsetWidth;
      btn.classList.add('is-squishing');
      if (window.TCN.toast) {
        window.TCN.toast(`${sq.name} (${sq.zh}): "${sq.quote}"`);
      }
    });
  });

  // Load role-specific priority banner (Student pending tasks / Tutor pending grading)
  const priorityHost = mount.querySelector('#home-priority-banner');
  if (priorityHost) {
    (async () => {
      try {
        if (isTutor && auth && typeof auth.fetchTutorNotifications === 'function') {
          const subs = await auth.fetchTutorNotifications();
          const pendingCnt = subs.filter(s => s.gradingStatus === 'pending_review').length;
          priorityHost.innerHTML = `
            <section class="page-section" style="padding-top:1.25rem;padding-bottom:0.5rem;">
              <div class="container">
                <div class="card card-sand" style="border-left:4px solid var(--navy);">
                  <div class="flex flex-wrap items-center justify-between gap-md">
                    <div>
                      <span class="tag tag-curriculum">🎓 BẢNG NHANH GIA SƯ</span>
                      <h3 class="serif" style="margin:0.35rem 0 0.2rem;">
                        ${pendingCnt > 0 ? `Có ${pendingCnt} bài Nói / Dịch đang chờ bạn chấm` : `Tổng hợp lớp học: ${subs.length} lượt nộp bài gần đây`}
                      </h3>
                      <p class="small-muted" style="margin:0;">Truy cập nhanh Slide giảng dạy 1-1, giao đề 5 kỹ năng hoặc theo dõi tiến độ từng học viên.</p>
                    </div>
                    <div class="flex flex-wrap gap-sm">
                      <a href="#tutor/assignments" class="btn btn-primary btn-sm">${pendingCnt > 0 ? `⏳ Chấm ${pendingCnt} bài ngay` : '📋 Giao đề & Chấm bài'}</a>
                      <a href="#tutor/slides" class="btn btn-outline btn-sm">🖥️ Slide giảng dạy 1-1</a>
                      <a href="#tutor/students" class="btn btn-outline btn-sm">📊 Theo dõi học sinh</a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          `;
        } else if (!isTutor) {
          let items = [];
          if (auth && typeof auth.fetchMyAssignments === 'function' && auth.isLoggedIn()) {
            items = await auth.fetchMyAssignments();
          } else if (window.TCN.store && typeof window.TCN.store.getLocalAssignments === 'function') {
            items = window.TCN.store.getLocalAssignments();
          }
          const pending = items.filter(a => !a.submission);
          if (pending.length) {
            const first = pending[0];
            priorityHost.innerHTML = `
              <section class="page-section" style="padding-top:1.25rem;padding-bottom:0.5rem;">
                <div class="container">
                  <div class="card card-sand" style="border-left:4px solid var(--terracotta);">
                    <div class="flex flex-wrap items-center justify-between gap-md">
                      <div>
                        <span class="tag tag-foundation">📌 VIỆC CẦN LÀM HÔM NAY · ${pending.length} BÀI GIA SƯ GIAO</span>
                        <h3 class="serif" style="margin:0.35rem 0 0.2rem;">${first.title}</h3>
                        <p class="small-muted" style="margin:0;">${first.question_count} câu · ${first.time_limit_minutes > 0 ? `${first.time_limit_minutes} phút` : 'Không giới hạn'}${first.due_date ? ` · Hạn nộp: ${String(first.due_date).replace('T', ' ')}` : ''}</p>
                      </div>
                      <a href="#tests/assignment/${first.id}" class="btn btn-primary btn-sm">Làm bài ngay →</a>
                    </div>
                  </div>
                </div>
              </section>
            `;
          }
        }
      } catch (e) {}
    })();
  }
};
