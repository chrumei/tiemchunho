/**
 * TIỆM CHỮ NHỎ — TÚI MÙ SQUISHY THEO BỘ & CẤP TIỆM
 * - 5 Bộ theo Cấp Tiệm (Cấp 1 → Cấp 5), mỗi bộ 6 Squishy Thường + 2 Squishy Secret Pha Lê Ánh Kim.
 * - 1 Bộ Sự Kiện Đặc Biệt Giáng Sinh (01/12 – 30/12), quy luật riêng (35 Xu, thưởng +50 Xu, đề 8 câu).
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};

(function () {
  function kawaiiSquishy(bodySvg, isSecret, faceY = 55) {
    const aura = isSecret
      ? `<defs>
           <linearGradient id="secGold" x1="0" y1="0" x2="1" y2="1">
             <stop offset="0%" stop-color="#FFF7C2"/>
             <stop offset="50%" stop-color="#FFD54F"/>
             <stop offset="100%" stop-color="#FF9E80"/>
           </linearGradient>
         </defs>
         <circle cx="50" cy="52" r="42" fill="url(#secGold)" opacity="0.24"/>
         <path d="M13 24 L16 17 L19 24 L26 27 L19 30 L16 37 L13 30 L6 27 Z" fill="#FFD54F"/>
         <path d="M82 18 L84 13 L86 18 L91 20 L86 22 L84 27 L82 22 L77 20 Z" fill="#FFF176"/>
         <circle cx="84" cy="76" r="2.6" fill="#FFD54F"/>
         <circle cx="16" cy="74" r="2.2" fill="#80DEEA"/>`
      : '';
    const face = `
      <ellipse cx="35" cy="${faceY + 5}" rx="5" ry="2.8" fill="#F48FB1" opacity="0.85"/>
      <ellipse cx="65" cy="${faceY + 5}" rx="5" ry="2.8" fill="#F48FB1" opacity="0.85"/>
      <circle cx="40" cy="${faceY - 1}" r="3.4" fill="#263B50"/>
      <circle cx="60" cy="${faceY - 1}" r="3.4" fill="#263B50"/>
      <circle cx="38.8" cy="${faceY - 2.3}" r="1.2" fill="#FFF"/>
      <circle cx="58.8" cy="${faceY - 2.3}" r="1.2" fill="#FFF"/>
      ${isSecret ? `<circle cx="41" cy="${faceY}" r="0.8" fill="#FFE082"/><circle cx="61" cy="${faceY}" r="0.8" fill="#FFE082"/>` : ''}
      <path d="M46 ${faceY + 4} Q50 ${faceY + 8} 54 ${faceY + 4}" fill="none" stroke="#263B50" stroke-width="2.3" stroke-linecap="round"/>
    `;
    return `<svg viewBox="0 0 100 100" class="squishy-svg">${aura}<ellipse cx="50" cy="84" rx="30" ry="5.5" fill="rgba(0,0,0,0.09)"/>${bodySvg}${face}</svg>`;
  }

  function makeItem(id, name, zh, py, rarity, bg, quote, bodySvg, faceY) {
    const isSecret = rarity === 'secret';
    return {
      id,
      name,
      zh,
      py,
      rarity,
      rarityLabel: isSecret ? 'SECRET ✨' : 'Thường',
      weight: isSecret ? 4 : 16,
      bg: isSecret ? 'linear-gradient(135deg, #FFF8D6 0%, #FFE082 52%, #FFD1DC 100%)' : bg,
      quote,
      svg: kawaiiSquishy(bodySvg, isSecret, faceY)
    };
  }

  const series = [
    {
      id: 'dimsum',
      title: 'Tiệm Điểm Tâm',
      icon: '🥟',
      unlockLevel: 1,
      isLimited: false,
      boxCost: 25,
      predictBonusCoins: 30,
      missedPenaltyCoins: 15,
      challengeQuestionCount: 6,
      themeBg: 'linear-gradient(135deg, #FFF8EC 0%, #FDE8CC 100%)',
      desc: 'Những món điểm tâm mềm xốp thơm lừng mở màn Tiệm Chữ Nhỏ.',
      squishies: [
        makeItem('ds_baozi', 'Bánh Bao Sữa', '包子', 'bāozi', 'common', 'linear-gradient(135deg,#FFF7EC,#FDE8CC)', 'Mềm xốp như bánh bao mới ra lò!',
          `<path d="M18 58 C18 32 34 22 50 22 C66 22 82 32 82 58 C82 74 68 79 50 79 C32 79 18 74 18 58 Z" fill="#FFFDF7" stroke="#263B50" stroke-width="3"/><path d="M44 23 Q50 16 56 23" fill="none" stroke="#263B50" stroke-width="3" stroke-linecap="round"/><path d="M38 26 L44 33 M50 23 L50 33 M62 26 L56 33" stroke="#E8D8C3" stroke-width="2.5" stroke-linecap="round"/>`, 54),
        makeItem('ds_boba', 'Trà Sữa Trân Châu', '奶茶', 'nǎichá', 'common', 'linear-gradient(135deg,#FDF2E9,#F5D7B8)', 'Uống một ngụm là nhớ ngay chữ mới!',
          `<path d="M56 12 L62 12 L55 34 L49 34 Z" fill="#C98268" stroke="#263B50" stroke-width="2.5"/><path d="M29 33 L71 33 L65 78 C64 81 60 83 50 83 C40 83 36 81 35 78 Z" fill="#F1C99A" stroke="#263B50" stroke-width="3"/><rect x="26" y="29" width="48" height="8" rx="4" fill="#FFFDF8" stroke="#263B50" stroke-width="2.8"/><circle cx="39" cy="73" r="3.8" fill="#263B50"/><circle cx="50" cy="75" r="3.8" fill="#263B50"/><circle cx="61" cy="72" r="3.8" fill="#263B50"/>`, 53),
        makeItem('ds_tangyuan', 'Bánh Trôi Hồng Đào', '汤圆', 'tāngyuán', 'common', 'linear-gradient(135deg,#FFF0F3,#FFD6E0)', 'Tròn trĩnh đáng yêu, học gì cũng xuôi!',
          `<circle cx="50" cy="54" r="27" fill="#FFD6DF" stroke="#263B50" stroke-width="3"/><ellipse cx="38" cy="37" rx="8" ry="4" transform="rotate(-25 38 37)" fill="rgba(255,255,255,0.65)"/>`, 54),
        makeItem('ds_jiaozi', 'Sủi Cảo Vàng', '饺子', 'jiǎozi', 'common', 'linear-gradient(135deg,#FFFBE6,#FFE9A8)', 'Gói trọn kiến thức như gói sủi cảo!',
          `<path d="M18 62 C18 40 34 32 50 32 C66 32 82 40 82 62 C82 74 68 78 50 78 C32 78 18 74 18 62 Z" fill="#FFE8A3" stroke="#263B50" stroke-width="3"/><path d="M26 39 Q32 32 38 37 Q44 30 50 35 Q56 30 62 37 Q68 32 74 39" fill="none" stroke="#C98A2C" stroke-width="2.6" stroke-linecap="round"/>`, 56),
        makeItem('ds_youtiao', 'Quẩy Giòn Ấm Áp', '油条', 'yóutiáo', 'common', 'linear-gradient(135deg,#FFF3E0,#FAD29C)', 'Giòn rụm buổi sáng, tinh thần sảng khoái!',
          `<rect x="26" y="34" width="48" height="40" rx="20" fill="#F2B866" stroke="#263B50" stroke-width="3"/><line x1="30" y1="53" x2="70" y2="53" stroke="#C78838" stroke-width="2" opacity="0.5"/>`, 52),
        makeItem('ds_eggtart', 'Bánh Tart Trứng', '蛋挞', 'dàntà', 'common', 'linear-gradient(135deg,#FFF9DF,#FFE89A)', 'Ngọt ngào như điểm 10 bài kiểm tra!',
          `<path d="M24 50 L76 50 L68 78 L32 78 Z" fill="#E3A857" stroke="#263B50" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="48" rx="28" ry="12" fill="#FFE169" stroke="#263B50" stroke-width="3"/>`, 60),
        makeItem('ds_sec_duck', 'Vịt Quay Pha Lê', '烤鸭', 'kǎoyā', 'secret', '', 'Cực hiếm! Squishy Vịt Quay đội vương miện vàng!',
          `<path d="M24 58 C24 38 36 28 50 28 C64 28 76 38 76 58 C76 74 64 79 50 79 C36 79 24 74 24 58 Z" fill="#FFE082" stroke="#263B50" stroke-width="3"/><path d="M39 27 L44 17 L50 24 L56 17 L61 27 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/><ellipse cx="50" cy="61" rx="7" ry="4" fill="#FF8A65" stroke="#263B50" stroke-width="2"/>`, 51),
        makeItem('ds_sec_hotpot', 'Lẩu Ngọc Bích', '火锅', 'huǒguō', 'secret', '', 'Cực hiếm! Nồi lẩu ánh kim tỏa hương thơm ngát!',
          `<rect x="24" y="42" width="52" height="34" rx="14" fill="#FFAB91" stroke="#263B50" stroke-width="3"/><ellipse cx="50" cy="42" rx="26" ry="8" fill="#FFF3B0" stroke="#263B50" stroke-width="2.8"/><path d="M38 22 L44 14 L50 21 L56 14 L62 22 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2"/>`, 58)
      ]
    },

    {
      id: 'pets',
      title: 'Thú Cưng Tiệm Chữ',
      icon: '🐾',
      unlockLevel: 2,
      isLimited: false,
      boxCost: 25,
      predictBonusCoins: 30,
      missedPenaltyCoins: 15,
      challengeQuestionCount: 6,
      themeBg: 'linear-gradient(135deg, #F1F8EE 0%, #DCEFD5 100%)',
      desc: 'Các bé thú cưng tròn xoe luôn đồng hành cùng bạn ôn từ vựng.',
      squishies: [
        makeItem('pt_mcat', 'Mèo Mochi Trà Xanh', '抹茶猫', 'mǒchá māo', 'common', 'linear-gradient(135deg,#F1F8EE,#D8EDD1)', 'Meo meo~ Hôm nay học 5 từ mới nhé!',
          `<path d="M25 46 L23 23 L41 34 Q50 31 59 34 L77 23 L75 46 C80 56 77 77 50 77 C23 77 20 56 25 46 Z" fill="#CDE5C4" stroke="#263B50" stroke-width="3" stroke-linejoin="round"/>`, 54),
        makeItem('pt_ocat', 'Mèo Cam Ú Nu', '橘猫', 'jú māo', 'common', 'linear-gradient(135deg,#FFF4E5,#FFD8A8)', 'Mũm mĩm đáng yêu, chăm chỉ từng nét!',
          `<path d="M25 46 L23 23 L41 34 Q50 31 59 34 L77 23 L75 46 C80 56 77 77 50 77 C23 77 20 56 25 46 Z" fill="#FFC98B" stroke="#263B50" stroke-width="3" stroke-linejoin="round"/><path d="M46 34 L50 40 L54 34" stroke="#C96D24" stroke-width="2.5" fill="none"/>`, 54),
        makeItem('pt_bunny', 'Thỏ Bông Trắng', '小白兔', 'xiǎo báitù', 'common', 'linear-gradient(135deg,#FFF5F7,#FFE0E9)', 'Tai dài nghe tiếng Trung cực rõ!',
          `<ellipse cx="38" cy="28" rx="7" ry="17" fill="#FFFDF9" stroke="#263B50" stroke-width="3"/><ellipse cx="62" cy="28" rx="7" ry="17" fill="#FFFDF9" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="57" r="24" fill="#FFFDF9" stroke="#263B50" stroke-width="3"/>`, 57),
        makeItem('pt_shiba', 'Cún Shiba Nhanh Nhẹn', '柴犬', 'chái quǎn', 'common', 'linear-gradient(135deg,#FFF6E6,#FFE1B2)', 'Gâu gâu! Vào làm 1 ván game nào!',
          `<path d="M24 44 L26 24 L42 35 Q50 32 58 35 L74 24 L76 44 C80 56 76 77 50 77 C24 77 20 56 24 44 Z" fill="#F2B866" stroke="#263B50" stroke-width="3"/><ellipse cx="50" cy="61" rx="19" ry="14" fill="#FFF9EE"/>`, 54),
        makeItem('pt_duck', 'Vịt Con Vàng Chanh', '小黄鸭', 'xiǎo huángyā', 'common', 'linear-gradient(135deg,#FFFCE6,#FFF099)', 'Quạc quạc! Đừng quên ôn thanh điệu nhé!',
          `<circle cx="50" cy="55" r="26" fill="#FFE45E" stroke="#263B50" stroke-width="3"/><ellipse cx="50" cy="60" rx="7" ry="3.5" fill="#FF924C" stroke="#263B50" stroke-width="2"/>`, 52),
        makeItem('pt_hedgehog', 'Nhím Tròn Hạt Dẻ', '小刺猬', 'xiǎo cìwei', 'common', 'linear-gradient(135deg,#F6EFE8,#E5D4C3)', 'Nhỏ nhắn nhưng trí nhớ siêu phàm!',
          `<circle cx="50" cy="55" r="27" fill="#B68D6A" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="58" r="20" fill="#F5E6D3" stroke="#263B50" stroke-width="2.5"/>`, 56),
        makeItem('pt_sec_panda', 'Gấu Trúc Cọ Vàng', '金笔熊猫', 'jīnbǐ xióngmāo', 'secret', '', 'Cực hiếm! Linh vật Pha Lê cầm cọ vàng Tiệm Chữ Nhỏ!',
          `<circle cx="29" cy="31" r="9" fill="#263B50"/><circle cx="71" cy="31" r="9" fill="#263B50"/><circle cx="50" cy="54" r="26" fill="#FFFFFF" stroke="#263B50" stroke-width="3"/><path d="M39 25 L44 16 L50 23 L56 16 L61 25 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/><ellipse cx="39" cy="51" rx="6.5" ry="5" transform="rotate(-15 39 51)" fill="#263B50"/><ellipse cx="61" cy="51" rx="6.5" ry="5" transform="rotate(15 61 51)" fill="#263B50"/>`, 52),
        makeItem('pt_sec_dragon', 'Rồng Con Pha Lê', '小龙', 'xiǎo lóng', 'secret', '', 'Cực hiếm! Rồng con ánh kim mang lại may mắn!',
          `<path d="M32 30 L28 19 L39 27 Z M68 30 L72 19 L61 27 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/><circle cx="50" cy="54" r="26" fill="#B2EBF2" stroke="#263B50" stroke-width="3"/><path d="M41 25 L45 17 L50 23 L55 17 L59 25 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2"/>`, 54)
      ]
    },

    {
      id: 'seasons',
      title: 'Bốn Mùa Trung Hoa',
      icon: '🌸',
      unlockLevel: 3,
      isLimited: false,
      boxCost: 25,
      predictBonusCoins: 30,
      missedPenaltyCoins: 15,
      challengeQuestionCount: 6,
      themeBg: 'linear-gradient(135deg, #FFF0F5 0%, #E8F1FA 100%)',
      desc: 'Sắc xuân hạ thu đông gói gọn trong những bé Squishy êm ái.',
      squishies: [
        makeItem('ss_peach', 'Hoa Đào Xuân', '桃花', 'táohuā', 'common', 'linear-gradient(135deg,#FFF0F4,#FFD1DF)', 'Xuân về hoa nở, thêm nhiều chữ hay!',
          `<circle cx="50" cy="54" r="27" fill="#FFB7CE" stroke="#263B50" stroke-width="3"/><path d="M44 26 Q50 20 56 26" fill="#FF85A9" stroke="#263B50" stroke-width="2"/>`, 54),
        makeItem('ss_lotus', 'Sen Hồng Hạ', '荷花', 'héhuā', 'common', 'linear-gradient(135deg,#FFF2F6,#F8D0DF)', 'Thanh khiết dịu dàng giữa nắng hè.',
          `<path d="M22 62 C22 36 38 24 50 24 C62 24 78 36 78 62 C78 74 66 79 50 79 C34 79 22 74 22 62 Z" fill="#F9B4C9" stroke="#263B50" stroke-width="3"/><path d="M20 74 Q50 84 80 74" fill="none" stroke="#6BA368" stroke-width="4" stroke-linecap="round"/>`, 54),
        makeItem('ss_maple', 'Lá Phong Thu', '枫叶', 'fēngyè', 'common', 'linear-gradient(135deg,#FFF2E6,#FFD2B0)', 'Mùa thu lá đỏ, đọc sách thật chill!',
          `<circle cx="50" cy="55" r="26" fill="#F28C52" stroke="#263B50" stroke-width="3"/><path d="M50 28 L55 20 L50 14 L45 20 Z" fill="#D95D39" stroke="#263B50" stroke-width="2"/>`, 55),
        makeItem('ss_snow', 'Tuyết Trắng Đông', '雪花', 'xuěhuā', 'common', 'linear-gradient(135deg,#EEF6FC,#D5E9FA)', 'Lạnh giá ngoài trời nhưng ấm lòng bên trang sách.',
          `<circle cx="50" cy="55" r="26" fill="#E3F2FD" stroke="#263B50" stroke-width="3"/><circle cx="38" cy="39" r="3" fill="#FFF"/><circle cx="62" cy="42" r="2.5" fill="#FFF"/>`, 55),
        makeItem('ss_bamboo', 'Mầm Trúc Xanh', '竹子', 'zhúzi', 'common', 'linear-gradient(135deg,#EFF7EC,#D4E8CE)', 'Vững vàng như trúc, học mỗi ngày một chút!',
          `<rect x="28" y="28" width="44" height="50" rx="16" fill="#A5D6A7" stroke="#263B50" stroke-width="3"/><line x1="28" y1="45" x2="72" y2="45" stroke="#5C9460" stroke-width="2.5"/>`, 55),
        makeItem('ss_cloud', 'Mây Mực Thanh Hoa', '白云', 'báiyún', 'common', 'linear-gradient(135deg,#EEF5FC,#D2E4F8)', 'Nhẹ nhàng như mây, nhớ chữ thật lâu!',
          `<path d="M27 72 C16 72 13 57 22 50 C21 37 33 28 45 33 C51 24 67 25 71 37 C83 39 87 54 78 64 C76 70 70 72 64 72 Z" fill="#E3F0FC" stroke="#263B50" stroke-width="3" stroke-linejoin="round"/>`, 54),
        makeItem('ss_sec_lantern', 'Đèn Lồng Pha Lê', '星夜灯笼', 'xīngyè dēnglong', 'secret', '', 'Cực hiếm! Đèn lồng pha lê thắp sáng bốn mùa!',
          `<rect x="38" y="22" width="24" height="7" rx="3" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/><ellipse cx="50" cy="51" rx="26" ry="23" fill="#FF8A65" stroke="#263B50" stroke-width="3"/><rect x="39" y="72" width="22" height="6" rx="3" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/>`, 51),
        makeItem('ss_sec_butterfly', 'Hồ Điệp Ánh Kim', '金蝴蝶', 'jīn húdié', 'secret', '', 'Cực hiếm! Cánh bướm pha lê lấp lánh dưới nắng!',
          `<ellipse cx="32" cy="48" rx="14" ry="18" fill="#FFE082" stroke="#263B50" stroke-width="2.6"/><ellipse cx="68" cy="48" rx="14" ry="18" fill="#FFE082" stroke="#263B50" stroke-width="2.6"/><ellipse cx="50" cy="54" rx="16" ry="22" fill="#FFF8E1" stroke="#263B50" stroke-width="3"/>`, 54)
      ]
    },

    {
      id: 'stationery',
      title: 'Văn Phòng Phẩm Cổ Điển',
      icon: '🏮',
      unlockLevel: 4,
      isLimited: false,
      boxCost: 25,
      predictBonusCoins: 30,
      missedPenaltyCoins: 15,
      challengeQuestionCount: 6,
      themeBg: 'linear-gradient(135deg, #F5EFE6 0%, #E7D9C6 100%)',
      desc: 'Những bảo bối học tập của thư sinh Tiệm Chữ Nhỏ.',
      squishies: [
        makeItem('st_brush', 'Bút Lông Mềm', '毛笔', 'máobǐ', 'common', 'linear-gradient(135deg,#F8F1E7,#E8D7C0)', 'Nét thanh nét đậm, viết chữ thật đẹp!',
          `<rect x="30" y="30" width="40" height="46" rx="18" fill="#E6C29F" stroke="#263B50" stroke-width="3"/><path d="M40 30 L50 15 L60 30 Z" fill="#263B50"/>`, 54),
        makeItem('st_inkstone', 'Nghiên Mực Đá', '砚台', 'yàntái', 'common', 'linear-gradient(135deg,#ECEFF1,#CFD8DC)', 'Mài mực chăm chỉ mỗi ngày.',
          `<rect x="24" y="34" width="52" height="42" rx="14" fill="#90A4AE" stroke="#263B50" stroke-width="3"/><ellipse cx="50" cy="40" rx="16" ry="5" fill="#263B50"/>`, 57),
        makeItem('st_seal', 'Ấn Triện Đỏ', '印章', 'yìnzhāng', 'common', 'linear-gradient(135deg,#FDECEA,#F7C5BE)', 'Đóng dấu hoàn thành xuất sắc!',
          `<rect x="28" y="34" width="44" height="42" rx="10" fill="#E57373" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="27" r="7" fill="#EF9A9A" stroke="#263B50" stroke-width="2.5"/>`, 56),
        makeItem('st_fan', 'Quạt Giấy Tròn', '团扇', 'tuánshàn', 'common', 'linear-gradient(135deg,#FFF8EC,#F5E4CA)', 'Thong dong phe phẩy quạt ôn bài.',
          `<circle cx="50" cy="49" r="25" fill="#FFFDF7" stroke="#263B50" stroke-width="3"/><rect x="47" y="73" width="6" height="11" rx="2" fill="#C98268" stroke="#263B50" stroke-width="2"/>`, 49),
        makeItem('st_notebook', 'Sổ Tay Chỉ Khâu', '笔记本', 'bǐjìběn', 'common', 'linear-gradient(135deg,#EEF3FA,#D4E1F2)', 'Ghi chép cẩn thận không sót từ nào.',
          `<rect x="27" y="28" width="46" height="50" rx="9" fill="#90CAF9" stroke="#263B50" stroke-width="3"/><line x1="36" y1="28" x2="36" y2="78" stroke="#263B50" stroke-width="2.2"/>`, 54),
        makeItem('st_bell', 'Chuông Gió Gỗ', '风铃', 'fēnglíng', 'common', 'linear-gradient(135deg,#F3F8F1,#DCEAD5)', 'Keng keng nhắc giờ học tới rồi!',
          `<path d="M26 64 C26 36 38 26 50 26 C62 26 74 36 74 64 Z" fill="#AED581" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="70" r="5" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/>`, 52),
        makeItem('st_sec_jade', 'Ngọc Bội Hoàng Gia', '玉佩', 'yùpèi', 'secret', '', 'Cực hiếm! Miếng ngọc bích pha lê tỏa sáng rực rỡ!',
          `<circle cx="50" cy="53" r="27" fill="#80CBC4" stroke="#263B50" stroke-width="3"/><path d="M39 24 L44 16 L50 22 L56 16 L61 24 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2.2"/>`, 54),
        makeItem('st_sec_guzheng', 'Đàn Cổ Ánh Vàng', '古筝', 'gǔzhēng', 'secret', '', 'Cực hiếm! Khúc nhạc pha lê ngân vang!',
          `<rect x="22" y="34" width="56" height="40" rx="16" fill="#FFE082" stroke="#263B50" stroke-width="3"/><line x1="25" y1="42" x2="75" y2="42" stroke="#C98A2C" stroke-width="1.6"/><line x1="25" y1="68" x2="75" y2="68" stroke="#C98A2C" stroke-width="1.6"/>`, 54)
      ]
    },

    {
      id: 'festival',
      title: 'Lễ Hội Ánh Trăng',
      icon: '🌕',
      unlockLevel: 5,
      isLimited: false,
      boxCost: 25,
      predictBonusCoins: 30,
      missedPenaltyCoins: 15,
      challengeQuestionCount: 6,
      themeBg: 'linear-gradient(135deg, #2C274C 0%, #4E3E7A 100%)',
      desc: 'Bộ sưu tập rực rỡ dành riêng cho Chủ Tiệm đạt cấp tối đa (Cấp 5).',
      squishies: [
        makeItem('fs_mooncake', 'Bánh Trung Thu', '月饼', 'yuèbǐng', 'common', 'linear-gradient(135deg,#FFF4DF,#FAD89B)', 'Tròn đầy như kiến thức HSK 1!',
          `<circle cx="50" cy="54" r="26" fill="#E6A15C" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="54" r="21" fill="none" stroke="#FFF3D6" stroke-width="2" stroke-dasharray="4 3"/>`, 54),
        makeItem('fs_koi', 'Đèn Cá Chép', '锦鲤灯', 'jǐnlǐ dēng', 'common', 'linear-gradient(135deg,#FFF0EC,#FFC9BC)', 'Cá chép vượt vũ môn, thi đâu đậu đó!',
          `<ellipse cx="50" cy="54" rx="28" ry="22" fill="#FF8A65" stroke="#263B50" stroke-width="3"/><path d="M22 54 L11 43 L11 65 Z" fill="#FFAB91" stroke="#263B50" stroke-width="2.5"/>`, 54),
        makeItem('fs_tanghulu', 'Kẹo Hồ Lô', '糖葫芦', 'tánghúlu', 'common', 'linear-gradient(135deg,#FFF0F0,#FFCDD2)', 'Ngọt lịm đầu lưỡi, vui cả buổi học!',
          `<circle cx="50" cy="40" r="14" fill="#EF5350" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="63" r="16" fill="#E53935" stroke="#263B50" stroke-width="3"/>`, 62),
        makeItem('fs_mandarin', 'Quýt Vàng Đại Cát', '橘子', 'júzi', 'common', 'linear-gradient(135deg,#FFF7E6,#FFE0A8)', 'Đại cát đại lợi, học hành tấn tới!',
          `<ellipse cx="50" cy="55" rx="28" ry="24" fill="#FFB84D" stroke="#263B50" stroke-width="3"/><path d="M50 31 Q62 17 70 24 Q62 33 50 31 Z" fill="#6BA368" stroke="#263B50" stroke-width="2.5"/>`, 55),
        makeItem('fs_firework', 'Pháo Hoa Nhỏ', '烟花', 'yānhuā', 'common', 'linear-gradient(135deg,#F3EEFA,#DED0F5)', 'Bùng nổ điểm 10 rực rỡ!',
          `<circle cx="50" cy="54" r="25" fill="#CE93D8" stroke="#263B50" stroke-width="3"/><path d="M50 28 L50 18 M32 35 L25 28 M68 35 L75 28" stroke="#FFB300" stroke-width="3" stroke-linecap="round"/>`, 54),
        makeItem('fs_tea', 'Trà Hoa Cúc', '菊花茶', 'júhuā chá', 'common', 'linear-gradient(135deg,#FFFCEB,#FFF3C2)', 'Nhâm nhi chén trà, ôn bài nhẹ nhàng.',
          `<path d="M26 42 L74 42 L68 74 C66 78 58 80 50 80 C42 80 34 78 32 74 Z" fill="#FFF59D" stroke="#263B50" stroke-width="3"/>`, 58),
        makeItem('fs_sec_qilin', 'Kỳ Lân Ánh Vàng', '金麒麟', 'jīn qílín', 'secret', '', 'Cực hiếm! Linh thú Pha Lê hộ mệnh điểm cao!',
          `<circle cx="50" cy="55" r="26" fill="#FFE082" stroke="#263B50" stroke-width="3"/><path d="M36 29 L43 17 L50 26 L57 17 L64 29 Z" fill="#FFD54F" stroke="#263B50" stroke-width="2.4"/>`, 55),
        makeItem('fs_sec_phoenix', 'Phượng Hoàng Pha Lê', '金凤凰', 'jīn fènghuáng', 'secret', '', 'Cực hiếm! Đôi cánh ánh kim rực sáng bầu trời!',
          `<path d="M18 52 Q30 30 42 46 Z M82 52 Q70 30 58 46 Z" fill="#FF8A65" stroke="#263B50" stroke-width="2.4"/><circle cx="50" cy="54" r="25" fill="#FFD54F" stroke="#263B50" stroke-width="3"/><path d="M43 27 L50 16 L57 27 Z" fill="#FF7043" stroke="#263B50" stroke-width="2"/>`, 54)
      ]
    },

    {
      id: 'christmas',
      title: 'Đêm Giáng Sinh Ấm Áp',
      icon: '🎄',
      unlockLevel: 1,
      isLimited: true,
      eventWindow: { startMonth: 12, startDay: 1, endMonth: 12, endDay: 30 },
      boxCost: 35,
      predictBonusCoins: 50,
      missedPenaltyCoins: 20,
      challengeQuestionCount: 8,
      themeBg: 'linear-gradient(135deg, #1E4631 0%, #9E2A2B 100%)',
      desc: 'Sự kiện giới hạn 01/12 – 30/12! Nếu chưa mở đủ 8/8 mẫu trước 30/12, bộ này sẽ biến mất.',
      squishies: [
        makeItem('xm_tree', 'Cây Thông Nhỏ', '圣诞树', 'shèngdànshù', 'common', 'linear-gradient(135deg,#EBF7EE,#C8E6C9)', 'Lung linh ánh đèn dưới tán thông xanh!',
          `<path d="M50 18 L76 62 L64 62 L79 76 L21 76 L36 62 L24 62 Z" fill="#66BB6A" stroke="#263B50" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="18" r="4.5" fill="#FFD54F" stroke="#263B50" stroke-width="2"/>`, 60),
        makeItem('xm_snowman', 'Người Tuyết Khăn Đỏ', '雪人', 'xuěrén', 'common', 'linear-gradient(135deg,#EDF6FC,#D4EAF7)', 'Mùa đông không lạnh vì có bạn học cùng!',
          `<circle cx="50" cy="55" r="26" fill="#FFFFFF" stroke="#263B50" stroke-width="3"/><rect x="33" y="66" width="34" height="8" rx="4" fill="#E53935" stroke="#263B50" stroke-width="2"/><polygon points="50,55 58,57 50,59" fill="#FF9800"/>`, 53),
        makeItem('xm_ginger', 'Bánh Quy Gừng', '姜饼人', 'jiāngbǐngrén', 'common', 'linear-gradient(135deg,#FDF0E3,#F5D0A9)', 'Thơm mùi quế gừng ấm áp đêm Noel!',
          `<circle cx="50" cy="54" r="26" fill="#C68642" stroke="#263B50" stroke-width="3"/><path d="M32 38 Q41 44 50 38 Q59 44 68 38" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>`, 54),
        makeItem('xm_sock', 'Tất Đỏ Quà Tặng', '圣诞袜', 'shèngdànwà', 'common', 'linear-gradient(135deg,#FDECEC,#FFCDD2)', 'Đêm Noel đặt tất chờ quà chữ Hán!',
          `<rect x="30" y="30" width="40" height="46" rx="16" fill="#E53935" stroke="#263B50" stroke-width="3"/><rect x="27" y="26" width="46" height="11" rx="5" fill="#FFFDF9" stroke="#263B50" stroke-width="2.6"/>`, 55),
        makeItem('xm_candy', 'Kẹo Gậy Bạc Hà', '拐杖糖', 'guǎizhàngtáng', 'common', 'linear-gradient(135deg,#FFF0F3,#FFD6DE)', 'Ngọt mát sảng khoái để thuộc nhanh từ vựng!',
          `<circle cx="50" cy="54" r="26" fill="#FFFFFF" stroke="#263B50" stroke-width="3"/><path d="M30 40 L45 30 M26 56 L58 32 M33 70 L70 43" stroke="#EF5350" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`, 54),
        makeItem('xm_bell', 'Chuông Vàng Noel', '圣诞铃', 'shèngdànlíng', 'common', 'linear-gradient(135deg,#FFF9DF,#FFE999)', 'Leng keng tiếng chuông báo hiệu Giáng Sinh!',
          `<path d="M26 66 C26 36 38 26 50 26 C62 26 74 36 74 66 Z" fill="#FFD54F" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="72" r="5" fill="#E53935" stroke="#263B50" stroke-width="2"/>`, 52),
        makeItem('xm_sec_reindeer', 'Tuần Lộc Pha Lê', '水晶驯鹿', 'shuǐjīng xùnlù', 'secret', '', 'Cực hiếm! Tuần lộc ánh kim kéo xe quà Giáng Sinh!',
          `<path d="M35 30 L28 16 M32 22 L24 22 M65 30 L72 16 M68 22 L76 22" stroke="#D49A1A" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="54" r="26" fill="#FFE0B2" stroke="#263B50" stroke-width="3"/><circle cx="50" cy="57" r="4.2" fill="#E53935"/>`, 52),
        makeItem('xm_sec_santa', 'Ông Già Noel Gấu Trúc', '圣诞熊猫', 'shèngdàn xióngmāo', 'secret', '', 'Cực hiếm! Gấu trúc Noel Pha Lê phát quà siêu lấp lánh!',
          `<circle cx="29" cy="34" r="8" fill="#263B50"/><circle cx="71" cy="34" r="8" fill="#263B50"/><circle cx="50" cy="55" r="25" fill="#FFFFFF" stroke="#263B50" stroke-width="3"/><path d="M30 37 L50 14 L70 37 Z" fill="#E53935" stroke="#263B50" stroke-width="2.6"/><circle cx="50" cy="14" r="4.5" fill="#FFF" stroke="#263B50" stroke-width="2"/><ellipse cx="39" cy="52" rx="6" ry="4.5" fill="#263B50"/><ellipse cx="61" cy="52" rx="6" ry="4.5" fill="#263B50"/>`, 53)
      ]
    }
  ];

  function findSquishyById(id) {
    for (const sr of series) {
      const found = sr.squishies.find(sq => sq.id === id);
      if (found) return { ...found, seriesTitle: sr.title, seriesIcon: sr.icon };
    }
    return null;
  }

  window.TCN.data.blindBoxConfig = {
    series,
    findSquishyById
  };
})();
