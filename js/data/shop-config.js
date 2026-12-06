/**
 * CENTRALIZED DATA-DRIVEN CONFIG FOR 🏮 GÓC TIỆM NHỎ (TINY SHOP)
 * Designed for easy future expansion (HSK 2, HSK 3, extra characters, pets, decor, levels)
 * without breaking existing student saves!
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};

window.TCN.data.shopConfig = {
  // 5 default shop names (plus learner custom input)
  defaultNames: [
    { name: 'Góc Tiệm Nhỏ', zh: '小字一角' },
    { name: 'Tiệm Nhỏ Của Bạn', zh: '我的小字馆' },
    { name: 'Tiệm Mực Nhỏ', zh: '小墨馆' },
    { name: 'Góc Quán Chữ', zh: '小字茶馆' },
    { name: 'Nhà Của Chữ', zh: '字之家' }
  ],

  // 7 Color Themes (5 free + 2 special Xu themes)
  themes: [
    {
      id: 'terracotta', name: 'Nâu Đất Cổ Điển', price: 0, special: false,
      wallTop: '#F8F3EA', wallBot: '#EFE5D6', roof: '#263B50', roofTrim: '#C98268',
      counter: '#9B6B4F', counterTop: '#C89B7B', windowSky: '#E6EFE6', accent: '#C98268', text: '#263B50', night: false
    },
    {
      id: 'bamboo', name: 'Xanh Trúc Thanh Nhã', price: 0, special: false,
      wallTop: '#F1F6EE', wallBot: '#E2ECDC', roof: '#294436', roofTrim: '#6F9374',
      counter: '#6D7F63', counterTop: '#A6B99B', windowSky: '#E3F0E8', accent: '#5D8464', text: '#233D2E', night: false
    },
    {
      id: 'plum', name: 'Hồng Hoa Mai Dịu Dàng', price: 0, special: false,
      wallTop: '#FCF3F3', wallBot: '#F4E3E5', roof: '#59323E', roofTrim: '#C97B88',
      counter: '#9C626C', counterTop: '#D49BA4', windowSky: '#F7EAEB', accent: '#C46F7D', text: '#4C2833', night: false
    },
    {
      id: 'porcelain', name: 'Lam Sứ Thanh Hoa', price: 0, special: false,
      wallTop: '#F1F5FA', wallBot: '#E1EAF3', roof: '#1F3654', roofTrim: '#5A81AD',
      counter: '#4D6B8E', counterTop: '#8BA7C6', windowSky: '#E4EFFA', accent: '#48709C', text: '#1E3350', night: false
    },
    {
      id: 'honey', name: 'Vàng Mật Ong Thu Sang', price: 0, special: false,
      wallTop: '#FCF6E8', wallBot: '#F2E5C7', roof: '#513A22', roofTrim: '#C9903B',
      counter: '#986F38', counterTop: '#D2AA6E', windowSky: '#F8EED6', accent: '#B87F2C', text: '#4A331C', night: false
    },
    {
      id: 'lantern_night', name: '🌙 Đêm Trăng Đèn Lồng', price: 90, special: true,
      wallTop: '#223147', wallBot: '#1A2638', roof: '#111A28', roofTrim: '#E2A455',
      counter: '#5D4030', counterTop: '#8C6248', windowSky: '#152236', accent: '#E5A852', text: '#F7EFE2', night: true
    },
    {
      id: 'wisteria', name: '💜 Tử Đằng Hoàng Hôn', price: 110, special: true,
      wallTop: '#F5EFFA', wallBot: '#E8DCF2', roof: '#3D2B54', roofTrim: '#9170B5',
      counter: '#6F548C', counterTop: '#A88EC4', windowSky: '#EDE1F7', accent: '#7D5BA3', text: '#36234C', night: false
    }
  ],

  // 5 Shop Levels (Max guests = 30 Legend + 5 Lv.5 = 35 guests/shift!)
  levels: [
    {
      level: 1, name: 'Góc Bàn Nhỏ', zh: '小桌一角',
      minLessonPct: 0, minOrders: 0, minOwnedCount: 0, requireSpecialChar: false, requirePet: false,
      rewardCoins: 0, bonusGuests: 0, bonusCoinPct: 0, badge: 'Chủ tiệm tập sự'
    },
    {
      level: 2, name: 'Quán Chữ Mộc', zh: '木屋字坊',
      minLessonPct: 15, minOrders: 5, minOwnedCount: 1, requireSpecialChar: false, requirePet: false,
      rewardCoins: 80, bonusGuests: 1, bonusCoinPct: 0, badge: 'Biển hiệu viền vàng'
    },
    {
      level: 3, name: 'Tiệm Chữ Ấm Cúng', zh: '暖心小馆',
      minLessonPct: 35, minOrders: 15, minOwnedCount: 3, requireSpecialChar: false, requirePet: false,
      rewardCoins: 150, bonusGuests: 2, bonusCoinPct: 5, badge: 'Tiệm sáng ấm · +5% Xu'
    },
    {
      level: 4, name: 'Thư Phòng Cổ Điển', zh: '雅致书斋',
      minLessonPct: 60, minOrders: 30, minOwnedCount: 5, requireSpecialChar: true, requirePet: true,
      rewardCoins: 260, bonusGuests: 3, bonusCoinPct: 15, badge: 'Thư phòng sang · +15% Xu'
    },
    {
      level: 5, name: 'Tiểu Tự Quán Danh Tiếng', zh: '名雅小字馆',
      minLessonPct: 85, minOrders: 50, minOwnedCount: 8, requireSpecialChar: true, requirePet: true,
      rewardCoins: 450, bonusGuests: 5, bonusCoinPct: 25, badge: 'Đại Chưởng Quỹ (大掌柜) · +25% Xu'
    }
  ],

  // Character Tiers (Base Free + 4 Paid Special Tiers with Glow, Crowd, Multiplier & Speed Tip!)
  tiers: {
    0: { key: 'base', label: 'Cơ bản (Miễn phí)', badge: 'Cơ bản', color: '#6A7A89', guests: 8, mult: 1.0, tip: 0, glow: 'none' },
    1: { key: 'star', label: '⭐ Bậc 1: Tinh Tú', badge: '⭐ Tinh Tú', color: '#3E8E7E', guests: 13, mult: 1.15, tip: 5, glow: 'tier1' },
    2: { key: 'rare', label: '🌟 Bậc 2: Quý Hiếm', badge: '🌟 Quý Hiếm', color: '#C97A42', guests: 18, mult: 1.35, tip: 10, glow: 'tier2' },
    3: { key: 'epic', label: '💎 Bậc 3: Sử Thi', badge: '💎 Sử Thi', color: '#8A56B8', guests: 24, mult: 1.6, tip: 15, glow: 'tier3' },
    4: { key: 'legend', label: '👑 Bậc 4: Huyền Thoại', badge: '👑 Huyền Thoại', color: '#D49A2A', guests: 30, mult: 2.0, tip: 25, glow: 'tier4' }
  },

  // 5 Base Free + 10 Special Glowing Characters (Total 15) — each with matching voiceRole (male | female | cute) & greeting
  characters: [
    // Tier 0: Free Base (5)
    { id: 'scholar', name: 'Tiểu Thư Sinh', zh: '小书生', tier: 0, price: 0, voice: 'male', greetZh: '你好！欢迎来到小字馆！', greetVn: 'Xin chào! Chào mừng đến Tiệm Chữ Nhỏ!', desc: 'Chàng trai áo cổ Tàu xanh mực, cầm quạt giấy và bút lông.', robe: '#263B50', trim: '#E5D9C7', aura: 'none', kind: 'human_m' },
    { id: 'tea_lady', name: 'Tiểu Trà Nương', zh: '小茶娘', tier: 0, price: 0, voice: 'female', greetZh: '欢迎光临，请喝茶！', greetVn: 'Hoan nghênh ghé quán, mời dùng trà nhé!', desc: 'Cô gái cài trâm gỗ dịu dàng, luôn pha sẵn ấm trà thơm.', robe: '#C98268', trim: '#F6F2E9', aura: 'none', kind: 'human_f' },
    { id: 'autumn', name: 'Bạn Trẻ Mùa Thu', zh: '秋日学子', tier: 0, price: 0, voice: 'male', greetZh: '今天也一起学中文吧！', greetVn: 'Hôm nay cũng cùng học tiếng Trung nhé!', desc: 'Phong cách hiện đại đeo kính tròn, áo len xanh xô thơm.', robe: '#6F8E72', trim: '#F6F2E9', aura: 'none', kind: 'modern' },
    { id: 'cat_keeper', name: 'Mèo Giữ Tiệm', zh: '守馆小猫', tier: 0, price: 0, voice: 'cute', greetZh: '喵！今天也要加油哦！', greetVn: 'Meo! Hôm nay cũng cố gắng lên nha!', desc: 'Chú mèo mướp đeo khăn quàng ấm chăm chỉ trông quán.', robe: '#C98268', trim: '#F6F2E9', aura: 'none', kind: 'cat' },
    { id: 'panda_keeper', name: 'Gấu Trúc Mực Tàu', zh: '墨宝熊猫', tier: 0, price: 0, voice: 'cute', greetZh: '我们一起写汉字吧！', greetVn: 'Chúng mình cùng viết chữ Hán nào!', desc: 'Chú gấu trúc tròn trịa luôn ôm cây bút lông tre.', robe: '#354B5E', trim: '#A9B9A1', aura: 'none', kind: 'panda' },

    // Tier 1: Tinh Tú (3)
    { id: 'fox_lantern', name: 'Cáo Đèn Lồng', zh: '灯笼小狐', tier: 1, price: 70, voice: 'cute', greetZh: '灯笼亮啦，欢迎来学字！', greetVn: 'Đèn lồng sáng rồi, chào mừng tới học chữ!', desc: 'Tỏa ánh sáng đèn lồng cam dịu, thu hút thêm khách ghé quán.', robe: '#D97B4A', trim: '#FFE8B8', aura: '#F4A261', kind: 'fox' },
    { id: 'white_crane', name: 'Hạc Trắng Bút Tre', zh: '竹林仙鹤', tier: 1, price: 85, voice: 'female', greetZh: '静心写字，字字生辉。', greetVn: 'Tĩnh tâm viết chữ, nét nào cũng tỏa sáng.', desc: 'Hào quang xanh ngọc thanh tao, mang lại may mắn khi viết chữ.', robe: '#4F8F81', trim: '#E6F5F0', aura: '#64B6AC', kind: 'crane' },
    { id: 'red_bean_squirrel', name: 'Sóc Đậu Đỏ', zh: '红豆松鼠', tier: 1, price: 100, voice: 'cute', greetZh: '客人来啦，快接单吧！', greetVn: 'Khách tới rồi kìa, mau đón đơn thôi!', desc: 'Nhanh nhẹn lấp lánh ánh hổ phách, phục vụ khách cực khéo.', robe: '#B86248', trim: '#FDE8D0', aura: '#E9B44C', kind: 'squirrel' },

    // Tier 2: Quý Hiếm (3)
    { id: 'plum_maiden', name: 'Thiếu Nữ Hoa Mai', zh: '梅花少女', tier: 2, price: 140, voice: 'female', greetZh: '梅花开了，祝你学习愉快！', greetVn: 'Hoa mai nở rồi, chúc bạn học thật vui!', desc: 'Cánh hoa mai hồng rơi nhẹ quanh người, khách ghé quán đông vui.', robe: '#C96F82', trim: '#FFE8EE', aura: '#E88DA0', kind: 'plum_girl' },
    { id: 'gold_dragon', name: 'Tiểu Long Mực Vàng', zh: '金墨小龙', tier: 2, price: 160, voice: 'male', greetZh: '笔落生风，每天进步一点点！', greetVn: 'Hạ bút thành phong, mỗi ngày tiến bộ một chút!', desc: 'Hào quang vàng kim uốn lượn, nâng mạnh thu nhập mỗi đơn.', robe: '#2B5B6C', trim: '#F6D365', aura: '#F2C14E', kind: 'dragon' },
    { id: 'warm_phoenix', name: 'Phượng Hoàng Đỏ Ấm', zh: '暖霞凤凰', tier: 2, price: 180, voice: 'female', greetZh: '热情满满，客人络绎不绝！', greetVn: 'Tràn đầy nhiệt huyết, khách ghé nườm nượp!', desc: 'Vầng sáng đỏ cam rực rỡ, khách xếp hàng chờ mua chữ.', robe: '#C44D3F', trim: '#FFD97D', aura: '#F26B4E', kind: 'phoenix' },

    // Tier 3: Sử Thi (2)
    { id: 'little_champion', name: 'Trạng Nguyên Nhí', zh: '小状元', tier: 3, price: 240, voice: 'male', greetZh: '好好学习，金榜题名！', greetVn: 'Chăm chỉ học hành, đỗ đạt rạng rỡ!', desc: 'Mũ cánh chuồn phát sáng vàng kim, nhân Xu ×1.6 và boa +15 🪙.', robe: '#9E2B3B', trim: '#FFD86B', aura: '#EAB308', kind: 'champion' },
    { id: 'moon_rabbit_immortal', name: 'Nguyệt Thố Trung Thu', zh: '明月玉兔', tier: 3, price: 280, voice: 'female', greetZh: '月光温柔，陪你一起练字。', greetVn: 'Ánh trăng dịu dàng, đồng hành cùng bạn luyện chữ.', desc: 'Vầng trăng tròn sáng dịu phía sau, ánh sao lấp lánh huyền ảo.', robe: '#5B4B8A', trim: '#F5E6FF', aura: '#A78BFA', kind: 'moon_rabbit' },

    // Tier 4: Huyền Thoại (2)
    { id: 'jade_qilin', name: 'Kỳ Lân Chữ Ngọc', zh: '玉字麒麟', tier: 4, price: 360, voice: 'male', greetZh: '祥瑞临门，中文越来越好！', greetVn: 'Cát tường gõ cửa, tiếng Trung ngày càng giỏi!', desc: 'Vòng hào quang ngọc bích xoay sáng, khách cực đông 30+ người/ca!', robe: '#1E6B64', trim: '#9DF3E4', aura: '#34D399', kind: 'qilin' },
    { id: 'star_envoy', name: 'Thiên Sứ Tiểu Tự Quán', zh: '小字星使', tier: 4, price: 450, voice: 'female', greetZh: '星光闪耀，欢迎大掌柜！', greetVn: 'Ánh sao rực rỡ, chào mừng Đại Chưởng Quỹ!', desc: 'Nhân vật đỉnh cao nhất: hào quang vàng-ngọc rực rỡ, ×2.0 Xu & boa +25 🪙!', robe: '#263B50', trim: '#FFE07D', aura: '#F59E0B', kind: 'envoy' }
  ],

  // 4 Purchasable Pets (Must earn Xu Mực to buy!)
  pets: [
    { id: 'calico_cat', name: 'Mèo Tam Thể Ngủ Gật', zh: '招财花猫', price: 50, sayZh: '你好！加油！', sayVn: 'Xin chào! Cố lên nhé!', desc: 'Ngồi cuộn tròn cạnh bàn trà, bấm vào sẽ kêu cổ vũ.' },
    { id: 'jade_rabbit', name: 'Thỏ Ngọc Bạch Trà', zh: '白茶玉兔', price: 75, sayZh: '今天也一起学习吧！', sayVn: 'Hôm nay cũng cùng học nhé!', desc: 'Chú thỏ trắng tai dài ngồi nghe bạn luyện viết chữ.' },
    { id: 'mini_panda', name: 'Gấu Trúc Con Ôm Trúc', zh: '抱竹小熊', price: 100, sayZh: '你写得真好看！', sayVn: 'Bạn viết đẹp quá đi!', desc: 'Gấu trúc bé xíu gặm lá trúc cực dễ thương ngay góc quầy.' },
    { id: 'koi_bowl', name: 'Cá Chép Vàng Bể Gốm', zh: '陶瓷锦鲤', price: 130, sayZh: '天天进步，越来越好！', sayVn: 'Mỗi ngày tiến bộ, ngày càng giỏi!', desc: 'Chậu gốm men ngọc có đôi cá chép vàng bơi mang tài lộc.' }
  ],

  // 6 Decor Slots × 3–4 Tiers = 20 Decor Items
  decorSlots: [
    { id: 'light', icon: '🏮', name: 'Đèn & Ánh sáng' },
    { id: 'tea', icon: '🍵', name: 'Góc Trà Đạo' },
    { id: 'desk', icon: '🖌️', name: 'Bàn Bút & Nghiên Mực' },
    { id: 'shelf', icon: '📚', name: 'Tủ Sách & Kệ Trưng' },
    { id: 'plant', icon: '🌸', name: 'Hoa Cảnh & Cây Xanh' },
    { id: 'window', icon: '🪟', name: 'Khung Cửa Sổ & Cảnh' }
  ],

  decorItems: [
    // Slot 1: light (3)
    { id: 'light_1', slot: 'light', rank: 1, name: 'Nến Sáp Cổ Điển', price: 25, desc: 'Ánh nến ấm áp đặt bên góc bàn.' },
    { id: 'light_2', slot: 'light', rank: 2, name: 'Đèn Lồng Giấy Ấm', price: 55, desc: 'Đôi đèn lồng đỏ cam treo hai bên hiên.' },
    { id: 'light_3', slot: 'light', rank: 3, name: 'Đèn Cung Đình Chạm Gỗ', price: 120, desc: 'Đèn gỗ chạm hoa văn phát ánh sáng vàng lung linh.' },

    // Slot 2: tea (3)
    { id: 'tea_1', slot: 'tea', rank: 1, name: 'Tách Trà Mộc', price: 25, desc: 'Tách trà gốm nóng nhẹ nhàng cho buổi học.' },
    { id: 'tea_2', slot: 'tea', rank: 2, name: 'Bộ Ấm Tử Sa Tỏa Khói', price: 60, desc: 'Ấm tử sa truyền thống kèm làn hương trà nhẹ.' },
    { id: 'tea_3', slot: 'tea', rank: 3, name: 'Khay Trà Hoàng Gia & Bánh', price: 130, desc: 'Khay trà gỗ chạm, ấm men ngọc và đĩa bánh trung thu.' },

    // Slot 3: desk (4)
    { id: 'desk_1', slot: 'desk', rank: 1, name: 'Nghiên Mực Đá Nhỏ', price: 25, desc: 'Nghiên mực đen bóng đặt sẵn bên tay phải.' },
    { id: 'desk_2', slot: 'desk', rank: 2, name: 'Giá Treo Bút Gỗ Gụ', price: 55, desc: 'Giá gỗ treo ngay ngắn 3 cây bút lông trúc.' },
    { id: 'desk_3', slot: 'desk', rank: 3, name: 'Bộ Văn Phòng Tứ Bảo', price: 115, desc: 'Đủ bút – mực – giấy cuộn – nghiên đá trang trọng.' },
    { id: 'desk_4', slot: 'desk', rank: 4, name: 'Nghiên Rồng Mạ Vàng', price: 190, desc: 'Tuyệt phẩm nghiên mực chạm rồng ánh kim lấp lánh.' },

    // Slot 4: shelf (3)
    { id: 'shelf_1', slot: 'shelf', rank: 1, name: 'Kệ Sách Gỗ Thông', price: 40, desc: 'Kệ gỗ nhỏ xếp gọn sách giáo trình HSK 1.' },
    { id: 'shelf_2', slot: 'shelf', rank: 2, name: 'Tủ Sách Đóng Gáy Chỉ', price: 85, desc: 'Tủ sách cổ đầy các tập thư tịch đóng gáy chỉ xanh.' },
    { id: 'shelf_3', slot: 'shelf', rank: 3, name: 'Thư Các Đa Bảo Gốm Sứ', price: 170, desc: 'Kệ đa bảo trưng bày bình thanh hoa và cuộn tranh quý.' },

    // Slot 5: plant (4)
    { id: 'plant_1', slot: 'plant', rank: 1, name: 'Bình Nhành Trúc Xanh', price: 35, desc: 'Bình gốm trắng cắm vài cành trúc xanh mát.' },
    { id: 'plant_2', slot: 'plant', rank: 2, name: 'Bình Gốm Cành Hoa Mai', price: 75, desc: 'Cành mai hồng bung nở trong bình gốm men ngọc.' },
    { id: 'plant_3', slot: 'plant', rank: 3, name: 'Bonsai Tùng Cổ Thụ', price: 135, desc: 'Chậu tùng bonsai dáng cổ phong thanh tịnh.' },
    { id: 'plant_4', slot: 'plant', rank: 4, name: 'Cây Đào Tiên Nở Rộ', price: 210, desc: 'Cây đào hồng rực rỡ tỏa cánh hoa nhẹ quanh tiệm.' },

    // Slot 6: window (3)
    { id: 'window_1', slot: 'window', rank: 1, name: 'Chuông Gió Trúc Bình An', price: 45, desc: 'Chuông gió trúc treo khẽ đung đưa bên cửa sổ.' },
    { id: 'window_2', slot: 'window', rank: 2, name: 'Rèm Trúc & Trăng Thu', price: 95, desc: 'Rèm trúc cổ cùng vầng trăng tròn sáng ngoài hiên.' },
    { id: 'window_3', slot: 'window', rank: 3, name: 'Cửa Sổ Đèn Hoa Đăng', price: 185, desc: 'Khung cảnh sông đêm lung linh đèn hoa đăng thả trôi.' }
  ],

  // 10 Guest Personas for Shifts — each with distinct look, voiceRole & arrival animation
  guests: [
    { name: 'Bạn Tiểu Minh', zh: '小明', role: 'Học sinh tiểu học', icon: '🎒', color: '#4E79A7', voice: 'male', hair: '#2B2623', hat: 'cap' },
    { name: 'Cô Lan Bán Trà', zh: '兰阿姨', role: 'Chủ tiệm trà hàng xóm', icon: '🍵', color: '#C98268', voice: 'female', hair: '#3B2B25', hat: 'bun' },
    { name: 'Chú Vương Họa Sĩ', zh: '王叔叔', role: 'Họa sĩ phố cổ', icon: '🎨', color: '#5D8464', voice: 'male', hair: '#33302E', hat: 'beret' },
    { name: 'Chị Mai Sinh Viên', zh: '小梅', role: 'Sinh viên mê chữ Hán', icon: '📚', color: '#9C626C', voice: 'female', hair: '#2A2322', hat: 'ribbon' },
    { name: 'Bác Trương Đánh Cờ', zh: '张爷爷', role: 'Bác hàng xóm vui tính', icon: '♟️', color: '#6E5A47', voice: 'male', hair: '#8D959E', hat: 'scholar' },
    { name: 'Bạn Du Khách', zh: '旅客', role: 'Khách ghé thăm phố cổ', icon: '🧳', color: '#5A81AD', voice: 'male', hair: '#3A2E28', hat: 'straw' },
    { name: 'Bé Bông Yêu Mèo', zh: '朵朵', role: 'Khách nhí đáng yêu', icon: '🎀', color: '#D47B89', voice: 'cute', hair: '#2F2522', hat: 'twintail' },
    { name: 'Anh Hải Nhạc Sĩ', zh: '小海', role: 'Nghệ sĩ sáo trúc', icon: '🎋', color: '#3E8E7E', voice: 'male', hair: '#242220', hat: 'band' },
    { name: 'Cô Hoa Dạy Múa', zh: '花老师', role: 'Khách quen cuối tuần', icon: '🌸', color: '#B06A8E', voice: 'female', hair: '#2D2220', hat: 'flower' },
    { name: 'Cụ Đồ Thư Pháp', zh: '老先生', role: 'Khách sành thư pháp', icon: '📜', color: '#8A6B38', voice: 'male', hair: '#B8BFC7', hat: 'scholar' }
  ],

  // Dynamic lesson seal glyph lookup (fallback to first Hanzi of lesson title for future lessons!)
  lessonSealGlyphs: {
    1: '好', 2: '名', 3: '国', 4: '家', 5: '会',
    6: '买', 7: '点', 8: '工', 9: '学', 10: '果',
    11: '在', 12: '天', 13: '茶', 14: '影', 15: '见'
  },

  cuteQuotes: [
    { zh: '错了也没关系，再来一次！', vn: 'Sai cũng không sao, thử lại nhé!' },
    { zh: '今天也很棒，继续加油！', vn: 'Hôm nay bạn giỏi lắm, cố lên nha!' },
    { zh: '喝杯热茶，慢慢学吧！', vn: 'Uống tách trà ấm, học từ từ thôi nhé!' },
    { zh: '每天进步一点点！', vn: 'Mỗi ngày tiến bộ một chút!' },
    { zh: '你的汉字写得真好看！', vn: 'Chữ Hán của bạn viết đẹp thật đấy!' },
    { zh: '别着急，你一定可以的！', vn: 'Đừng vội, bạn nhất định làm được!' },
    { zh: '多听多说，中文越来越好！', vn: 'Nghe nhiều nói nhiều, tiếng Trung sẽ càng giỏi!' },
    { zh: '小字馆今天因你而热闹！', vn: 'Tiệm Chữ Nhỏ hôm nay nhờ bạn mà thật rộn ràng!' },
    { zh: '累了就休息一下再学哦！', vn: 'Mệt thì nghỉ một chút rồi học tiếp nhé!' },
    { zh: '你是最棒的小掌柜！', vn: 'Bạn là chủ tiệm nhỏ tuyệt vời nhất!' },
    { zh: '加油加油，我们一起学！', vn: 'Cố lên cố lên, chúng ta cùng học nhé!' },
    { zh: '再学三个词就去开盲盒吧！', vn: 'Học thêm 3 từ nữa rồi đi mở Túi Mù nhé!' },
    { zh: '笑容是最好的老师！', vn: 'Nụ cười là người thầy tuyệt nhất!' },
    { zh: '记住一个词，多一份快乐！', vn: 'Nhớ thêm 1 từ là thêm 1 niềm vui!' },
    { zh: '今天的风很温柔，适合读故事。', vn: 'Gió hôm nay thật dịu, rất hợp đọc truyện.' },
    { zh: '小猫也在旁边为你打气呢！', vn: 'Bé mèo bên cạnh cũng đang cổ vũ bạn đấy!' },
    { zh: '一心一意，学什么都快！', vn: 'Toàn tâm toàn ý thì học gì cũng nhanh!' },
    { zh: '欢迎随时回来小字馆！', vn: 'Chào mừng bạn luôn quay lại Tiệm Chữ Nhỏ!' }
  ],

  petQuotes: [
    { zh: '喵~ 主人今天好厉害！', vn: 'Meo~ Chủ nhân hôm nay siêu giỏi!' },
    { zh: '哒哒~ 一起去开盲盒吧！', vn: 'Lạch bạch~ Cùng đi mở Túi Mù nào!' },
    { zh: '好喜欢待在你的小店里！', vn: 'Thích ở trong tiệm nhỏ của bạn quá đi!' },
    { zh: '加油哦，我给你比个心！', vn: 'Cố lên nha, tặng bạn một trái tim nè!' },
    { zh: '摸摸头，今天也要开心！', vn: 'Xoa đầu nè, hôm nay cũng phải thật vui nhé!' },
    { zh: '茶香香的，好想睡觉~', vn: 'Trà thơm quá, muốn ngủ một giấc ghê~' }
  ]
};
