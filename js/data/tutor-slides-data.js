/**
 * TIỆM CHỮ NHỎ — DỮ LIỆU BÀI GIẢNG SLIDE GIA SƯ (1-1)
 * Chứa phân tích chữ chuyên sâu, câu khởi động ôn bài cũ, ngữ pháp,
 * 10 câu luyện tập, văn hóa & bài học, thẻ tình huống cho Bài 1, Bài 3, Bài 4.
 */
window.TCN = window.TCN || {};

window.TCN.tutorSlidesData = {
  deepChars: {
    // === BÀI 1 ===
    '你': {
      structure: 'Hình thanh + Hội ý (亻 đứng bên trái + 尔 bên phải)',
      radicals: [
        { part: '亻', name: 'Nhân đứng', mean: 'Chỉ con người' },
        { part: '尔', name: 'Nhĩ', mean: 'Biểu âm (gần với nǐ), nghĩa cổ là bạn/người đối diện' }
      ],
      memory: 'Một người (亻) đứng đối diện trò chuyện với bạn (尔) → “Bạn / Cậu”.',
      fixedPhrases: [
        { zh: '你好', py: 'nǐ hǎo', vn: 'Xin chào' },
        { zh: '你好吗？', py: 'nǐ hǎo ma?', vn: 'Bạn khỏe không?' },
        { zh: '谢谢你', py: 'xièxie nǐ', vn: 'Cảm ơn bạn' }
      ],
      expandedWords: [
        { zh: '你们', py: 'nǐmen', vn: 'Các bạn', note: 'Thêm 们 thành số nhiều' },
        { zh: '你的', py: 'nǐ de', vn: 'Của bạn', note: 'Kết hợp trợ từ 的' },
        { zh: '你家', py: 'nǐ jiā', vn: 'Nhà bạn', note: 'Dùng hỏi thăm gia đình' }
      ]
    },
    '好': {
      structure: 'Hội ý (女 bên trái + 子 bên phải)',
      radicals: [
        { part: '女', name: 'Nữ', mean: 'Người phụ nữ, người mẹ' },
        { part: '子', name: 'Tử', mean: 'Em bé, đứa con nhỏ' }
      ],
      memory: 'Người mẹ (女) ôm ấp đứa con nhỏ (子) là hình ảnh bình yên, tốt đẹp nhất → “Tốt, khỏe, đẹp”.',
      fixedPhrases: [
        { zh: '大家好', py: 'dàjiā hǎo', vn: 'Chào mọi người' },
        { zh: '老师好', py: 'lǎoshī hǎo', vn: 'Chào thầy/cô' },
        { zh: '很好', py: 'hěn hǎo', vn: 'Rất tốt / Rất khỏe' }
      ],
      expandedWords: [
        { zh: '好看', py: 'hǎokàn', vn: 'Đẹp, ưa nhìn', note: '好 + 看 (nhìn) = dễ nhìn' },
        { zh: '好吃', py: 'hǎochī', vn: 'Ngon miệng', note: '好 + 吃 (ăn) = dễ ăn, ngon' },
        { zh: '好听', py: 'hǎotīng', vn: 'Hay, êm tai', note: '好 + 听 (nghe) = dễ nghe' },
        { zh: '好久不见', py: 'hǎojiǔ bújiàn', vn: 'Lâu rồi không gặp', note: 'Cụm giao tiếp cực hay dùng' }
      ]
    },
    '您': {
      structure: 'Hình thanh + Hội ý (你 ở trên + 心 ở dưới)',
      radicals: [
        { part: '你', name: 'Nhĩ', mean: 'Bạn / người đối diện' },
        { part: '心', name: 'Tâm', mean: 'Trái tim, tấm lòng' }
      ],
      memory: 'Đặt “bạn” (你) ở trên “trái tim” (心) của mình → Thể hiện sự tôn kính từ đáy lòng: “Ngài / Thầy / Cô / Ông / Bà”.',
      fixedPhrases: [
        { zh: '您好', py: 'nín hǎo', vn: 'Chào ngài / Chào thầy cô ạ' },
        { zh: '谢谢您', py: 'xièxie nín', vn: 'Cảm ơn ngài / thầy cô ạ' },
        { zh: '您请坐', py: 'nín qǐng zuò', vn: 'Mời ngài ngồi ạ' }
      ],
      expandedWords: [
        { zh: '您贵姓', py: 'nín guìxìng', vn: 'Quý danh của ngài là gì?', note: 'Hỏi họ tên cực kỳ lịch sự' },
        { zh: '您早', py: 'nín zǎo', vn: 'Chào buổi sáng ạ', note: 'Cách chào ngắn gọn trang trọng' }
      ]
    },
    '谢': {
      structure: 'Hình thanh (讠 Ngôn biểu ý + 射 Xạ biểu âm)',
      radicals: [
        { part: '讠', name: 'Ngôn', mean: 'Lời nói, ngôn từ (biểu ý)' },
        { part: '射', name: 'Xạ', mean: 'Thành phần biểu âm (trong 谢)' }
      ],
      memory: 'Gợi ý ghi nhớ: liên tưởng hình ảnh cúi mình (身) nói lời (讠) cảm ơn đúng mực (寸).',
      fixedPhrases: [
        { zh: '谢谢', py: 'xièxie', vn: 'Cảm ơn' },
        { zh: '谢谢老师', py: 'xièxie lǎoshī', vn: 'Cảm ơn thầy/cô' },
        { zh: '谢谢大家', py: 'xièxie dàjiā', vn: 'Cảm ơn mọi người' }
      ],
      expandedWords: [
        { zh: '多谢', py: 'duōxiè', vn: 'Đa tạ / Cảm ơn nhiều', note: 'Sắc thái thân tình hơn' },
        { zh: '感谢', py: 'gǎnxiè', vn: 'Cảm kích, biết ơn', note: 'Dùng trong văn viết/trang trọng' },
        { zh: '不用谢', py: 'bú yòng xiè', vn: 'Không cần cảm ơn đâu', note: 'Cách đáp thay cho 不客气' }
      ]
    },
    '再': {
      structure: 'Tượng hình / Chỉ sự (cân đối 2 tầng)',
      radicals: [
        { part: '一', name: 'Nhất', mean: 'Một lần' },
        { part: '冉', name: 'Nhiễm', mean: 'Chồng lên, lặp lại' }
      ],
      memory: 'Hai tầng lặp lại nhau → “Lại, thêm lần nữa”. Ghép với 见 (gặp) thành “gặp lại”.',
      fixedPhrases: [
        { zh: '再见', py: 'zàijiàn', vn: 'Tạm biệt (Hẹn gặp lại)' },
        { zh: '老师，再见！', py: 'lǎoshī, zàijiàn!', vn: 'Em chào thầy/cô ạ!' },
        { zh: '再说一次', py: 'zài shuō yí cì', vn: 'Nói lại một lần nữa' }
      ],
      expandedWords: [
        { zh: '明天见', py: 'míngtiān jiàn', vn: 'Ngày mai gặp nhé', note: 'Thay 再 bằng thời gian cụ thể' },
        { zh: '一会儿见', py: 'yíhuìr jiàn', vn: 'Lát nữa gặp nhé', note: 'Dùng khi chia tay ngắn' },
        { zh: '再来', py: 'zài lái', vn: 'Lần sau lại đến nhé', note: 'Chủ quán hay chào khách' }
      ]
    },
    '学': {
      structure: 'Chữ giản thể: phần đầu ⺍ + 冖 + 子 (trẻ nhỏ)',
      radicals: [
        { part: '⺍ + 冖', name: 'Đầu học & Mái che', mean: 'Thành phần phía trên của chữ giản thể 学' },
        { part: '子', name: 'Tử', mean: 'Bộ thủ chính: đứa trẻ' }
      ],
      memory: 'Gợi ý ghi nhớ: liên tưởng đứa trẻ (子) ngồi dưới mái che (冖) chăm chỉ học tập.',
      fixedPhrases: [
        { zh: '学生', py: 'xuésheng', vn: 'Học sinh' },
        { zh: '同学', py: 'tóngxué', vn: 'Bạn học' },
        { zh: '学习中文', py: 'xuéxí Zhōngwén', vn: 'Học tiếng Trung' }
      ],
      expandedWords: [
        { zh: '小学', py: 'xiǎoxué', vn: 'Tiểu học', note: '小 (nhỏ) + 学 = cấp 1' },
        { zh: '大学', py: 'dàxué', vn: 'Đại học', note: '大 (lớn) + 学 = đại học' },
        { zh: '学校', py: 'xuéxiào', vn: 'Trường học', note: 'Nơi để học tập' },
        { zh: '好学', py: 'hàoxué', vn: 'Ham học', note: 'Ở đây 好 đọc thanh 4 (hào)' }
      ]
    },
    '老': {
      structure: 'Hội ý (Người tóc bạc chống gậy)',
      radicals: [
        { part: '耂', name: 'Lão', mean: 'Người lớn tuổi tóc dài' },
        { part: '匕', name: 'Chủy', mean: 'Người chống gậy / biến hóa' }
      ],
      memory: 'Người lớn tuổi giàu kinh nghiệm → Tôn xưng thành “Thầy/Cô” (老师).',
      fixedPhrases: [
        { zh: '老师', py: 'lǎoshī', vn: 'Thầy giáo / Cô giáo' },
        { zh: '王老师', py: 'Wáng lǎoshī', vn: 'Cô Vương / Thầy Vương' },
        { zh: '老朋友', py: 'lǎo péngyou', vn: 'Bạn cũ lâu năm' }
      ],
      expandedWords: [
        { zh: '老板', py: 'lǎobǎn', vn: 'Ông chủ / Sếp', note: 'Từ giao tiếp cực phổ biến' },
        { zh: '老家', py: 'lǎojiā', vn: 'Quê hương', note: 'Quê quán, nơi sinh ra' }
      ]
    },
    '不': {
      structure: 'Tượng hình (Mầm cây bị chặn lại)',
      radicals: [{ part: '一', name: 'Nhất', mean: 'Mặt đất / rào cản' }],
      memory: 'Phó từ phủ định đứng trước động từ hoặc tính từ: “Không”.',
      fixedPhrases: [
        { zh: '不客气', py: 'bú kèqi', vn: 'Đừng khách sáo' },
        { zh: '不是', py: 'bú shì', vn: 'Không phải' },
        { zh: '不太忙', py: 'bú tài máng', vn: 'Không bận lắm' }
      ],
      expandedWords: [
        { zh: '不错', py: 'bú cuò', vn: 'Khá tốt, không tồi', note: 'Khen ngợi nhẹ nhàng' },
        { zh: '不好意思', py: 'bù hǎoyìsi', vn: 'Ngại quá / Xin lỗi', note: 'Dùng khi làm phiền ai đó' }
      ]
    },

    // === BÀI 3 ===
    '人': {
      structure: 'Tượng hình (Người đứng nghiêng bước đi)',
      radicals: [{ part: '人', name: 'Nhân', mean: 'Con người' }],
      memory: 'Hai nét phẩy – mác chống vào nhau như hai chân người đang bước đi (hoặc hai người nương tựa vào nhau).',
      fixedPhrases: [
        { zh: '中国人', py: 'Zhōngguó rén', vn: 'Người Trung Quốc' },
        { zh: '哪国人', py: 'nǎ guó rén', vn: 'Người nước nào' },
        { zh: '越南人', py: 'Yuènán rén', vn: 'Người Việt Nam' }
      ],
      expandedWords: [
        { zh: '大人', py: 'dàrén', vn: 'Người lớn', note: '大 (lớn) + 人 (người)' },
        { zh: '好人', py: 'hǎorén', vn: 'Người tốt', note: '好 + 人' },
        { zh: '人们', py: 'rénmen', vn: 'Mọi người / Người ta', note: 'Chỉ chung số nhiều' }
      ]
    },
    '国': {
      structure: 'Hội ý (Bộ Vi 囗 bao quanh chữ 玉 Ngọc)',
      radicals: [
        { part: '囗', name: 'Vi', mean: 'Biên giới, tường thành bao bọc' },
        { part: '玉', name: 'Ngọc', mean: 'Viên ngọc quý, báu vật quốc gia' }
      ],
      memory: 'Bên trong đường biên giới (囗) có báu vật quý giá (玉) cần bảo vệ → “Đất nước / Quốc gia”.',
      fixedPhrases: [
        { zh: '中国', py: 'Zhōngguó', vn: 'Trung Quốc' },
        { zh: '法国', py: 'Fǎguó', vn: 'Nước Pháp' },
        { zh: '泰国', py: 'Tàiguó', vn: 'Thái Lan' }
      ],
      expandedWords: [
        { zh: '国家', py: 'guójiā', vn: 'Quốc gia, đất nước', note: '国 + 家 (nhà) = nước nhà' },
        { zh: '外国', py: 'wàiguó', vn: 'Nước ngoài', note: '外 (ngoài) + 国' },
        { zh: '国际', py: 'guójì', vn: 'Quốc tế', note: 'Dùng nhiều trong tin tức, sân bay' }
      ]
    },
    '中': {
      structure: 'Chỉ sự (Nét sổ xuyên thẳng chính giữa hình chữ nhật)',
      radicals: [
        { part: '口', name: 'Khẩu/Khung', mean: 'Khu vực, phạm vi' },
        { part: '丨', name: 'Cổn', mean: 'Trục thẳng chia đôi chính giữa' }
      ],
      memory: 'Một đường thẳng xuyên ngay chính tâm → “Ở giữa, trung tâm”.',
      fixedPhrases: [
        { zh: '中国', py: 'Zhōngguó', vn: 'Trung Quốc' },
        { zh: '中文', py: 'Zhōngwén', vn: 'Tiếng Trung' },
        { zh: '中午', py: 'zhōngwǔ', vn: 'Buổi trưa' }
      ],
      expandedWords: [
        { zh: '中学', py: 'zhōngxué', vn: 'Trung học (cấp 2-3)', note: 'Giữa tiểu học và đại học' },
        { zh: '中心', py: 'zhōngxīn', vn: 'Trung tâm', note: '中 + 心 (tâm điểm)' },
        { zh: '中国菜', py: 'Zhōngguó cài', vn: 'Món ăn Trung Quốc', note: 'Cụm giao tiếp ăn uống' }
      ]
    },
    '的': {
      structure: 'Hình thanh (白 Bạch + 勺 Thược)',
      radicals: [
        { part: '白', name: 'Bạch', mean: 'Trắng sáng, rõ ràng' },
        { part: '勺', name: 'Thược', mean: 'Cái muôi (biểu âm gần)' }
      ],
      memory: 'Trợ từ kết cấu đứng giữa người sở hữu và vật/người được sở hữu: “Của”.',
      fixedPhrases: [
        { zh: '我的老师', py: 'wǒ de lǎoshī', vn: 'Giáo viên của tôi' },
        { zh: '你的名字', py: 'nǐ de míngzi', vn: 'Tên của bạn' },
        { zh: '是的', py: 'shì de', vn: 'Đúng vậy' }
      ],
      expandedWords: [
        { zh: '好的', py: 'hǎo de', vn: 'Được thôi / Vâng ạ', note: 'Đáp lại lời đề nghị' },
        { zh: '谁的', py: 'shéi de', vn: 'Của ai?', note: 'Hỏi chủ sở hữu đồ vật' }
      ]
    },
    '谁': {
      structure: 'Hình thanh (讠Ngôn + 隹 Chuy)',
      radicals: [
        { part: '讠', name: 'Ngôn', mean: 'Lời nói, hỏi han' },
        { part: '隹', name: 'Chuy', mean: 'Chim đuôi ngắn (biểu âm)' }
      ],
      memory: 'Mở miệng hỏi (讠) xem người kia là ai → “Ai?”. Đọc được cả hai âm shéi hoặc shuí.',
      fixedPhrases: [
        { zh: '这是谁？', py: 'Zhè shì shéi?', vn: 'Đây là ai vậy?' },
        { zh: '你是谁？', py: 'Nǐ shì shéi?', vn: 'Bạn là ai?' },
        { zh: '谁的书？', py: 'shéi de shū?', vn: 'Sách của ai?' }
      ],
      expandedWords: [
        { zh: '谁都喜欢', py: 'shéi dōu xǐhuan', vn: 'Ai cũng thích', note: '谁 + 都 = bất kỳ ai cũng...' },
        { zh: '谁知道', py: 'shéi zhīdào', vn: 'Ai mà biết được', note: 'Câu cảm thán tự nhiên' }
      ]
    },
    '她': {
      structure: 'Hình thanh (女 Nữ + 也 Dã)',
      radicals: [
        { part: '女', name: 'Nữ', mean: 'Người phụ nữ, phái nữ' },
        { part: '也', name: 'Dã', mean: 'Cũng (biểu âm tā)' }
      ],
      memory: 'Có bộ Nữ (女) đứng trước nên chỉ ngôi thứ 3 phái nữ: “Cô ấy / Chị ấy / Bà ấy”.',
      fixedPhrases: [
        { zh: '她是谁？', py: 'Tā shì shéi?', vn: 'Cô ấy là ai?' },
        { zh: '她也是泰国人', py: 'Tā yě shì Tàiguó rén', vn: 'Cô ấy cũng là người Thái Lan' },
        { zh: '她们', py: 'tāmen', vn: 'Các cô ấy' }
      ],
      expandedWords: [
        { zh: '她的朋友', py: 'tā de péngyou', vn: 'Bạn của cô ấy', note: 'Phân biệt với 他的 (của anh ấy)' },
        { zh: '她姐姐', py: 'tā jiějie', vn: 'Chị gái của cô ấy', note: 'Quan hệ thân thuộc lược 的' }
      ]
    },
    '忙': {
      structure: 'Hình thanh (忄Tâm đứng + 亡 Vong)',
      radicals: [
        { part: '忄', name: 'Tâm đứng', mean: 'Tâm trí, cảm xúc' },
        { part: '亡', name: 'Vong', mean: 'Mất, không còn (biểu âm máng)' }
      ],
      memory: 'Tâm trí (忄) quay cuồng đến mức như mất (亡) cả thời gian → “Bận rộn”.',
      fixedPhrases: [
        { zh: '很忙', py: 'hěn máng', vn: 'Rất bận' },
        { zh: '不太忙', py: 'bú tài máng', vn: 'Không bận lắm' },
        { zh: '工作忙吗？', py: 'gōngzuò máng ma?', vn: 'Công việc có bận không?' }
      ],
      expandedWords: [
        { zh: '帮忙', py: 'bāngmáng', vn: 'Giúp đỡ', note: '帮 (giúp) + 忙 (việc bận)' },
        { zh: '忙什么呢？', py: 'máng shénme ne?', vn: 'Đang bận gì thế?', note: 'Câu hỏi thăm bạn bè' }
      ]
    },
    '想': {
      structure: 'Hình thanh + Hội ý (相 Tương ở trên + 心 Tâm ở dưới)',
      radicals: [
        { part: '相', name: 'Tương', mean: 'Hình ảnh hiện ra trước mắt' },
        { part: '心', name: 'Tâm', mean: 'Trái tim, suy nghĩ' }
      ],
      memory: 'Trong tim (心) hiện lên hình ảnh (相) của ai đó → “Nhớ nhung / Suy nghĩ / Muốn”.',
      fixedPhrases: [
        { zh: '很想你', py: 'hěn xiǎng nǐ', vn: 'Rất nhớ bạn/em' },
        { zh: '我想你们', py: 'wǒ xiǎng nǐmen', vn: 'Mình nhớ mọi người' },
        { zh: '想一想', py: 'xiǎng yi xiǎng', vn: 'Nghĩ một chút' }
      ],
      expandedWords: [
        { zh: '想家', py: 'xiǎng jiā', vn: 'Nhớ nhà', note: 'Rất hay dùng với du học sinh' },
        { zh: '想去', py: 'xiǎng qù', vn: 'Muốn đi', note: '想 + động từ = muốn làm gì' },
        { zh: '想念', py: 'xiǎngniàn', vn: 'Nhớ nhung', note: 'Trang trọng, sâu sắc hơn' }
      ]
    },

    // === BÀI 4 ===
    '有': {
      structure: 'Hội ý (Bàn tay 𠂇 cầm miếng thịt 月)',
      radicals: [
        { part: '𠂇', name: 'Hữu/Tay', mean: 'Bàn tay phải' },
        { part: '月', name: 'Nhục (Thịt)', mean: 'Miếng thịt (dạng biến thể của 肉)' }
      ],
      memory: 'Tay (𠂇) đang nắm giữ miếng thịt (月) → “Có, sở hữu”. Phủ định luôn là 没有!',
      fixedPhrases: [
        { zh: '有两个孩子', py: 'yǒu liǎng gè háizi', vn: 'Có hai con' },
        { zh: '没有哥哥', py: 'méiyǒu gēge', vn: 'Không có anh trai' },
        { zh: '有几口人', py: 'yǒu jǐ kǒu rén', vn: 'Có mấy người' }
      ],
      expandedWords: [
        { zh: '有名', py: 'yǒumíng', vn: 'Nổi tiếng', note: '有 + 名 (tên tuổi)' },
        { zh: '有钱', py: 'yǒuqián', vn: 'Giàu có (có tiền)', note: '有 + 钱 (tiền)' },
        { zh: '有意思', py: 'yǒuyìsi', vn: 'Thú vị, hay ho', note: 'Khen sách/phim hay' }
      ]
    },
    '家': {
      structure: 'Hội ý (Bộ Miên 宀 mái nhà ở trên + 豕 con heo ở dưới)',
      radicals: [
        { part: '宀', name: 'Miên', mean: 'Mái nhà che chở' },
        { part: '豕', name: 'Thỉ', mean: 'Con heo (tài sản gia đình xưa)' }
      ],
      memory: 'Dưới mái nhà (宀) có nuôi gia súc (豕) tạo nên tổ ấm no đủ → “Nhà, gia đình”.',
      fixedPhrases: [
        { zh: '我家', py: 'wǒ jiā', vn: 'Nhà tôi / Gia đình tôi' },
        { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà bạn có mấy người?' },
        { zh: '回家', py: 'huí jiā', vn: 'Về nhà' }
      ],
      expandedWords: [
        { zh: '家人', py: 'jiārén', vn: 'Người nhà, người thân', note: '家 + 人' },
        { zh: '大家', py: 'dàjiā', vn: 'Mọi người', note: 'Đại gia đình → tất cả mọi người' },
        { zh: '家里', py: 'jiālǐ', vn: 'Ở nhà, trong nhà', note: 'Chỉ vị trí' }
      ]
    },
    '口': {
      structure: 'Tượng hình (Cái miệng đang mở)',
      radicals: [{ part: '口', name: 'Khẩu', mean: 'Cái miệng, nhân khẩu' }],
      memory: 'Hình vuông mô phỏng cái miệng → “Miệng” hoặc lượng từ “nhân khẩu” (người ăn chung một nồi cơm trong nhà).',
      fixedPhrases: [
        { zh: '四口人', py: 'sì kǒu rén', vn: 'Bốn người (trong nhà)' },
        { zh: '几口人', py: 'jǐ kǒu rén', vn: 'Mấy người?' },
        { zh: '两口子', py: 'liǎng kǒuzi', vn: 'Hai vợ chồng (khẩu ngữ)' }
      ],
      expandedWords: [
        { zh: '人口', py: 'rénkǒu', vn: 'Dân số', note: '人 + 口' },
        { zh: '出口 / 入口', py: 'chūkǒu / rùkǒu', vn: 'Lối ra / Lối vào', note: 'Biển báo sân bay, siêu thị' }
      ]
    },
    '几': {
      structure: 'Tượng hình (Cái bàn nhỏ)',
      radicals: [{ part: '几', name: 'Kỷ', mean: 'Cái bàn nhỏ, số ít' }],
      memory: 'Dùng để hỏi số lượng ít (thường dự đoán dưới 10): “Mấy?”.',
      fixedPhrases: [
        { zh: '几口人', py: 'jǐ kǒu rén', vn: 'Mấy người?' },
        { zh: '几岁', py: 'jǐ suì', vn: 'Mấy tuổi? (trẻ <10 tuổi)' },
        { zh: '几个', py: 'jǐ gè', vn: 'Mấy cái / vài cái' }
      ],
      expandedWords: [
        { zh: '几点', py: 'jǐ diǎn', vn: 'Mấy giờ?', note: 'Hỏi giờ giấc (Bài 7)' },
        { zh: '几号', py: 'jǐ hào', vn: 'Ngày mấy / Số mấy?', note: 'Hỏi ngày tháng (Bài 11)' }
      ]
    },
    '岁': {
      structure: 'Hội ý (山 Sơn ở trên + 夕 Tịch ở dưới)',
      radicals: [
        { part: '山', name: 'Sơn', mean: 'Ngọn núi' },
        { part: '夕', name: 'Tịch', mean: 'Buổi chiều tối / năm tháng trôi qua' }
      ],
      memory: 'Núi (山) đứng vững qua bao chiều tối (夕) → “Năm tháng, tuổi tác”.',
      fixedPhrases: [
        { zh: '五岁', py: 'wǔ suì', vn: '5 tuổi' },
        { zh: '几岁', py: 'jǐ suì', vn: 'Mấy tuổi?' },
        { zh: '十二岁', py: 'shí’èr suì', vn: '12 tuổi' }
      ],
      expandedWords: [
        { zh: '岁数', py: 'suìshu', vn: 'Tuổi tác', note: 'Danh từ chỉ độ tuổi' },
        { zh: '万岁', py: 'wànsuì', vn: 'Muôn năm / Vạn tuế', note: 'Hay nghe trong phim cổ trang' }
      ]
    },
    '两': {
      structure: 'Tượng hình (Cái cân hai bên bằng nhau)',
      radicals: [{ part: '一', name: 'Nhất', mean: 'Thanh ngang cân bằng' }],
      memory: 'Hai bên cân xứng → “Hai”. Nhớ kỹ: đứng trước lượng từ luôn dùng 两 (两个人), không dùng 二!',
      fixedPhrases: [
        { zh: '两个孩子', py: 'liǎng gè háizi', vn: 'Hai đứa con' },
        { zh: '两个哥哥', py: 'liǎng gè gēge', vn: 'Hai anh trai' },
        { zh: '两口人', py: 'liǎng kǒu rén', vn: 'Hai người' }
      ],
      expandedWords: [
        { zh: '两点', py: 'liǎng diǎn', vn: '2 giờ', note: 'Giờ cũng dùng 两 (không nói *二点)' },
        { zh: '两天', py: 'liǎng tiān', vn: 'Hai ngày', note: 'Khoảng thời gian dùng 两' }
      ]
    },
    '大': {
      structure: 'Tượng hình (Người dang rộng hai tay hai chân)',
      radicals: [{ part: '大', name: 'Đại', mean: 'To lớn, trưởng thành' }],
      memory: 'Người dang rộng tay chân hết cỡ → “Lớn, to”. Ghép với 多 thành 多大 (lớn bao nhiêu → bao nhiêu tuổi).',
      fixedPhrases: [
        { zh: '多大', py: 'duō dà', vn: 'Bao nhiêu tuổi?' },
        { zh: '大家', py: 'dàjiā', vn: 'Mọi người' },
        { zh: '大学', py: 'dàxué', vn: 'Đại học' }
      ],
      expandedWords: [
        { zh: '大人', py: 'dàrén', vn: 'Người lớn', note: 'Đối lập với 小孩 (trẻ con)' },
        { zh: '大小', py: 'dàxiǎo', vn: 'Kích cỡ (lớn nhỏ)', note: 'Ghép cặp từ trái nghĩa' }
      ]
    }
  },

  lessons: {
    // =========================================================================
    // BÀI 1: AI小语，你好！
    // =========================================================================
    1: {
      coverImg: 'assets/slides/l1-cover.jpg',
      subtitle: 'Bài mở đầu · Làm quen nghi thức chào hỏi, cảm ơn và tạm biệt',
      phoneticsTitle: '🎧 Phần A: Ôn nhanh kiến thức cũ (Ngữ âm & 4 thanh điệu căn bản)',
      phoneticsWarmup: [
        { prompt: 'Nghe và chọn đúng thanh điệu của chữ “mǎ” (con ngựa — thanh 3):', speak: '马', opts: ['mā (thanh 1)', 'má (thanh 2)', 'mǎ (thanh 3)', 'mà (thanh 4)'], ans: 2, exp: 'Thanh 3 (mǎ) đọc đi xuống rồi vút nhẹ lên.' },
        { prompt: 'Nghe và phân biệt thanh mẫu bật hơi / không bật hơi: chữ nào đọc là “pà”?', speak: '怕', opts: ['bà (爸)', 'pà (怕)', 'mà (骂)', 'fà (发)'], ans: 1, exp: 'Thanh mẫu “p” bật hơi mạnh hơn “b”.' },
        { prompt: 'Nghe âm sau và chọn Pinyin đúng:', speak: '你好', opts: ['nǐ hǎo', 'nín hǎo', 'nǐmen', 'lǎoshī'], ans: 0, exp: '“你好” (nǐ hǎo) — hai thanh 3 đi liền nhau, chữ đầu đọc nâng lên như thanh 2 (ní hǎo).' },
        { prompt: 'Nghe và chọn âm có thanh nhẹ ở chữ thứ hai:', speak: '谢谢', opts: ['zàijiàn', 'xièxie', 'dàjiā', 'tóngxué'], ans: 1, exp: 'Chữ 谢 thứ hai đọc thanh nhẹ, ngắn và êm: xièxie.' }
      ],
      warmupLeadQuestion: 'Nếu hôm nay lần đầu gặp cô giáo người Trung Quốc, em sẽ chào câu gì đầu tiên? Và khi cô giáo giúp em sửa phát âm, em sẽ nói gì?',
      characters: [
        { name: '王一飞 (Vương Nhất Phi)', role: 'Cô giáo dạy tiếng Trung', img: 'assets/slides/l1-office.jpg', greeting: { zh: '大家好！我是王老师。', py: 'Dàjiā hǎo! Wǒ shì Wáng lǎoshī.', vn: 'Chào cả lớp! Cô là cô Vương.' }, desc: 'Cô giáo trẻ trung, dịu dàng, luôn khuyến khích học sinh nói tiếng Trung tự nhiên.' },
        { name: 'AI 小语 (AI Tiểu Ngữ)', role: 'Trợ giảng thông minh', img: 'assets/slides/l1-cover.jpg', greeting: { zh: '老师，您好！同学们好！', py: 'Lǎoshī, nín hǎo! Tóngxuémen hǎo!', vn: 'Em chào cô ạ! Chào các bạn học sinh!' }, desc: 'Bạn đồng hành AI dễ thương trong lớp học, luôn lễ phép và sẵn sàng hỗ trợ.' },
        { name: '同学们 (Các bạn học sinh)', role: 'Người học mới bắt đầu HSK 1', img: 'assets/slides/l1-classroom.jpg', greeting: { zh: '谢谢！再见！', py: 'Xièxie! Zàijiàn!', vn: 'Cảm ơn! Tạm biệt!' }, desc: 'Cùng học cách chào cô giáo, chào bạn bè và nói lời cảm ơn, tạm biệt lịch sự.' }
      ],
      vocabIcons: {
        l1_nihao: '👋', l1_wanglaoshi: '👩‍🏫', l1_dajia: '👥', l1_hao: '👍',
        l1_xuesheng: '🎒', l1_men: '✨', l1_laoshi: '📖', l1_nin: '🙇',
        l1_nimen: '🙋', l1_xiexie: '🙏', l1_bukeqi: '😊', l1_tongxue: '🧑‍🤝‍🧑', l1_zaijian: '👋'
      },
      grammarPoints: [
        {
          title: '1. Phân biệt “你” (thân mật) và “您” (kính trọng)',
          formula: 'Bạn bè / ngang hàng: 你好！ · Thầy cô / người lớn tuổi: 您好！',
          explanation: 'Cả hai đều có nghĩa là “Xin chào”, nhưng “您” (nín) mang sắc thái trang trọng, lễ phép. Lưu ý: “您” không đi kèm với “们” (không nói *您们).',
          examples: [
            { zh: 'AI小语，你好！', py: 'AI Xiǎoyǔ, nǐ hǎo!', vn: 'Chào AI Tiểu Ngữ! (thân mật)' },
            { zh: '王老师，您好！', py: 'Wáng lǎoshī, nín hǎo!', vn: 'Em chào cô Vương ạ! (kính trọng)' }
          ]
        },
        {
          title: '2. Biến điệu của hai thanh 3 đi liền nhau (你好)',
          formula: 'Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3',
          explanation: 'Khi hai chữ đều mang thanh 3 đứng cạnh nhau như “你 (nǐ) + 好 (hǎo)”, chữ đầu tiên đọc nâng lên thành thanh 2: “ní hǎo” (nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3).',
          examples: [
            { zh: '你好！(nǐ hǎo → đọc là ní hǎo)', py: 'nǐ hǎo', vn: 'Xin chào!' },
            { zh: '你们好！(nǐmen hǎo)', py: 'nǐmen hǎo', vn: 'Chào các bạn!' }
          ]
        },
        {
          title: '3. Biến điệu của “不” (bù) & Hậu tố số nhiều “们” (men)',
          formula: '不 (bù) + Thanh 4 → đọc thành “bú” · Đại từ / Danh từ chỉ người + 们 → Số nhiều',
          explanation: 'Trong “不客气”, chữ 客 (kè) mang thanh 4 nên 不 đổi giọng thành thanh 2: “bú kèqi”. Hậu tố “们” gắn sau 你, 学生, 同学 để chỉ số nhiều (các bạn, các học sinh).',
          examples: [
            { zh: '谢谢！— 不客气！', py: 'Xièxie! — Bú kèqi!', vn: 'Cảm ơn! — Đừng khách sáo!' },
            { zh: '同学们，再见！', py: 'Tóngxuémen, zàijiàn!', vn: 'Tạm biệt các bạn học / các em!' }
          ]
        }
      ],
      dialogueImgs: ['assets/slides/l1-office.jpg', 'assets/slides/l1-classroom.jpg', 'assets/slides/l1-goodbye.jpg'],
      practiceQuestions: [
        { q: 'Khi gặp thầy giáo/cô giáo, câu chào nào thể hiện sự kính trọng nhất?', opts: ['老师，您好！', '老师，你们好！', '老师，再见！', '不客气！'], ans: 0, exp: 'Dùng “您” (nín) để chào người lớn tuổi hoặc thầy cô giáo.' },
        { q: 'Khi có người nói “谢谢！”, bạn đáp lại thế nào?', opts: ['你好！', '再见！', '不客气！', '大家好！'], ans: 2, exp: '“不客气！” (bú kèqi) nghĩa là “Đừng khách sáo / Không có gì”.' },
        { q: 'Từ nào chỉ “mọi người”?', opts: ['同学', '大家', '学生', '老师'], ans: 1, exp: '大家 (dàjiā) nghĩa là mọi người.' },
        { q: 'Trong câu “你好”, hai thanh 3 đứng cạnh nhau đọc biến điệu như thế nào?', opts: ['ní hǎo (thanh 2 + thanh 3)', 'nǐ hào (thanh 3 + thanh 4)', 'nī hāo (thanh 1 + thanh 1)'], ans: 0, exp: 'Thanh 3 + Thanh 3 → chữ đầu đọc thành thanh 2 (ní hǎo).' },
        { q: 'Trong cụm “不客气”, chữ “不” đọc là gì?', opts: ['bù', 'bú', 'bǔ'], ans: 1, exp: '“不” đứng trước thanh 4 (客 kè) biến điệu thành thanh 2: bú kèqi.' },
        { q: 'Cách gọi “Cô Vương / Thầy Vương” nào đúng trật tự tiếng Trung?', opts: ['老师王', '王老师', '您老师'], ans: 1, exp: 'Tiếng Trung đặt Họ đứng trước chức danh: Họ + 老师.' },
        { q: 'Chữ “们” (men) đứng sau danh từ chỉ người có tác dụng gì?', opts: ['Biến thành câu hỏi', 'Chỉ số nhiều (các…)', 'Thể hiện sự kính trọng'], ans: 1, exp: '同学们 = các bạn học, 学生们 = các học sinh, 你们 = các bạn.' },
        { q: 'Câu nào sau đây SAI ngữ pháp?', opts: ['你们好！', '您们好！', '同学们好！'], ans: 1, exp: 'Đại từ kính trọng “您” không ghép trực tiếp với “们” (không nói *您们).' },
        { q: 'Khi tan học chào tạm biệt cô giáo, em nói câu nào?', opts: ['老师，再见！', '老师，谢谢！', '老师，不客气！'], ans: 0, exp: '“再见” (zàijiàn) nghĩa là Tạm biệt / Hẹn gặp lại.' },
        { q: 'Từ “同学” (tóngxué) có nghĩa là gì?', opts: ['Thầy giáo', 'Học sinh', 'Bạn học'], ans: 2, exp: '同 (cùng) + 学 (học) = Bạn học cùng lớp/trường.' }
      ],
      culture: {
        imgMain: 'assets/slides/l1-culture-story.jpg',
        title: 'Văn hóa chào hỏi “Từ trái tim” & Phép lịch sự trong lớp học Trung Hoa',
        dissectCards: [
          { zh: '您', py: 'nín', parts: '你 (bạn) + 心 (trái tim)', meaning: 'Đặt người đối diện lên trên trái tim mình — đó là đỉnh cao của sự tôn trọng.' },
          { zh: '好', py: 'hǎo', parts: '女 (mẹ) + 子 (con nhỏ)', meaning: 'Người xưa lấy hình ảnh mẹ bế con làm chuẩn mực cho mọi điều tốt đẹp, bình an.' },
          { zh: '谢', py: 'xiè', parts: '讠(lời) + 身 (cúi mình) + 寸 (chừng mực)', meaning: 'Cảm ơn thật lòng không chỉ ở lời nói mà còn ở thái độ khiêm nhường.' }
        ],
        stories: [
          'Ở Trung Quốc, xưng hô với thầy cô có một quy tắc vàng: luôn đặt **Họ đứng trước chức danh** (ví dụ: 王老师 — Cô Vương, không gọi *老师王*). Điều này thể hiện sự tôn kính danh dự dòng họ và nghề giáo (“Nhất tự vi sư, bán tự vi sư”).',
          'Khi được khen hoặc cảm ơn, người Hoa thường khiêm tốn đáp lại **“不客气”** (đừng khách sáo) hoặc **“没事儿”** (không có gì đâu), giống cách người Việt mình hay nói “Có gì đâu ạ!”.'
        ],
        takeaways: [
          'Gặp thầy cô, người lớn tuổi: Luôn bật phản xạ **“您好！”** và gọi **Họ + 老师**.',
          'Gặp bạn bè ngang hàng: Thoải mái dùng **“你好！”** hoặc **“大家好！”**.',
          'Được giúp đỡ: Nói ngay **“谢谢！”** và khi giúp người khác hãy mỉm cười đáp **“不客气！”**.'
        ],
        tutorQuestions: [
          'Nếu em gặp một bác lớn tuổi người Trung Quốc hỏi đường, em sẽ mở lời bằng câu nào?',
          'Theo em, điểm giống nhau thú vị nhất giữa văn hóa chào thầy cô của Việt Nam và Trung Quốc là gì?'
        ]
      },
      roleplayCards: [
        { title: 'Gặp cô giáo ở hành lang', prompt: 'Em vừa bước vào lớp gặp cô Vương buổi sáng. Hãy chào cô thật lễ phép!', sample: '王老师，您好！' },
        { title: 'Được bạn cho mượn bút', prompt: 'Gia sư đóng vai bạn học đưa bút cho em. Em nói cảm ơn và gia sư đáp lại nhé!', sample: '谢谢！ — 不客气！' },
        { title: 'Chào cả lớp làm quen', prompt: 'Hôm nay em là học sinh mới. Hãy chào tất cả mọi người!', sample: '大家好！你们好！' },
        { title: 'Tan học ra về', prompt: 'Chuông hết giờ reo rồi, em chào tạm biệt cô giáo và các bạn nhé!', sample: '老师，再见！同学们，再见！' }
      ],
      tutorCues: [
        'Biến điệu thanh 3: “你好” (nǐ + hǎo) đọc thành “ní hǎo”. Cho học sinh đọc chậm từng âm rồi nối lại.',
        'Thanh nhẹ: “谢谢” (xièxie) và “不客气” (bú kèqi) — âm thứ 2 đọc ngắn và nhẹ.',
        'Biến điệu chữ 不: bình thường đọc “bù”, nhưng đứng trước thanh 4 (客 kè) phải đổi thành “bú kèqi”.',
        'Luyện tập câu ví dụ & Luyện dịch riêng ở tab Luyện dịch.'
      ]
    },

    // =========================================================================
    // BÀI 3: 我是中国人
    // =========================================================================
    3: {
      coverImg: 'assets/slides/l3-cover.jpg',
      subtitle: 'Hỏi đáp quốc tịch, giới thiệu bạn bè và hỏi thăm công việc',
      phoneticsTitle: '🎧 Phần A: Ôn nhanh bài cũ (Bài 1 & Bài 2)',
      phoneticsWarmup: [
        { prompt: 'Nghe và chọn câu đúng nghĩa “Xin lỗi”:', speak: '对不起', opts: ['不客气', '对不起', '没关系', '再见'], ans: 1, exp: '对不起 (duìbuqǐ) là Xin lỗi; đáp lại là 没关系 (méi guānxi).' },
        { prompt: 'Nghe câu hỏi tên và chọn Pinyin đúng:', speak: '你叫什么名字', opts: ['Nǐ jiào shénme míngzi?', 'Wǒ jiào Lǐ Wén.', 'Nǐ hǎo ma?', 'Xièxie nǐ!'], ans: 0, exp: '你叫什么名字？ (Nǐ jiào shénme míngzi?) — Bạn tên là gì?' },
        { prompt: 'Chữ “您” dùng để chào đối tượng nào?', speak: '您好', opts: ['Bạn bè thân thiết', 'Thầy cô, người lớn tuổi', 'Em nhỏ'], ans: 1, exp: '您 (nín) là đại từ kính trọng.' },
        { prompt: 'Khi bạn nói “对不起！”, em đáp lại thế nào?', speak: '没关系', opts: ['不客气！', '没关系！', '再见！'], ans: 1, exp: '对不起 → 没关系 (Không sao đâu).' }
      ],
      warmupLeadQuestion: 'Nếu làm quen một người bạn nước ngoài mới, ngoài hỏi tên “你叫什么名字？”, em muốn hỏi tiếp bạn ấy là người nước nào thì nói sao?',
      characters: [
        { name: '李文 (Lý Văn) & 白家月 (Bạch Gia Nguyệt)', role: 'Sinh viên Trung Quốc & Pháp', img: 'assets/slides/l3-cover.jpg', greeting: { zh: '我是中国人。你是哪国人？', py: 'Wǒ shì Zhōngguó rén. Nǐ shì nǎ guó rén?', vn: 'Mình là người Trung Quốc. Bạn là người nước nào?' }, desc: 'Hai bạn gặp nhau trong khuôn viên trường và chia sẻ về quốc tịch, cô giáo dạy tiếng Trung.' },
        { name: '安妮 (Annie) & 陈天中 (Trần Thiên Trung)', role: 'Bạn học cùng lớp', img: 'assets/slides/l3-classroom-photo.jpg', greeting: { zh: '这是谁？这是我女朋友。', py: 'Zhè shì shéi? Zhè shì wǒ nǚpéngyou.', vn: 'Đây là ai vậy? Đây là bạn gái mình.' }, desc: 'Cùng xem ảnh trên điện thoại sau giờ học và giới thiệu bạn gái người Thái Lan.' },
        { name: '王一雪 (Vương Nhất Tuyết) & 王一飞', role: 'Hai chị em gọi video', img: 'assets/slides/l3-videocall.jpg', greeting: { zh: '你工作还忙吗？我们很想你。', py: 'Nǐ gōngzuò hái máng ma? Wǒmen hěn xiǎng nǐ.', vn: 'Công việc của em vẫn bận à? Mọi người rất nhớ em.' }, desc: 'Cuộc gọi video ấm áp hỏi thăm công việc và bày tỏ nỗi nhớ gia đình.' }
      ],
      vocabIcons: {
        l3_ren: '🧑', l3_de: '🔗', l3_zhongguo: '🇨🇳', l3_faguo: '🇫🇷',
        l3_zhongwen: '🀄', l3_zhe: '👉', l3_shei: '❓', l3_nupengyou: '💑',
        l3_na: '🗺️', l3_guo: '🏳️', l3_ta_f: '👩', l3_taiguo: '🇹🇭',
        l3_wei: '📞', l3_jiejie: '👧', l3_gongzuo: '💼', l3_hai: '🔄',
        l3_mang: '⏰', l3_ma: '❔', l3_dui: '✅', l3_tai: '📈',
        l3_women: '👨‍👩‍👧‍👦', l3_xiang: '💭'
      },
      grammarPoints: [
        {
          title: '1. Câu chữ “是” (“是”字句)',
          formula: 'A + 是 / 不是 + B  (Lưu ý biến điệu: 不是 đọc là bú shì)',
          explanation: 'Dùng để khẳng định hoặc phủ định danh tính, quốc tịch, nghề nghiệp. Không dùng “是” trước tính từ (không nói *我是忙, phải nói 我很忙).',
          examples: [
            { zh: '我是中国人。', py: 'Wǒ shì Zhōngguó rén.', vn: 'Mình là người Trung Quốc.' },
            { zh: '她不是法国人。', py: 'Tā bú shì Fǎguó rén.', vn: 'Cô ấy không phải người Pháp.' }
          ]
        },
        {
          title: '2. Trợ từ kết cấu “的” (Của) & Quy tắc lược bỏ',
          formula: 'Định ngữ + 的 + Trung tâm ngữ  (Thân quen/người nhà: có thể bỏ 的)',
          explanation: '“的” nối người sở hữu với danh từ phía sau. Với quan hệ thân thuộc hoặc quen biết gần gũi (爸爸, 姐姐, 老师, 女朋友), có thể lược bỏ “的” (ví dụ: 我女朋友, 我老师).',
          examples: [
            { zh: '我的中文老师也是中国人。', py: 'Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.', vn: 'Giáo viên tiếng Trung của mình cũng là người Trung Quốc.' },
            { zh: '这是我女朋友。', py: 'Zhè shì wǒ nǚpéngyou.', vn: 'Đây là bạn gái mình. (đã lược 的)' }
          ]
        },
        {
          title: '3. Câu hỏi có/không với “吗” & Đại từ nghi vấn “谁 / 哪”',
          formula: 'Câu trần thuật + 吗？  ·  Không dùng “吗” khi đã có 谁 / 哪 / 什么!',
          explanation: '“吗” đặt cuối câu để hỏi Đúng/Sai. Khi câu đã có từ để hỏi như “谁” (ai) hoặc “哪” (nào), tuyệt đối không thêm “吗” ở cuối.',
          examples: [
            { zh: '你工作还忙吗？', py: 'Nǐ gōngzuò hái máng ma?', vn: 'Công việc của em vẫn bận phải không?' },
            { zh: '这是谁？ / 你是哪国人？', py: 'Zhè shì shéi? / Nǐ shì nǎ guó rén?', vn: 'Đây là ai? / Bạn là người nước nào?' }
          ]
        }
      ],
      dialogueImgs: ['assets/slides/l3-cover.jpg', 'assets/slides/l3-classroom-photo.jpg', 'assets/slides/l3-videocall.jpg'],
      practiceQuestions: [
        { q: 'Điền từ thích hợp: 你工作忙____？', opts: ['哪', '吗', '谁', '想'], ans: 1, exp: 'Đặt “吗” cuối câu để tạo câu hỏi có/không.' },
        { q: 'Điền từ thích hợp: 我很____你们。', opts: ['哪', '吗', '谁', '想'], ans: 3, exp: '想 (xiǎng) trong Bài 3 nghĩa là “nhớ”: 我很想你们.' },
        { q: '白家月：你是____国人？ 李文：我是____。', opts: ['谁 / 法国', '哪 / 中国人', '吗 / 中国', '哪 / 老师'], ans: 1, exp: '你是哪国人？ — 我是中国人。' },
        { q: '白家月：她是____？ 安妮：她是陈天中的女朋友。', opts: ['谁', '哪', '吗', '想'], ans: 0, exp: '谁 (shéi) dùng để hỏi người: Cô ấy là ai?' },
        { q: 'Phủ định của câu “我是法国人” là gì?', opts: ['我不法国人。', '我不是法国人。', '我法国人不是。'], ans: 1, exp: 'Phủ định câu chữ 是 dùng 不是 (bú shì).' },
        { q: 'Cụm “Giáo viên tiếng Trung của tôi” viết đúng là:', opts: ['我的中文老师', '中文我的老师', '老师中文的我'], ans: 0, exp: 'Định ngữ + 的 + Trung tâm ngữ: 我的中文老师.' },
        { q: 'Câu nào sau đây ĐÚNG ngữ pháp?', opts: ['这是谁吗？', '你是哪国人吗？', '你也很忙吗？'], ans: 2, exp: 'Không dùng 吗 khi câu đã có từ để hỏi 谁 hoặc 哪.' },
        { q: '“我不太忙” có nghĩa là gì?', opts: ['Tôi rất bận', 'Tôi không bận lắm', 'Tôi quá bận'], ans: 1, exp: '不太 + tính từ = không ... lắm.' },
        { q: 'Khi nghe điện thoại, người Trung Quốc mở lời bằng từ nào?', opts: ['喂', '对', '也'], ans: 0, exp: '喂 (wèi) = A lô!' },
        { q: 'Đại từ “她” (tā) dùng để chỉ ai?', opts: ['Nam giới', 'Nữ giới', 'Số nhiều'], ans: 1, exp: '她 có bộ Nữ (女), chỉ cô ấy, chị ấy, bà ấy.' }
      ],
      culture: {
        imgMain: 'assets/slides/l3-culture-country.jpg',
        title: 'Ý nghĩa tên gọi “Trung Quốc (中国)” & Nghệ thuật hỏi thăm gia đình',
        dissectCards: [
          { zh: '国', py: 'guó', parts: '囗 (biên giới) + 玉 (ngọc quý)', meaning: 'Đất nước là nơi có đường biên giới bảo vệ viên ngọc quý giá.' },
          { zh: '想', py: 'xiǎng', parts: '相 (hình ảnh) + 心 (trái tim)', meaning: 'Nhớ một người là giữ hình ảnh người ấy trong trái tim.' },
          { zh: '她', py: 'tā', parts: '女 (nữ) + 也 (âm tā)', meaning: 'Chỉ phái nữ, cùng cách đọc tā với 他 nhưng khác bộ thủ.' }
        ],
        stories: [
          'Người xưa gọi đất nước mình là **中国 (Zhōngguó)** — nghĩa là “Vùng đất ở trung tâm”, nơi giao thoa văn hóa và lễ nghĩa. Còn tên các nước khác khi dịch sang tiếng Trung thường chọn chữ có âm gần giống và mang nghĩa đẹp, ví dụ **法国 (Fǎguó - Pháp)** có chữ 法 (phép tắc), **泰国 (Tàiguó - Thái Lan)** có chữ 泰 (bình an, thái hòa).',
          'Trong cuộc gọi giữa hai chị em ở Bài khóa 3, câu hỏi đầu tiên không phải “Em ăn cơm chưa?” mà là **“你工作还忙吗？”** (Công việc vẫn bận à?), rồi mới nói **“我们很想你”** (Cả nhà rất nhớ em). Người Hoa rất hay dùng câu hỏi về công việc/sức khỏe để mở đầu sự quan tâm.'
        ],
        takeaways: [
          'Khi viết hoặc đọc tin nhắn, chú ý phân biệt **他 (anh ấy)** và **她 (cô ấy)** dù phát âm đều là **tā**.',
          'Với người thân hoặc cô giáo thân quen, có thể bỏ **的** cho tự nhiên: **我姐姐, 我老师, 我女朋友**.',
          'Học thuộc mẫu câu vàng làm quen bạn mới: **我是越南人。你是哪国人？**'
        ],
        tutorQuestions: [
          'Em hãy thử giới thiệu bản thân mình là người Việt Nam và cô giáo tiếng Trung của em bằng tiếng Trung nhé!',
          'Ở Việt Nam, khi gọi điện về cho người thân ở xa, mọi người hay hỏi câu gì đầu tiên?'
        ]
      },
      roleplayCards: [
        { title: 'Làm quen bạn mới ở trường', prompt: 'Giới thiệu em là người Việt Nam và hỏi bạn mới là người nước nào!', sample: '我是越南人。你是哪国人？' },
        { title: 'Xem ảnh trên điện thoại', prompt: 'Gia sư chỉ vào ảnh hỏi “这是谁？”, em trả lời đó là bạn gái/chị gái và nói quốc tịch nhé!', sample: '这是我姐姐，她是越南人。' },
        { title: 'Gọi video hỏi thăm chị gái', prompt: 'A lô! Hỏi xem dạo này chị có bận không và nói em rất nhớ chị!', sample: '喂，姐姐！你工作还忙吗？我很想你。' },
        { title: 'Giới thiệu cô giáo tiếng Trung', prompt: 'Nói “Cô Vương là giáo viên tiếng Trung của mình, cô ấy là người Trung Quốc”.', sample: '王老师是我的中文老师，她是中国人。' }
      ],
      tutorCues: [
        'Nhắc học sinh từ “谁” đọc được cả “shéi” (khẩu ngữ phổ biến) và “shuí”.',
        'Biến điệu thanh 4: “不是” đọc “bú shì”, “不太” đọc “bú tài”.',
        'Nhấn mạnh lỗi hay gặp: KHÔNG thêm “吗” vào cuối câu đã có “谁” hoặc “哪”.',
        'Cho học sinh phân biệt câu chữ “是” (A là B) với câu tính từ (không dùng 是 trước 忙, dùng 很忙).'
      ]
    },

    // =========================================================================
    // BÀI 4: 我有两个孩子
    // =========================================================================
    4: {
      coverImg: 'assets/slides/l4-cover.jpg',
      subtitle: 'Nói về gia đình, số lượng (1–1000), lượng từ và hỏi thăm tuổi tác',
      phoneticsTitle: '🎧 Phần A: Ôn nhanh bài cũ (Bài 3)',
      phoneticsWarmup: [
        { prompt: 'Nghe câu hỏi và chọn nghĩa đúng:', speak: '你是哪国人', opts: ['Bạn tên là gì?', 'Bạn là người nước nào?', 'Bạn có bận không?'], ans: 1, exp: '你是哪国人？ — Bạn là người nước nào?' },
        { prompt: 'Nghe và chọn câu phủ định đúng của “是”:', speak: '我不是法国人', opts: ['我不法国人', '我不是法国人', '我没有法国人'], ans: 1, exp: 'Phủ định của 是 là 不是 (bú shì).' },
        { prompt: 'Từ nào nghĩa là “nhớ” trong Bài 3?', speak: '想', opts: ['忙 (máng)', '想 (xiǎng)', '谁 (shéi)', '对 (duì)'], ans: 1, exp: '我想你们 — Mình rất nhớ mọi người.' },
        { prompt: 'Câu nào hỏi “Đây là ai?”:', speak: '这是谁', opts: ['这是什么？', '这是谁？', '你忙吗？'], ans: 1, exp: '这是谁？ (Zhè shì shéi?)' }
      ],
      warmupLeadQuestion: 'Em thử đếm xem gia đình mình có mấy người, gồm những ai? Trong tiếng Trung, khi nói “2 người” hay “2 con” người ta dùng 二 (èr) hay 两 (liǎng)?',
      characters: [
        { name: '王一雪 (Vương Nhất Tuyết) & 刘明 (Lưu Minh)', role: 'Vợ chồng trò chuyện ở nhà', img: 'assets/slides/l4-cover.jpg', greeting: { zh: '一飞有多少个学生？她有二十个学生。', py: 'Yīfēi yǒu duōshao gè xuésheng? Tā yǒu èrshí gè xuésheng.', vn: 'Nhất Phi có bao nhiêu học sinh? Dì ấy có 20 học sinh.' }, desc: 'Hai vợ chồng hỏi thăm công việc dạy học của em gái Vương Nhất Phi.' },
        { name: '杨同乐 (Dương Đồng Lạc)', role: 'Đồng nghiệp ở công ty', img: 'assets/slides/l4-office-chat.jpg', greeting: { zh: '我家有四口人，爸爸、妈妈、妹妹和我。', py: 'Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.', vn: 'Nhà em có 4 người: bố, mẹ, em gái và em.' }, desc: 'Kể về gia đình 4 người ấm cúng trong giờ nghỉ giải lao.' },
        { name: '王一雪 & 儿子 (Con trai 5 tuổi)', role: 'Gặp gỡ trên phố', img: 'assets/slides/l4-street-meet.jpg', greeting: { zh: '您儿子几岁？他今年五岁。', py: 'Nín érzi jǐ suì? Tā jīnnián wǔ suì.', vn: 'Con trai chị mấy tuổi? Cháu năm nay 5 tuổi.' }, desc: 'Tình cờ gặp đồng nghiệp trên phố và hỏi thăm tuổi hai bé.' }
      ],
      vocabIcons: {
        l4_you: '🎁', l4_duoshao: '🔢', l4_ge: '1️⃣', l4_gege: '👦',
        l4_ne: '❔', l4_meiyou: '🚫', l4_jia: '🏡', l4_ji: '🖐️',
        l4_kou: '👨‍👩‍👧', l4_baba: '👨', l4_mama: '👩', l4_meimei: '👧',
        l4_he: '🤝', l4_erzi: '🧒', l4_haizi: '👶', l4_nuer: '👧',
        l4_sui: '🎂', l4_ta_m: '🙋‍♂️', l4_jinnian: '📅', l4_duo: '✨',
        l4_da: '📏', l4_liang: '✌️', l4_numbers: '💯'
      },
      grammarPoints: [
        {
          title: '1. Câu chữ “有” (Có) & Phủ định “没(有)”',
          formula: 'A + 有 + B  ·  Phủ định: A + 没(有) + B  (KHÔNG dùng *不有!)',
          explanation: '“有” diễn đạt sự sở hữu. Riêng động từ “有” khi phủ định BẮT BUỘC dùng “没有” (hoặc nói tắt “没”), tuyệt đối không dùng “不”.',
          examples: [
            { zh: '我有两个孩子。', py: 'Wǒ yǒu liǎng gè háizi.', vn: 'Chị có hai người con.' },
            { zh: '我没有哥哥。', py: 'Wǒ méiyǒu gēge.', vn: 'Em không có anh trai.' }
          ]
        },
        {
          title: '2. Phân biệt số “二” (èr) và “两” (liǎng) + Lượng từ “个 / 口”',
          formula: 'Số từ + Lượng từ (个 / 口) + Danh từ  ·  Trước lượng từ dùng 两!',
          explanation: 'Khi đếm số (一, 二, 三), số hàng chục/thứ tự (十二, 二十) dùng “二”. Khi đứng trực tiếp trước lượng từ như 个, 口 phải dùng “两”. Lượng từ “口” dùng đếm thành viên gia đình.',
          examples: [
            { zh: '两个学生 / 两口人', py: 'liǎng gè xuésheng / liǎng kǒu rén', vn: 'Hai học sinh / Hai người (trong nhà)' },
            { zh: '我家有四口人。', py: 'Wǒ jiā yǒu sì kǒu rén.', vn: 'Nhà em có bốn người.' }
          ]
        },
        {
          title: '3. Hỏi lại bằng “呢？” & Hỏi tuổi “几岁” vs “多大”',
          formula: 'A……，B呢？  ·  Trẻ < 10 tuổi: 几岁？  ·  Từ 10 tuổi trở lên: 多大？',
          explanation: '“呢” đặt cuối câu để hỏi ngược lại cùng chủ đề (“còn bạn thì sao?”). Hỏi tuổi trẻ nhỏ dưới 10 tuổi dùng “几岁”; trẻ lớn hoặc người lớn dùng “多大”.',
          examples: [
            { zh: '我有两个哥哥，你呢？', py: 'Wǒ yǒu liǎng gè gēge, nǐ ne?', vn: 'Chị có hai anh trai, em thì sao?' },
            { zh: '您儿子几岁？ / 您女儿多大？', py: 'Nín érzi jǐ suì? / Nín nǚ’ér duō dà?', vn: 'Con trai chị mấy tuổi? / Con gái chị bao nhiêu tuổi?' }
          ]
        }
      ],
      dialogueImgs: ['assets/slides/l4-cover.jpg', 'assets/slides/l4-office-chat.jpg', 'assets/slides/l4-street-meet.jpg'],
      practiceQuestions: [
        { q: 'Điền từ thích hợp: 王一飞老师有____个学生。', opts: ['呢', '二十', '没', '口'], ans: 1, exp: 'Theo bài khóa 1, cô Vương Nhất Phi có 二十 (20) học sinh.' },
        { q: 'Điền lượng từ thích hợp: 杨同乐家有四____人。', opts: ['口', '大', '没', '呢'], ans: 0, exp: 'Dùng lượng từ “口” để đếm số thành viên trong gia đình: 四口人.' },
        { q: '王一雪：我有两个孩子，你____？ 杨同乐：我____孩子。', opts: ['呢 / 没', '吗 / 不', '大 / 没', '口 / 呢'], ans: 0, exp: 'Hỏi ngược lại dùng “你呢？”; phủ định sở hữu dùng “我没(有)孩子”.' },
        { q: '杨同乐：您女儿今年多____？ 王一雪：我女儿今年十二。', opts: ['口', '岁', '大', '呢'], ans: 2, exp: 'Trẻ trên 10 tuổi hỏi bằng “多大？” (bao nhiêu tuổi).' },
        { q: 'Phủ định của “我有哥哥” là câu nào?', opts: ['我不有哥哥。', '我没有哥哥。', '我不是哥哥。'], ans: 1, exp: 'Phủ định của 有 LUÔN là 没有 (hoặc 没), không dùng 不有.' },
        { q: 'Cụm “Hai đứa con” nói đúng là:', opts: ['二个孩子', '两个孩子', '两口孩子'], ans: 1, exp: 'Trước lượng từ 个 phải dùng 两: 两个孩子.' },
        { q: 'Hỏi tuổi một em bé 5 tuổi, câu nào tự nhiên nhất?', opts: ['他几岁？', '他多少？', '他几口？'], ans: 0, exp: 'Trẻ nhỏ dưới 10 tuổi hỏi bằng “几岁？”.' },
        { q: '“Còn bạn thì sao?” trong tiếng Trung nói thế nào?', opts: ['你吗？', '你呢？', '你是谁？'], ans: 1, exp: 'Dùng trợ từ 呢 cuối câu: 你呢？' },
        { q: 'Số “208” đọc trong tiếng Trung là gì?', opts: ['二百八', '二百零八', '两百八'], ans: 1, exp: 'Số 0 ở hàng chục đọc là 零: 二百零八 (èrbǎi líng bā).' },
        { q: 'Liệt kê “Bố, mẹ, em gái và tôi” đúng thứ tự là:', opts: ['爸爸、妈妈、妹妹和我', '爸爸和妈妈、妹妹、我', '我和爸爸、妈妈、妹妹'], ans: 0, exp: 'Liên từ “和” (và) đặt trước thành phần cuối cùng trong chuỗi liệt kê.' }
      ],
      culture: {
        imgMain: 'assets/slides/l4-culture-hands.jpg',
        title: 'Bí mật chữ “家” (Nhà) & Cách đếm số 1–10 chỉ bằng MỘT bàn tay',
        dissectCards: [
          { zh: '家', py: 'jiā', parts: '宀 (mái nhà) + 豕 (con heo)', meaning: 'Ngôi nhà có mái che và nuôi gia súc là biểu tượng của sự ấm no, sum vầy.' },
          { zh: '有', py: 'yǒu', parts: '𠂇 (bàn tay) + 月 (thịt)', meaning: 'Tay nắm giữ của cải → Sở hữu, có.' },
          { zh: '口', py: 'kǒu', parts: 'Tượng hình cái miệng', meaning: 'Đếm người trong nhà bằng “khẩu” (ăn chung một mâm cơm).' }
        ],
        stories: [
          'Ở Việt Nam, từ 6 đến 10 thường phải giơ cả 2 bàn tay. Nhưng ở Trung Quốc, chỉ cần **MỘT bàn tay** là ra hiệu đủ từ 1 đến 10! Ví dụ: số 6 (六) giơ ngón cái + ngón út (như dấu gọi điện 🤙); số 8 (八) xòe ngón cái + ngón trỏ; số 9 (九) cong ngón trỏ như móc câu; số 10 (十) nắm chặt tay.',
          'Ngoài ra, người Hoa rất thích số **8 (八 bā)** vì gần âm với **发 (phát tài)** và số **6 (六 liù)** tượng trưng cho **thuận lợi**, còn số **4 (四 sì)** hay tránh ở số tầng lầu vì gần âm với chữ **死 (tử)**.'
        ],
        takeaways: [
          'Không bao giờ nói **“不有”** — luôn ghi nhớ cặp bài trùng **有 ↔ 没有**.',
          'Gặp từ lượng từ (个, 口) nhớ đổi số 2 thành **两 (两个, 两口人)**.',
          'Hỏi tuổi em bé dưới 10 tuổi dùng **几岁**, hỏi bạn bè hoặc người lớn hơn dùng **多大** (hoặc lịch sự hơn nữa là hỏi người cao tuổi: 您高寿).'
        ],
        tutorQuestions: [
          'Hai cô trò cùng thử giơ tay ra hiệu số 6, 7, 8, 9, 10 theo kiểu Trung Quốc ngay trên camera nhé!',
          'Em hãy giới thiệu nhanh gia đình mình có mấy người, gồm những ai bằng tiếng Trung?'
        ]
      },
      roleplayCards: [
        { title: 'Hỏi thăm gia đình bạn mới', prompt: 'Hỏi xem nhà gia sư có mấy người và kể xem nhà em có mấy người!', sample: '你家有几口人？我家有四口人……' },
        { title: 'Hỏi về anh chị em', prompt: 'Nói em có (hoặc không có) anh trai/em gái, rồi hỏi ngược lại gia sư bằng “你呢？”!', sample: '我没有哥哥，你呢？' },
        { title: 'Gặp bé nhỏ trên phố', prompt: 'Hỏi thăm con trai 5 tuổi của bạn đồng nghiệp xem cháu mấy tuổi!', sample: '您儿子几岁？他今年五岁。' },
        { title: 'Hỏi sĩ số lớp học', prompt: 'Hỏi xem cô giáo Vương có bao nhiêu học sinh và trả lời có 20 học sinh!', sample: '王老师有多少个学生？她有二十个学生。' }
      ],
      tutorCues: [
        'Nhắc học sinh lỗi kinh điển: Phủ định của 有 là 没有 (tuyệt đối không nói *不有).',
        'Phân biệt kỹ 二 (đếm số: 二十, 十二) và 两 (trước lượng từ: 两个, 两口人).',
        'Thực hành đếm 1–10 bằng 1 bàn tay ở Chặng Văn hóa sẽ làm không khí buổi học rất vui!'
      ]
    },

    2: {
          "coverImg": "assets/slides/l1-office.jpg",
          "subtitle": "Hỏi tên lịch sự, xin lỗi – đáp lại và làm quen bạn mới",
          "phoneticsTitle": "🎧 Ôn tập Bài 1",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 2",
                      "img": "assets/slides/l1-office.jpg",
                      "greeting": {
                            "speaker": "王一飞 (Vương Nhất Phi)",
                            "zh": "请问，你叫什么名字？",
                            "py": "Qǐngwèn, nǐ jiào shénme míngzi?",
                            "vn": "Xin hỏi, em tên là gì?"
                      },
                      "desc": "Hỏi tên lịch sự, xin lỗi – đáp lại và làm quen bạn mới"
                }
          ],
          "vocabIcons": {
                "l2_qingwen": "💬",
                "l2_ni": "📌",
                "l2_jiao": "✨",
                "l2_shenme": "🎯",
                "l2_mingzi": "🏮",
                "l2_wo": "📖",
                "l2_bu": "🗣️",
                "l2_shi": "💡",
                "l2_duibuqi": "🌟",
                "l2_meiguanxi": "🧩",
                "l2_meishi": "🎴",
                "l2_hen": "🔔",
                "l2_gaoxing": "💬",
                "l2_renshi": "📌",
                "l2_ye": "✨"
          },
          "grammarPoints": [
                {
                      "title": "1. Trật tự từ cơ bản của câu trong tiếng Trung Quốc (汉语的基本语序)",
                      "formula": "Chủ ngữ (主语) + Vị ngữ (谓语) + Tân ngữ (宾语)",
                      "explanation": "Trật tự câu trần thuật cơ bản trong tiếng Trung theo cấu trúc S + V + O, tương tự tiếng Việt. Ví dụ: 我 (chủ ngữ) 叫 (vị ngữ) 陈天中 (tân ngữ).",
                      "examples": [
                            {
                                  "zh": "你叫什么名字？",
                                  "py": "Nǐ jiào shénme míngzi?",
                                  "vn": "Bạn tên là gì?"
                            },
                            {
                                  "zh": "我叫白家月。",
                                  "py": "Wǒ jiào Bái Jiāyuè.",
                                  "vn": "Mình tên là Bạch Gia Nguyệt."
                            },
                            {
                                  "zh": "我是学生。",
                                  "py": "Wǒ shì xuésheng.",
                                  "vn": "Tôi là học sinh."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l1-classroom.jpg",
                "assets/slides/l1-office.jpg",
                "assets/slides/l4-street-meet.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "对不起",
                      "opts": [
                            "Không sao",
                            "Xin lỗi",
                            "Xin hỏi",
                            "Rất vui"
                      ],
                      "ans": 1,
                      "exp": "对不起 (duìbuqǐ) nghĩa là “xin lỗi”."
                },
                {
                      "q": "Nghe câu hỏi (ẩn chữ) và chọn chữ Hán khớp hoàn toàn với âm vừa nghe:",
                      "speak": "请问，您叫什么名字？",
                      "opts": [
                            "请问，你叫什么名字？",
                            "请问，您叫什么名字？",
                            "你好，我叫王老师。",
                            "认识你，我很高兴。"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “请问，您叫什么名字？” (Qǐngwèn, nín jiào shénme míngzi?)."
                },
                {
                      "q": "Nghe đoạn hội thoại ngắn (không hiện chữ) và chọn nhận định ĐÚNG:",
                      "speak": "对不起！没关系！请问，你叫什么名字？我不是王老师，我是学生。",
                      "opts": [
                            "Người thứ hai là thầy/cô giáo Vương",
                            "Người thứ hai đáp lại lời xin lỗi rồi xác nhận mình là học sinh",
                            "Người thứ nhất cảm ơn người thứ hai",
                            "Hai người đều là giáo viên"
                      ],
                      "ans": 1,
                      "exp": "Người thứ hai nói “没关系！” (Không sao!) và “我不是王老师，我是学生。” (Tôi không phải thầy Vương, tôi là học sinh.)."
                },
                {
                      "q": "Cụm từ “没关系” có nghĩa là gì?",
                      "opts": [
                            "Xin lỗi",
                            "Xin hỏi",
                            "Không sao đâu",
                            "Tên là"
                      ],
                      "ans": 2,
                      "exp": "没关系 (méi guānxi) nghĩa là “không sao / không có gì”."
                },
                {
                      "q": "Câu nào sau đây đặt ĐÚNG vị trí phó từ “也” (cũng)?",
                      "opts": [
                            "我认识你高兴也很。",
                            "认识你，我也很高兴。",
                            "认识你，我也高兴很。",
                            "我也认识你很高兴。"
                      ],
                      "ans": 1,
                      "exp": "Phó từ 也 đứng ngay sau chủ ngữ 我 và trước 很: “我也很高兴”."
                },
                {
                      "q": "Điền từ đúng vào chỗ trống: “我____王老师，我是学生。”",
                      "opts": [
                            "不",
                            "不是",
                            "没关系",
                            "叫"
                      ],
                      "ans": 1,
                      "exp": "Phủ định của 是 là 不是: “我不是王老师，我是学生。”."
                },
                {
                      "q": "Đọc đoạn hội thoại:\n“A：对不起！\nB：没事！请问，你叫什么名字？\nA：我不是王老师，我是学生。认识你很高兴！\nB：[___]”\nCâu nào điền vào [___] hợp lý nhất?",
                      "opts": [
                            "不客气！",
                            "认识你我也很高兴！",
                            "请问，你叫什么名字？",
                            "没关系！"
                      ],
                      "ans": 1,
                      "exp": "A vừa nói “认识你很高兴！”, nên B đáp lại bằng “认识你我也很高兴！”."
                },
                {
                      "q": "Để hỏi tên ai đó một cách lịch sự, ta nói:",
                      "opts": [
                            "请问，你叫什么名字？",
                            "请问，你认识什么？",
                            "请问，你是名字？",
                            "对不起，你叫我？"
                      ],
                      "ans": 0,
                      "exp": "请问，你叫什么名字？ nghĩa là \"Xin hỏi, bạn tên là gì?\"."
                },
                {
                      "q": "Đáp lại lời xin lỗi “对不起！”, ta dùng:",
                      "opts": [
                            "不客气！",
                            "没关系！",
                            "再见！",
                            "很高兴！"
                      ],
                      "ans": 1,
                      "exp": "Đáp lại 对不起 (xin lỗi) dùng 没关系 hoặc 没事 (không sao đâu)."
                },
                {
                      "q": "Câu nào sắp xếp đúng trật tự từ tiếng Trung?",
                      "opts": [
                            "我也高兴很认识你。",
                            "认识你我也很高兴。",
                            "我认识你高兴也很。",
                            "很也高兴认识你我。"
                      ],
                      "ans": 1,
                      "exp": "Phó từ 也 đứng trước 很 + tính từ 高兴: 认识你我也很高兴。"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l1-office.jpg",
                "title": "Nghệ thuật xưng hô, hỏi tên và lời xin lỗi tinh tế của người Hoa",
                "dissectCards": [
                      {
                            "zh": "叫",
                            "py": "jiào",
                            "parts": "口 (miệng) + 丩",
                            "meaning": "Dùng miệng gọi tên ai đó → gọi là, tên là."
                      },
                      {
                            "zh": "名",
                            "py": "míng",
                            "parts": "夕 (chiều tối) + 口 (miệng)",
                            "meaning": "Trời tối không thấy mặt nên phải xướng tên bằng miệng."
                      },
                      {
                            "zh": "好",
                            "py": "hǎo",
                            "parts": "女 (phụ nữ) + 子 (con nhỏ)",
                            "meaning": "Mẹ và con ở bên nhau là điều tốt đẹp, an lành."
                      }
                ],
                "stories": [
                      "Khi hỏi tên người lớn tuổi hoặc đối tác lần đầu gặp, người Trung Quốc hiếm khi hỏi thẳng “你叫什么名字？”. Họ thường mở đầu bằng **“请问，您贵姓？”** (Xin hỏi quý danh/họ của ngài là gì?) để thể hiện sự tôn trọng.",
                      "Khi lỡ va chạm nhẹ hay làm phiền ai, chỉ cần nói **“对不起”**, người đối diện thường cười đáp ngay **“没关系”** hoặc **“没事”** (Không có gì đâu)."
                ],
                "takeaways": [
                      "Ghi nhớ cặp đối đáp vàng: **对不起 → 没关系 / 没事**.",
                      "Đặt phó từ **也 (cũng)** trước **很 / động từ**: **我也很高兴** (không đặt 也 ở cuối câu).",
                      "Phủ định của **是** luôn là **不是 (bú shì)**."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 2 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Làm quen bạn học mới",
                      "prompt": "Chào bạn mới, hỏi tên bạn và nói rất vui được làm quen!",
                      "sample": "你好！请问，你叫什么名字？认识你很高兴！"
                },
                {
                      "title": "Xin lỗi khi đi học muộn",
                      "prompt": "Nói lời xin lỗi cô giáo và cô giáo đáp lại nhẹ nhàng!",
                      "sample": "老师，对不起！— 没关系！"
                },
                {
                      "title": "Xác nhận danh tính",
                      "prompt": "Hỏi xem đối phương có phải thầy Vương không và phủ nhận.",
                      "sample": "请问，您是王老师？— 不是，我是学生。"
                }
          ],
          "tutorCues": [
                "Luyện kỹ biến điệu thanh 3 và thanh 4: 对不起 (duìbuqǐ), 不是 (bú shì).",
                "Sửa lỗi hay gặp của người Việt: đặt “也” sai vị trí ở cuối câu (*我高兴也)."
          ]
    },

    5: {
          "coverImg": "assets/slides/l4-office-chat.jpg",
          "subtitle": "Nói ngày tháng thứ trong tuần, kỹ năng nấu ăn và sở thích cá nhân",
          "phoneticsTitle": "🎧 Ôn tập Bài 4",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 5",
                      "img": "assets/slides/l4-office-chat.jpg",
                      "greeting": {
                            "speaker": "王一雪 (Vương Nhất Tuyết)",
                            "zh": "今天几号？",
                            "py": "Jīntiān jǐ hào?",
                            "vn": "Hôm nay ngày mấy anh nhỉ?"
                      },
                      "desc": "Nói ngày tháng thứ trong tuần, kỹ năng nấu ăn và sở thích cá nhân"
                }
          ],
          "vocabIcons": {
                "l5_jintian": "💬",
                "l5_hao": "📌",
                "l5_yue": "✨",
                "l5_ri": "🎯",
                "l5_xingqi": "🏮",
                "l5_xingqiri": "📖",
                "l5_xingqitian": "🗣️",
                "l5_xiuxi": "💡",
                "l5_hui": "🌟",
                "l5_zuofan": "🧩",
                "l5_zuo": "🎴",
                "l5_miantiaor": "🔔",
                "l5_jiaozi": "💬",
                "l5_yixie": "📌",
                "l5_cai": "✨",
                "l5_xiaban": "🎯",
                "l5_xin": "🏮",
                "l5_diannao": "📖",
                "l5_zhen": "🗣️",
                "l5_haokan": "💡",
                "l5_xihuan": "🌟",
                "l5_ta_it": "🧩"
          },
          "grammarPoints": [
                {
                      "title": "1. Cách diễn đạt thời gian (1) (时间的表达)",
                      "formula": "Năm (年) → Tháng (月) → Ngày (日/号) → Thứ (星期)",
                      "explanation": "Tiếng Trung diễn đạt thời gian từ đơn vị LỚN đến NHỎ (ngược với tiếng Việt). Thứ Hai là 星期一 ... Thứ Bảy là 星期六, Chủ nhật là 星期日 hoặc 星期天.",
                      "examples": [
                            {
                                  "zh": "今天9月8号。",
                                  "py": "Jīntiān jiǔ yuè bā hào.",
                                  "vn": "Hôm nay là ngày 8 tháng 9."
                            },
                            {
                                  "zh": "今天是2025年5月22号。",
                                  "py": "Jīntiān shì èr líng èr wǔ nián wǔ yuè èrshí’èr hào.",
                                  "vn": "Hôm nay là ngày 22 tháng 5 năm 2025."
                            },
                            {
                                  "zh": "明天是2024年8月18号，星期天。",
                                  "py": "Míngtiān shì èr líng èr sì nián bā yuè shíbā hào, Xīngqītiān.",
                                  "vn": "Ngày mai là Chủ nhật, ngày 18 tháng 8 năm 2024."
                            }
                      ]
                },
                {
                      "title": "2. Câu vị ngữ danh từ (名词谓语句)",
                      "formula": "Chủ ngữ + Danh từ (thời gian / ngày tháng / tuổi tác)",
                      "explanation": "Trong câu vị ngữ danh từ, thành phần vị ngữ chỉ gồm danh từ/cụm danh từ (không cần động từ “是”), thường dùng khi nói ngày tháng, thứ, tuổi tác.",
                      "examples": [
                            {
                                  "zh": "今天5月1号。",
                                  "py": "Jīntiān wǔ yuè yī hào.",
                                  "vn": "Hôm nay là ngày 1 tháng 5."
                            },
                            {
                                  "zh": "我妹妹12岁。",
                                  "py": "Wǒ mèimei shí’èr suì.",
                                  "vn": "Em gái tôi 12 tuổi."
                            }
                      ]
                },
                {
                      "title": "3. Động từ năng nguyện “会” (能愿动词“会”)",
                      "formula": "Chủ ngữ + 会 / 不会 + Động từ",
                      "explanation": "“会” đặt trước động từ để biểu thị biết hoặc có khả năng làm một việc gì đó thông qua học tập, rèn luyện.",
                      "examples": [
                            {
                                  "zh": "你会做饭吗？",
                                  "py": "Nǐ huì zuò fàn ma?",
                                  "vn": "Bạn có biết nấu ăn không?"
                            },
                            {
                                  "zh": "我会做面条儿。",
                                  "py": "Wǒ huì zuò miàntiáor.",
                                  "vn": "Tôi biết nấu mì."
                            },
                            {
                                  "zh": "我不会做菜。",
                                  "py": "Wǒ bú huì zuò cài.",
                                  "vn": "Tôi không biết nấu món ăn."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l4-office-chat.jpg",
                "assets/slides/l3-videocall.jpg",
                "assets/slides/l1-classroom.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "星期天",
                      "opts": [
                            "Thứ Hai",
                            "Thứ Bảy",
                            "Chủ nhật",
                            "Hôm nay"
                      ],
                      "ans": 2,
                      "exp": "星期天 (Xīngqītiān) nghĩa là “Chủ nhật” (văn nói)."
                },
                {
                      "q": "Nghe câu báo ngày (ẩn chữ) và chọn đúng ngày tháng thứ:",
                      "speak": "今天五月八号，星期三。",
                      "opts": [
                            "Ngày 5 tháng 8, thứ Tư",
                            "Ngày 8 tháng 5, thứ Tư",
                            "Ngày 8 tháng 5, thứ Ba",
                            "Ngày 5 tháng 8, Chủ nhật"
                      ],
                      "ans": 1,
                      "exp": "Tiếng Trung nói tháng trước ngày sau: 五月八号 (8/5), 星期三 (thứ Tư)."
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "今天星期六，你休息吗？不休息，我今天工作。你会做饺子吗？不会，我会做面条儿。",
                      "opts": [
                            "Người thứ hai hôm nay được nghỉ và biết làm sủi cảo",
                            "Người thứ hai hôm nay vẫn làm việc, không biết làm sủi cảo nhưng biết nấu mì",
                            "Người thứ hai biết làm cả sủi cảo và mì sợi",
                            "Hôm nay là Chủ nhật"
                      ],
                      "ans": 1,
                      "exp": "Người thứ hai nói “不休息” (không nghỉ) và “不会，我会做面条儿” (không biết làm sủi cảo, biết nấu mì)."
                },
                {
                      "q": "Từ “下班” có nghĩa là gì?",
                      "opts": [
                            "Đi làm",
                            "Nghỉ ngơi",
                            "Tan làm / Tan ca",
                            "Nấu ăn"
                      ],
                      "ans": 2,
                      "exp": "下班 (xiàbān) nghĩa là “tan làm / tan ca”."
                },
                {
                      "q": "Cách nói ngày “Chủ nhật, ngày 12 tháng 10” nào ĐÚNG trật tự tiếng Trung?",
                      "opts": [
                            "十二号十月星期天",
                            "十月十二号星期天",
                            "星期天十二号十月",
                            "十月星期天十二号"
                      ],
                      "ans": 1,
                      "exp": "Tiếng Trung xếp từ đơn vị lớn đến nhỏ: 十月十二号星期天."
                },
                {
                      "q": "Điền từ thích hợp: “我有一个新电脑，我很喜欢____。”",
                      "opts": [
                            "他",
                            "她",
                            "它",
                            "们"
                      ],
                      "ans": 2,
                      "exp": "电脑 (máy tính) là đồ vật nên dùng đại từ 它 (tā)."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“今天十月八号，星期日，我休息。妈妈会做中国菜，她今天做饺子和一些菜。我不会做饺子，我会做面条儿。”\nPhương án nào KHÔNG đúng với đoạn văn?",
                      "opts": [
                            "Hôm nay là Chủ nhật và người nói được nghỉ",
                            "Mẹ của người nói biết nấu món Trung Quốc",
                            "Hôm nay mẹ làm sủi cảo và một vài món ăn",
                            "Người nói biết làm cả sủi cảo và mì sợi"
                      ],
                      "ans": 3,
                      "exp": "Người nói viết rõ “我不会做饺子，我会做面条儿” (không biết làm sủi cảo, chỉ biết nấu mì)."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 5): “你会做饭吗？”",
                      "opts": [
                            "好的，谢谢！",
                            "我不会。",
                            "面条儿。",
                            "5月6号。"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 5: “你会做饭吗？” → “我不会。” (Tôi không biết.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 5): 今天（  ）号？(Jīntiān ___ hào?)",
                      "opts": [
                            "几 (jǐ)",
                            "好看 (hǎokàn)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 5: “今天几号？” (Hôm nay ngày mấy?)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 5): 你的新电脑真（  ）！",
                      "opts": [
                            "几 (jǐ)",
                            "好看 (hǎokàn)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 5: “你的新电脑真好看！” (Máy tính mới của bạn đẹp thật!)"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l4-office-chat.jpg",
                "title": "Quy tắc thời gian từ Lớn đến Nhỏ & Văn hóa ẩm thực sủi cảo",
                "dissectCards": [
                      {
                            "zh": "休",
                            "py": "xiū",
                            "parts": "亻 (người) + 木 (cây)",
                            "meaning": "Người tựa gốc cây nghỉ ngơi → nghỉ ngơi."
                      },
                      {
                            "zh": "明",
                            "py": "míng",
                            "parts": "日 (mặt trời) + 月 (mặt trăng)",
                            "meaning": "Có cả mặt trời và trăng chiếu sáng → sáng sủa, ngày mai."
                      },
                      {
                            "zh": "菜",
                            "py": "cài",
                            "parts": "艹 (cỏ/rau) + 采 (hái)",
                            "meaning": "Cây rau hái về làm món ăn."
                      }
                ],
                "stories": [
                      "Người Trung Quốc xếp đơn vị thời gian ngược hoàn toàn với tiếng Việt: luôn đi từ **lớn đến nhỏ** (**Năm → Tháng → Ngày → Thứ**), ví dụ: 十月八号星期天.",
                      "Sủi cảo (**饺子**) có hình dáng giống thỏi vàng bạc xưa (元宝), nên thường được cả nhà quây quần gói ăn vào dịp lễ Tết để cầu may mắn, sung túc."
                ],
                "takeaways": [
                      "Tháng trước ngày sau: **五月八号** (Ngày 8 tháng 5).",
                      "Chủ nhật văn nói là **星期天**, văn viết trang trọng là **星期日**.",
                      "Phân biệt **会** (biết làm qua học tập: 会做饭) với **喜欢** (thích)."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 5 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Hỏi lịch nghỉ cuối tuần",
                      "prompt": "Hỏi hôm nay ngày mấy, thứ mấy và bạn có được nghỉ không?",
                      "sample": "今天几月几号，星期几？今天星期天，我休息。"
                },
                {
                      "title": "Khoe tài nấu ăn",
                      "prompt": "Hỏi bạn có biết làm sủi cảo hay mì sợi không!",
                      "sample": "你会做饺子吗？我不会做饺子，我会做面条儿。"
                },
                {
                      "title": "Khen đồ vật mới",
                      "prompt": "Khen chiếc máy tính mới của bạn thật đẹp!",
                      "sample": "你的新电脑真好看！— 谢谢，我也很喜欢它。"
                }
          ],
          "tutorCues": [
                "Nhắc học sinh tránh nhầm tháng 5 ngày 8 thành ngày 5 tháng 8.",
                "Chú ý âm uốn lưỡi ở 面条儿 (miàntiáor) và phân biệt đại từ 它 (đồ vật)."
          ]
    },

    6: {
          "coverImg": "assets/slides/l4-street-meet.jpg",
          "subtitle": "Hỏi số điện thoại, đi siêu thị mua sắm và gọi món ăn",
          "phoneticsTitle": "🎧 Ôn tập Bài 5",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 6",
                      "img": "assets/slides/l4-street-meet.jpg",
                      "greeting": {
                            "speaker": "李文 (Lý Văn)",
                            "zh": "家月，你的手机号是多少？",
                            "py": "Jiāyuè, nǐ de shǒujīhào shì duōshao?",
                            "vn": "Gia Nguyệt, số điện thoại di động của bạn là bao nhiêu?"
                      },
                      "desc": "Hỏi số điện thoại, đi siêu thị mua sắm và gọi món ăn"
                }
          ],
          "vocabIcons": {
                "l6_shouji": "💬",
                "l6_dianhua": "📌",
                "l6_mingtian": "✨",
                "l6_qu": "🎯",
                "l6_nar": "🏮",
                "l6_chaoshi": "📖",
                "l6_mai": "🗣️",
                "l6_dongxi": "💡",
                "l6_xie": "🌟",
                "l6_niunai": "🧩",
                "l6_chi": "🎴",
                "l6_wanfan": "🔔",
                "l6_nabian": "💬",
                "l6_baozi": "📌",
                "l6_feichang": "✨",
                "l6_haochi": "🎯",
                "l6_mifan": "🏮",
                "l6_zenme": "📖",
                "l6_zuo": "🗣️",
                "l6_chuzuche": "💡",
                "l6_xianfandian": "🌟"
          },
          "grammarPoints": [
                {
                      "title": "1. Động từ năng nguyện “想” (能愿动词“想”)",
                      "formula": "Chủ ngữ + 想 / 不想 + Động từ",
                      "explanation": "“想” đặt trước động từ để biểu thị mong muốn hoặc dự định làm việc gì đó.",
                      "examples": [
                            {
                                  "zh": "我想去超市。",
                                  "py": "Wǒ xiǎng qù chāoshì.",
                                  "vn": "Tôi muốn đi siêu thị."
                            },
                            {
                                  "zh": "我哥哥不想休息。",
                                  "py": "Wǒ gēge bù xiǎng xiūxi.",
                                  "vn": "Anh trai tôi không muốn nghỉ ngơi."
                            }
                      ]
                },
                {
                      "title": "2. Câu liên động (1) (连动句)",
                      "formula": "Chủ ngữ + V1 (đi đâu / phương tiện) + V2 (mục đích / hành động)",
                      "explanation": "Câu liên động có vị ngữ gồm hai hay nhiều cụm động từ nối tiếp nhau theo trình tự hợp lý: (1) Chỉ mục đích hành động (去超市买东西); (2) Chỉ phương thức hành động (坐出租车去西安饭店).",
                      "examples": [
                            {
                                  "zh": "我想去超市买东西。",
                                  "py": "Wǒ xiǎng qù chāoshì mǎi dōngxi.",
                                  "vn": "Mình muốn đi siêu thị mua đồ."
                            },
                            {
                                  "zh": "我们去西安饭店吃晚饭。",
                                  "py": "Wǒmen qù Xī’ān Fàndiàn chī wǎnfàn.",
                                  "vn": "Chúng ta đến nhà hàng Tây An ăn tối."
                            },
                            {
                                  "zh": "她坐出租车去超市。",
                                  "py": "Tā zuò chūzūchē qù chāoshì.",
                                  "vn": "Cô ấy đi taxi đến siêu thị."
                            }
                      ]
                },
                {
                      "title": "3. Đại từ nghi vấn “怎么” (疑问代词“怎么”)",
                      "formula": "Chủ ngữ + 怎么 + Động từ？",
                      "explanation": "“怎么” đặt trước động từ dùng để hỏi về phương thức, cách thức thực hiện hành động.",
                      "examples": [
                            {
                                  "zh": "我们怎么去？",
                                  "py": "Wǒmen zěnme qù?",
                                  "vn": "Chúng ta đi thế nào?"
                            },
                            {
                                  "zh": "她怎么去超市？",
                                  "py": "Tā zěnme qù chāoshì?",
                                  "vn": "Cô ấy đi siêu thị bằng cách nào?"
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l4-street-meet.jpg",
                "assets/slides/l3-videocall.jpg",
                "assets/slides/l4-office-chat.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "出租车",
                      "opts": [
                            "Siêu thị",
                            "Xe taxi",
                            "Điện thoại",
                            "Nhà hàng"
                      ],
                      "ans": 1,
                      "exp": "出租车 (chūzūchē) nghĩa là “xe taxi”."
                },
                {
                      "q": "Nghe câu nói (ẩn chữ) và chọn chữ Hán khớp với thông tin phương tiện và địa điểm:",
                      "speak": "我们坐出租车去西安饭店吃晚饭。",
                      "opts": [
                            "我们去超市买牛奶和包子。",
                            "我们坐出租车去西安饭店吃晚饭。",
                            "我们明天去西安饭店吃米饭。",
                            "我们去那边买一些东西。"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “我们坐出租车去西安饭店吃晚饭。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "明天你去哪儿？我去超市买牛奶和一些东西。你吃晚饭吗？我想去西安饭店吃包子，那边的包子非常好吃！",
                      "opts": [
                            "Người thứ hai đi siêu thị để ăn cơm tối",
                            "Người thứ hai đi siêu thị mua sữa, rồi muốn tới nhà hàng Tây An ăn bánh bao",
                            "Người thứ hai chê bánh bao nhà hàng Tây An không ngon",
                            "Người thứ hai muốn ngồi taxi đi mua máy tính mới"
                      ],
                      "ans": 1,
                      "exp": "Người thứ hai đi siêu thị mua sữa/đồ đạc và muốn tới 西安饭店 ăn 包子."
                },
                {
                      "q": "Từ “非常” dùng trước tính từ có nghĩa là gì?",
                      "opts": [
                            "Không",
                            "Rất / Vô cùng",
                            "Cũng",
                            "Một ít"
                      ],
                      "ans": 1,
                      "exp": "非常 (fēicháng) nghĩa là “rất, vô cùng, cực kỳ”."
                },
                {
                      "q": "Câu liên động nào sau đây ĐÚNG trật tự tiếng Trung?",
                      "opts": [
                            "我去买牛奶超市。",
                            "我去超市买牛奶。",
                            "我买牛奶去超市。",
                            "超市我去买牛奶。"
                      ],
                      "ans": 1,
                      "exp": "Hành động xảy ra trước (去超市) đặt trước hành động mục đích (买牛奶)."
                },
                {
                      "q": "Chọn đại từ nghi vấn đúng hỏi về phương thức đi lại: “你____去西安饭店？” — “我坐出租车去。”",
                      "opts": [
                            "什么",
                            "哪儿",
                            "怎么",
                            "多少"
                      ],
                      "ans": 2,
                      "exp": "Hỏi cách thức di chuyển dùng “怎么” (zěnme)."
                },
                {
                      "q": "Đọc đoạn hội thoại:\n“A：明天我休息，我想去超市买一些东西。\nB：你去买什么？\nA：我想买牛奶、包子和一些菜。你呢？\nB：我不想去超市，我想去西安饭店吃晚饭。”\nPhương án nào ĐÚNG với đoạn hội thoại?",
                      "opts": [
                            "Ngày mai B không muốn đi siêu thị mà muốn tới nhà hàng Tây An ăn tối",
                            "A muốn tới nhà hàng Tây An mua sữa",
                            "Ngày mai A vẫn phải đi làm, không được nghỉ",
                            "B muốn cùng A đi siêu thị mua bánh bao"
                      ],
                      "ans": 0,
                      "exp": "B nói rõ “我不想去超市，我想去西安饭店吃晚饭。”"
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 5): “你去超市买什么？”",
                      "opts": [
                            "好的，谢谢！",
                            "我不会。",
                            "面条儿。",
                            "5月6号。"
                      ],
                      "ans": 2,
                      "exp": "SBT Bài 5: “你去超市买什么？” (Bạn đi siêu thị mua gì?) → “面条儿。” (Mì sợi.)"
                },
                {
                      "q": "Đọc hiểu (SBT Bài 5): “我非常喜欢我的中文名字。” ★ 说话人喜欢什么？",
                      "opts": [
                            "新电脑",
                            "中国菜",
                            "中文名字"
                      ],
                      "ans": 2,
                      "exp": "SBT Bài 5: Người nói rất thích tên tiếng Trung của mình (中文名字)."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 6): “你吃什么？”",
                      "opts": [
                            "坐出租车。",
                            "真好看！",
                            "包子。",
                            "好的，谢谢！"
                      ],
                      "ans": 2,
                      "exp": "SBT Bài 6: “你吃什么？” → “包子。” (Bánh bao.)"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l4-street-meet.jpg",
                "title": "Quy tắc đọc số 1 là “yāo” trong số điện thoại & Văn hóa đi ăn tiệm",
                "dissectCards": [
                      {
                            "zh": "买",
                            "py": "mǎi",
                            "parts": "乛 + 头 (đầu)",
                            "meaning": "Mua đồ mang về (khác với 卖 - bán có chữ 十 phía trên)."
                      },
                      {
                            "zh": "吃",
                            "py": "chī",
                            "parts": "口 (miệng) + 乞",
                            "meaning": "Đưa thức ăn vào miệng → ăn."
                      },
                      {
                            "zh": "坐",
                            "py": "zuò",
                            "parts": "人 + 人 (hai người) + 土 (đất)",
                            "meaning": "Hai người ngồi trên gò đất trò chuyện → ngồi / đi xe."
                      }
                ],
                "stories": [
                      "Khi đọc số điện thoại, số phòng, số xe ở Trung Quốc, chữ số **1 (一)** được đọc là **yāo** thay vì **yī** để tránh nghe nhầm với số **7 (qī)** khi đường truyền ồn.",
                      "Trong tiếng Trung, câu có hai hành động liên tiếp (Câu liên động) luôn đặt **nơi đi / phương tiện** trước **mục đích**: **坐出租车去西安饭店吃晚饭**."
                ],
                "takeaways": [
                      "Số điện thoại đọc từng chữ số: số 1 đọc **yāo**.",
                      "Câu liên động: **去 + Nơi chốn + Làm gì** (我去超市买牛奶).",
                      "Hỏi cách thức di chuyển dùng **怎么 + Động từ** (怎么去？)."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 6 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Xin số điện thoại bạn mới",
                      "prompt": "Hỏi xin số điện thoại di động của bạn học!",
                      "sample": "请问，你的手机号是多少？"
                },
                {
                      "title": "Rủ nhau đi siêu thị",
                      "prompt": "Nói ngày mai bạn muốn đi siêu thị mua sữa và bánh bao.",
                      "sample": "明天我想去超市买牛奶和包子。"
                },
                {
                      "title": "Hỏi đường đi ăn tối",
                      "prompt": "Hỏi chúng ta đi nhà hàng Tây An bằng cách nào và khen đồ ăn ngon.",
                      "sample": "我们怎么去西安饭店？— 坐出租车去，那边的包子非常好吃！"
                }
          ],
          "tutorCues": [
                "Cho học sinh đọc thử số điện thoại thật của mình bằng tiếng Trung (đặc biệt luyện âm yāo).",
                "Chữa lỗi đảo ngược trật tự câu liên động (*我去买牛奶超市)."
          ]
    },

    7: {
          "coverImg": "assets/slides/l4-office-chat.jpg",
          "subtitle": "Cách nói giờ giấc, hẹn gặp bạn bè và lịch học tập – làm việc",
          "phoneticsTitle": "🎧 Ôn tập Bài 6",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 7",
                      "img": "assets/slides/l4-office-chat.jpg",
                      "greeting": {
                            "speaker": "白家月 (Bạch Gia Nguyệt)",
                            "zh": "现在几点？",
                            "py": "Xiànzài jǐ diǎn?",
                            "vn": "Bây giờ là mấy giờ rồi?"
                      },
                      "desc": "Cách nói giờ giấc, hẹn gặp bạn bè và lịch học tập – làm việc"
                }
          ],
          "vocabIcons": {
                "l7_xianzai": "💬",
                "l7_dian": "📌",
                "l7_zaoshang": "✨",
                "l7_shangwu": "🎯",
                "l7_fen": "🏮",
                "l7_ke": "📖",
                "l7_xiawu": "🗣️",
                "l7_jian": "💡",
                "l7_ba": "🌟",
                "l7_dianyingyuan": "🧩",
                "l7_kan": "🎴",
                "l7_dianying": "🔔",
                "l7_shi": "💬",
                "l7_shangke": "📌",
                "l7_ban": "✨",
                "l7_xiake": "🎯",
                "l7_zai": "🏮",
                "l7_li": "📖",
                "l7_wanshang": "🗣️",
                "l7_yiyuan": "💡",
                "l7_shangban": "🌟",
                "l7_dian_shop": "🧩",
                "l7_fenzhong": "🎴",
                "l7_hou": "🔔"
          },
          "grammarPoints": [
                {
                      "title": "1. Cách diễn đạt thời gian (2) (时间的表达)",
                      "formula": "[Buổi: 早上/上午/中午/下午/晚上] + [Số giờ]点 + [Số phút]分 / 半",
                      "explanation": "Giờ chẵn dùng “点”; có phút dùng “分”. Khi phút là “十分” không được lược bỏ “分”; khi phút dưới 10 cần đọc thêm “零” (22:05 = 二十二点零五). Danh từ chỉ buổi đặt trước giờ.",
                      "examples": [
                            {
                                  "zh": "二十一点十分 (21:10) / 二十二点零五 (22:05)",
                                  "py": "èrshíyī diǎn shí fēn / èrshí’èr diǎn líng wǔ",
                                  "vn": "21:10 / 22:05"
                            },
                            {
                                  "zh": "下午两点半 / 晚上九点十分",
                                  "py": "xiàwǔ liǎng diǎn bàn / wǎnshang jiǔ diǎn shí fēn",
                                  "vn": "2 giờ rưỡi chiều / 9 giờ 10 tối"
                            }
                      ]
                },
                {
                      "title": "2. Trợ từ ngữ khí “吧” (1) (语气助词“吧”)",
                      "formula": "Câu đề nghị + 吧。",
                      "explanation": "“吧” đọc thanh nhẹ (ba), đứng cuối câu để biểu thị đề nghị, gợi ý, bàn bạc hoặc yêu cầu nhẹ nhàng.",
                      "examples": [
                            {
                                  "zh": "我们下午三点见吧。",
                                  "py": "Wǒmen xiàwǔ sān diǎn jiàn ba.",
                                  "vn": "Chiều 3 giờ chúng ta gặp nhé."
                            },
                            {
                                  "zh": "我们去西安饭店吃晚饭吧。",
                                  "py": "Wǒmen qù Xī’ān Fàndiàn chī wǎnfàn ba.",
                                  "vn": "Chúng ta đến nhà hàng Tây An ăn tối đi."
                            }
                      ]
                },
                {
                      "title": "3. Vị trí của phó từ và từ ngữ chỉ thời gian làm trạng ngữ",
                      "formula": "Chủ ngữ + [Từ thời gian] + [Phó từ] + Động từ / Tính từ",
                      "explanation": "Trong tiếng Trung, phó từ (很, 不, 也, 还...) và từ ngữ chỉ thời gian làm trạng ngữ thường đứng TRƯỚC động từ hoặc tính từ (từ thời gian cũng có thể đứng đầu câu trước chủ ngữ).",
                      "examples": [
                            {
                                  "zh": "她上午十点半上课。",
                                  "py": "Tā shàngwǔ shí diǎn bàn shàngkè.",
                                  "vn": "Sáng 10 giờ rưỡi cô ấy lên lớp."
                            },
                            {
                                  "zh": "我不想去。",
                                  "py": "Wǒ bù xiǎng qù.",
                                  "vn": "Tôi không muốn đi."
                            }
                      ]
                },
                {
                      "title": "4. Trợ từ ngữ khí “呢” (2) (语气助词“呢”)",
                      "formula": "Câu trần thuật + 呢。",
                      "explanation": "Đặt ở cuối câu trần thuật để nhấn mạnh hoặc xác nhận một sự thực, tình huống đang tồn tại.",
                      "examples": [
                            {
                                  "zh": "我明天下午两点还上课呢。",
                                  "py": "Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne.",
                                  "vn": "2 giờ chiều mai mình vẫn còn lên lớp đấy."
                            },
                            {
                                  "zh": "李文晚上还有事呢。",
                                  "py": "Lǐ Wén wǎnshang hái yǒu shì ne.",
                                  "vn": "Tối nay Lý Văn vẫn còn việc đấy."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l4-office-chat.jpg",
                "assets/slides/l1-classroom.jpg",
                "assets/slides/l3-cover.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "电影院",
                      "opts": [
                            "Bệnh viện",
                            "Rạp chiếu phim",
                            "Siêu thị",
                            "Cửa hàng"
                      ],
                      "ans": 1,
                      "exp": "电影院 (diànyǐngyuàn) nghĩa là “rạp chiếu phim”."
                },
                {
                      "q": "Nghe câu nói (ẩn chữ) và chọn chữ Hán khớp hoàn toàn với âm vừa nghe:",
                      "speak": "我现在在医院上班呢。",
                      "opts": [
                            "我现在在医院上班呢。",
                            "我晚上六点半下班。",
                            "我现在在电影院看电影呢。",
                            "我早上八点半上课。"
                      ],
                      "ans": 0,
                      "exp": "Audio đọc “我现在在医院上班呢。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "你今天下午有事吗？下午两点半我有课，四点十分下课。那我们五点在电影院见吧！",
                      "opts": [
                            "Hai người hẹn gặp ở rạp chiếu phim lúc 4 giờ 10 phút",
                            "Người thứ hai tan học lúc 4 giờ 10 phút, rồi họ hẹn gặp ở rạp chiếu phim lúc 5 giờ",
                            "Người thứ hai 2 giờ rưỡi đi làm ở bệnh viện",
                            "Hai người hẹn gặp vào buổi sáng"
                      ],
                      "ans": 1,
                      "exp": "四点十分下课 (4:10 tan học) và 五点在电影院见吧 (5:00 gặp ở rạp phim)."
                },
                {
                      "q": "Giờ “八点半” tương ứng với mấy giờ?",
                      "opts": [
                            "8 giờ 15",
                            "8 giờ 30",
                            "8 giờ 45",
                            "8 giờ 05"
                      ],
                      "ans": 1,
                      "exp": "半 (bàn) là một nửa (30 phút) → 八点半 là 8 giờ 30."
                },
                {
                      "q": "Câu nào đặt ĐÚNG vị trí trạng ngữ thời gian và phó từ?",
                      "opts": [
                            "我今天晚上不去也看电影。",
                            "我今天晚上也不去看电影。",
                            "我也今天晚上不去看电影。",
                            "今天我晚上不去看电影也。"
                      ],
                      "ans": 1,
                      "exp": "Trật tự chuẩn: Chủ ngữ + Thời gian + Phó từ + Động từ: 我今天晚上也不去看电影。"
                },
                {
                      "q": "Điền từ đúng để chỉ khoảng thời gian: “现在八点二十，我十____后上班。”",
                      "opts": [
                            "点",
                            "半",
                            "分钟",
                            "分"
                      ],
                      "ans": 2,
                      "exp": "Khoảng thời gian “10 phút sau” dùng 十分钟后."
                },
                {
                      "q": "Đọc đoạn hội thoại:\n“A：现在几点？\nB：现在早上八点零五分，你八点半上课吗？\nA：对，我八点半上课，十一点下课。\nB：好，十一点十分见吧！”\nNhận định nào KHÔNG đúng?",
                      "opts": [
                            "Bây giờ là 8 giờ 05 phút sáng",
                            "A vào học lúc 8 giờ 30 phút",
                            "A tan học lúc 11 giờ 10 phút",
                            "Hai người hẹn gặp nhau sau khi A tan học 10 phút"
                      ],
                      "ans": 2,
                      "exp": "A tan học lúc 11 giờ (十一点下课), còn 11 giờ 10 phút là giờ hai người hẹn gặp."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 7): “我们在哪儿见？”",
                      "opts": [
                            "早上七点半。",
                            "对不起，我有课。",
                            "电影院。",
                            "好的，谢谢！"
                      ],
                      "ans": 2,
                      "exp": "SBT Bài 7: “我们在哪儿见？” → “电影院。” (Rạp chiếu phim.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 7): 我们（  ）12:00 下课。",
                      "opts": [
                            "医院 (yīyuàn)",
                            "中午 (zhōngwǔ)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 7: “我们中午 12:00 下课。” (Chúng tôi tan học lúc 12 giờ trưa.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 7): “你现在在哪儿？” — “我在（  ）呢。”",
                      "opts": [
                            "医院 (yīyuàn)",
                            "中午 (zhōngwǔ)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 7: “我在医院呢。” (Tôi đang ở bệnh viện.)"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l4-office-chat.jpg",
                "title": "Cách nói giờ chuẩn xác & Nghệ thuật hẹn gặp với trợ từ “吧”",
                "dissectCards": [
                      {
                            "zh": "早",
                            "py": "zǎo",
                            "parts": "日 (mặt trời) + 十 (ngọn cỏ/cây)",
                            "meaning": "Mặt trời vừa nhô lên khỏi ngọn cây → buổi sáng sớm."
                      },
                      {
                            "zh": "晚",
                            "py": "wǎn",
                            "parts": "日 (mặt trời) + 免",
                            "meaning": "Mặt trời lặn xuống → buổi tối, muộn."
                      },
                      {
                            "zh": "见",
                            "py": "jiàn",
                            "parts": "目 (mắt) + 儿 (chân người)",
                            "meaning": "Đôi mắt nhìn thấy nhau → gặp mặt."
                      }
                ],
                "stories": [
                      "Khi đồng hồ chỉ phút lẻ dưới 10 (như 8:05), người Trung Quốc bắt buộc đọc thêm chữ **零 (líng)**: **八点零五分**, tương tự cách đọc \"8 giờ lẻ 5\" ở miền Nam Việt Nam.",
                      "Thêm trợ từ **吧 (ba)** cuối câu giúp lời hẹn hoặc đề nghị trở nên nhẹ nhàng, thân thiện hơn hẳn: **我们七点见吧！** (7 giờ gặp nhau nhé!)."
                ],
                "takeaways": [
                      "Phân biệt **分 (phút trên đồng hồ)** và **分钟 (khoảng thời gian bao nhiêu phút)**.",
                      "Trạng ngữ thời gian đặt trước phó từ & động từ: **我晚上六点半下班**.",
                      "Giờ rưỡi dùng **点半** (tuyệt đối không nói *半点)."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 7 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Hỏi giờ hiện tại",
                      "prompt": "Hỏi bây giờ là mấy giờ và trả lời 8 giờ 05 phút sáng.",
                      "sample": "现在几点？— 现在早上八点零五分。"
                },
                {
                      "title": "Hẹn đi xem phim",
                      "prompt": "Hỏi tối nay bạn có việc gì không và rủ 7 giờ rưỡi đi rạp chiếu phim.",
                      "sample": "今天晚上你有事吗？没有事，我们七点半去电影院见吧！"
                },
                {
                      "title": "Kể lịch học & làm việc",
                      "prompt": "Nói em 8 giờ rưỡi lên lớp, 11 giờ tan học.",
                      "sample": "我早上八点半上课，十一点下课。"
                }
          ],
          "tutorCues": [
                "Phân biệt kỹ 两点 (2 giờ) — không dùng 二点.",
                "Luyện nói các mốc giờ lẻ (05, 15, 30, 45) thật phản xạ."
          ]
    },

    8: {
          "coverImg": "assets/slides/l1-office.jpg",
          "subtitle": "Phương vị từ chỉ vị trí, giới từ “在” và động từ năng nguyện “能”",
          "phoneticsTitle": "🎧 Ôn tập Bài 7",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 8",
                      "img": "assets/slides/l1-office.jpg",
                      "greeting": {
                            "speaker": "白家月 (Bạch Gia Nguyệt)",
                            "zh": "房间外有一只小猫。",
                            "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
                            "vn": "Bên ngoài phòng có một con mèo nhỏ."
                      },
                      "desc": "Phương vị từ chỉ vị trí, giới từ “在” và động từ năng nguyện “能”"
                }
          ],
          "vocabIcons": {
                "l8_fangjian": "💬",
                "l8_wai": "📌",
                "l8_zhi": "✨",
                "l8_xiao": "🎯",
                "l8_mao": "🏮",
                "l8_mei": "📖",
                "l8_kanjian": "🗣️",
                "l8_zhuozi": "💡",
                "l8_xia": "🌟",
                "l8_piaoliang": "🧩",
                "l8_xuexiao": "🎴",
                "l8_shudian": "🔔",
                "l8_qian": "💬",
                "l8_neng": "📌",
                "l8_dao": "✨",
                "l8_wufan": "🎯",
                "l8_fan": "🏮",
                "l8_bingren": "📖",
                "l8_yisheng": "🗣️",
                "l8_huyisheng": "💡"
          },
          "grammarPoints": [
                {
                      "title": "1. Phương vị từ (方位词)",
                      "formula": "Danh từ + 上 / 下 / 里 / 外 / 前 / 后 / 外边",
                      "explanation": "Phương vị từ đặt SAU danh từ để diễn đạt phương hướng, vị trí (ngược với tiếng Việt: 桌子上 = trên bàn).",
                      "examples": [
                            {
                                  "zh": "房间里有一只小猫。",
                                  "py": "Fángjiān li yǒu yì zhī xiǎo māo.",
                                  "vn": "Trong phòng có một con mèo nhỏ."
                            },
                            {
                                  "zh": "小雪的手机在桌子上呢。",
                                  "py": "Xiǎoxuě de shǒujī zài zhuōzi shang ne.",
                                  "vn": "Điện thoại của Tiểu Tuyết ở trên bàn kia."
                            }
                      ]
                },
                {
                      "title": "2. Giới từ “在” (介词“在”)",
                      "formula": "Chủ ngữ + 在 + Địa điểm + Động từ",
                      "explanation": "Cụm giới từ “在 + nơi chốn” đứng TRƯỚC động từ để biểu thị hành động diễn ra ở đâu (không đặt sau động từ như tiếng Việt).",
                      "examples": [
                            {
                                  "zh": "我在学校吃午饭。",
                                  "py": "Wǒ zài xuéxiào chī wǔfàn.",
                                  "vn": "Mình ăn trưa ở trường."
                            },
                            {
                                  "zh": "他爸爸在医院工作。",
                                  "py": "Tā bàba zài yīyuàn gōngzuò.",
                                  "vn": "Bố anh ấy làm việc ở bệnh viện."
                            },
                            {
                                  "zh": "你在哪儿买菜？",
                                  "py": "Nǐ zài nǎr mǎi cài?",
                                  "vn": "Bạn mua rau ở đâu?"
                            }
                      ]
                },
                {
                      "title": "3. Động từ năng nguyện “能” (能愿动词“能”)",
                      "formula": "Chủ ngữ + 能 / 不能 + Động từ",
                      "explanation": "“能” đứng trước động từ biểu thị năng lực, điều kiện khách quan hoặc khả năng thực hiện việc gì đó.",
                      "examples": [
                            {
                                  "zh": "下午两点你能到吗？",
                                  "py": "Xiàwǔ liǎng diǎn nǐ néng dào ma?",
                                  "vn": "2 giờ chiều bạn đến được không?"
                            },
                            {
                                  "zh": "我不能去学校吃午饭。",
                                  "py": "Wǒ bù néng qù xuéxiào chī wǔfàn.",
                                  "vn": "Tôi không thể đến trường ăn trưa."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l1-office.jpg",
                "assets/slides/l4-street-meet.jpg",
                "assets/slides/l4-office-chat.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "书店",
                      "opts": [
                            "Trường học",
                            "Hiệu sách",
                            "Bệnh viện",
                            "Căn phòng"
                      ],
                      "ans": 1,
                      "exp": "书店 (shūdiàn) nghĩa là “hiệu sách, nhà sách”."
                },
                {
                      "q": "Nghe câu miêu tả vị trí (ẩn chữ) và chọn phương án ĐÚNG:",
                      "speak": "小猫在桌子下，房间外没有猫。",
                      "opts": [
                            "Con mèo nhỏ đang ở dưới cái bàn",
                            "Con mèo nhỏ đang ở ngoài căn phòng",
                            "Con mèo đang ở trong hiệu sách",
                            "Người nói không nhìn thấy cái bàn"
                      ],
                      "ans": 0,
                      "exp": "Audio nói rõ “小猫在桌子下” (Con mèo nhỏ ở dưới bàn)."
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "胡医生今天下午两点能到医院吗？两点不能到，他两点半能到医院，现在他在学校前吃饭呢。",
                      "opts": [
                            "Bác sĩ Hồ 2 giờ chiều có thể tới bệnh viện",
                            "Bác sĩ Hồ 2 giờ chiều không tới được, 2 giờ rưỡi mới tới được bệnh viện",
                            "Bác sĩ Hồ hiện đang ở trong hiệu sách",
                            "Bác sĩ Hồ hôm nay không ăn cơm trưa"
                      ],
                      "ans": 1,
                      "exp": "Sửa câu audio thuần chữ Hán ở bản ghi bên dưới (tránh chữ 才 nếu chưa học)."
                },
                {
                      "q": "Lượng từ “只” dùng để đếm đối tượng nào?",
                      "opts": [
                            "Thành viên gia đình",
                            "Con vật nhỏ như mèo",
                            "Số tiền",
                            "Phút"
                      ],
                      "ans": 1,
                      "exp": "一只小猫 (một con mèo nhỏ)."
                },
                {
                      "q": "Câu nào đặt ĐÚNG vị trí cụm giới từ “在 + Địa điểm”?",
                      "opts": [
                            "我爸爸工作在医院。",
                            "我爸爸在医院工作。",
                            "在医院我爸爸工作。",
                            "我爸爸医院在工作。"
                      ],
                      "ans": 1,
                      "exp": "Nơi chốn thực hiện hành động (在医院) đặt trước động từ (工作)."
                },
                {
                      "q": "Chọn phương vị từ phù hợp: “我看见一只小猫在桌子____。” (dưới gầm bàn)",
                      "opts": [
                            "里",
                            "前",
                            "下",
                            "外"
                      ],
                      "ans": 2,
                      "exp": "“Dưới bàn” là 桌子下."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“胡医生在医院工作，他今天下午一点吃午饭，两点能到医院看病人。现在房间外有一只漂亮的小猫。”\nPhương án nào ĐÚNG với đoạn văn?",
                      "opts": [
                            "Bác sĩ Hồ ăn trưa lúc 2 giờ chiều",
                            "Bác sĩ Hồ 2 giờ chiều có thể tới bệnh viện khám cho bệnh nhân",
                            "Con mèo nhỏ đang ở dưới bàn trong phòng",
                            "Bác sĩ Hồ làm việc ở hiệu sách"
                      ],
                      "ans": 1,
                      "exp": "Đoạn văn viết: “两点能到医院看病人” (2 giờ tới bệnh viện khám bệnh nhân)."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 8): “你爸爸在哪儿工作？”",
                      "opts": [
                            "医院。",
                            "我老师。",
                            "饺子和面条儿。",
                            "好的，谢谢！"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 8: “你爸爸在哪儿工作？” → “医院。” (Bệnh viện.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 8): 我的房间里（  ）一只小猫。",
                      "opts": [
                            "能 (néng)",
                            "有 (yǒu)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 8: “我的房间里有一只小猫。” (Trong phòng tôi có một chú mèo con.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 8): “我们下午在书店见吧。” — “好的，我 7:00（  ）到。”",
                      "opts": [
                            "能 (néng)",
                            "有 (yǒu)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 8: “我 7:00 能到。” (Tôi có thể đến lúc 7 giờ.)"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l1-office.jpg",
                "title": "Vị trí đặt địa điểm trước hành động & Cách miêu tả không gian",
                "dissectCards": [
                      {
                            "zh": "猫",
                            "py": "māo",
                            "parts": "犭 (thú) + 苗 (miêu)",
                            "meaning": "Loài thú nhỏ kêu meo meo → con mèo."
                      },
                      {
                            "zh": "医",
                            "py": "yī",
                            "parts": "匚 + 矢 (mũi tên)",
                            "meaning": "Chữa vết thương do mũi tên → y học, bác sĩ."
                      },
                      {
                            "zh": "看",
                            "py": "kàn",
                            "parts": "手 (tay) + 目 (mắt)",
                            "meaning": "Đưa tay che trán nhìn xa → nhìn, xem, khám (bệnh)."
                      }
                ],
                "stories": [
                      "Trong tiếng Việt ta nói \"Làm việc ở bệnh viện\", nhưng tiếng Trung luôn đưa **bối cảnh nơi chốn lên trước hành động**: **在医院工作**.",
                      "Chữ **看 (kàn)** nhìn hình là bàn tay đặt lên trên đôi mắt — động tác che nắng nhìn ra xa, rất dễ nhớ khi dạy viết chữ Hán!"
                ],
                "takeaways": [
                      "Công thức vàng: **Chủ ngữ + 在 + Địa điểm + Động từ**.",
                      "Phương vị từ đặt SAU danh từ: **桌子下** (dưới bàn), **学校前** (trước trường).",
                      "Phủ định động từ 看见 (nhìn thấy) dùng **没看见**."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 8 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Tìm đồ thất lạc",
                      "prompt": "Hỏi con mèo nhỏ ở đâu và trả lời nó ở dưới bàn!",
                      "sample": "小猫在哪儿呢？— 小猫在桌子下。"
                },
                {
                      "title": "Giới thiệu nơi làm việc",
                      "prompt": "Nói bố của bác sĩ Hồ cũng làm việc ở bệnh viện.",
                      "sample": "胡医生的爸爸也在医院工作。"
                },
                {
                      "title": "Xác nhận giờ tới nơi",
                      "prompt": "Hỏi chiều nay 2 giờ bạn có thể tới trường không?",
                      "sample": "今天下午两点你能到学校吗？— 两点半我能到。"
                }
          ],
          "tutorCues": [
                "Nhấn mạnh lỗi sai phổ biến của người Việt: *工作在医院 → phải sửa thành 在医院工作.",
                "Luyện lượng từ 只 (zhī) cho con vật nhỏ (一只小猫)."
          ]
    },

    9: {
          "coverImg": "assets/slides/l3-classroom-photo.jpg",
          "subtitle": "Câu tồn hiện, trật tự Thời gian + Nơi chốn và số thứ tự “第”",
          "phoneticsTitle": "🎧 Ôn tập Bài 8",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 9",
                      "img": "assets/slides/l3-classroom-photo.jpg",
                      "greeting": {
                            "speaker": "李文 (Lý Văn)",
                            "zh": "学校前边有一家电影院。",
                            "py": "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.",
                            "vn": "Phía trước trường học có một rạp chiếu phim."
                      },
                      "desc": "Câu tồn hiện, trật tự Thời gian + Nơi chốn và số thứ tự “第”"
                }
          ],
          "vocabIcons": {
                "l9_qianbian": "💬",
                "l9_bian": "📌",
                "l9_nage": "✨",
                "l9_waibian": "🎯",
                "l9_yizi": "🏮",
                "l9_shang": "📖",
                "l9_ben": "🗣️",
                "l9_shu": "💡",
                "l9_na_that": "🌟",
                "l9_di": "🧩",
                "l9_xuexi": "🎴",
                "l9_baitian": "🔔",
                "l9_dushu": "💬",
                "l9_pengyou": "📌",
                "l9_chang": "✨",
                "l9_ge_song": "🎯",
                "l9_haoting": "🏮",
                "l9_dianshi": "📖",
                "l9_gou": "🗣️",
                "l9_wan": "💡"
          },
          "grammarPoints": [
                {
                      "title": "1. Câu tồn hiện (1) (存现句)",
                      "formula": "Từ chỉ nơi chốn + 有 / 是 + Người hoặc Vật",
                      "explanation": "Biểu thị ở một địa điểm nào đó tồn tại người hoặc vật. Khi phủ định với “没有”, trước tân ngữ không dùng cụm số lượng từ (桌子上没有小猫).",
                      "examples": [
                            {
                                  "zh": "学校前边有一家电影院。",
                                  "py": "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.",
                                  "vn": "Phía trước trường có một rạp chiếu phim."
                            },
                            {
                                  "zh": "电影院前边是一家超市。",
                                  "py": "Diànyǐngyuàn qiánbian shì yì jiā chāoshì.",
                                  "vn": "Phía trước rạp chiếu phim là một siêu thị."
                            },
                            {
                                  "zh": "桌子上没有小猫。",
                                  "py": "Zhuōzi shang méiyǒu xiǎo māo.",
                                  "vn": "Trên bàn không có mèo con."
                            }
                      ]
                },
                {
                      "title": "2. Trật tự từ chỉ thời gian và từ chỉ nơi chốn khi cùng làm trạng ngữ",
                      "formula": "Chủ ngữ + [Thời gian] + [在 + Nơi chốn] + Động từ",
                      "explanation": "Khi từ chỉ thời gian và từ chỉ nơi chốn cùng xuất hiện làm trạng ngữ, từ chỉ thời gian luôn đứng TRƯỚC từ chỉ nơi chốn.",
                      "examples": [
                            {
                                  "zh": "我们七点在电影院外边见。",
                                  "py": "Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn.",
                                  "vn": "7 giờ chúng ta gặp nhau ngoài rạp chiếu phim."
                            },
                            {
                                  "zh": "陈天中明天中午在学校吃午饭。",
                                  "py": "Chén Tiānzhōng míngtiān zhōngwǔ zài xuéxiào chī wǔfàn.",
                                  "vn": "Trưa mai Trần Thiên Trung ăn trưa ở trường."
                            }
                      ]
                },
                {
                      "title": "3. “第” biểu thị số thứ tự (表示序数的“第”)",
                      "formula": "第 + Số nguyên (+ Lượng từ + Danh từ)",
                      "explanation": "Đặt “第” trước số nguyên để tạo số thứ tự (第一, 第二, 第三; 第一本书). Lưu ý dùng “二” chứ không dùng “两” sau “第” (第二本).",
                      "examples": [
                            {
                                  "zh": "第一，第二，第三",
                                  "py": "dì-yī, dì-èr, dì-sān",
                                  "vn": "Thứ nhất, thứ hai, thứ ba"
                            },
                            {
                                  "zh": "第一个学生，第一本书",
                                  "py": "dì-yī gè xuésheng, dì-yī běn shū",
                                  "vn": "Học sinh thứ nhất, quyển sách thứ nhất"
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l3-classroom-photo.jpg",
                "assets/slides/l1-classroom.jpg",
                "assets/slides/l4-cover.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "椅子",
                      "opts": [
                            "Cái bàn",
                            "Cái ghế",
                            "Quyển sách",
                            "Ti vi"
                      ],
                      "ans": 1,
                      "exp": "椅子 (yǐzi) nghĩa là “cái ghế”."
                },
                {
                      "q": "Nghe câu nói (ẩn chữ) và chọn chữ Hán khớp hoàn toàn:",
                      "speak": "我明天上午在学校学习。",
                      "opts": [
                            "我明天上午在学校学习。",
                            "我明天下午在房间里读书。",
                            "我朋友今天晚上看电视。",
                            "椅子上有一本书和一只小狗。"
                      ],
                      "ans": 0,
                      "exp": "Audio đọc “我明天上午在学校学习。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "外边有谁呢？外边是我朋友，他在玩小狗呢。桌子上那本书是谁的？那是我的第三本中文书。",
                      "opts": [
                            "Bạn của người nói đang ở trong phòng đọc sách",
                            "Ngoài phòng là bạn của người nói đang chơi với chó nhỏ; quyển sách trên bàn là quyển sách tiếng Trung thứ ba của người nói",
                            "Quyển sách trên ghế là của bạn người nói",
                            "Người nói có hai con chó nhỏ"
                      ],
                      "ans": 1,
                      "exp": "Bạn ở ngoài chơi chó nhỏ (在玩小狗), quyển sách trên bàn là 第三本中文书."
                },
                {
                      "q": "Lượng từ “本” dùng cho vật gì?",
                      "opts": [
                            "Quần áo",
                            "Sách vở",
                            "Con mèo",
                            "Cái ghế"
                      ],
                      "ans": 1,
                      "exp": "一本书 (một quyển sách)."
                },
                {
                      "q": "Câu tồn hiện nào sau đây ĐÚNG cấu trúc tiếng Trung?",
                      "opts": [
                            "有一只小狗外边。",
                            "外边有一只小狗。",
                            "小狗外边有一只。",
                            "一只小狗在外边有。"
                      ],
                      "ans": 1,
                      "exp": "Câu tồn hiện đặt địa điểm lên đầu câu: 外边有一只小狗。"
                },
                {
                      "q": "Chọn từ đúng để nói “quyển sách thứ hai”: “桌子上的____是我朋友的。”",
                      "opts": [
                            "二本书",
                            "第二本书",
                            "两本书",
                            "二本"
                      ],
                      "ans": 1,
                      "exp": "Số thứ tự dùng 第: 第二本书 (quyển sách thứ hai)."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“今天白天我在学校前边的书店读书，我朋友在家里玩小狗、看电视。桌子上有一本新书，那是我第三本中文书。”\nNhận định nào ĐÚNG?",
                      "opts": [
                            "Người nói ở nhà xem ti vi cả ngày",
                            "Bạn của người nói đang đọc sách ở hiệu sách trước trường",
                            "Quyển sách mới trên bàn là quyển sách tiếng Trung thứ ba của người nói",
                            "Người nói đang chơi với mèo ở hiệu sách"
                      ],
                      "ans": 2,
                      "exp": "Đoạn văn viết rõ: “桌子上有一本新书，那是我第三本中文书。”"
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 9): “你今天下午在哪儿？”",
                      "opts": [
                            "在家里。",
                            "我女朋友。",
                            "一只小猫。",
                            "好的，谢谢！"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 9: “你今天下午在哪儿？” → “在家里。” (Ở nhà.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 9): 我上午在学校（  ），我们下午去看电影吧。",
                      "opts": [
                            "2:00",
                            "上课 (shàngkè)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 9: “我上午在学校上课…” (Buổi sáng tôi học ở trường…)"
                },
                {
                      "q": "Đọc hiểu (SBT Bài 9): “星期天中午妈妈在做饭，我和妹妹在房间里玩。” ★ 说话人和妹妹在哪儿？",
                      "opts": [
                            "外边",
                            "房间里",
                            "超市里"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 9: Tôi và em gái chơi trong phòng (房间里)."
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l3-classroom-photo.jpg",
                "title": "Trật tự câu kể chuyện: Ai · Lúc nào · Ở đâu · Làm gì",
                "dissectCards": [
                      {
                            "zh": "书",
                            "py": "shū",
                            "parts": "Dạng giản thể của 書",
                            "meaning": "Quyển sách, viết lách."
                      },
                      {
                            "zh": "唱",
                            "py": "chàng",
                            "parts": "口 (miệng) + 昌",
                            "meaning": "Dùng miệng cất tiếng vang xa → hát."
                      },
                      {
                            "zh": "狗",
                            "py": "gǒu",
                            "parts": "犭 (thú) + 句",
                            "meaning": "Loài thú nuôi giữ nhà → con chó."
                      }
                ],
                "stories": [
                      "Câu tồn hiện dùng để miêu tả \"ở chỗ nào đó có vật gì\", chỉ cần đưa địa điểm lên đầu câu: **椅子上有一只小猫** (Trên ghế có một con mèo nhỏ).",
                      "Số thứ tự chỉ cần thêm **第 (dì)** trước số đếm: **第一** (thứ nhất), **第二本书** (quyển sách thứ hai) — chú ý lúc này dù đi với lượng từ vẫn dùng **二** (第二本) chứ không dùng 两!"
                ],
                "takeaways": [
                      "Trật tự chuẩn: **Chủ ngữ + Thời gian + 在 Nơi chốn + Động từ**.",
                      "Số thứ tự dùng **第 + 二** (第二本书), không dùng *第两.",
                      "Câu tồn hiện: **Nơi chốn + 有 / 是 + Người/Vật**."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 9 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Miêu tả căn phòng",
                      "prompt": "Nói trên bàn có 2 quyển sách, trên ghế có 1 con mèo nhỏ.",
                      "sample": "桌子上有两本书，椅子上有一只小猫。"
                },
                {
                      "title": "Hỏi lịch học ngày mai",
                      "prompt": "Nói sáng mai bạn học tập ở trường, tối ở nhà xem ti vi.",
                      "sample": "我明天上午在学校学习，晚上在家看电视。"
                },
                {
                      "title": "Khen bạn hát hay",
                      "prompt": "Khen bài hát bạn ấy hát nghe rất hay!",
                      "sample": "她唱的歌真好听！"
                }
          ],
          "tutorCues": [
                "Phân biệt cặp từ dễ nhầm: **二 (trong 第二)** vs **两 (trong 两本书)**.",
                "Cho học sinh đặt 1 câu đủ cả 4 thành phần: Ai + Lúc nào + Ở đâu + Làm gì."
          ]
    },

    10: {
          "coverImg": "assets/slides/l4-street-meet.jpg",
          "subtitle": "Mua sắm trái cây – quần áo, hỏi giá cả và đơn vị tiền tệ",
          "phoneticsTitle": "🎧 Ôn tập Bài 9",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 10",
                      "img": "assets/slides/l4-street-meet.jpg",
                      "greeting": {
                            "speaker": "王一雪 (Vương Nhất Tuyết)",
                            "zh": "请问，有杯子吗？",
                            "py": "Qǐngwèn, yǒu bēizi ma?",
                            "vn": "Xin hỏi, ở đây có bán cốc không?"
                      },
                      "desc": "Mua sắm trái cây – quần áo, hỏi giá cả và đơn vị tiền tệ"
                }
          ],
          "vocabIcons": {
                "l10_beizi": "💬",
                "l10_shouhuoyuan": "📌",
                "l10_zhebian": "✨",
                "l10_qian": "🎯",
                "l10_zhexie": "🏮",
                "l10_kuai": "📖",
                "l10_naxie": "🗣️",
                "l10_zher": "💡",
                "l10_shuiguo": "🌟",
                "l10_shao": "🧩",
                "l10_jin": "🎴",
                "l10_pingguo": "🔔",
                "l10_pianyi": "💬",
                "l10_shangdian": "📌",
                "l10_yifu": "✨",
                "l10_jian_cl": "🎯",
                "l10_yuan": "🏮",
                "l10_zenmeyang": "📖",
                "l10_gui": "🗣️",
                "l10_chuan": "💡",
                "l10_nu": "🌟",
                "l10_nan": "🧩",
                "l10_nar_there": "🎴"
          },
          "grammarPoints": [
                {
                      "title": "1. Cách diễn đạt số tiền (钱数的表达)",
                      "formula": "Văn viết: 元 → 角 → 分  |  Văn nói: 块 → 毛 → 分",
                      "explanation": "Đơn vị tiền tệ Trung Quốc là Nhân dân tệ (RMB). Đọc theo thứ tự từ lớn đến nhỏ: 元/块 (đồng) → 角/毛 (hào) → 分 (xu). Ví dụ: 3.2元 = 三块二; 6.02元 = 六块零两分.",
                      "examples": [
                            {
                                  "zh": "3.2元 → 三块二",
                                  "py": "sān kuài èr",
                                  "vn": "3 đồng 2 hào"
                            },
                            {
                                  "zh": "6.02元 → 六块零两分",
                                  "py": "liù kuài líng liǎng fēn",
                                  "vn": "6 đồng 2 xu"
                            },
                            {
                                  "zh": "202.2元 → 二百零二块两毛",
                                  "py": "èrbǎi líng èr kuài liǎng máo",
                                  "vn": "202 đồng 2 hào"
                            }
                      ]
                },
                {
                      "title": "2. Câu vị ngữ tính từ (形容词谓语句)",
                      "formula": "Chủ ngữ + [Phó từ mức độ: 很/真/非常 hoặc 不] + Tính từ",
                      "explanation": "Tính từ có thể trực tiếp làm vị ngữ mà KHÔNG dùng “是”. Trước tính từ thường có phó từ mức độ (很, 真, 非常) hoặc phó từ phủ định (不).",
                      "examples": [
                            {
                                  "zh": "这儿的水果真不少！",
                                  "py": "Zhèr de shuǐguǒ zhēn bù shǎo!",
                                  "vn": "Hoa quả ở đây nhiều thật!"
                            },
                            {
                                  "zh": "我的房间不大。",
                                  "py": "Wǒ de fángjiān bú dà.",
                                  "vn": "Phòng của tôi không lớn."
                            },
                            {
                                  "zh": "那个苹果好吃。",
                                  "py": "Nàge píngguǒ hǎochī.",
                                  "vn": "Quả táo kia ngon."
                            }
                      ]
                },
                {
                      "title": "3. Đại từ nghi vấn “怎么样” (疑问代词“怎么样”)",
                      "formula": "Chủ ngữ + 怎么样？",
                      "explanation": "Dùng để hỏi ý kiến, nhận xét hoặc hỏi thăm tình hình của người/sự vật.",
                      "examples": [
                            {
                                  "zh": "这个杯子怎么样？— 我很喜欢，也不贵。",
                                  "py": "Zhège bēizi zěnmeyàng? — Wǒ hěn xǐhuan, yě bú guì.",
                                  "vn": "Cái cốc này thế nào? — Tôi rất thích, cũng không đắt."
                            },
                            {
                                  "zh": "这本书怎么样？— 很好看。",
                                  "py": "Zhè běn shū zěnmeyàng? — Hěn hǎokàn.",
                                  "vn": "Quyển sách này thế nào? — Rất hay/đẹp."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l4-street-meet.jpg",
                "assets/slides/l1-office.jpg",
                "assets/slides/l3-cover.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "售货员",
                      "opts": [
                            "Bệnh nhân",
                            "Nhân viên bán hàng",
                            "Bác sĩ",
                            "Bạn học"
                      ],
                      "ans": 1,
                      "exp": "售货员 (shòuhuòyuán) nghĩa là “nhân viên bán hàng”."
                },
                {
                      "q": "Nghe câu nói về giá cả (ẩn chữ) và chọn chữ Hán khớp với giá và nhận xét:",
                      "speak": "这件衣服六十五块钱，太贵！",
                      "opts": [
                            "这件衣服六十五块钱，太贵！",
                            "这个杯子二十五块钱，很便宜！",
                            "这儿的苹果六块一斤，真便宜！",
                            "那些水果十五块钱，太少！"
                      ],
                      "ans": 0,
                      "exp": "Sửa câu audio bỏ chữ 了 ở bên dưới để thuần Bài 1–10."
                },
                {
                      "q": "Nghe đoạn hội thoại mua trái cây (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "这儿的苹果多少钱一斤？五块一斤。那边的呢？那边的八块，这边便宜，我想买三斤。",
                      "opts": [
                            "Táo ở bên kia rẻ hơn táo ở đây",
                            "Táo ở đây 5 đồng 1 cân, rẻ hơn bên kia (8 đồng), người mua muốn mua 3 cân",
                            "Người mua muốn mua 5 cân táo ở bên kia",
                            "Táo ở đây 8 đồng 1 cân"
                      ],
                      "ans": 1,
                      "exp": "这儿的苹果五块一斤, bên kia 8 đồng nên người mua chọn mua 3 cân bên này."
                },
                {
                      "q": "Lượng từ nào dùng cho quần áo (衣服)?",
                      "opts": [
                            "本",
                            "只",
                            "件",
                            "斤"
                      ],
                      "ans": 2,
                      "exp": "一件衣服 (một chiếc áo / bộ quần áo)."
                },
                {
                      "q": "Câu nào sau đây ĐÚNG ngữ pháp câu vị ngữ tính từ?",
                      "opts": [
                            "这件衣服是很贵。",
                            "这件衣服非常贵。",
                            "这件衣服贵非常。",
                            "这件衣服是便宜。"
                      ],
                      "ans": 1,
                      "exp": "Câu vị ngữ tính từ: 主语 + 非常/很/真 + 形容词 (không chèn 是)."
                },
                {
                      "q": "Điền từ đúng để hỏi nhận xét: “这件衣服____？” — “很好看！”",
                      "opts": [
                            "多少钱",
                            "怎么样",
                            "多少斤",
                            "哪儿"
                      ],
                      "ans": 1,
                      "exp": "Hỏi ý kiến đánh giá dùng 怎么样."
                },
                {
                      "q": "Đọc đoạn hội thoại tại cửa hàng:\n“女：售货员，这些苹果多少钱一斤？\n售货员：六块钱一斤。\n女：那边的呢？\n售货员：那些八块。这儿的苹果真便宜，也很好吃！”\nNhận định nào ĐÚNG?",
                      "opts": [
                            "Táo ở bên kia rẻ hơn táo ở đây",
                            "Khách hàng là nam, hỏi mua cốc",
                            "Những quả táo ở đây giá 6 đồng một cân, rẻ hơn táo ở bên kia",
                            "Táo ở bên kia giá 6 đồng một cân"
                      ],
                      "ans": 2,
                      "exp": "Khách nữ (女) hỏi 这些苹果 là 6 đồng/cân, rẻ hơn loại 8 đồng ở bên kia."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 10): “杯子多少钱一个？”",
                      "opts": [
                            "十块钱。",
                            "对不起，没有。",
                            "在那边。",
                            "好的，谢谢！"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 10: “杯子多少钱一个？” → “十块钱。” (10 tệ.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 10): 那些苹果两（  ）钱一斤，很便宜。",
                      "opts": [
                            "穿 (chuān)",
                            "块 (kuài)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 10: “两块钱一斤” (hai tệ một cân)."
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 10): 这件衣服很好看，10岁的男孩子能（  ）。",
                      "opts": [
                            "穿 (chuān)",
                            "块 (kuài)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 10: “能穿” (có thể mặc)."
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l4-street-meet.jpg",
                "title": "Đơn vị cân (斤 = 0.5kg) & Cách mặc cả nhẹ nhàng ở Trung Quốc",
                "dissectCards": [
                      {
                            "zh": "钱",
                            "py": "qián",
                            "parts": "钅 (kim loại) + 戋",
                            "meaning": "Tiền xu ngày xưa đúc bằng kim loại."
                      },
                      {
                            "zh": "衣",
                            "py": "yī",
                            "parts": "Tượng hình cổ áo & vạt áo",
                            "meaning": "Quần áo, trang phục."
                      },
                      {
                            "zh": "男",
                            "py": "nán",
                            "parts": "田 (ruộng) + 力 (sức lực)",
                            "meaning": "Người đàn ông dùng sức cày ruộng."
                      }
                ],
                "stories": [
                      "Khi đi chợ hoa quả ở Trung Quốc, 1 **斤 (cân Trung Quốc)** chỉ bằng **500 gram (nửa ký Việt Nam)**! Nên thấy biển đề \"5块一斤\" tức là 5 đồng cho nửa ký.",
                      "Tính từ trong tiếng Trung (贵 đắt, 便宜 rẻ, 好看 đẹp) có thể trực tiếp làm vị ngữ đi sau **很 / 真 / 非常**, không bao giờ chèn **是** ở giữa."
                ],
                "takeaways": [
                      "1 斤 = 0.5 kg; tiền văn nói dùng **块 (kuài)**, văn viết dùng **元 (yuán)**.",
                      "Hỏi nhận xét đánh giá dùng **怎么样？**; hỏi giá dùng **多少钱？**.",
                      "Lượng từ quần áo là **件 (一件衣服)**."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 10 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Mua táo ở chợ",
                      "prompt": "Hỏi nhân viên bán hàng xem táo ở đây bao nhiêu tiền một cân!",
                      "sample": "售货员，这儿的苹果多少钱一斤？— 五块钱一斤。"
                },
                {
                      "title": "Thử áo ở cửa hàng",
                      "prompt": "Hỏi chiếc áo này thế nào và nhận xét rất đẹp, không đắt!",
                      "sample": "这件衣服怎么样？— 很好看，也不贵！"
                },
                {
                      "title": "So sánh giá hai bên",
                      "prompt": "Khen táo bên này rẻ thật đấy!",
                      "sample": "这儿的苹果真便宜！"
                }
          ],
          "tutorCues": [
                "Nhắc học sinh nhớ kỹ **1 斤 = 0.5 kg** để tránh hiểu nhầm khi đi du lịch/mua hàng.",
                "Sửa lỗi *这件衣服是很贵 → phải là 这件衣服很贵."
          ]
    },

    11: {
          "coverImg": "assets/slides/l3-videocall.jpg",
          "subtitle": "Câu hỏi chính phản (V不V), hành động đang diễn ra (正在…呢) và “要”",
          "phoneticsTitle": "🎧 Ôn tập Bài 10",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 11",
                      "img": "assets/slides/l3-videocall.jpg",
                      "greeting": {
                            "speaker": "王一飞 (Vương Nhất Phi)",
                            "zh": "喂，李文，你什么时候能到饭店？",
                            "py": "Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?",
                            "vn": "A lô, Lý Văn à, khi nào em có thể đến nhà hàng?"
                      },
                      "desc": "Câu hỏi chính phản (V不V), hành động đang diễn ra (正在…呢) và “要”"
                }
          ],
          "vocabIcons": {
                "l11_shihou": "💬",
                "l11_fandian": "📌",
                "l11_zhidao": "✨",
                "l11_zhengzai": "🎯",
                "l11_zhao": "🏮",
                "l11_kaiche": "📖",
                "l11_che": "🗣️",
                "l11_du": "💡",
                "l11_daxue": "🌟",
                "l11_daxuesheng": "🧩",
                "l11_xue": "🎴",
                "l11_yi": "🔔",
                "l11_didi": "💬",
                "l11_qichuang": "📌",
                "l11_shuijiao": "✨",
                "l11_shui": "🎯",
                "l11_nali_there": "🏮",
                "l11_nali_where": "📖",
                "l11_zuotian": "🗣️",
                "l11_wen": "💡",
                "l11_shuo": "🌟",
                "l11_yao": "🧩",
                "l11_xiaopengyou": "🎴"
          },
          "grammarPoints": [
                {
                      "title": "1. Câu hỏi chính phản (正反问)",
                      "formula": "X + 不/没 + X？ (X là động từ hoặc tính từ)",
                      "explanation": "Lặp lại động từ/tính từ ở dạng khẳng định + phủ định để hỏi (KHÔNG thêm “吗” ở cuối câu!). Động từ dùng “不” hoặc “没”; tính từ dùng “不”.",
                      "examples": [
                            {
                                  "zh": "它是不是在超市后边？",
                                  "py": "Tā shì bu shì zài chāoshì hòubian?",
                                  "vn": "Nó có phải ở sau siêu thị không?"
                            },
                            {
                                  "zh": "你去没去学校？",
                                  "py": "Nǐ qù méi qù xuéxiào?",
                                  "vn": "Bạn đã đến trường chưa?"
                            },
                            {
                                  "zh": "这件衣服贵不贵？",
                                  "py": "Zhè jiàn yīfu guì bu guì?",
                                  "vn": "Chiếc áo này có đắt không?"
                            }
                      ]
                },
                {
                      "title": "2. Phó từ chỉ thời gian “在/正在” (diễn tả hành động đang diễn ra)",
                      "formula": "(1) 在/正在 + V   (2) 在/正在 + V + 呢   (3) V + 呢  |  Phủ định: 没(有) + V",
                      "explanation": "Biểu thị hành động đang tiến hành hoặc tình huống đang tiếp diễn. Phủ định dùng “没(有)” (không dùng “不正在”).",
                      "examples": [
                            {
                                  "zh": "学生们在/正在上课呢。",
                                  "py": "Xuéshengmen zài/zhèngzài shàngkè ne.",
                                  "vn": "Các bạn học sinh đang lên lớp đấy."
                            },
                            {
                                  "zh": "我在看电视呢。 / 我没买菜，买水果呢。",
                                  "py": "Wǒ zài kàn diànshì ne. / Wǒ méi mǎi cài, mǎi shuǐguǒ ne.",
                                  "vn": "Tôi đang xem ti vi. / Tôi không mua rau, đang mua hoa quả."
                            }
                      ]
                },
                {
                      "title": "3. Động từ năng nguyện “要” (能愿动词“要”)",
                      "formula": "Chủ ngữ + 要 + Động từ",
                      "explanation": "Đặt trước động từ biểu thị mong muốn hoặc dự định sẽ làm việc gì đó.",
                      "examples": [
                            {
                                  "zh": "他今天要和小朋友玩。",
                                  "py": "Tā jīntiān yào hé xiǎopéngyǒu wán.",
                                  "vn": "Hôm nay em ấy muốn chơi với các bạn nhỏ."
                            },
                            {
                                  "zh": "妈妈要去超市。",
                                  "py": "Māma yào qù chāoshì.",
                                  "vn": "Mẹ định đi siêu thị."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l3-videocall.jpg",
                "assets/slides/l1-classroom.jpg",
                "assets/slides/l4-office-chat.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "起床",
                      "opts": [
                            "Đi ngủ",
                            "Thức dậy",
                            "Lái xe",
                            "Tìm kiếm"
                      ],
                      "ans": 1,
                      "exp": "起床 (qǐchuáng) nghĩa là “thức dậy, ngủ dậy”."
                },
                {
                      "q": "Nghe câu nói (ẩn chữ) và chọn chữ Hán khớp hoàn toàn:",
                      "speak": "弟弟没在看电视，正在睡觉呢。",
                      "opts": [
                            "弟弟正在看电视呢。",
                            "弟弟没在看电视，正在睡觉呢。",
                            "弟弟昨天起床很早... à không, 弟弟昨天在家睡觉。",
                            "弟弟正在读大学呢。"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “弟弟没在看电视，正在睡觉呢。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "昨天上午你在找谁？我在找我弟弟。他去不去饭店？他不去，他正在大学学医呢。",
                      "opts": [
                            "Em trai người nói đi nhà hàng cùng bạn",
                            "Sáng hôm qua người nói tìm em trai; em trai không đi nhà hàng mà đang học ngành y ở đại học",
                            "Người nói đang lái xe tới bệnh viện",
                            "Em trai người nói đã đi ngủ ở nhà"
                      ],
                      "ans": 1,
                      "exp": "Em trai trả lời là không đi (他不去) và đang học y ở đại học (正在大学学医呢)."
                },
                {
                      "q": "Từ “知道” có nghĩa là gì?",
                      "opts": [
                            "Hỏi",
                            "Biết",
                            "Nói",
                            "Tìm"
                      ],
                      "ans": 1,
                      "exp": "知道 (zhīdào) nghĩa là “biết”."
                },
                {
                      "q": "Câu nào sau đây SAI ngữ pháp về câu hỏi chính phản?",
                      "opts": [
                            "你明天去不去学校？",
                            "这件衣服贵不贵？",
                            "你昨天去没去超市吗？",
                            "他是不是医生？"
                      ],
                      "ans": 2,
                      "exp": "Đã dùng “去没去” thì không được thêm “吗” ở cuối câu."
                },
                {
                      "q": "Điền từ phủ định đúng cho hành động đang diễn ra: “他____睡觉呢，正在开车。”",
                      "opts": [
                            "不是",
                            "没在",
                            "不要",
                            "不想"
                      ],
                      "ans": 1,
                      "exp": "Phủ định hành động đang diễn ra dùng 没在: “他没在睡觉呢”."
                },
                {
                      "q": "Đọc đoạn hội thoại:\n“A：请问，胡医生在医院吗？\nB：我不知道，你问那里的医生吧！\nA：好的，谢谢！我弟弟在找胡医生。”\nPhương án nào ĐÚNG?",
                      "opts": [
                            "B biết bác sĩ Hồ đang ở đâu",
                            "B khuyên A hỏi bác sĩ ở chỗ đó vì B không biết",
                            "Em trai của B đang tìm bác sĩ Hồ",
                            "Bác sĩ Hồ đang lái xe đi đại học"
                      ],
                      "ans": 1,
                      "exp": "B nói “我不知道，你问那里的医生吧！” (Tôi không biết, bạn hỏi bác sĩ ở chỗ đó đi!)."
                },
                {
                      "q": "Đọc hiểu (SBT Bài 8): “昨天爸爸在医院工作，哥哥在家里休息，没去书店。” ★ 说话人的哥哥昨天：",
                      "opts": [
                            "在家里",
                            "在书店",
                            "在医院工作"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 8: Anh trai nghỉ ngơi ở nhà (在家里)."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 11): “你们学习忙不忙？”",
                      "opts": [
                            "不，我坐出租车。",
                            "非常忙。",
                            "没有，我在开车呢。",
                            "好的，谢谢！"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 11: “你们学习忙不忙？” → “非常忙。” (Rất bận.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 11): 弟弟没起床，还在（  ）呢。",
                      "opts": [
                            "找 (zhǎo)",
                            "睡觉 (shuìjiào)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 11: “还在睡觉呢” (vẫn đang ngủ)."
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l3-videocall.jpg",
                "title": "Hai cách đặt câu hỏi nhanh & Diễn tả hành động đang diễn ra",
                "dissectCards": [
                      {
                            "zh": "睡",
                            "py": "shuì",
                            "parts": "目 (mắt) + 垂 (rũ xuống)",
                            "meaning": "Đôi mắt rũ xuống buồn ngủ → ngủ."
                      },
                      {
                            "zh": "问",
                            "py": "wèn",
                            "parts": "门 (cửa) + 口 (miệng)",
                            "meaning": "Đứng trước cửa mở miệng hỏi thăm → hỏi."
                      },
                      {
                            "zh": "找",
                            "py": "zhǎo",
                            "parts": "扌 (tay) + 戈",
                            "meaning": "Dùng tay tìm kiếm đồ vật → tìm."
                      }
                ],
                "stories": [
                      "Người Trung Quốc rất thích dùng **Câu hỏi chính phản** (去不去？, 忙不忙？) trong khẩu ngữ hàng ngày thay cho 吗, vì nghe trực tiếp và dứt khoát hơn.",
                      "Để diễn tả hành động đang diễn ra ngay lúc nói, có thể kết hợp **在 / 正在 + Động từ + 呢**: **弟弟正在睡觉呢！**"
                ],
                "takeaways": [
                      "Đã dùng câu hỏi chính phản (**去不去**) thì **KHÔNG** dùng thêm **吗**.",
                      "Phủ định hành động đang diễn ra dùng **没(在) + Động từ** (không dùng 不正在).",
                      "Hỏi quá khứ đã làm chưa có thể dùng **V没V** (昨天你去没去？)."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 11 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Hỏi thăm em trai đang làm gì",
                      "prompt": "Hỏi xem em trai đang ngủ hay đang xem ti vi!",
                      "sample": "弟弟在做什么呢？— 他没在看电视，正在睡觉呢。"
                },
                {
                      "title": "Dùng câu hỏi chính phản",
                      "prompt": "Hỏi bạn ngày mai có đi cửa hàng không (không dùng 吗)!",
                      "sample": "你明天去不去商店？— 我不去。"
                },
                {
                      "title": "Hỏi ngành học đại học",
                      "prompt": "Nói em trai tôi là sinh viên đại học, nó học ngành y.",
                      "sample": "我弟弟是大学生，他在大学学医。"
                }
          ],
          "tutorCues": [
                "Cấm tuyệt đối lỗi ghép: *你去不去吗？",
                "Luyện phân biệt “正在学” (đang học) với “没在看” (không đang xem)."
          ]
    },

    12: {
          "coverImg": "assets/slides/l3-cover.jpg",
          "subtitle": "Thời tiết mưa tuyết, cảm giác nóng lạnh, khám bệnh và trợ từ “了”",
          "phoneticsTitle": "🎧 Ôn tập Bài 11",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 12",
                      "img": "assets/slides/l3-cover.jpg",
                      "greeting": {
                            "speaker": "王一雪 (Vương Nhất Tuyết)",
                            "zh": "今天天气怎么样？",
                            "py": "Jīntiān tiānqì zěnmeyàng?",
                            "vn": "Hôm nay thời tiết thế nào?"
                      },
                      "desc": "Thời tiết mưa tuyết, cảm giác nóng lạnh, khám bệnh và trợ từ “了”"
                }
          ],
          "vocabIcons": {
                "l12_tianqi": "💬",
                "l12_zheli": "📌",
                "l12_tian": "✨",
                "l12_xiayu": "🎯",
                "l12_le": "🏮",
                "l12_yu": "📖",
                "l12_youdianr": "🗣️",
                "l12_juede": "💡",
                "l12_leng": "🌟",
                "l12_xue_snow": "🧩",
                "l12_lai": "🎴",
                "l12_gongsi": "🔔",
                "l12_shengbing": "💬",
                "l12_kanbing": "📌",
                "l12_bing": "✨",
                "l12_yidianr": "🎯",
                "l12_yao": "🏮",
                "l12_hui_return": "📖",
                "l12_zai_then": "🗣️",
                "l12_he": "💡",
                "l12_re": "🌟",
                "l12_shui": "🧩"
          },
          "grammarPoints": [
                {
                      "title": "1. Câu phi chủ vị (非主谓句)",
                      "formula": "Từ / Cụm từ đứng độc lập thành câu",
                      "explanation": "Câu được cấu tạo bởi từ hoặc cụm từ, không phân biệt rõ chủ ngữ và vị ngữ, rất thường dùng trong văn nói (thời tiết, cảm thán, chào hỏi).",
                      "examples": [
                            {
                                  "zh": "下雨了。 / 下雪了。 / 上课了。",
                                  "py": "Xià yǔ le. / Xià xuě le. / Shàngkè le.",
                                  "vn": "Mưa rồi. / Tuyết rơi rồi. / Vào học rồi."
                            },
                            {
                                  "zh": "真漂亮！ / 对不起！ / 没关系！",
                                  "py": "Zhēn piàoliang! / Duìbuqǐ! / Méi guānxi!",
                                  "vn": "Đẹp thật! / Xin lỗi! / Không sao đâu!"
                            }
                      ]
                },
                {
                      "title": "2. Trợ từ ngữ khí “了” (1) (语气助词“了”)",
                      "formula": "Câu + 了。  |  Phủ định: 没 + Động từ (bỏ “了”)",
                      "explanation": "Đặt ở cuối câu để biểu thị sự thay đổi hoặc xuất hiện tình huống mới. Khi phủ định dùng “没” và LƯỢC BỎ “了”.",
                      "examples": [
                            {
                                  "zh": "十二点了，吃午饭吧。",
                                  "py": "Shí’èr diǎn le, chī wǔfàn ba.",
                                  "vn": "12 giờ rồi, ăn trưa thôi."
                            },
                            {
                                  "zh": "A：弟弟起床了吗？ B：没起床呢。",
                                  "py": "A: Dìdi qǐchuáng le ma? B: Méi qǐchuáng ne.",
                                  "vn": "A: Em trai dậy chưa? B: Chưa dậy đâu."
                            }
                      ]
                },
                {
                      "title": "3. Cấu trúc cảm thán “太……了！” (“太……了！”格式)",
                      "formula": "太 + Tính từ / Động từ tâm lý + 了！",
                      "explanation": "Biểu thị cảm thán về mức độ rất cao hoặc sâu sắc.",
                      "examples": [
                            {
                                  "zh": "太冷了！",
                                  "py": "Tài lěng le!",
                                  "vn": "Lạnh quá đi!"
                            },
                            {
                                  "zh": "这个杯子太小了。",
                                  "py": "Zhège bēizi tài xiǎo le.",
                                  "vn": "Cái cốc này nhỏ quá."
                            },
                            {
                                  "zh": "我们今天太高兴了！",
                                  "py": "Wǒmen jīntiān tài gāoxìng le!",
                                  "vn": "Hôm nay chúng tôi vui quá!"
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l3-cover.jpg",
                "assets/slides/l4-office-chat.jpg",
                "assets/slides/l1-office.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "看病",
                      "opts": [
                            "Uống thuốc",
                            "Khám bệnh",
                            "Nghỉ ngơi",
                            "Về nhà"
                      ],
                      "ans": 1,
                      "exp": "看病 (kànbìng) nghĩa là “khám bệnh, đi khám”."
                },
                {
                      "q": "Nghe câu nói về thời tiết (ẩn chữ) và chọn chữ Hán khớp hoàn toàn:",
                      "speak": "这里今天下雪了，我觉得有点儿冷。",
                      "opts": [
                            "这里今天下雨了，有点儿冷。",
                            "这里今天下雪了，我觉得有点儿冷。",
                            "昨天下雨了，太冷了！",
                            "今天天气太热了，我要喝水。"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “这里今天下雪了，我觉得有点儿冷。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "你生病了吗？今天没来公司。对，我有点儿冷，我要去医院看病，喝一点儿热水再吃药。",
                      "opts": [
                            "Người thứ hai hôm nay vẫn tới công ty làm việc",
                            "Người thứ hai bị ốm, không tới công ty, định đi bệnh viện khám rồi uống nước nóng và uống thuốc",
                            "Người thứ hai đã đi khám bệnh từ hôm qua",
                            "Người thứ hai thấy thời tiết hôm nay quá nóng"
                      ],
                      "ans": 1,
                      "exp": "Người thứ hai nói: bị ốm không tới công ty, đi khám và uống nước nóng rồi uống thuốc."
                },
                {
                      "q": "Khi nói “uống thuốc” trong tiếng Trung, ta dùng động từ nào?",
                      "opts": [
                            "喝药",
                            "吃药",
                            "买药",
                            "看药"
                      ],
                      "ans": 1,
                      "exp": "Tiếng Trung nói “uống thuốc” là 吃药 (chī yào), không dùng 喝药."
                },
                {
                      "q": "Câu nào sau đây phân biệt ĐÚNG “有点儿” và “一点儿”?",
                      "opts": [
                            "今天有点儿冷，我想喝有点儿热水。",
                            "今天一点儿冷，我想喝一点儿热水。",
                            "今天有点儿冷，我想喝一点儿热水。",
                            "今天冷有点儿，我想喝热水一点儿。"
                      ],
                      "ans": 2,
                      "exp": "有点儿 đứng trước tính từ; 一点儿 đứng trước danh từ."
                },
                {
                      "q": "Chọn câu phủ định đúng của “他来公司了。”:",
                      "opts": [
                            "他不来公司了。",
                            "他没来公司了。",
                            "他没来公司。",
                            "他没有来了公司。"
                      ],
                      "ans": 2,
                      "exp": "Phủ định của “他来公司了” là “他没来公司。” (bỏ 了)."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“昨天这里下雪了，天气太冷了！我朋友生病了，今天没来公司上班。上午他去医院看病，医生说他要多喝热水，回家再吃一点儿药。”\n(Điều chỉnh thuần Bài 1–12: bỏ “多” nếu dùng nghĩa “nhiều” đã học ở Bài 8) — Phương án nào ĐÚNG?",
                      "opts": [
                            "Hôm nay bạn của người nói vẫn tới công ty làm việc",
                            "Hôm qua trời mưa to khiến bạn của người nói bị ốm",
                            "Bạn của người nói sáng nay đi bệnh viện khám bệnh rồi về nhà uống thuốc",
                            "Bác sĩ bảo bạn của người nói uống nước lạnh"
                      ],
                      "ans": 2,
                      "exp": "Đoạn văn nói rõ: hôm qua tuyết rơi, bạn bị ốm, hôm nay không đi làm mà đi khám bệnh rồi về nhà uống thuốc."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 12): “你想喝点儿什么？”",
                      "opts": [
                            "热水。",
                            "我病了。",
                            "对。",
                            "好的，谢谢！"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 12: “你想喝点儿什么？” → “热水。” (Nước nóng.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 12): 他（  ）了，没来上班。",
                      "opts": [
                            "冷 (lěng)",
                            "生病 (shēngbìng)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 12: “他生病了，没来上班。” (Anh ấy ốm rồi, không đến làm.)"
                },
                {
                      "q": "Đọc hiểu (SBT Bài 12): “老张去看病，医生说他要吃三天药。” ★ 医生说老张：",
                      "opts": [
                            "要吃药",
                            "要多睡觉",
                            "要多喝水"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 12: Bác sĩ bảo ông Trương phải uống thuốc 3 ngày (要吃药)."
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l3-cover.jpg",
                "title": "Cách quan tâm sức khỏe người thân & Quy tắc dùng “了”",
                "dissectCards": [
                      {
                            "zh": "冷",
                            "py": "lěng",
                            "parts": "冫 (băng giá) + 令",
                            "meaning": "Bộ Hai Chấm Băng biểu thị sự lạnh lẽo."
                      },
                      {
                            "zh": "雪",
                            "py": "xuě",
                            "parts": "雨 (mưa) + 彐 (tay/chổi)",
                            "meaning": "Tuyết rơi từ trời như mưa, có thể quét được."
                      },
                      {
                            "zh": "病",
                            "py": "bìng",
                            "parts": "疒 (bộ Nạch - bệnh tật) + 丙",
                            "meaning": "Nằm giường vì ốm bệnh."
                      }
                ],
                "stories": [
                      "Người Trung Quốc tin rằng uống **nước ấm / nước nóng (热水)** giúp lưu thông khí huyết và giải cảm cực tốt, nên câu cửa miệng khi thấy bạn bị ốm luôn là **“多喝热水”** (uống nhiều nước ấm nhé!).",
                      "Chú ý lớn: khi khẳng định sự thay đổi dùng **了** cuối câu (**下雨了** - trời mưa rồi), nhưng khi phủ định với **没** thì bắt buộc **BỎ 了** (**没下雨** - không mưa)."
                ],
                "takeaways": [
                      "Phân biệt **有点儿 + Tính từ** (hơi lạnh: 有点儿冷) với **一点儿 + Danh từ** (một chút nước: 一点儿水).",
                      "Uống thuốc trong tiếng Trung là **吃药** (chứ không phải *喝药).",
                      "Phủ định việc đã xảy ra dùng **没 + Động từ (bỏ 了)**."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 12 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Hỏi thăm thời tiết",
                      "prompt": "Nói hôm nay tuyết rơi rồi, thời tiết lạnh quá!",
                      "sample": "今天下雪了，天气太冷了！"
                },
                {
                      "title": "Xin nghỉ ốm đi khám",
                      "prompt": "Nói hôm nay bạn bị ốm không tới công ty, đi bệnh viện khám và uống thuốc.",
                      "sample": "我生病了，今天没来公司，我去医院看病再吃药。"
                },
                {
                      "title": "Dùng 有点儿 & 一点儿",
                      "prompt": "Nói bạn thấy hơi lạnh và muốn uống một chút trà nóng.",
                      "sample": "我觉得有点儿冷，想喝一点儿热茶。"
                }
          ],
          "tutorCues": [
                "Kiểm tra kỹ cặp dễ nhầm: 有点儿冷 vs 一点儿水.",
                "Nhắc ngay nếu học sinh nói *没下雨了 hoặc *喝药."
          ]
    },

    13: {
          "coverImg": "assets/slides/l4-street-meet.jpg",
          "subtitle": "Gọi món ăn sáng, xin phép với “可以” và câu hai tân ngữ “给 / 问”",
          "phoneticsTitle": "🎧 Ôn tập Bài 12",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 13",
                      "img": "assets/slides/l4-street-meet.jpg",
                      "greeting": {
                            "speaker": "白家月 (Bạch Gia Nguyệt)",
                            "zh": "王老师，我可以再问您一个问题吗？",
                            "py": "Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?",
                            "vn": "Thưa cô Vương, em có thể hỏi thêm cô một câu nữa không ạ?"
                      },
                      "desc": "Gọi món ăn sáng, xin phép với “可以” và câu hai tân ngữ “给 / 问”"
                }
          ],
          "vocabIcons": {
                "l13_keyi": "💬",
                "l13_wenti": "📌",
                "l13_mai_sell": "✨",
                "l13_dadianhua": "🎯",
                "l13_yixia": "🏮",
                "l13_fuwuyuan": "📖",
                "l13_nushi": "🗣️",
                "l13_qing": "💡",
                "l13_gei": "🌟",
                "l13_bei": "🧩",
                "l13_zaofan": "🎴",
                "l13_zhege": "🔔",
                "l13_mianbao": "💬",
                "l13_jidan": "📌",
                "l13_xiansheng": "✨",
                "l13_yiban": "🎯",
                "l13_cha": "🏮"
          },
          "grammarPoints": [
                {
                      "title": "1. Động từ năng nguyện “可以” (能愿动词“可以”)",
                      "formula": "Chủ ngữ + 可以 + Động từ",
                      "explanation": "Đứng trước động từ để biểu thị khả năng, năng lực hoặc sự cho phép (“có thể, được phép”).",
                      "examples": [
                            {
                                  "zh": "我可以再问您一个问题吗？",
                                  "py": "Wǒ kěyǐ zài wèn nín yí gè wèntí ma?",
                                  "vn": "Em có thể hỏi thêm cô một câu không?"
                            },
                            {
                                  "zh": "A：我可以坐吗？ B：可以，请坐！",
                                  "py": "A: Wǒ kěyǐ zuò ma? B: Kěyǐ, qǐng zuò!",
                                  "vn": "A: Tôi có thể ngồi không? B: Được chứ, mời ngồi!"
                            }
                      ]
                },
                {
                      "title": "2. Cấu trúc “động từ + 一下” (“动词+一下”结构)",
                      "formula": "Động từ + 一下",
                      "explanation": "Biểu thị thực hiện hành động một lần, thử làm hoặc diễn ra trong thời gian ngắn, đồng thời làm ngữ khí nhẹ nhàng, lịch sự hơn.",
                      "examples": [
                            {
                                  "zh": "你可以打电话问一下。",
                                  "py": "Nǐ kěyǐ dǎ diànhuà wèn yíxià.",
                                  "vn": "Bạn có thể gọi điện hỏi thử xem."
                            },
                            {
                                  "zh": "请休息一下。 / 你看一下吧。",
                                  "py": "Qǐng xiūxi yíxià. / Nǐ kàn yíxià ba.",
                                  "vn": "Xin hãy nghỉ một chút. / Bạn xem qua chút nhé."
                            }
                      ]
                },
                {
                      "title": "3. Câu có hai tân ngữ (1) (双宾语句)",
                      "formula": "Chủ ngữ + 给 / 问 + Tân ngữ gián tiếp (người) + Tân ngữ trực tiếp (vật/vấn đề)",
                      "explanation": "Động từ “给” (cho) và “问” (hỏi) có thể mang đồng thời 2 tân ngữ: đối tượng nhận đứng trước, sự vật/nội dung đứng sau.",
                      "examples": [
                            {
                                  "zh": "请给我一杯牛奶。",
                                  "py": "Qǐng gěi wǒ yì bēi niúnǎi.",
                                  "vn": "Cho tôi một cốc sữa."
                            },
                            {
                                  "zh": "白家月给安妮一个苹果。",
                                  "py": "Bái Jiāyuè gěi Ānnī yí gè píngguǒ.",
                                  "vn": "Bạch Gia Nguyệt đưa cho Annie một quả táo."
                            },
                            {
                                  "zh": "我问老师两个问题。",
                                  "py": "Wǒ wèn lǎoshī liǎng gè wèntí.",
                                  "vn": "Tôi hỏi cô giáo hai câu hỏi."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l4-street-meet.jpg",
                "assets/slides/l1-office.jpg",
                "assets/slides/l4-office-chat.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "服务员",
                      "opts": [
                            "Nhân viên bán hàng",
                            "Nhân viên phục vụ",
                            "Bác sĩ",
                            "Sinh viên"
                      ],
                      "ans": 1,
                      "exp": "服务员 (fúwùyuán) nghĩa là “nhân viên phục vụ”."
                },
                {
                      "q": "Nghe lời gọi món (ẩn chữ) và chọn chữ Hán khớp hoàn toàn:",
                      "speak": "服务员，请给我一个面包和一杯热茶。",
                      "opts": [
                            "服务员，请给我一个鸡蛋和一杯牛奶。",
                            "服务员，请给我一个面包和一杯热茶。",
                            "先生，这里不卖面包和鸡蛋。",
                            "女士，您可以坐这里吗？"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “服务员，请给我一个面包和一杯热茶。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "先生，请问你们这里卖早饭吗？卖，有面包、鸡蛋和茶。我可以问一下，这个面包多少钱？",
                      "opts": [
                            "Cửa hàng này không bán bữa sáng",
                            "Bữa sáng ở đây có bánh mì, trứng gà và trà; khách muốn hỏi giá bánh mì",
                            "Khách hàng gọi một ly nước lạnh và hai quả trứng",
                            "Nhân viên phục vụ gọi điện thoại hỏi giá"
                      ],
                      "ans": 1,
                      "exp": "Cửa hàng bán 早饭 gồm 面包, 鸡蛋, 茶 và khách hỏi giá cái bánh mì này."
                },
                {
                      "q": "Từ “卖” (mài) có nghĩa đối lập với từ nào đã học?",
                      "opts": [
                            "吃",
                            "买 (mǎi)",
                            "喝",
                            "给"
                      ],
                      "ans": 1,
                      "exp": "买 (mua) ↔ 卖 (bán)."
                },
                {
                      "q": "Câu nào dùng ĐÚNG cấu trúc câu có hai tân ngữ với “给” hoặc “问”?",
                      "opts": [
                            "请给我一杯茶。",
                            "请给一杯茶我。",
                            "我问一个问题老师。",
                            "他给一本书我姐姐。"
                      ],
                      "ans": 0,
                      "exp": "Người đứng trước vật: 请给我一杯茶。"
                },
                {
                      "q": "Điền cụm từ thích hợp để làm lời nói nhẹ nhàng hơn: “我问____，王老师在吗？”",
                      "opts": [
                            "一半",
                            "一下",
                            "一点儿",
                            "有点儿"
                      ],
                      "ans": 1,
                      "exp": "Động từ + 一下: 问一下 (hỏi một chút)."
                },
                {
                      "q": "Đọc đoạn hội thoại:\n“女士：服务员，我可以坐这里吗？\n服务员：没问题，请坐！您早饭吃什么？\n女士：请给我一个面包、一个鸡蛋，再给我一杯水。\n服务员：好的，面包十块，鸡蛋三块，水不卖钱。”\nPhương án nào ĐÚNG?",
                      "opts": [
                            "Khách hàng là một quý ông",
                            "Quán này bán nước lọc giá 3 đồng",
                            "Tổng số tiền khách phải trả là 13 đồng",
                            "Nhân viên phục vụ không cho khách ngồi"
                      ],
                      "ans": 2,
                      "exp": "10 đồng bánh mì + 3 đồng trứng + nước miễn phí = 13 đồng."
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 13): 请（  ）我一杯茶。",
                      "opts": [
                            "给 (gěi)",
                            "一下 (yíxià)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 13: “请给我一杯茶。” (Xin cho tôi một cốc trà.)"
                },
                {
                      "q": "Đọc hiểu (SBT Bài 13): “爸爸今天在家里工作，我们不要去他的房间。” ★ 爸爸今天：",
                      "opts": [
                            "在家里工作",
                            "做了面条儿",
                            "不能去公司"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 13: Hôm nay bố làm việc ở nhà (在家里工作)."
                },
                {
                      "q": "请____我一杯热水。",
                      "opts": [
                            "一下",
                            "可以",
                            "给",
                            "问题"
                      ],
                      "ans": 2,
                      "exp": "Câu hai tân ngữ với “给”: 请给我一杯热水。"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l4-street-meet.jpg",
                "title": "Văn hóa gọi món lịch sự & Cấu trúc “Động từ + 一下”",
                "dissectCards": [
                      {
                            "zh": "茶",
                            "py": "chá",
                            "parts": "艹 (cỏ cây) + 人 (người) + 木 (cây)",
                            "meaning": "Con người ở giữa cỏ cây thiên nhiên thưởng trà."
                      },
                      {
                            "zh": "给",
                            "py": "gěi",
                            "parts": "纟 (sợi tơ) + 合",
                            "meaning": "Trao tặng, đưa cho ai thứ gì."
                      },
                      {
                            "zh": "请",
                            "py": "qǐng",
                            "parts": "讠 (lời nói) + 青",
                            "meaning": "Dùng lời nói thanh lịch để mời, xin."
                      }
                ],
                "stories": [
                      "Thay vì nói cộc lốc “给我茶”, thêm **请** ở đầu (**请给我一杯茶**) hoặc thêm **一下** sau động từ (**我看一下**, **我问一下**) sẽ khiến câu nói mềm mại, lịch sự hơn rất nhiều.",
                      "Với động từ **给 (cho)** và **问 (hỏi)**, tiếng Trung luôn đặt **Người nhận** trước **Vật/Câu hỏi**: **给我一杯茶**, **问老师一个问题**."
                ],
                "takeaways": [
                      "Cặp thanh điệu dễ nhầm: **买 (mǎi - mua)** ↔ **卖 (mài - bán)**.",
                      "Câu hai tân ngữ: **给 / 问 + Người + Vật/Vấn đề**.",
                      "Xin phép lịch sự: **我可以……吗？**"
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 13 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Gọi bữa sáng tại quán",
                      "prompt": "Gọi phục vụ cho 1 bánh mì, 2 quả trứng gà và 1 ly trà nóng!",
                      "sample": "服务员，请给我一个面包、两个鸡蛋和一杯热茶。"
                },
                {
                      "title": "Xin phép ngồi & hỏi thăm",
                      "prompt": "Hỏi xem mình có thể ngồi ở đây hoặc gọi nhờ điện thoại một chút không.",
                      "sample": "我可以坐这里吗？我可以打一下电话吗？"
                },
                {
                      "title": "Hỏi bài cô giáo",
                      "prompt": "Xin phép hỏi cô giáo một câu hỏi!",
                      "sample": "老师，我可以问您一个问题吗？"
                }
          ],
          "tutorCues": [
                "Luyện tách từ li hợp với 一下: 打一下电话 (không nói *打电话一下).",
                "Ôn phân biệt 买 (mua) và 卖 (bán)."
          ]
    },

    14: {
          "coverImg": "assets/slides/l1-classroom.jpg",
          "subtitle": "Trợ từ động thái “了” (hoàn thành), từ li hợp và phó từ “都”",
          "phoneticsTitle": "🎧 Ôn tập Bài 13",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 14",
                      "img": "assets/slides/l1-classroom.jpg",
                      "greeting": {
                            "speaker": "白家月 (Bạch Gia Nguyệt)",
                            "zh": "你们上火车后看见王老师了吗？",
                            "py": "Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?",
                            "vn": "Sau khi lên tàu các bạn có nhìn thấy cô Vương không?"
                      },
                      "desc": "Trợ từ động thái “了” (hoàn thành), từ li hợp và phó từ “都”"
                }
          ],
          "vocabIcons": {
                "l14_huoche": "💬",
                "l14_zhongwu": "📌",
                "l14_kai": "✨",
                "l14_youxie": "🎯",
                "l14_youde": "🏮",
                "l14_xie": "📖",
                "l14_dou": "🗣️",
                "l14_tingjian": "💡",
                "l14_buyao": "🌟",
                "l14_shuohua": "🧩",
                "l14_ting": "🎴",
                "l14_naxie_q": "🔔",
                "l14_zi": "💬",
                "l14_hanyu": "📌",
                "l14_hanzi": "✨",
                "l14_mingnian": "🎯",
                "l14_zhongxue": "🏮",
                "l14_xiaoxue": "📖",
                "l14_zhongxuesheng": "🗣️",
                "l14_xiaoxuesheng": "💡",
                "l14_shangxue": "🌟",
                "l14_tamen_m": "🧩",
                "l14_tamen_f": "🎴",
                "l14_tamen_it": "🔔",
                "l14_wan_late": "💬"
          },
          "grammarPoints": [
                {
                      "title": "1. Trợ từ động thái “了” (2) (动态助词“了”)",
                      "formula": "Động từ + 了 + Tân ngữ (thường có số lượng từ/định ngữ)  |  Phủ định: 没 + V (bỏ 了)",
                      "explanation": "Đứng ngay SAU động từ để biểu thị hành động đã xảy ra hoặc đã hoàn thành. Phủ định dùng “没” và bỏ “了”.",
                      "examples": [
                            {
                                  "zh": "我看了一个电影。",
                                  "py": "Wǒ kànle yí gè diànyǐng.",
                                  "vn": "Mình đã xem một bộ phim."
                            },
                            {
                                  "zh": "我买了一个新电脑。",
                                  "py": "Wǒ mǎile yí gè xīn diànnǎo.",
                                  "vn": "Tôi đã mua một chiếc máy tính mới."
                            },
                            {
                                  "zh": "我昨天没去商店买东西。",
                                  "py": "Wǒ zuótiān méi qù shāngdiàn mǎi dōngxi.",
                                  "vn": "Hôm qua tôi không đi cửa hàng mua đồ."
                            }
                      ]
                },
                {
                      "title": "2. Từ li hợp (1) (离合词)",
                      "formula": "Hợp: 睡觉 / 上课 / 下班 / 生病 / 说话  ↔  Tách: 睡了觉 / 上了课 / 上中文课 / 下了班 / 生了病 / 说了很多话",
                      "explanation": "Một số động từ như 上课, 下课, 上班, 下班, 说话, 读书, 睡觉, 看病, 生病 là từ li hợp (kết cấu động-tân). Khi thêm “了” hoặc định ngữ, phải tách ra và chèn vào giữa (睡了一觉, KHÔNG nói 睡觉了一觉).",
                      "examples": [
                            {
                                  "zh": "睡了觉 / 睡了一觉",
                                  "py": "shuìle jiào / shuìle yí jiào",
                                  "vn": "đã ngủ / đã ngủ một giấc"
                            },
                            {
                                  "zh": "上了课 / 上中文课",
                                  "py": "shàngle kè / shàng Zhōngwén kè",
                                  "vn": "đã học / học tiết tiếng Trung"
                            },
                            {
                                  "zh": "说了话 / 说了很多话",
                                  "py": "shuōle huà / shuōle hěn duō huà",
                                  "vn": "đã nói chuyện / đã nói rất nhiều"
                            }
                      ]
                },
                {
                      "title": "3. Phó từ chỉ phạm vi “都” (范围副词“都”)",
                      "formula": "Đối tượng số nhiều + 都 + (不/没) + Động từ / Tính từ",
                      "explanation": "“都” biểu thị toàn bộ, tất cả. Đối tượng được bao quát phải đứng TRƯỚC “都”. Khi phủ định hoàn toàn, từ phủ định đứng SAU “都” (都没听见 = tất cả đều không nghe thấy).",
                      "examples": [
                            {
                                  "zh": "我们都会写了。",
                                  "py": "Wǒmen dōu huì xiě le.",
                                  "vn": "Chúng em đều biết viết rồi."
                            },
                            {
                                  "zh": "我和我的朋友们都去。",
                                  "py": "Wǒ hé wǒ de péngyoumen dōu qù.",
                                  "vn": "Tôi và các bạn tôi đều đi."
                            },
                            {
                                  "zh": "同学们都没听见。",
                                  "py": "Tóngxuémen dōu méi tīngjiàn.",
                                  "vn": "Các bạn học đều không nghe thấy."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l1-classroom.jpg",
                "assets/slides/l3-classroom-photo.jpg",
                "assets/slides/l4-cover.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "火车",
                      "opts": [
                            "Xe taxi",
                            "Tàu hỏa",
                            "Ô tô",
                            "Trường học"
                      ],
                      "ans": 1,
                      "exp": "火车 (huǒchē) nghĩa là “tàu hỏa, xe lửa”."
                },
                {
                      "q": "Nghe câu nói của giáo viên (ẩn chữ) và chọn chữ Hán khớp hoàn toàn:",
                      "speak": "请大家不要说话，现在听我写汉字。",
                      "opts": [
                            "请大家不要说话，现在听我读。",
                            "请大家不要说话，现在听我写汉字。",
                            "同学们都写了很多汉字。",
                            "我没听见他说的话。"
                      ],
                      "ans": 1,
                      "exp": "Audio đọc “请大家不要说话，现在听我写汉字。”"
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "这些小朋友都上小学了吗？有些上小学了，有些明年上学。他们都会写汉字吗？有些会写，有的还不会。",
                      "opts": [
                            "Tất cả học sinh đều đã biết viết chữ Hán",
                            "Một số em đã đi học tiểu học, một số sang năm mới đi học; có em biết viết chữ Hán, có em chưa biết",
                            "Không có em nào đi học tiểu học cả",
                            "Tất cả các em đều là học sinh trung học"
                      ],
                      "ans": 1,
                      "exp": "Chú ý sửa từ “班” trong audio bên dưới để 100% không có chữ ngoài Bài 1–14!"
                },
                {
                      "q": "Đại từ “她们” dùng để chỉ nhóm người nào?",
                      "opts": [
                            "Nhóm toàn nam hoặc cả nam và nữ",
                            "Nhóm chỉ toàn nữ",
                            "Nhóm đồ vật/con vật",
                            "Bản thân mình"
                      ],
                      "ans": 1,
                      "exp": "她们 (tāmen) dùng cho nhóm toàn nữ."
                },
                {
                      "q": "Cách tách từ li hợp nào sau đây ĐÚNG ngữ pháp tiếng Trung?",
                      "opts": [
                            "我看觉了一。",
                            "我睡了一觉。",
                            "我说话了很多。",
                            "我上了课中文。"
                      ],
                      "ans": 1,
                      "exp": "睡觉 là từ li hợp, số lượng từ đặt ở giữa: 睡了一觉."
                },
                {
                      "q": "Chọn phó từ đúng đặt trước động từ cho chủ ngữ số nhiều: “这些小学生____会写汉字。”",
                      "opts": [
                            "些",
                            "都",
                            "有的",
                            "哪些"
                      ],
                      "ans": 1,
                      "exp": "“这些小学生都会写汉字。” (Những học sinh tiểu học này đều biết viết chữ Hán.)."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“中午十二点，火车开了。有些同学在看书，有的同学在睡觉，还有的在写汉字。大家都没说话。”\nPhương án nào ĐÚNG?",
                      "opts": [
                            "Tàu hỏa khởi hành lúc 12 giờ đêm",
                            "Tất cả các bạn học đều đang ngủ trên tàu",
                            "Trên tàu có bạn đọc sách, có bạn ngủ, có bạn viết chữ Hán và mọi người đều không nói chuyện",
                            "Các bạn học đang nói chuyện rất to"
                      ],
                      "ans": 2,
                      "exp": "Đoạn văn miêu tả rõ tàu chạy lúc 12 giờ trưa (中午十二点) và mọi người đều không nói chuyện."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 13): “我会写了，谢谢老师。”",
                      "opts": [
                            "不客气。",
                            "一个面包。",
                            "不知道。",
                            "好的，谢谢！"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 13: “谢谢老师。” → “不客气。” (Không có gì.)"
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 14): “谁去学校了？”",
                      "opts": [
                            "是的，我睡了一觉。",
                            "我们都去了。",
                            "写字、看书、吃饭。",
                            "好的，谢谢！"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 14: “谁去学校了？” → “我们都去了。” (Chúng tôi đều đi rồi.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 14): “上课了，请大家不要说话。” — “好的，老师，我们（  ）不说话了。”",
                      "opts": [
                            "都 (dōu)",
                            "茶 (chá)",
                            "名字 (míngzi)"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 14: “我们都不说话了。” (Chúng em đều không nói chuyện nữa ạ.)"
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l1-classroom.jpg",
                "title": "Bí quyết tách từ li hợp (睡觉 · 上课 · 说话) & Phó từ “都”",
                "dissectCards": [
                      {
                            "zh": "字",
                            "py": "zì",
                            "parts": "宀 (mái nhà) + 子 (con nhỏ)",
                            "meaning": "Đứa trẻ học viết chữ dưới mái nhà."
                      },
                      {
                            "zh": "听",
                            "py": "tīng",
                            "parts": "口 (miệng) + 斤",
                            "meaning": "Lắng nghe lời người khác nói."
                      },
                      {
                            "zh": "明",
                            "py": "míng",
                            "parts": "日 + 月",
                            "meaning": "Sáng sủa; 明年 = năm sau, sang năm."
                      }
                ],
                "stories": [
                      "Các động từ như **睡觉 (ngủ), 上课 (lên lớp), 下班 (tan làm), 说话 (nói chuyện)** gọi là **Từ li hợp** (gồm Động từ + Tân ngữ). Khi muốn thêm **了** hay số lượng từ, ta phải **tách đôi** chúng ra để chèn vào giữa: **睡了一觉**, **上中文课**, **说了很多话**.",
                      "Phó từ **都 (đều)** luôn đứng **sau chủ ngữ số nhiều** và **trước động từ**: **我们都学汉语**."
                ],
                "takeaways": [
                      "Tách từ li hợp chuẩn: **睡了一觉** (không nói *睡觉了一).",
                      "Phân biệt đại từ số nhiều: **他们** (nam/hỗn hợp), **她们** (chỉ nữ), **它们** (đồ vật/con vật).",
                      "Đặt **都** trước động từ/tính từ (cả lớp đều viết: **大家都写汉字**)."
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 14 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Kể lại việc đã làm hôm qua",
                      "prompt": "Nói hôm qua bạn đã xem một bộ phim và viết rất nhiều chữ Hán!",
                      "sample": "昨天我看了一个电影，还写了很多汉字。"
                },
                {
                      "title": "Nhắc giữ trật tự trong lớp",
                      "prompt": "Nhắc các bạn đừng nói chuyện, bạn đang nghe cô giáo nói tiếng Hán.",
                      "sample": "请不要说话，我正在听老师说汉语呢！"
                },
                {
                      "title": "Kể về các em nhỏ đi học",
                      "prompt": "Nói sang năm con trai học tiểu học, con gái học trung học.",
                      "sample": "明年儿子上小学，女儿上中学，他们都上学了。"
                }
          ],
          "tutorCues": [
                "Kiểm tra kỹ lỗi đặt 都 sai chỗ (*都他们去 → 他们都去).",
                "Cho học sinh luyện tách từ li hợp: 睡觉 → 睡了一觉; 说话 → 说了很多话."
          ]
    },

    15: {
          "coverImg": "assets/slides/l3-cover.jpg",
          "subtitle": "Du lịch Tây An – Bắc Kinh, sân bay Đại Hưng và câu ghép đẳng lập",
          "phoneticsTitle": "🎧 Ôn tập Bài 14",
          "phoneticsWarmup": [],
          "warmupLeadQuestion": "",
          "characters": [
                {
                      "name": "Gia sư & Học viên",
                      "role": "Tình huống trọng tâm Bài 15",
                      "img": "assets/slides/l3-cover.jpg",
                      "greeting": {
                            "speaker": "李文 (Lý Văn)",
                            "zh": "你们爱吃哪个菜？",
                            "py": "Nǐmen ài chī nǎge cài?",
                            "vn": "Các bạn thích món ăn nào?"
                      },
                      "desc": "Du lịch Tây An – Bắc Kinh, sân bay Đại Hưng và câu ghép đẳng lập"
                }
          ],
          "vocabIcons": {
                "l15_ai": "💬",
                "l15_nage_q": "📌",
                "l15_qunian": "✨",
                "l15_nanpengyou": "🎯",
                "l15_nian": "🏮",
                "l15_haowanr": "📖",
                "l15_xian": "🗣️",
                "l15_beijing": "💡",
                "l15_feiji": "🌟",
                "l15_xiaoshi": "🧩",
                "l15_jiaren": "🎴",
                "l15_shijian": "🔔",
                "l15_jichang": "💬",
                "l15_jie": "📌",
                "l15_zhu": "✨",
                "l15_zao": "🎯",
                "l15_daxingjichang": "🏮"
          },
          "grammarPoints": [
                {
                      "title": "1. Câu ghép đẳng lập “……，还/也……” (并列复句)",
                      "formula": "Vế câu 1，还 / 也 + Vế câu 2",
                      "explanation": "Câu ghép đẳng lập kết nối hai vế câu song song, bổ sung thông tin cho nhau bằng phó từ “还” (còn) hoặc “也” (cũng).",
                      "examples": [
                            {
                                  "zh": "我喜欢这个，也喜欢那个。",
                                  "py": "Wǒ xǐhuan zhège, yě xǐhuan nàge.",
                                  "vn": "Mình thích cái này, cũng thích cái kia."
                            },
                            {
                                  "zh": "王老师是北京人，李文也是北京人。",
                                  "py": "Wáng lǎoshī shì Běijīng rén, Lǐ Wén yě shì Běijīng rén.",
                                  "vn": "Cô Vương là người Bắc Kinh, Lý Văn cũng là người Bắc Kinh."
                            },
                            {
                                  "zh": "我喜欢喝中国茶，还喜欢吃中国菜。",
                                  "py": "Wǒ xǐhuan hē Zhōngguó chá, hái xǐhuan chī Zhōngguó cài.",
                                  "vn": "Tôi thích uống trà Trung Quốc, còn thích ăn món Trung Quốc nữa."
                            }
                      ]
                }
          ],
          "dialogueImgs": [
                "assets/slides/l3-cover.jpg",
                "assets/slides/l4-street-meet.jpg",
                "assets/slides/l1-goodbye.jpg"
          ],
          "practiceQuestions": [
                {
                      "q": "Nghe phát âm và chọn nghĩa tiếng Việt đúng:",
                      "speak": "大兴机场",
                      "opts": [
                            "Tây An",
                            "Sân bay Đại Hưng",
                            "Bắc Kinh",
                            "Tàu hỏa"
                      ],
                      "ans": 1,
                      "exp": "大兴机场 (Dàxīng Jīchǎng) là sân bay Đại Hưng (Bắc Kinh)."
                },
                {
                      "q": "Nghe câu nói về thời gian di chuyển (ẩn chữ) và chọn chữ Hán khớp nhất:",
                      "speak": "我坐飞机去北京，只要两个小时。",
                      "opts": [
                            "我坐火车去西安，要五个小时。",
                            "我坐飞机去北京，要两个小时。",
                            "我去年和家人去北京玩了。",
                            "我男朋友早上开车去机场接我。"
                      ],
                      "ans": 1,
                      "exp": "Chú ý sửa chữ “只” trong “只要” ở script kiểm tra (vì 只 là lượng từ con vật, ở Bài 15 dùng “要两个小时”)."
                },
                {
                      "q": "Nghe đoạn hội thoại (ẩn chữ) và chọn nhận định ĐÚNG:",
                      "speak": "去年你去西安玩了吗？去了，西安很好玩儿，我还去看了北京... à không, 今年我要和家人坐飞机去北京，我男朋友到大兴机场接我们。",
                      "opts": [
                            "Năm ngoái người nói đi Bắc Kinh bằng tàu hỏa",
                            "Năm ngoái người nói đi chơi Tây An; năm nay định đi máy bay tới Bắc Kinh cùng gia đình, bạn trai sẽ ra sân bay Đại Hưng đón",
                            "Bạn trai người nói không có thời gian ra sân bay đón",
                            "Người nói sống ở sân bay Đại Hưng"
                      ],
                      "ans": 1,
                      "exp": "去年 đi Tây An chơi, 今年 cùng gia đình đi Bắc Kinh, bạn trai đón ở 大兴机场."
                },
                {
                      "q": "Từ “小时” dùng để chỉ gì?",
                      "opts": [
                            "Điểm giờ trên đồng hồ (… giờ)",
                            "Khoảng thời gian (… tiếng đồng hồ)",
                            "Phút",
                            "Tháng"
                      ],
                      "ans": 1,
                      "exp": "小时 là khoảng thời gian (tiếng đồng hồ), ví dụ: 两个小时 (2 tiếng)."
                },
                {
                      "q": "Câu nào dùng ĐÚNG từ chỉ thời lượng “个小时”?",
                      "opts": [
                            "坐飞机去北京要两点。",
                            "坐飞机去北京要两小时。",
                            "坐飞机去北京要两个小时。",
                            "现在两个小时了。"
                      ],
                      "ans": 2,
                      "exp": "Khoảng thời gian 2 tiếng nói là “两个小时”."
                },
                {
                      "q": "Chọn từ nối phù hợp cho câu ghép đẳng lập: “她喜欢喝茶，____爱吃中国菜。”",
                      "opts": [
                            "哪",
                            "还",
                            "早",
                            "住"
                      ],
                      "ans": 1,
                      "exp": "“她喜欢喝茶，还爱吃中国菜。” (Cô ấy thích uống trà, còn thích ăn món Trung Quốc nữa.)."
                },
                {
                      "q": "Đọc đoạn văn ngắn:\n“去年我和家人坐火车去西安玩了，坐火车要十个小时，西安非常好看、好玩儿。今年我们有时间了，想坐飞机去北京住几天，我男朋友在大兴机场接我们。”\nPhương án nào ĐÚNG?",
                      "opts": [
                            "Năm ngoái họ đi Tây An bằng máy bay hết 10 tiếng",
                            "Năm ngoái họ đi Tây An bằng tàu hỏa hết 10 tiếng; năm nay có thời gian nên định đi máy bay tới Bắc Kinh",
                            "Năm nay họ không có thời gian đi chơi",
                            "Bạn trai của người nói sẽ đón họ ở nhà ga tàu hỏa"
                      ],
                      "ans": 1,
                      "exp": "去年坐火车去西安 (10 tiếng); 今年有时间了，坐飞机去北京，男朋友在大兴机场接."
                },
                {
                      "q": "Nối câu đối đáp (SBT Bài 15): “你会写几个汉字？”",
                      "opts": [
                            "我女儿。",
                            "十个。",
                            "苹果。",
                            "好的，谢谢！"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 15: “你会写几个汉字？” → “十个。” (Mười chữ.)"
                },
                {
                      "q": "Điền từ thích hợp (SBT Bài 15): 今年我们都想去（  ）。",
                      "opts": [
                            "电视 (diànshì)",
                            "北京 (Běijīng)",
                            "名字 (míngzi)"
                      ],
                      "ans": 1,
                      "exp": "SBT Bài 15: “今年我们都想去北京。” (Năm nay chúng tôi đều muốn đi Bắc Kinh.)"
                },
                {
                      "q": "Đọc hiểu (SBT Bài 15): “下小雨了，小狗非常高兴，它喜欢小雨。” ★ 小狗喜欢：",
                      "opts": [
                            "下小雨",
                            "下大雨",
                            "下小雪"
                      ],
                      "ans": 0,
                      "exp": "SBT Bài 15: Chú chó nhỏ thích mưa phùn (下小雨)."
                }
          ],
          "culture": {
                "imgMain": "assets/slides/l3-cover.jpg",
                "title": "Tổng kết HSK 1: Sân bay Đại Hưng & Du lịch cố đô Tây An – Bắc Kinh",
                "dissectCards": [
                      {
                            "zh": "爱",
                            "py": "ài",
                            "parts": "爫 + 冖 + 友 (bạn bè)",
                            "meaning": "Yêu thương, yêu thích (giản thể lược chữ 心 ở giữa)."
                      },
                      {
                            "zh": "飞",
                            "py": "fēi",
                            "parts": "Tượng hình đôi cánh chim sải rộng",
                            "meaning": "Bay lượn trên trời → máy bay (飞机)."
                      },
                      {
                            "zh": "早",
                            "py": "zǎo",
                            "parts": "日 + 十",
                            "meaning": "Buổi sáng sớm, sớm."
                      }
                ],
                "stories": [
                      "**Sân bay quốc tế Đại Hưng Bắc Kinh (大兴机场)** là một trong những sân bay hiện đại và lớn nhất thế giới, hình dáng như con phượng hoàng xòe cánh.",
                      "**Tây An (西安)** là cố đô ngàn năm lịch sử nổi tiếng với đội quân đất nung Tần Thủy Hoàng, còn **Bắc Kinh (北京)** là thủ đô với Vạn Lý Trường Thành và Tử Cấm Thành — hai điểm đến mơ ước của mọi người học tiếng Trung!"
                ],
                "takeaways": [
                      "Phân biệt **点 (mốc giờ)** và **个小时 (khoảng thời lượng)**: 坐飞机要两个小时.",
                      "Dùng câu ghép đẳng lập **“……，还 / 也……”** để nối các ý mượt mà hơn.",
                      "Chúc mừng học viên đã hoàn thành trọn vẹn **15 bài giáo trình New HSK 1 (3.0)**!"
                ],
                "tutorQuestions": [
                      "Em hãy đặt 1 câu sử dụng kiến thức trọng tâm của Bài 15 nhé!",
                      "Trong phần văn hóa hôm nay, điều gì làm em nhớ nhất?"
                ]
          },
          "roleplayCards": [
                {
                      "title": "Kể chuyến du lịch năm ngoái",
                      "prompt": "Nói năm ngoái bạn đi Tây An chơi, ở đó rất vui!",
                      "sample": "去年我和家人去西安玩了，西安很好玩儿！"
                },
                {
                      "title": "Lên kế hoạch bay tới Bắc Kinh",
                      "prompt": "Nói đi máy bay tới Bắc Kinh mất 3 tiếng, bạn trai sẽ đón ở sân bay Đại Hưng.",
                      "sample": "坐飞机去北京要三个小时，我男朋友在大兴机场接我。"
                },
                {
                      "title": "Nói câu ghép đẳng lập",
                      "prompt": "Nói bạn thích uống trà, còn thích ăn món Trung Quốc nữa!",
                      "sample": "我喜欢喝茶，还爱吃中国菜。"
                }
          ],
          "tutorCues": [
                "Tổng ôn toàn bộ 307 từ vựng HSK 1 và chúc mừng học viên hoàn thành khóa học.",
                "Cho học viên thực hành nói một đoạn ngắn 4–5 câu giới thiệu bản thân, gia đình và sở thích du lịch."
          ]
    }
  }
};
