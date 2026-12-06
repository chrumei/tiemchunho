/**
 * Giáo trình New HSK 1 (新HSK教程1 — HSK 1 3.0)
 * Official Lessons 11 to 15 — strictly faithful to the provided PDF textbook.
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};
window.TCN.data.lessons = window.TCN.data.lessons || [];

window.TCN.data.lessons.push(
  {
    id: 11,
    zh: '我读大学呢',
    pinyin: 'Wǒ dú dàxué ne',
    vn: 'Em đang học đại học',
    objectives: [
      'Có thể nghe hiểu và sử dụng được ba cấu trúc diễn đạt hành động đang diễn ra (在/正在 + V, 在/正在 + V + 呢, V + 呢).',
      'Có thể nghe hiểu và đặt câu hỏi bằng cấu trúc câu hỏi chính phản (X + 不/没 + X).',
      'Nắm vững cách sử dụng của động từ năng nguyện “要”.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lý Văn đang tìm nhà hàng trên đường đi, Vương Nhất Phi gọi điện cho anh ấy.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '喂，李文，你什么时候能到饭店？', py: 'Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?', vn: 'A lô, Lý Văn à, khi nào em có thể đến nhà hàng?' },
          { speaker: '李文 (Lý Văn)', zh: '还不知道，正在找呢。它是不是在超市后边？', py: 'Hái bù zhīdào, zhèngzài zhǎo ne. Tā shì bu shì zài chāoshì hòubian?', vn: 'Cũng không biết ạ, em đang tìm đây. Nó có phải ở phía sau siêu thị không?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '是的。你开车没开车？', py: 'Shì de. Nǐ kāichē méi kāichē?', vn: 'Đúng rồi. Em có lái xe không?' },
          { speaker: '李文 (Lý Văn)', zh: '我没开车，坐车呢。', py: 'Wǒ méi kāichē, zuò chē ne.', vn: 'Em không lái xe, đang đi xe đây.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Phi và Lý Văn trò chuyện sau khi gặp nhau tại nhà hàng.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '你还在读大学吗？', py: 'Nǐ hái zài dú dàxué ma?', vn: 'Em vẫn đang học đại học à?' },
          { speaker: '李文 (Lý Văn)', zh: '对，我读大学呢，还是大学生。', py: 'Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.', vn: 'Đúng vậy, em đang học đại học, vẫn đang là sinh viên.' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '你们学习忙不忙？', py: 'Nǐmen xuéxí máng bu máng?', vn: 'Các em học có bận không?' },
          { speaker: '李文 (Lý Văn)', zh: '非常忙，我学医，我们的课很多。', py: 'Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō.', vn: 'Bận lắm ạ, em học ngành y, chúng em có rất nhiều môn học.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Sáng thứ Bảy, Lưu Minh phải đến bệnh viện làm thêm giờ, anh trò chuyện với con gái trước khi ra khỏi nhà.',
        lines: [
          { speaker: '刘明 (Lưu Minh)', zh: '弟弟起床没起床呢？', py: 'Dìdi qǐchuáng méi qǐchuáng ne?', vn: 'Em đã thức dậy chưa con?' },
          { speaker: '刘小雪 (Lưu Tiểu Tuyết)', zh: '没起床呢，还在睡觉。', py: 'Méi qǐchuáng ne, hái zài shuìjiào.', vn: 'Chưa thức dậy ạ, em vẫn còn đang ngủ.' },
          { speaker: '刘明 (Lưu Minh)', zh: '还睡呢？他今天去不去那里？', py: 'Hái shuì ne? Tā jīntiān qù bu qù nàlǐ?', vn: 'Vẫn còn ngủ à? Hôm nay em có đi đến đó không?' },
          { speaker: '刘小雪 (Lưu Tiểu Tuyết)', zh: '去哪里？', py: 'Qù nǎlǐ?', vn: 'Đi đâu ạ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '去超市。', py: 'Qù chāoshì.', vn: 'Đi siêu thị.' },
          { speaker: '刘小雪 (Lưu Tiểu Tuyết)', zh: '我昨天问他，他对我说，他不去，他今天要和小朋友玩。', py: 'Wǒ zuótiān wèn tā, tā duì wǒ shuō, tā bú qù, tā jīntiān yào hé xiǎopéngyǒu wán.', vn: 'Hôm qua con hỏi em rồi. Em nói với con là em không đi, hôm nay em muốn chơi với các bạn nhỏ.' }
        ]
      }
    ],
    vocab: [
      { id: 'l11_shihou', zh: '时候', py: 'shíhou', pos: 'dt.', vn: 'lúc, khi', col: ['什么时候'], ex: { zh: '你什么时候能到饭店？', py: 'Nǐ shénme shíhou néng dào fàndiàn?', vn: 'Khi nào em có thể đến nhà hàng?' } },
      { id: 'l11_fandian', zh: '饭店', py: 'fàndiàn', pos: 'dt.', vn: 'nhà hàng, khách sạn', col: ['西安饭店', '去饭店'], ex: { zh: '你什么时候能到饭店？', py: 'Nǐ shénme shíhou néng dào fàndiàn?', vn: 'Khi nào em đến nhà hàng?' } },
      { id: 'l11_zhidao', zh: '知道', py: 'zhīdào', pos: 'đgt.', vn: 'biết, nhận ra', col: ['不知道', '知道不知道'], ex: { zh: '我还不知道。', py: 'Wǒ hái bù zhīdào.', vn: 'Em vẫn chưa biết.' } },
      { id: 'l11_zhengzai', zh: '正在', py: 'zhèngzài', pos: 'phó.', vn: 'đang (làm gì)', col: ['正在找呢', '正在学习', '正在下雪'], ex: { zh: '正在找呢。', py: 'Zhèngzài zhǎo ne.', vn: 'Đang tìm đây ạ.' } },
      { id: 'l11_zhao', zh: '找', py: 'zhǎo', pos: 'đgt.', vn: 'tìm, kiếm', col: ['正在找', '找王老师'], ex: { zh: '正在找呢。', py: 'Zhèngzài zhǎo ne.', vn: 'Đang tìm đây.' } },
      { id: 'l11_kaiche', zh: '开车', py: 'kāichē', pos: 'đgt.', vn: 'lái xe (ô tô)', col: ['没开车', '会开车'], ex: { zh: '你开车没开车？', py: 'Nǐ kāichē méi kāichē?', vn: 'Em có lái xe không?' } },
      { id: 'l11_che', zh: '车', py: 'chē', pos: 'dt.', vn: 'xe', col: ['坐车', '开车', '出租车', '火车'], ex: { zh: '我没开车，坐车呢。', py: 'Wǒ méi kāichē, zuò chē ne.', vn: 'Em không lái xe, đang đi xe.' } },
      { id: 'l11_du', zh: '读', py: 'dú', pos: 'đgt.', vn: 'học, đọc', col: ['读大学', '读书'], ex: { zh: '我读大学呢。', py: 'Wǒ dú dàxué ne.', vn: 'Em đang học đại học.' } },
      { id: 'l11_daxue', zh: '大学', py: 'dàxué', pos: 'dt.', vn: 'đại học', col: ['读大学', '上大学'], ex: { zh: '你还在读大学吗？', py: 'Nǐ hái zài dú dàxué ma?', vn: 'Em vẫn đang học đại học à?' } },
      { id: 'l11_daxuesheng', zh: '大学生', py: 'dàxuéshēng', pos: 'dt.', vn: 'sinh viên', col: ['是大学生'], ex: { zh: '我还是大学生。', py: 'Wǒ hái shì dàxuéshēng.', vn: 'Em vẫn đang là sinh viên.' } },
      { id: 'l11_xue', zh: '学', py: 'xué', pos: 'đgt.', vn: 'học', col: ['学医', '学中文', '学习'], ex: { zh: '我学医。', py: 'Wǒ xué yī.', vn: 'Em học ngành y.' } },
      { id: 'l11_yi', zh: '医', py: 'yī', pos: 'dt.', vn: 'y, y học, y khoa', outOfSyllabus: true, col: ['学医', '医生', '医院'], ex: { zh: '非常忙，我学医。', py: 'Fēicháng máng, wǒ xué yī.', vn: 'Rất bận, em học y.' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình.' },
      { id: 'l11_didi', zh: '弟弟', py: 'dìdi', pos: 'dt.', vn: 'em trai', col: ['姐姐和弟弟'], ex: { zh: '弟弟起床没起床呢？', py: 'Dìdi qǐchuáng méi qǐchuáng ne?', vn: 'Em trai đã dậy chưa?' } },
      { id: 'l11_qichuang', zh: '起床', py: 'qǐchuáng', pos: 'đgt.', vn: 'thức dậy, ngủ dậy', col: ['没起床', '起床了'], ex: { zh: '弟弟起床没起床呢？', py: 'Dìdi qǐchuáng méi qǐchuáng ne?', vn: 'Em đã dậy chưa?' } },
      { id: 'l11_shuijiao', zh: '睡觉', py: 'shuìjiào', pos: 'đgt.', vn: 'ngủ', col: ['在睡觉', '睡了一觉'], ex: { zh: '还在睡觉。', py: 'Hái zài shuìjiào.', vn: 'Vẫn còn đang ngủ.' } },
      { id: 'l11_shui', zh: '睡', py: 'shuì', pos: 'đgt.', vn: 'ngủ', col: ['还睡呢', '睡觉'], ex: { zh: '还睡呢？', py: 'Hái shuì ne?', vn: 'Vẫn còn ngủ à?' } },
      { id: 'l11_nali_there', zh: '那里', py: 'nàlǐ', pos: 'đt.', vn: 'ở kia, chỗ đó', col: ['去那里', '那里卖手机'], ex: { zh: '他今天去不去那里？', py: 'Tā jīntiān qù bu qù nàlǐ?', vn: 'Hôm nay em có đi đến đó không?' } },
      { id: 'l11_nali_where', zh: '哪里', py: 'nǎlǐ', pos: 'đt.', vn: 'đâu, chỗ nào, nơi nào', col: ['去哪里', '在哪里'], ex: { zh: '去哪里？', py: 'Qù nǎlǐ?', vn: 'Đi đâu ạ?' } },
      { id: 'l11_zuotian', zh: '昨天', py: 'zuótiān', pos: 'dt.', vn: 'hôm qua', col: ['昨天下雪了', '昨天问他'], ex: { zh: '我昨天问他。', py: 'Wǒ zuótiān wèn tā.', vn: 'Hôm qua con hỏi em rồi.' } },
      { id: 'l11_wen', zh: '问', py: 'wèn', pos: 'đgt.', vn: 'hỏi', col: ['问问题', '请问', '问一下'], ex: { zh: '我昨天问他。', py: 'Wǒ zuótiān wèn tā.', vn: 'Hôm qua con hỏi em rồi.' } },
      { id: 'l11_shuo', zh: '说', py: 'shuō', pos: 'đgt.', vn: 'nói', col: ['对我说', '说汉语', '说话'], ex: { zh: '他对我说，他不去。', py: 'Tā duì wǒ shuō, tā bú qù.', vn: 'Em nói với con là em không đi.' } },
      { id: 'l11_yao', zh: '要', py: 'yào', pos: 'đtnn. / đgt.', vn: 'cần, muốn, phải (Bài 11, 13) / mất thời gian (Bài 15)', col: ['要去超市', '要一杯茶', '要几个小时'], ex: { zh: '他今天要和小朋友玩。', py: 'Tā jīntiān yào hé xiǎopéngyǒu wán.', vn: 'Hôm nay em muốn chơi với các bạn nhỏ.' } },
      { id: 'l11_xiaopengyou', zh: '小朋友', py: 'xiǎopéngyǒu', pos: 'dt.', vn: 'bạn nhỏ', col: ['和小朋友玩'], ex: { zh: '他今天要和小朋友玩。', py: 'Tā jīntiān yào hé xiǎopéngyǒu wán.', vn: 'Hôm nay em muốn chơi với các bạn nhỏ.' } }
    ],
    grammar: [
      {
        title: '1. Câu hỏi chính phản (正反问)',
        formula: 'X + 不/没 + X？ (X là động từ hoặc tính từ)',
        explanation: 'Lặp lại động từ/tính từ ở dạng khẳng định + phủ định để hỏi (KHÔNG thêm “吗” ở cuối câu!). Động từ dùng “不” hoặc “没”; tính từ dùng “不”.',
        examples: [
          { zh: '它是不是在超市后边？', py: 'Tā shì bu shì zài chāoshì hòubian?', vn: 'Nó có phải ở sau siêu thị không?' },
          { zh: '你去没去学校？', py: 'Nǐ qù méi qù xuéxiào?', vn: 'Bạn đã đến trường chưa?' },
          { zh: '这件衣服贵不贵？', py: 'Zhè jiàn yīfu guì bu guì?', vn: 'Chiếc áo này có đắt không?' }
        ]
      },
      {
        title: '2. Phó từ chỉ thời gian “在/正在” (diễn tả hành động đang diễn ra)',
        formula: '(1) 在/正在 + V   (2) 在/正在 + V + 呢   (3) V + 呢  |  Phủ định: 没(有) + V',
        explanation: 'Biểu thị hành động đang tiến hành hoặc tình huống đang tiếp diễn. Phủ định dùng “没(有)” (không dùng “不正在”).',
        examples: [
          { zh: '学生们在/正在上课呢。', py: 'Xuéshengmen zài/zhèngzài shàngkè ne.', vn: 'Các bạn học sinh đang lên lớp đấy.' },
          { zh: '我在看电视呢。 / 我没买菜，买水果呢。', py: 'Wǒ zài kàn diànshì ne. / Wǒ méi mǎi cài, mǎi shuǐguǒ ne.', vn: 'Tôi đang xem ti vi. / Tôi không mua rau, đang mua hoa quả.' }
        ]
      },
      {
        title: '3. Động từ năng nguyện “要” (能愿动词“要”)',
        formula: 'Chủ ngữ + 要 + Động từ',
        explanation: 'Đặt trước động từ biểu thị mong muốn hoặc dự định sẽ làm việc gì đó.',
        examples: [
          { zh: '他今天要和小朋友玩。', py: 'Tā jīntiān yào hé xiǎopéngyǒu wán.', vn: 'Hôm nay em ấy muốn chơi với các bạn nhỏ.' },
          { zh: '妈妈要去超市。', py: 'Māma yào qù chāoshì.', vn: 'Mẹ định đi siêu thị.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 11, questionType: 'read_fill', hintLevel: 'none', answer: "去不去", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 你____超市？', opts: ['那里', '睡觉', '去不去', '正在'], ans: 2, exp: 'Câu hỏi chính phản: 你去不去超市？(Bạn có đi siêu thị không?)' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 11, questionType: 'read_fill', hintLevel: 'none', answer: "正在", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '她没在看电视，____学习呢。', opts: ['正在', '去不去', '睡觉', '那里'], ans: 0, exp: '正在学习呢 (đang học bài đấy).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 11, questionType: 'read_grammar', hintLevel: 'none', answer: "你去不去学校吗？", rubric: "Nhận diện đúng quy tắc ngữ pháp/trật tự câu của bài học.", q: 'Câu hỏi chính phản nào SAI ngữ pháp?', opts: ['你忙不忙？', '你去不去学校吗？', '这件衣服贵不贵？', '你去没去书店？'], ans: 1, exp: 'Đã dùng câu hỏi chính phản (去不去) thì KHÔNG thêm “吗” ở cuối câu.' }
    ]
  },
  {
    id: 12,
    zh: '昨天下雪了',
    pinyin: 'Zuótiān xià xuě le',
    vn: 'Hôm qua tuyết rơi rồi',
    objectives: [
      'Có thể nghe hiểu và miêu tả được tình hình thời tiết (下雨, 下雪, 冷, 热).',
      'Có thể nghe hiểu và miêu tả ngắn gọn tình trạng bệnh tật (生病, 看病, 吃药).',
      'Nắm vững cách sử dụng của câu phi chủ vị, trợ từ ngữ khí “了” (1) và cấu trúc cảm thán “太……了！”.',
      'Hiểu nét văn hóa “uống nước ấm” (喝热水) của người Trung Quốc.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Vương Nhất Tuyết gọi điện cho Vương Nhất Phi để hỏi thăm tình hình chỗ cô ấy.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '今天天气怎么样？', py: 'Jīntiān tiānqì zěnmeyàng?', vn: 'Hôm nay thời tiết thế nào?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '这里的天不太好，下雨了。', py: 'Zhèlǐ de tiān bú tài hǎo, xià yǔ le.', vn: 'Thời tiết ở đây không ổn lắm, mưa rồi ạ.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '雨大吗？', py: 'Yǔ dà ma?', vn: 'Mưa to không?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '有点儿大，我觉得很冷。', py: 'Yǒudiǎnr dà, wǒ juéde hěn lěng.', vn: 'Hơi to ạ, em cảm thấy rất lạnh.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Tuyết và Dương Đồng Lạc đang trò chuyện trong thang máy công ty.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '昨天下雪了。', py: 'Zuótiān xià xuě le.', vn: 'Hôm qua tuyết rơi rồi.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '是的，太冷了。', py: 'Shì de, tài lěng le.', vn: 'Đúng vậy, trời lạnh quá.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你昨天没来公司，生病了？', py: 'Nǐ zuótiān méi lái gōngsī, shēngbìng le?', vn: 'Hôm qua em không đến công ty, bị ốm à?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '对，我昨天去医院看病了。', py: 'Duì, wǒ zuótiān qù yīyuàn kànbìng le.', vn: 'Vâng, hôm qua em đi bệnh viện khám bệnh.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Hôm qua, bác sĩ Hồ khám bệnh cho Dương Đồng Lạc tại bệnh viện.',
        note: 'Tiểu Ngữ giúp sức: “看看” là hình thức lặp của “看”, biểu thị hành động diễn ra trong thời gian ngắn. Người Trung Quốc thích uống nước ấm (喝热水) vì cho rằng tốt cho sức khỏe.',
        lines: [
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '医生，我病了。', py: 'Yīshēng, wǒ bìng le.', vn: 'Thưa bác sĩ, tôi bị ốm rồi.' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '我看看。你觉得怎么样？', py: 'Wǒ kànkan. Nǐ juéde zěnmeyàng?', vn: 'Để tôi khám xem. Anh cảm thấy thế nào?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我很冷。', py: 'Wǒ hěn lěng.', vn: 'Tôi rất lạnh.' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '好的，吃一点儿药，今天休息半天吧。', py: 'Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.', vn: 'Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '好的。', py: 'Hǎo de.', vn: 'Vâng.' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '回家后再喝些热水。', py: 'Huí jiā hòu zài hē xiē rè shuǐ.', vn: 'Sau khi về nhà nhớ uống thêm ít nước ấm nhé.' }
        ]
      }
    ],
    vocab: [
      { id: 'l12_tianqi', zh: '天气', py: 'tiānqì', pos: 'dt.', vn: 'thời tiết', col: ['今天天气', '天气怎么样'], ex: { zh: '今天天气怎么样？', py: 'Jīntiān tiānqì zěnmeyàng?', vn: 'Hôm nay thời tiết thế nào?' } },
      { id: 'l12_zheli', zh: '这里', py: 'zhèlǐ', pos: 'đt.', vn: 'ở đây, chỗ này', col: ['这里的天', '在这里'], ex: { zh: '这里的天不太好。', py: 'Zhèlǐ de tiān bú tài hǎo.', vn: 'Trời ở đây không đẹp lắm.' } },
      { id: 'l12_tian', zh: '天', py: 'tiān', pos: 'dt. / lượng.', vn: 'thời tiết, trời; ngày (半天)', col: ['半天', '今天', '明天', '昨天'], ex: { zh: '今天休息半天吧。', py: 'Jīntiān xiūxi bàn tiān ba.', vn: 'Hôm nay nghỉ ngơi nửa ngày nhé.' } },
      { id: 'l12_xiayu', zh: '下雨', py: 'xià yǔ', pos: 'cụm đgt.', vn: 'mưa, mưa rơi', col: ['下雨了', '在下雨'], ex: { zh: '下雨了。', py: 'Xià yǔ le.', vn: 'Mưa rồi.' } },
      { id: 'l12_le', zh: '了', py: 'le', pos: 'trợ.', vn: 'rồi (cuối câu chỉ thay đổi - Bài 12; sau động từ chỉ hoàn thành - Bài 14)', col: ['下雨了', '太冷了', '看了一个电影'], ex: { zh: '昨天下雪了。', py: 'Zuótiān xià xuě le.', vn: 'Hôm qua tuyết rơi rồi.' } },
      { id: 'l12_yu', zh: '雨', py: 'yǔ', pos: 'dt.', vn: 'mưa', col: ['下雨', '雨大吗'], ex: { zh: '雨大吗？', py: 'Yǔ dà ma?', vn: 'Mưa to không?' } },
      { id: 'l12_youdianr', zh: '有点儿', py: 'yǒudiǎnr', pos: 'phó.', vn: 'hơi, hơi... một chút (trước tính từ)', col: ['有点儿大', '有点儿冷'], ex: { zh: '有点儿大。', py: 'Yǒudiǎnr dà.', vn: 'Hơi to một chút.' }, tip: 'Phân biệt: 有点儿 + Tính từ (有点儿冷); Động từ + 一点儿 + Danh từ (吃一点儿药).' },
      { id: 'l12_juede', zh: '觉得', py: 'juéde', pos: 'đgt.', vn: 'cảm thấy', col: ['觉得很冷', '觉得怎么样'], ex: { zh: '我觉得很冷。', py: 'Wǒ juéde hěn lěng.', vn: 'Em cảm thấy rất lạnh.' } },
      { id: 'l12_leng', zh: '冷', py: 'lěng', pos: 'tt.', vn: 'lạnh', col: ['很冷', '太冷了', '有点儿冷'], ex: { zh: '是的，太冷了。', py: 'Shì de, tài lěng le.', vn: 'Đúng vậy, lạnh quá.' } },
      { id: 'l12_xue_snow', zh: '雪', py: 'xuě', pos: 'dt.', vn: 'tuyết', col: ['下雪', '下雪了'], ex: { zh: '昨天下雪了。', py: 'Zuótiān xià xuě le.', vn: 'Hôm qua tuyết rơi rồi.' } },
      { id: 'l12_lai', zh: '来', py: 'lái', pos: 'đgt.', vn: 'đến', col: ['来公司', '来我家'], ex: { zh: '你昨天没来公司。', py: 'Nǐ zuótiān méi lái gōngsī.', vn: 'Hôm qua em không đến công ty.' } },
      { id: 'l12_gongsi', zh: '公司', py: 'gōngsī', pos: 'dt.', vn: 'công ty', col: ['来公司', '在公司'], ex: { zh: '你昨天没来公司。', py: 'Nǐ zuótiān méi lái gōngsī.', vn: 'Hôm qua em không đến công ty.' } },
      { id: 'l12_shengbing', zh: '生病', py: 'shēngbìng', pos: 'đgt.', vn: 'ốm, bị ốm, bệnh', col: ['生病了', '生了病'], ex: { zh: '生病了？', py: 'Shēngbìng le?', vn: 'Bị ốm rồi à?' } },
      { id: 'l12_kanbing', zh: '看病', py: 'kànbìng', pos: 'đgt.', vn: 'khám bệnh', col: ['去医院看病'], ex: { zh: '我昨天去医院看病了。', py: 'Wǒ zuótiān qù yīyuàn kànbìng le.', vn: 'Hôm qua em đi bệnh viện khám bệnh.' } },
      { id: 'l12_bing', zh: '病', py: 'bìng', pos: 'đgt.', vn: 'ốm, bị ốm', col: ['我病了', '生病', '看病'], ex: { zh: '医生，我病了。', py: 'Yīshēng, wǒ bìng le.', vn: 'Thưa bác sĩ, tôi bị ốm rồi.' } },
      { id: 'l12_yidianr', zh: '一点儿', py: 'yìdiǎnr', pos: 'sl.', vn: 'một chút, một ít', col: ['吃一点儿药', '喝一点儿水'], ex: { zh: '吃一点儿药。', py: 'Chī yìdiǎnr yào.', vn: 'Uống một ít thuốc.' } },
      { id: 'l12_yao', zh: '药', py: 'yào', pos: 'dt.', vn: 'thuốc', outOfSyllabus: true, col: ['吃药', '一点儿药'], ex: { zh: '吃一点儿药。', py: 'Chī yìdiǎnr yào.', vn: 'Uống một ít thuốc.' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình. Lưu ý: tiếng Trung nói “吃药” (ăn thuốc) cho uống thuốc viên.' },
      { id: 'l12_hui_return', zh: '回', py: 'huí', pos: 'đgt.', vn: 'về, quay về', col: ['回家', '回学校'], ex: { zh: '回家后再喝些热水。', py: 'Huí jiā hòu zài hē xiē rè shuǐ.', vn: 'Sau khi về nhà uống thêm ít nước ấm.' } },
      { id: 'l12_zai_then', zh: '再', py: 'zài', pos: 'phó.', vn: 'sau đó, mới (Bài 12) / lại, thêm lần nữa (Bài 13)', col: ['再喝些热水', '再问一个问题'], ex: { zh: '回家后再喝些热水。', py: 'Huí jiā hòu zài hē xiē rè shuǐ.', vn: 'Về nhà rồi uống thêm ít nước ấm.' } },
      { id: 'l12_he', zh: '喝', py: 'hē', pos: 'đgt.', vn: 'uống', col: ['喝热水', '喝茶', '喝牛奶'], ex: { zh: '多喝热水。', py: 'Duō hē rè shuǐ.', vn: 'Uống nhiều nước ấm.' } },
      { id: 'l12_re', zh: '热', py: 'rè', pos: 'tt.', vn: 'nóng, ấm', col: ['热水', '很热', '太热了'], ex: { zh: '回家后再喝些热水。', py: 'Huí jiā hòu zài hē xiē rè shuǐ.', vn: 'Về nhà rồi uống thêm ít nước ấm.' } },
      { id: 'l12_shui', zh: '水', py: 'shuǐ', pos: 'dt.', vn: 'nước', col: ['热水', '一杯水', '水果'], ex: { zh: '请给我一杯热水。', py: 'Qǐng gěi wǒ yì bēi rè shuǐ.', vn: 'Cho tôi một cốc nước ấm.' } }
    ],
    grammar: [
      {
        title: '1. Câu phi chủ vị (非主谓句)',
        formula: 'Từ / Cụm từ đứng độc lập thành câu',
        explanation: 'Câu được cấu tạo bởi từ hoặc cụm từ, không phân biệt rõ chủ ngữ và vị ngữ, rất thường dùng trong văn nói (thời tiết, cảm thán, chào hỏi).',
        examples: [
          { zh: '下雨了。 / 下雪了。 / 上课了。', py: 'Xià yǔ le. / Xià xuě le. / Shàngkè le.', vn: 'Mưa rồi. / Tuyết rơi rồi. / Vào học rồi.' },
          { zh: '真漂亮！ / 对不起！ / 没关系！', py: 'Zhēn piàoliang! / Duìbuqǐ! / Méi guānxi!', vn: 'Đẹp thật! / Xin lỗi! / Không sao đâu!' }
        ]
      },
      {
        title: '2. Trợ từ ngữ khí “了” (1) (语气助词“了”)',
        formula: 'Câu + 了。  |  Phủ định: 没 + Động từ (bỏ “了”)',
        explanation: 'Đặt ở cuối câu để biểu thị sự thay đổi hoặc xuất hiện tình huống mới. Khi phủ định dùng “没” và LƯỢC BỎ “了”.',
        examples: [
          { zh: '十二点了，吃午饭吧。', py: 'Shí’èr diǎn le, chī wǔfàn ba.', vn: '12 giờ rồi, ăn trưa thôi.' },
          { zh: 'A：弟弟起床了吗？ B：没起床呢。', py: 'A: Dìdi qǐchuáng le ma? B: Méi qǐchuáng ne.', vn: 'A: Em trai dậy chưa? B: Chưa dậy đâu.' }
        ]
      },
      {
        title: '3. Cấu trúc cảm thán “太……了！” (“太……了！”格式)',
        formula: '太 + Tính từ / Động từ tâm lý + 了！',
        explanation: 'Biểu thị cảm thán về mức độ rất cao hoặc sâu sắc.',
        examples: [
          { zh: '太冷了！', py: 'Tài lěng le!', vn: 'Lạnh quá đi!' },
          { zh: '这个杯子太小了。', py: 'Zhège bēizi tài xiǎo le.', vn: 'Cái cốc này nhỏ quá.' },
          { zh: '我们今天太高兴了！', py: 'Wǒmen jīntiān tài gāoxìng le!', vn: 'Hôm nay chúng tôi vui quá!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 12, questionType: 'read_fill', hintLevel: 'none', answer: "雪 / 太", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '外边正在下____，____冷了！', opts: ['雪 / 太', '看 / 了', '怎么样 / 太', '雪 / 看'], ans: 0, exp: '外边正在下雪，太冷了！(Bên ngoài đang có tuyết rơi, lạnh quá!)' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 12, questionType: 'read_fill', hintLevel: 'none', answer: "看", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '王一雪：你昨天去医院____病了吗？ 杨同乐：没有，我今天去。', opts: ['了', '看', '太', '怎么样'], ans: 1, exp: '去医院看病 (đi bệnh viện khám bệnh).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 12, questionType: 'read_situation', hintLevel: 'none', answer: "没起床呢。", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: 'Phủ định của “弟弟起床了吗？” là:', opts: ['没起床了。', '没起床呢。', '不起床了。', '没起床了呢。'], ans: 1, exp: 'Khi phủ định với “没”, không dùng trợ từ “了” cuối câu: 没起床呢。' }
    ]
  },
  {
    id: 13,
    zh: '请给我一杯茶',
    pinyin: 'Qǐng gěi wǒ yì bēi chá',
    vn: 'Cho tôi một cốc trà',
    objectives: [
      'Có thể nghe hiểu và sử dụng được câu có hai tân ngữ (1) với “给” và “问”.',
      'Nắm vững cách sử dụng của động từ năng nguyện “可以”.',
      'Nắm vững cách sử dụng của cấu trúc “động từ + 一下”.',
      'Hiểu về các mẫu câu thường dùng khi gọi đồ ăn, đồ uống.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Bạch Gia Nguyệt hỏi bài cô Vương ở trong lớp sau khi tan học.',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '王老师，我可以再问您一个问题吗？', py: 'Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?', vn: 'Thưa cô Vương, em có thể hỏi thêm cô một câu nữa không ạ?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '可以。你有什么问题？', py: 'Kěyǐ. Nǐ yǒu shénme wèntí?', vn: 'Được chứ. Em có vấn đề gì nào?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '那个小店卖不卖手机？', py: 'Nàge xiǎo diàn mài bu mài shǒujī?', vn: 'Cửa hàng nhỏ kia có bán điện thoại di động không ạ?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '我不知道。你可以打电话问一下。', py: 'Wǒ bù zhīdào. Nǐ kěyǐ dǎ diànhuà wèn yíxià.', vn: 'Cô không biết. Em có thể gọi điện thoại hỏi xem.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Tuyết muốn ăn sáng ở trong quán cà phê.',
        lines: [
          { speaker: '服务员 (Nhân viên phục vụ)', zh: '女士，请坐！您喝什么？', py: 'Nǚshì, qǐng zuò! Nín hē shénme?', vn: 'Mời cô ngồi! Cô uống gì ạ?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我看一下。请给我一杯牛奶。', py: 'Wǒ kàn yíxià. Qǐng gěi wǒ yì bēi niúnǎi.', vn: 'Để tôi xem một chút. Cho tôi một cốc sữa.' },
          { speaker: '服务员 (Nhân viên phục vụ)', zh: '好的。您还要什么？', py: 'Hǎo de. Nín hái yào shénme?', vn: 'Vâng. Cô còn dùng thêm gì nữa không?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我还没吃早饭，再要这个面包和鸡蛋吧。', py: 'Wǒ hái méi chī zǎofàn, zài yào zhège miànbāo hé jīdàn ba.', vn: 'Tôi vẫn chưa ăn sáng, cho tôi cái bánh mì này và trứng nhé.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Lưu Minh đang gọi món ăn ở nhà hàng.',
        lines: [
          { speaker: '服务员 (Nhân viên phục vụ)', zh: '先生，请坐！您要什么？', py: 'Xiānsheng, qǐng zuò! Nín yào shénme?', vn: 'Mời anh ngồi! Anh cần gì ạ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '我要一斤饺子。', py: 'Wǒ yào yì jīn jiǎozi.', vn: 'Cho tôi một cân sủi cảo.' },
          { speaker: '服务员 (Nhân viên phục vụ)', zh: '好的。一斤饺子40个。', py: 'Hǎo de. Yì jīn jiǎozi sìshí gè.', vn: 'Vâng ạ. Một cân sủi cảo có 40 cái.' },
          { speaker: '刘明 (Lưu Minh)', zh: '40个太多了，我要一半吧。', py: 'Sìshí gè tài duō le, wǒ yào yíbàn ba.', vn: '40 cái thì nhiều quá, tôi lấy nửa cân thôi nhé.' },
          { speaker: '服务员 (Nhân viên phục vụ)', zh: '半斤20个。您想喝什么？', py: 'Bàn jīn èrshí gè. Nín xiǎng hē shénme?', vn: 'Nửa cân là 20 cái. Anh muốn uống gì không ạ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '请给我一杯茶吧。', py: 'Qǐng gěi wǒ yì bēi chá ba.', vn: 'Cho tôi một cốc trà nhé.' }
        ]
      }
    ],
    vocab: [
      { id: 'l13_keyi', zh: '可以', py: 'kěyǐ', pos: 'đtnn.', vn: 'có thể, được (cho phép, khả năng)', col: ['可以问吗', '可以坐吗', '不可以'], ex: { zh: '我可以再问您一个问题吗？', py: 'Wǒ kěyǐ zài wèn nín yí gè wèntí ma?', vn: 'Em có thể hỏi thêm cô một câu không ạ?' } },
      { id: 'l13_wenti', zh: '问题', py: 'wèntí', pos: 'dt.', vn: 'câu hỏi, vấn đề', col: ['一个问题', '没问题', '问问题'], ex: { zh: '你有什么问题？', py: 'Nǐ yǒu shénme wèntí?', vn: 'Em có câu hỏi gì?' } },
      { id: 'l13_mai_sell', zh: '卖', py: 'mài', pos: 'đgt.', vn: 'bán', col: ['卖手机', '卖不卖', '买卖'], ex: { zh: '那个小店卖不卖手机？', py: 'Nàge xiǎo diàn mài bu mài shǒujī?', vn: 'Cửa hàng nhỏ kia có bán điện thoại không?' }, tip: 'Chú ý phân biệt: 买 (mǎi - mua, không có 十 ở trên) vs 卖 (mài - bán, có 十 ở trên).' },
      { id: 'l13_dadianhua', zh: '打电话', py: 'dǎ diànhuà', pos: 'cụm đgt.', vn: 'gọi điện thoại', col: ['打电话问一下'], ex: { zh: '你可以打电话问一下。', py: 'Nǐ kěyǐ dǎ diànhuà wèn yíxià.', vn: 'Em có thể gọi điện hỏi xem.' } },
      { id: 'l13_yixia', zh: '一下', py: 'yíxià', pos: 'sl.', vn: 'một chút, thử (sau động từ, hành động nhanh/thử)', col: ['问一下', '看一下', '休息一下'], ex: { zh: '请休息一下。', py: 'Qǐng xiūxi yíxià.', vn: 'Xin hãy nghỉ ngơi một chút.' } },
      { id: 'l13_fuwuyuan', zh: '服务员', py: 'fúwùyuán', pos: 'dt.', vn: 'nhân viên phục vụ, người phục vụ', outOfSyllabus: true, col: ['饭店服务员'], ex: { zh: '服务员：女士，请坐！', py: 'Fúwùyuán: Nǚshì, qǐng zuò!', vn: 'Phục vụ: Mời cô ngồi!' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình.' },
      { id: 'l13_nushi', zh: '女士', py: 'nǚshì', pos: 'dt.', vn: 'bà, cô, quý bà, quý cô', col: ['先生和女士'], ex: { zh: '女士，请坐！', py: 'Nǚshì, qǐng zuò!', vn: 'Thưa quý cô, mời ngồi!' } },
      { id: 'l13_qing', zh: '请', py: 'qǐng', pos: 'đgt.', vn: 'mời, xin, hãy', col: ['请坐', '请问', '请给我'], ex: { zh: '请给我一杯茶吧。', py: 'Qǐng gěi wǒ yì bēi chá ba.', vn: 'Xin cho tôi một cốc trà.' } },
      { id: 'l13_gei', zh: '给', py: 'gěi', pos: 'đgt.', vn: 'đưa cho, cho', col: ['给我', '给安妮一个苹果'], ex: { zh: '请给我一杯牛奶。', py: 'Qǐng gěi wǒ yì bēi niúnǎi.', vn: 'Cho tôi một cốc sữa.' } },
      { id: 'l13_bei', zh: '杯', py: 'bēi', pos: 'dt. / lượng.', vn: 'ly, cốc, tách', col: ['一杯茶', '一杯牛奶', '一杯热水'], ex: { zh: '请给我一杯茶吧。', py: 'Qǐng gěi wǒ yì bēi chá ba.', vn: 'Cho tôi một cốc trà nhé.' } },
      { id: 'l13_zaofan', zh: '早饭', py: 'zǎofàn', pos: 'dt.', vn: 'bữa sáng', col: ['吃早饭'], ex: { zh: '我还没吃早饭。', py: 'Wǒ hái méi chī zǎofàn.', vn: 'Tôi vẫn chưa ăn sáng.' } },
      { id: 'l13_zhege', zh: '这个', py: 'zhège', pos: 'đt.', vn: 'cái này', col: ['这个面包', '这个杯子'], ex: { zh: '再要这个面包和鸡蛋吧。', py: 'Zài yào zhège miànbāo hé jīdàn ba.', vn: 'Lấy thêm cái bánh mì này và trứng gà nhé.' } },
      { id: 'l13_mianbao', zh: '面包', py: 'miànbāo', pos: 'dt.', vn: 'bánh mì', col: ['吃面包', '这个面包'], ex: { zh: '我爱吃面包。', py: 'Wǒ ài chī miànbāo.', vn: 'Tôi thích ăn bánh mì.' } },
      { id: 'l13_jidan', zh: '鸡蛋', py: 'jīdàn', pos: 'dt.', vn: 'trứng gà', col: ['吃鸡蛋', '面包和鸡蛋'], ex: { zh: '再要这个面包和鸡蛋吧。', py: 'Zài yào zhège miànbāo hé jīdàn ba.', vn: 'Lấy thêm bánh mì và trứng gà nhé.' } },
      { id: 'l13_xiansheng', zh: '先生', py: 'xiānsheng', pos: 'dt.', vn: 'anh, ông, ngài, quý ông', col: ['先生，请坐'], ex: { zh: '先生，请坐！您要什么？', py: 'Xiānsheng, qǐng zuò! Nín yào shénme?', vn: 'Mời ông ngồi! Ông dùng gì ạ?' } },
      { id: 'l13_yiban', zh: '一半', py: 'yíbàn', pos: 'số.', vn: 'một nửa', col: ['要一半'], ex: { zh: '40个太多了，我要一半吧。', py: 'Sìshí gè tài duō le, wǒ yào yíbàn ba.', vn: '40 cái nhiều quá, tôi lấy một nửa thôi.' } },
      { id: 'l13_cha', zh: '茶', py: 'chá', pos: 'dt.', vn: 'trà, chè', col: ['一杯茶', '喝茶', '中国茶'], ex: { zh: '请给我一杯茶吧。', py: 'Qǐng gěi wǒ yì bēi chá ba.', vn: 'Cho tôi một cốc trà nhé.' } }
    ],
    grammar: [
      {
        title: '1. Động từ năng nguyện “可以” (能愿动词“可以”)',
        formula: 'Chủ ngữ + 可以 + Động từ',
        explanation: 'Đứng trước động từ để biểu thị khả năng, năng lực hoặc sự cho phép (“có thể, được phép”).',
        examples: [
          { zh: '我可以再问您一个问题吗？', py: 'Wǒ kěyǐ zài wèn nín yí gè wèntí ma?', vn: 'Em có thể hỏi thêm cô một câu không?' },
          { zh: 'A：我可以坐吗？ B：可以，请坐！', py: 'A: Wǒ kěyǐ zuò ma? B: Kěyǐ, qǐng zuò!', vn: 'A: Tôi có thể ngồi không? B: Được chứ, mời ngồi!' }
        ]
      },
      {
        title: '2. Cấu trúc “động từ + 一下” (“动词+一下”结构)',
        formula: 'Động từ + 一下',
        explanation: 'Biểu thị thực hiện hành động một lần, thử làm hoặc diễn ra trong thời gian ngắn, đồng thời làm ngữ khí nhẹ nhàng, lịch sự hơn.',
        examples: [
          { zh: '你可以打电话问一下。', py: 'Nǐ kěyǐ dǎ diànhuà wèn yíxià.', vn: 'Bạn có thể gọi điện hỏi thử xem.' },
          { zh: '请休息一下。 / 你看一下吧。', py: 'Qǐng xiūxi yíxià. / Nǐ kàn yíxià ba.', vn: 'Xin hãy nghỉ một chút. / Bạn xem qua chút nhé.' }
        ]
      },
      {
        title: '3. Câu có hai tân ngữ (1) (双宾语句)',
        formula: 'Chủ ngữ + 给 / 问 + Tân ngữ gián tiếp (người) + Tân ngữ trực tiếp (vật/vấn đề)',
        explanation: 'Động từ “给” (cho) và “问” (hỏi) có thể mang đồng thời 2 tân ngữ: đối tượng nhận đứng trước, sự vật/nội dung đứng sau.',
        examples: [
          { zh: '请给我一杯牛奶。', py: 'Qǐng gěi wǒ yì bēi niúnǎi.', vn: 'Cho tôi một cốc sữa.' },
          { zh: '白家月给安妮一个苹果。', py: 'Bái Jiāyuè gěi Ānnī yí gè píngguǒ.', vn: 'Bạch Gia Nguyệt đưa cho Annie một quả táo.' },
          { zh: '我问老师两个问题。', py: 'Wǒ wèn lǎoshī liǎng gè wèntí.', vn: 'Tôi hỏi cô giáo hai câu hỏi.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 13, questionType: 'read_fill', hintLevel: 'none', answer: "给", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '请____我一杯热水。', opts: ['一下', '可以', '给', '问题'], ans: 2, exp: 'Câu hai tân ngữ với “给”: 请给我一杯热水。' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 13, questionType: 'read_fill', hintLevel: 'none', answer: "可以 / 问题", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'A：我____坐这儿吗？ B：没____，请坐。', opts: ['可以 / 问题', '要 / 一下', '给 / 问题', '可以 / 一下'], ans: 0, exp: '我可以坐这儿吗？— 没问题，请坐！(Tôi ngồi đây được không? — Không vấn đề gì, mời ngồi!)' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 13, questionType: 'read_fill', hintLevel: 'none', answer: "一下", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '你可以去问____。', opts: ['给', '一下', '要', '可以'], ans: 1, exp: 'Cấu trúc động từ + 一下: 问一下 (hỏi thử một chút).' }
    ]
  },
  {
    id: 14,
    zh: '我看了一个电影',
    pinyin: 'Wǒ kànle yí gè diànyǐng',
    vn: 'Mình đã xem một bộ phim',
    objectives: [
      'Có thể nghe hiểu và sử dụng được trợ từ động thái “了” (2) sau động từ để biểu thị hành động đã xảy ra/hoàn thành.',
      'Nắm vững cách dùng của phó từ chỉ phạm vi “都”.',
      'Nắm vững cách dùng cơ bản của một số từ li hợp (上课, 下班, 睡觉, 说话, 生病...).',
      'Hiểu và miêu tả được tình hình học tập (小学, 中学, 大学).'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Bạch Gia Nguyệt và Trần Thiên Trung đang thảo luận về chuyến du lịch ngoại khóa lần trước ở trong lớp sau giờ tan học.',
        note: 'Tiểu Ngữ giúp sức: Trong bài này, “有些” cũng có thể nói là “有的”.',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '你们上火车后看见王老师了吗？', py: 'Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?', vn: 'Sau khi lên tàu các bạn có nhìn thấy cô Vương không?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '没看见。中午车开后，有些人在看书，有些人睡觉了。', py: 'Méi kànjiàn. Zhōngwǔ chē kāi hòu, yǒuxiē rén zài kàn shū, yǒuxiē rén shuìjiào le.', vn: 'Không nhìn thấy đâu. Buổi trưa, sau khi tàu chạy, có một số người đọc sách, một số người ngủ.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '你呢？', py: 'Nǐ ne?', vn: 'Còn bạn thì sao?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '我看了一个电影。', py: 'Wǒ kànle yí gè diànyǐng.', vn: 'Mình đã xem một bộ phim.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Cô Vương Nhất Phi hỏi thăm tình hình học tập của học sinh ở trong lớp học.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '你们会说汉语了，也会写汉字了吗？', py: 'Nǐmen huì shuō Hànyǔ le, yě huì xiě Hànzì le ma?', vn: 'Các em đã biết nói tiếng Trung rồi, cũng đã biết viết chữ Hán rồi phải không?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我们都会写了。', py: 'Wǒmen dōu huì xiě le.', vn: 'Chúng em đều biết viết rồi ạ.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '老师，我听不见。', py: 'Lǎoshī, wǒ tīng bú jiàn.', vn: 'Thưa cô, em không nghe thấy ạ.' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '请大家不要说话！请听老师的问题：你们都会写哪些汉字了？', py: 'Qǐng dàjiā búyào shuōhuà! Qǐng tīng lǎoshī de wèntí: Nǐmen dōu huì xiě nǎxiē Hànzì le?', vn: 'Mọi người đừng nói chuyện! Hãy lắng nghe câu hỏi của cô: Các em đã biết viết những chữ Hán nào rồi?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '我会写这些字了，您看！', py: 'Wǒ huì xiě zhèxiē zì le, nín kàn!', vn: 'Cô xem này, em đã biết viết những chữ này rồi!' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Lưu Minh và Vương Nhất Tuyết đang trò chuyện về tình hình học tập của các con ở trong nhà.',
        note: 'Tiểu Ngữ giúp sức: Ba đại từ “他们” (họ - nam/hỗn hợp), “她们” (họ - chỉ nữ giới), “它们” (chúng - chỉ vật) đều đọc là “tāmen” nhưng nghĩa khác nhau.',
        lines: [
          { speaker: '刘明 (Lưu Minh)', zh: '明年女儿上中学。', py: 'Míngnián nǚ’ér shàng zhōngxué.', vn: 'Sang năm con gái lên trung học.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '对。儿子也上小学了。', py: 'Duì. Érzi yě shàng xiǎoxué le.', vn: 'Đúng vậy. Con trai cũng lên tiểu học.' },
          { speaker: '刘明 (Lưu Minh)', zh: '我们家有了一个中学生。', py: 'Wǒmen jiā yǒule yí gè zhōngxuéshēng.', vn: 'Nhà mình có một học sinh trung học rồi.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '还有了一个小学生。', py: 'Hái yǒule yí gè xiǎoxuéshēng.', vn: 'Còn có thêm một học sinh tiểu học nữa.' },
          { speaker: '刘明 (Lưu Minh)', zh: '上学后，他们都忙了。', py: 'Shàngxué hòu, tāmen dōu máng le.', vn: 'Sau khi vào học, các con đều bận rộn cả.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '是的。太晚了，睡觉吧。', py: 'Shì de. Tài wǎn le, shuìjiào ba.', vn: 'Đúng vậy. Muộn quá rồi, đi ngủ thôi.' }
        ]
      }
    ],
    vocab: [
      { id: 'l14_huoche', zh: '火车', py: 'huǒchē', pos: 'dt.', vn: 'tàu, tàu hỏa, xe lửa', col: ['上火车', '坐火车'], ex: { zh: '你们上火车后看见王老师了吗？', py: 'Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?', vn: 'Lên tàu rồi các bạn có thấy cô Vương không?' } },
      { id: 'l14_zhongwu', zh: '中午', py: 'zhōngwǔ', pos: 'dt.', vn: 'buổi trưa', col: ['中午十二点', '明天中午'], ex: { zh: '中午车开后，有些人在看书。', py: 'Zhōngwǔ chē kāi hòu, yǒuxiē rén zài kàn shū.', vn: 'Buổi trưa sau khi tàu chạy, có người đọc sách.' } },
      { id: 'l14_kai', zh: '开', py: 'kāi', pos: 'đgt.', vn: 'lái, chạy, khởi hành (phương tiện giao thông)', col: ['车开后', '开车'], ex: { zh: '中午车开后。', py: 'Zhōngwǔ chē kāi hòu.', vn: 'Buổi trưa sau khi tàu chạy.' } },
      { id: 'l14_youxie', zh: '有些', py: 'yǒuxiē', pos: 'đt.', vn: 'có một số, có một vài', col: ['有些人'], ex: { zh: '有些人在看书。', py: 'Yǒuxiē rén zài kàn shū.', vn: 'Có một số người đang đọc sách.' } },
      { id: 'l14_youde', zh: '有的', py: 'yǒude', pos: 'đt.', vn: 'có người, có cái', col: ['有的人'], ex: { zh: '有的人在睡觉。', py: 'Yǒude rén zài shuìjiào.', vn: 'Có người đang ngủ.' } },
      { id: 'l14_xie', zh: '写', py: 'xiě', pos: 'đgt.', vn: 'viết', col: ['写汉字', '写字', '会写'], ex: { zh: '我们都会写了。', py: 'Wǒmen dōu huì xiě le.', vn: 'Chúng em đều biết viết rồi.' } },
      { id: 'l14_dou', zh: '都', py: 'dōu', pos: 'phó.', vn: 'đều', col: ['都会', '都去', '都没听见'], ex: { zh: '我们都会写了。', py: 'Wǒmen dōu huì xiě le.', vn: 'Chúng em đều biết viết rồi.' } },
      { id: 'l14_tingjian', zh: '听见', py: 'tīngjiàn', pos: 'đgt.', vn: 'nghe thấy', col: ['没听见', '听见了'], ex: { zh: '他没听见老师说什么。', py: 'Tā méi tīngjiàn lǎoshī shuō shénme.', vn: 'Anh ấy không nghe thấy cô giáo nói gì.' } },
      { id: 'l14_buyao', zh: '不要', py: 'búyào', pos: 'phó.', vn: 'đừng, không được', col: ['不要说话'], ex: { zh: '请大家不要说话！', py: 'Qǐng dàjiā búyào shuōhuà!', vn: 'Xin mọi người đừng nói chuyện!' } },
      { id: 'l14_shuohua', zh: '说话', py: 'shuōhuà', pos: 'đgt.', vn: 'nói chuyện', col: ['不要说话', '说了话'], ex: { zh: '请大家不要说话！', py: 'Qǐng dàjiā búyào shuōhuà!', vn: 'Xin mọi người đừng nói chuyện!' } },
      { id: 'l14_ting', zh: '听', py: 'tīng', pos: 'đgt.', vn: 'nghe', col: ['听见', '听问题', '好听'], ex: { zh: '请听老师的问题。', py: 'Qǐng tīng lǎoshī de wèntí.', vn: 'Xin hãy nghe câu hỏi của cô giáo.' } },
      { id: 'l14_naxie_q', zh: '哪些', py: 'nǎxiē', pos: 'đt.', vn: 'những... nào', col: ['哪些汉字'], ex: { zh: '你们都会写哪些汉字了？', py: 'Nǐmen dōu huì xiě nǎxiē Hànzì le?', vn: 'Các em đã biết viết những chữ Hán nào rồi?' } },
      { id: 'l14_zi', zh: '字', py: 'zì', pos: 'dt.', vn: 'chữ', col: ['汉字', '写字', '名字'], ex: { zh: '我会写这些字了。', py: 'Wǒ huì xiě zhèxiē zì le.', vn: 'Em đã biết viết những chữ này rồi.' } },
      { id: 'l14_hanyu', zh: '汉语', py: 'Hànyǔ', pos: 'danh từ riêng', vn: 'tiếng Trung Quốc, tiếng Hán', proper: true, col: ['说汉语', '学汉语'], ex: { zh: '你们会说汉语了。', py: 'Nǐmen huì shuō Hànyǔ le.', vn: 'Các em đã biết nói tiếng Hán rồi.' } },
      { id: 'l14_hanzi', zh: '汉字', py: 'Hànzì', pos: 'danh từ riêng', vn: 'chữ Hán', proper: true, col: ['写汉字', '学汉字'], ex: { zh: '也会写汉字了吗？', py: 'Yě huì xiě Hànzì le ma?', vn: 'Cũng biết viết chữ Hán rồi chứ?' } },
      { id: 'l14_mingnian', zh: '明年', py: 'míngnián', pos: 'dt.', vn: 'sang năm, năm tới', col: ['明年上中学'], ex: { zh: '明年女儿上中学。', py: 'Míngnián nǚ’ér shàng zhōngxué.', vn: 'Sang năm con gái lên trung học.' } },
      { id: 'l14_zhongxue', zh: '中学', py: 'zhōngxué', pos: 'dt.', vn: 'trường trung học, trung học', col: ['上中学', '中学生'], ex: { zh: '明年女儿上中学。', py: 'Míngnián nǚ’ér shàng zhōngxué.', vn: 'Sang năm con gái học trung học.' } },
      { id: 'l14_xiaoxue', zh: '小学', py: 'xiǎoxué', pos: 'dt.', vn: 'trường tiểu học, tiểu học', col: ['上小学', '小学生'], ex: { zh: '儿子也上小学了。', py: 'Érzi yě shàng xiǎoxué le.', vn: 'Con trai cũng vào tiểu học rồi.' } },
      { id: 'l14_zhongxuesheng', zh: '中学生', py: 'zhōngxuéshēng', pos: 'dt.', vn: 'học sinh trung học', col: ['一个中学生'], ex: { zh: '我们家有了一个中学生。', py: 'Wǒmen jiā yǒule yí gè zhōngxuéshēng.', vn: 'Nhà mình đã có một học sinh trung học.' } },
      { id: 'l14_xiaoxuesheng', zh: '小学生', py: 'xiǎoxuéshēng', pos: 'dt.', vn: 'học sinh tiểu học', col: ['一个小学生'], ex: { zh: '还有了一个小学生。', py: 'Hái yǒule yí gè xiǎoxuéshēng.', vn: 'Còn có thêm một học sinh tiểu học.' } },
      { id: 'l14_shangxue', zh: '上学', py: 'shàngxué', pos: 'đgt.', vn: 'đi học, bắt đầu đi học', col: ['上学后'], ex: { zh: '上学后，他们都忙了。', py: 'Shàngxué hòu, tāmen dōu máng le.', vn: 'Sau khi đi học, các con đều bận cả.' } },
      { id: 'l14_tamen_m', zh: '他们', py: 'tāmen', pos: 'đt.', vn: 'họ, chúng, bọn họ (nam hoặc cả nam & nữ)', col: ['他们都忙了'], ex: { zh: '上学后，他们都忙了。', py: 'Shàngxué hòu, tāmen dōu máng le.', vn: 'Sau khi đi học, họ đều bận rồi.' } },
      { id: 'l14_tamen_f', zh: '她们', py: 'tāmen', pos: 'đt.', vn: 'họ, các chị ấy, các cô ấy (chỉ nhóm nữ)', col: ['她们坐飞机'], ex: { zh: '她们想坐飞机去北京。', py: 'Tāmen xiǎng zuò fēijī qù Běijīng.', vn: 'Họ muốn đi máy bay tới Bắc Kinh.' } },
      { id: 'l14_tamen_it', zh: '它们', py: 'tāmen', pos: 'đt.', vn: 'chúng (ngôi thứ ba số nhiều chỉ vật/con vật)', col: ['它们很漂亮'], ex: { zh: '小猫和小狗，它们都很漂亮。', py: 'Xiǎo māo hé xiǎo gǒu, tāmen dōu hěn piàoliang.', vn: 'Mèo con và chó con, chúng đều rất xinh.' } },
      { id: 'l14_wan_late', zh: '晚', py: 'wǎn', pos: 'tt.', vn: 'muộn, trễ', col: ['太晚了', '很晚'], ex: { zh: '太晚了，睡觉吧。', py: 'Tài wǎn le, shuìjiào ba.', vn: 'Muộn quá rồi, đi ngủ thôi.' } }
    ],
    grammar: [
      {
        title: '1. Trợ từ động thái “了” (2) (动态助词“了”)',
        formula: 'Động từ + 了 + Tân ngữ (thường có số lượng từ/định ngữ)  |  Phủ định: 没 + V (bỏ 了)',
        explanation: 'Đứng ngay SAU động từ để biểu thị hành động đã xảy ra hoặc đã hoàn thành. Phủ định dùng “没” và bỏ “了”.',
        examples: [
          { zh: '我看了一个电影。', py: 'Wǒ kànle yí gè diànyǐng.', vn: 'Mình đã xem một bộ phim.' },
          { zh: '我买了一个新电脑。', py: 'Wǒ mǎile yí gè xīn diànnǎo.', vn: 'Tôi đã mua một chiếc máy tính mới.' },
          { zh: '我昨天没去商店买东西。', py: 'Wǒ zuótiān méi qù shāngdiàn mǎi dōngxi.', vn: 'Hôm qua tôi không đi cửa hàng mua đồ.' }
        ]
      },
      {
        title: '2. Từ li hợp (1) (离合词)',
        formula: 'Hợp: 睡觉 / 上课 / 下班 / 生病 / 说话  ↔  Tách: 睡了觉 / 上了课 / 上中文课 / 下了班 / 生了病 / 说了很多话',
        explanation: 'Một số động từ như 上课, 下课, 上班, 下班, 说话, 读书, 睡觉, 看病, 生病 là từ li hợp (kết cấu động-tân). Khi thêm “了” hoặc định ngữ, phải tách ra và chèn vào giữa (睡了一觉, KHÔNG nói 睡觉了一觉).',
        examples: [
          { zh: '睡了觉 / 睡了一觉', py: 'shuìle jiào / shuìle yí jiào', vn: 'đã ngủ / đã ngủ một giấc' },
          { zh: '上了课 / 上中文课', py: 'shàngle kè / shàng Zhōngwén kè', vn: 'đã học / học tiết tiếng Trung' },
          { zh: '说了话 / 说了很多话', py: 'shuōle huà / shuōle hěn duō huà', vn: 'đã nói chuyện / đã nói rất nhiều' }
        ]
      },
      {
        title: '3. Phó từ chỉ phạm vi “都” (范围副词“都”)',
        formula: 'Đối tượng số nhiều + 都 + (不/没) + Động từ / Tính từ',
        explanation: '“都” biểu thị toàn bộ, tất cả. Đối tượng được bao quát phải đứng TRƯỚC “都”. Khi phủ định hoàn toàn, từ phủ định đứng SAU “都” (都没听见 = tất cả đều không nghe thấy).',
        examples: [
          { zh: '我们都会写了。', py: 'Wǒmen dōu huì xiě le.', vn: 'Chúng em đều biết viết rồi.' },
          { zh: '我和我的朋友们都去。', py: 'Wǒ hé wǒ de péngyoumen dōu qù.', vn: 'Tôi và các bạn tôi đều đi.' },
          { zh: '同学们都没听见。', py: 'Tóngxuémen dōu méi tīngjiàn.', vn: 'Các bạn học đều không nghe thấy.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 14, questionType: 'read_fill', hintLevel: 'none', answer: "了", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '我写____很多汉字。', opts: ['上学', '了', '都', '有的'], ans: 1, exp: 'Trợ từ động thái “了” sau động từ 写: 我写了很多汉字。' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 14, questionType: 'read_situation', hintLevel: 'none', answer: "睡了一觉", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: 'Cách tách từ li hợp “睡觉” nào ĐÚNG?', opts: ['睡觉了觉', '睡了一觉', '睡觉了一觉', '了睡觉'], ans: 1, exp: '睡觉 là từ li hợp, chèn “了一” vào giữa: 睡了一觉.' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 14, questionType: 'read_fill', hintLevel: 'none', answer: "上学 / 都", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '明年____后，他们____忙了。', opts: ['上学 / 都', '听见 / 了', '有的 / 都', '了 / 上学'], ans: 0, exp: '明年上学后，他们都忙了。(Sang năm sau khi đi học, họ đều bận cả.)' }
    ]
  },
  {
    id: 15,
    zh: '大兴机场见！',
    pinyin: 'Dàxīng Jīchǎng jiàn!',
    vn: 'Hẹn gặp ở sân bay Đại Hưng!',
    objectives: [
      'Có thể nghe hiểu và sử dụng các từ ngữ liên quan để diễn đạt ý định và kế hoạch du lịch.',
      'Nắm vững câu ghép đẳng lập “……，还/也……”.',
      'Hiểu về văn hóa bàn ăn và nghi lễ tiếp khách của Trung Quốc (劝饭: mời ăn nhiều chút).',
      'Hiểu về thủ đô Bắc Kinh (北京) và sân bay Đại Hưng (大兴机场).'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lý Văn mời các bạn Trần Thiên Trung, Bạch Gia Nguyệt thưởng thức món ăn Trung Quốc tại nhà mình.',
        note: 'Tiểu Ngữ giúp sức: Mời người khác ăn nhiều hơn (“大家多吃点儿”) là một nét văn hóa bàn ăn của Trung Quốc, thể hiện sự nhiệt tình và hiếu khách.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '你们爱吃哪个菜？', py: 'Nǐmen ài chī nǎge cài?', vn: 'Các bạn thích món ăn nào?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我喜欢这个，也喜欢那个。', py: 'Wǒ xǐhuan zhège, yě xǐhuan nàge.', vn: 'Mình thích món này, cũng thích món kia nữa.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '这些菜都好吃，还很好看。', py: 'Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.', vn: 'Những món ăn này đều ngon, còn rất đẹp mắt nữa.' },
          { speaker: '李文 (Lý Văn)', zh: '我爱吃中国菜，也喜欢做。大家多吃点儿。', py: 'Wǒ ài chī Zhōngguó cài, yě xǐhuan zuò. Dàjiā duō chī diǎnr.', vn: 'Mình thích ăn món Trung Quốc, cũng rất thích nấu nữa. Mọi người ăn nhiều một chút nhé.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Mọi người vừa ăn vừa thảo luận về kế hoạch kỳ nghỉ tại nhà Lý Văn.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '你们都想去哪儿？', py: 'Nǐmen dōu xiǎng qù nǎr?', vn: 'Các bạn đều muốn đi đâu vậy?' },
          { speaker: '安妮 (Annie)', zh: '去年我和男朋友去了西安，今年我想去北京。', py: 'Qùnián wǒ hé nánpéngyou qùle Xī’ān, jīnnián wǒ xiǎng qù Běijīng.', vn: 'Năm ngoái mình và bạn trai đã đi Tây An, năm nay mình muốn đi Bắc Kinh.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '前几年我去了西安，非常好玩儿。今年我也想去北京。', py: 'Qián jǐ nián wǒ qùle Xī’ān, fēicháng hǎowánr. Jīnnián wǒ yě xiǎng qù Běijīng.', vn: 'Mấy năm trước mình đã đi Tây An, rất vui. Năm nay mình cũng muốn đi Bắc Kinh.' },
          { speaker: '李文 (Lý Văn)', zh: '我和王老师都是北京人，北京非常漂亮。', py: 'Wǒ hé Wáng lǎoshī dōu shì Běijīng rén, Běijīng fēicháng piàoliang.', vn: 'Mình và cô Vương đều là người Bắc Kinh, Bắc Kinh rất đẹp.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Bạch Gia Nguyệt, Annie và cô Vương đang nói chuyện về việc đi du lịch Bắc Kinh ở bên ngoài lớp học.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '你们的飞机到北京要几个小时？', py: 'Nǐmen de fēijī dào Běijīng yào jǐ gè xiǎoshí?', vn: 'Chuyến bay của các em đến Bắc Kinh mất mấy tiếng?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '九个小时。', py: 'Jiǔ gè xiǎoshí.', vn: '9 tiếng ạ.' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '我家人都在北京，星期天我姐姐也有时间，她可以去机场接你们，你们也可以住我家。', py: 'Wǒ jiārén dōu zài Běijīng, Xīngqītiān wǒ jiějie yě yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐmen, nǐmen yě kěyǐ zhù wǒ jiā.', vn: 'Người nhà cô đều ở Bắc Kinh, Chủ nhật chị gái cô cũng có thời gian, chị ấy có thể đi sân bay đón các em, các em cũng có thể ở nhà cô.' },
          { speaker: '安妮 (Annie)', zh: '我们星期日早上八点到大兴机场，早不早？', py: 'Wǒmen Xīngqīrì zǎoshang bā diǎn dào Dàxīng Jīchǎng, zǎo bu zǎo?', vn: '8 giờ sáng Chủ nhật chúng em đã đến sân bay Đại Hưng, có sớm không cô?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '不早。', py: 'Bù zǎo.', vn: 'Không sớm đâu.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '谢谢老师！那我们和您姐姐在大兴机场见！', py: 'Xièxie lǎoshī! Nà wǒmen hé nín jiějie zài Dàxīng Jīchǎng jiàn!', vn: 'Cảm ơn cô ạ! Vậy chúng em hẹn gặp chị cô ở sân bay Đại Hưng nhé!' }
        ]
      }
    ],
    vocab: [
      { id: 'l15_ai', zh: '爱', py: 'ài', pos: 'đgt.', vn: 'thích, yêu thích', col: ['爱吃', '爱喝茶'], ex: { zh: '我爱吃中国菜。', py: 'Wǒ ài chī Zhōngguó cài.', vn: 'Mình thích ăn món Trung Quốc.' } },
      { id: 'l15_nage_q', zh: '哪个', py: 'nǎge', pos: 'đt.', vn: 'cái nào, nào', col: ['哪个菜', '哪个电影院'], ex: { zh: '你们爱吃哪个菜？', py: 'Nǐmen ài chī nǎge cài?', vn: 'Các bạn thích ăn món nào?' } },
      { id: 'l15_qunian', zh: '去年', py: 'qùnián', pos: 'dt.', vn: 'năm ngoái', col: ['去年去了西安'], ex: { zh: '去年我和男朋友去了西安。', py: 'Qùnián wǒ hé nánpéngyou qùle Xī’ān.', vn: 'Năm ngoái mình và bạn trai đã đi Tây An.' } },
      { id: 'l15_nanpengyou', zh: '男朋友', py: 'nánpéngyou', pos: 'dt.', vn: 'bạn trai, người yêu', col: ['我男朋友', '女朋友'], ex: { zh: '去年我和男朋友去了西安。', py: 'Qùnián wǒ hé nánpéngyou qùle Xī’ān.', vn: 'Năm ngoái mình và bạn trai đã đi Tây An.' } },
      { id: 'l15_nian', zh: '年', py: 'nián', pos: 'dt.', vn: 'năm', col: ['今年', '去年', '明年', '前几年'], ex: { zh: '前几年我去了西安。', py: 'Qián jǐ nián wǒ qùle Xī’ān.', vn: 'Mấy năm trước mình đã đi Tây An.' } },
      { id: 'l15_haowanr', zh: '好玩儿', py: 'hǎowánr', pos: 'tt.', vn: 'vui, thích, thú vị', col: ['非常好玩儿'], ex: { zh: '前几年我去了西安，非常好玩儿。', py: 'Qián jǐ nián wǒ qùle Xī’ān, fēicháng hǎowánr.', vn: 'Mấy năm trước mình đi Tây An, cực kỳ vui.' } },
      { id: 'l15_xian', zh: '西安', py: 'Xī’ān', pos: 'danh từ riêng', vn: 'Tây An', proper: true, col: ['去西安', '西安饭店'], ex: { zh: '去年我和男朋友去了西安。', py: 'Qùnián wǒ hé nánpéngyou qùle Xī’ān.', vn: 'Năm ngoái mình và bạn trai đã đi Tây An.' } },
      { id: 'l15_beijing', zh: '北京', py: 'Běijīng', pos: 'danh từ riêng', vn: 'Bắc Kinh', proper: true, col: ['北京人', '去北京'], ex: { zh: '北京非常漂亮。', py: 'Běijīng fēicháng piàoliang.', vn: 'Bắc Kinh rất đẹp.' } },
      { id: 'l15_feiji', zh: '飞机', py: 'fēijī', pos: 'dt.', vn: 'máy bay', col: ['坐飞机'], ex: { zh: '你们的飞机到北京要几个小时？', py: 'Nǐmen de fēijī dào Běijīng yào jǐ gè xiǎoshí?', vn: 'Chuyến bay của các em đến Bắc Kinh mất mấy tiếng?' } },
      { id: 'l15_xiaoshi', zh: '小时', py: 'xiǎoshí', pos: 'dt.', vn: 'tiếng đồng hồ, giờ (khoảng thời gian)', col: ['九个小时', '几个小时'], ex: { zh: '要几个小时？— 九个小时。', py: 'Yào jǐ gè xiǎoshí? — Jiǔ gè xiǎoshí.', vn: 'Mất mấy tiếng? — 9 tiếng.' }, tip: 'Phân biệt: 点 (mốc giờ trên đồng hồ: 九点 = 9 giờ) vs 小时 (khoảng thời gian: 九个小时 = 9 tiếng).' },
      { id: 'l15_jiaren', zh: '家人', py: 'jiārén', pos: 'dt.', vn: 'người nhà', col: ['我家人'], ex: { zh: '我家人都在北京。', py: 'Wǒ jiārén dōu zài Běijīng.', vn: 'Người nhà cô đều ở Bắc Kinh.' } },
      { id: 'l15_shijian', zh: '时间', py: 'shíjiān', pos: 'dt.', vn: 'thời gian', col: ['有时间', '没有时间'], ex: { zh: '星期天我姐姐也有时间。', py: 'Xīngqītiān wǒ jiějie yě yǒu shíjiān.', vn: 'Chủ nhật chị gái cô cũng có thời gian.' } },
      { id: 'l15_jichang', zh: '机场', py: 'jīchǎng', pos: 'dt.', vn: 'sân bay', outOfSyllabus: true, col: ['去机场', '大兴机场'], ex: { zh: '她可以去机场接你们。', py: 'Tā kěyǐ qù jīchǎng jiē nǐmen.', vn: 'Chị ấy có thể ra sân bay đón các em.' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình.' },
      { id: 'l15_jie', zh: '接', py: 'jiē', pos: 'đgt.', vn: 'đón, tiếp đón', outOfSyllabus: true, col: ['去机场接你们'], ex: { zh: '她可以去机场接你们。', py: 'Tā kěyǐ qù jīchǎng jiē nǐmen.', vn: 'Chị ấy có thể ra sân bay đón các em.' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình.' },
      { id: 'l15_zhu', zh: '住', py: 'zhù', pos: 'đgt.', vn: 'ở, cư trú', col: ['住我家'], ex: { zh: '你们也可以住我家。', py: 'Nǐmen yě kěyǐ zhù wǒ jiā.', vn: 'Các em cũng có thể ở nhà cô.' } },
      { id: 'l15_zao', zh: '早', py: 'zǎo', pos: 'tt.', vn: 'sớm', col: ['早不早', '不早', '早上'], ex: { zh: '早上八点到大兴机场，早不早？', py: 'Zǎoshang bā diǎn dào Dàxīng Jīchǎng, zǎo bu zǎo?', vn: '8 giờ sáng đến sân bay Đại Hưng có sớm không?' } },
      { id: 'l15_daxingjichang', zh: '大兴机场', py: 'Dàxīng Jīchǎng', pos: 'danh từ riêng', vn: 'sân bay Đại Hưng', proper: true, col: ['大兴机场见'], ex: { zh: '那我们和您姐姐在大兴机场见！', py: 'Nà wǒmen hé nín jiějie zài Dàxīng Jīchǎng jiàn!', vn: 'Vậy chúng em hẹn gặp chị cô ở sân bay Đại Hưng nhé!' } }
    ],
    grammar: [
      {
        title: '1. Câu ghép đẳng lập “……，还/也……” (并列复句)',
        formula: 'Vế câu 1，还 / 也 + Vế câu 2',
        explanation: 'Câu ghép đẳng lập kết nối hai vế câu song song, bổ sung thông tin cho nhau bằng phó từ “还” (còn) hoặc “也” (cũng).',
        examples: [
          { zh: '我喜欢这个，也喜欢那个。', py: 'Wǒ xǐhuan zhège, yě xǐhuan nàge.', vn: 'Mình thích cái này, cũng thích cái kia.' },
          { zh: '王老师是北京人，李文也是北京人。', py: 'Wáng lǎoshī shì Běijīng rén, Lǐ Wén yě shì Běijīng rén.', vn: 'Cô Vương là người Bắc Kinh, Lý Văn cũng là người Bắc Kinh.' },
          { zh: '我喜欢喝中国茶，还喜欢吃中国菜。', py: 'Wǒ xǐhuan hē Zhōngguó chá, hái xǐhuan chī Zhōngguó cài.', vn: 'Tôi thích uống trà Trung Quốc, còn thích ăn món Trung Quốc nữa.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 15, questionType: 'read_fill', hintLevel: 'none', answer: "都", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '这本书有15课，我们____学了。', opts: ['爱', '时间', '早不早', '都'], ans: 3, exp: 'Quyển sách này có 15 bài, chúng ta ĐỀU (都) đã học rồi.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 15, questionType: 'read_fill', hintLevel: 'none', answer: "爱", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '我的家人都____喝茶。', opts: ['爱', '时间', '飞机', '早不早'], ans: 0, exp: '我的家人都爱喝茶 (Người nhà tôi đều thích uống trà).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 15, questionType: 'read_fill', hintLevel: 'none', answer: "飞机 / 时间", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '她们想坐____去北京，你们呢？— 我们没有____，不能出去玩。', opts: ['飞机 / 时间', '时间 / 飞机', '早不早 / 时间', '爱 / 飞机'], ans: 0, exp: '坐飞机去北京 (đi máy bay tới Bắc Kinh); 没有时间 (không có thời gian).' }
    ]
  }
);
