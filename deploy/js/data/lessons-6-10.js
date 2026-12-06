/**
 * Giáo trình New HSK 1 (新HSK教程1 — HSK 1 3.0)
 * Official Lessons 6 to 10 — strictly faithful to the provided PDF textbook.
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};
window.TCN.data.lessons = window.TCN.data.lessons || [];

window.TCN.data.lessons.push(
  {
    id: 6,
    zh: '你的手机号是多少？',
    pinyin: 'Nǐ de shǒujīhào shì duōshao?',
    vn: 'Số điện thoại di động của bạn là bao nhiêu?',
    objectives: [
      'Có thể nghe hiểu số điện thoại di động và sử dụng chúng để gọi điện (đọc từng chữ số, số “1” đọc là “yāo”).',
      'Có thể nghe hiểu và sử dụng được hai hoặc nhiều cụm động từ để diễn đạt mục đích hoặc cách thức của hành động (câu liên động).',
      'Nắm vững cách dùng của động từ năng nguyện “想”.',
      'Nắm vững cách dùng của đại từ nghi vấn “怎么” để hỏi về phương thức thực hiện hành động.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lý Văn đang hỏi xin số điện thoại di động của Bạch Gia Nguyệt trong khuôn viên trường.',
        note: 'Tiểu Ngữ giúp sức: Hiện nay người ta cũng dùng “电话” thay cho “手机”. Số điện thoại cần đọc từng chữ số một; riêng số “1” phải đọc là “yāo”.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '家月，你的手机号是多少？', py: 'Jiāyuè, nǐ de shǒujīhào shì duōshao?', vn: 'Gia Nguyệt, số điện thoại di động của bạn là bao nhiêu?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我的手机号是 +33 601493190。', py: 'Wǒ de shǒujīhào shì sān sān liù líng yāo sì jiǔ sān yāo jiǔ líng.', vn: 'Số điện thoại di động của mình là +33 601493190.' },
          { speaker: '李文 (Lý Văn)', zh: '我的手机号是 +86 13552721160。', py: 'Wǒ de shǒujīhào shì bā liù yāo sān wǔ wǔ èr qī èr yāo yāo liù líng.', vn: 'Số của mình là +86 13552721160.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '好的。', py: 'Hǎo de.', vn: 'Ừ.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Bạch Gia Nguyệt và Trần Thiên Trung đang trò chuyện trong lớp sau khi tan học.',
        lines: [
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '家月，明天你去哪儿？', py: 'Jiāyuè, míngtiān nǐ qù nǎr?', vn: 'Gia Nguyệt, ngày mai bạn đi đâu?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我想去超市买东西。', py: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.', vn: 'Mình muốn đi siêu thị mua đồ.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '你去超市买什么？', py: 'Nǐ qù chāoshì mǎi shénme?', vn: 'Bạn đi siêu thị mua gì vậy?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我想买些牛奶。', py: 'Wǒ xiǎng mǎi xiē niúnǎi.', vn: 'Mình muốn mua ít sữa.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Gia đình Vương Nhất Tuyết đang bàn về kế hoạch cho bữa tối cuối tuần ở trong nhà.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '星期天我们去哪儿吃晚饭？', py: 'Xīngqītiān wǒmen qù nǎr chī wǎnfàn?', vn: 'Chủ nhật này nhà mình đi đâu ăn tối nhỉ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '我还想去西安饭店。', py: 'Wǒ hái xiǎng qù Xī’ān Fàndiàn.', vn: 'Bố vẫn muốn đến nhà hàng Tây An.' },
          { speaker: '刘小雪 (Lưu Tiểu Tuyết)', zh: '那边的包子非常好吃，我想吃包子。', py: 'Nàbiān de bāozi fēicháng hǎochī, wǒ xiǎng chī bāozi.', vn: 'Bánh bao ở đó rất ngon, con muốn ăn bánh bao.' },
          { speaker: '刘小明 (Lưu Tiểu Minh)', zh: '妈妈，我想吃米饭，不想吃包子。', py: 'Māma, wǒ xiǎng chī mǐfàn, bù xiǎng chī bāozi.', vn: 'Mẹ ơi, con muốn ăn cơm, không muốn ăn bánh bao đâu.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '好的。我们怎么去？', py: 'Hǎo de. Wǒmen zěnme qù?', vn: 'Được thôi. Chúng ta đi thế nào nhỉ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '坐出租车去。', py: 'Zuò chūzūchē qù.', vn: 'Đi taxi nhé.' }
        ]
      }
    ],
    vocab: [
      { id: 'l6_shouji', zh: '手机', py: 'shǒujī', pos: 'dt.', vn: 'điện thoại di động', col: ['手机号', '新手机'], ex: { zh: '你的手机号是多少？', py: 'Nǐ de shǒujīhào shì duōshao?', vn: 'Số điện thoại di động của bạn là bao nhiêu?' } },
      { id: 'l6_dianhua', zh: '电话', py: 'diànhuà', pos: 'dt.', vn: 'điện thoại (máy cố định / nói chung)', col: ['打电话', '电话号'], ex: { zh: '你可以打电话问一下。', py: 'Nǐ kěyǐ dǎ diànhuà wèn yíxià.', vn: 'Bạn có thể gọi điện hỏi xem.' } },
      { id: 'l6_mingtian', zh: '明天', py: 'míngtiān', pos: 'dt.', vn: 'ngày mai', col: ['明天见', '明天上午'], ex: { zh: '明天你去哪儿？', py: 'Míngtiān nǐ qù nǎr?', vn: 'Ngày mai bạn đi đâu?' } },
      { id: 'l6_qu', zh: '去', py: 'qù', pos: 'đgt.', vn: 'đi', col: ['去超市', '去北京', '去哪儿'], ex: { zh: '我想去超市买东西。', py: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.', vn: 'Mình muốn đi siêu thị mua đồ.' } },
      { id: 'l6_nar', zh: '哪儿', py: 'nǎr', pos: 'đt.', vn: 'đâu, chỗ nào, nơi nào', col: ['去哪儿', '在哪儿'], ex: { zh: '星期天我们去哪儿吃晚饭？', py: 'Xīngqītiān wǒmen qù nǎr chī wǎnfàn?', vn: 'Chủ nhật chúng ta đi đâu ăn tối?' } },
      { id: 'l6_chaoshi', zh: '超市', py: 'chāoshì', pos: 'dt.', vn: 'siêu thị', col: ['去超市', '一家超市'], ex: { zh: '我想去超市买东西。', py: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.', vn: 'Mình muốn đi siêu thị mua đồ.' } },
      { id: 'l6_mai', zh: '买', py: 'mǎi', pos: 'đgt.', vn: 'mua', col: ['买东西', '买菜', '买牛奶'], ex: { zh: '你去超市买什么？', py: 'Nǐ qù chāoshì mǎi shénme?', vn: 'Bạn đi siêu thị mua gì?' } },
      { id: 'l6_dongxi', zh: '东西', py: 'dōngxi', pos: 'dt.', vn: 'đồ, đồ đạc', col: ['买东西', '一些东西'], ex: { zh: '我想去超市买东西。', py: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.', vn: 'Mình muốn đi siêu thị mua đồ.' }, tip: 'Khi nghĩa là "đồ đạc", chữ 西 đọc thanh nhẹ (dōngxi).' },
      { id: 'l6_xie', zh: '些', py: 'xiē', pos: 'lượng.', vn: 'một ít, một vài', col: ['买些牛奶', '喝些热水'], ex: { zh: '我想买些牛奶。', py: 'Wǒ xiǎng mǎi xiē niúnǎi.', vn: 'Mình muốn mua ít sữa.' } },
      { id: 'l6_niunai', zh: '牛奶', py: 'niúnǎi', pos: 'dt.', vn: 'sữa (bò)', col: ['一杯牛奶', '买牛奶'], ex: { zh: '我想买些牛奶。', py: 'Wǒ xiǎng mǎi xiē niúnǎi.', vn: 'Mình muốn mua ít sữa.' } },
      { id: 'l6_chi', zh: '吃', py: 'chī', pos: 'đgt.', vn: 'ăn', col: ['吃饭', '吃晚饭', '好吃'], ex: { zh: '我想吃包子。', py: 'Wǒ xiǎng chī bāozi.', vn: 'Con muốn ăn bánh bao.' } },
      { id: 'l6_wanfan', zh: '晚饭', py: 'wǎnfàn', pos: 'dt.', vn: 'bữa tối', col: ['吃晚饭'], ex: { zh: '我们去西安饭店吃晚饭。', py: 'Wǒmen qù Xī’ān Fàndiàn chī wǎnfàn.', vn: 'Chúng ta đến nhà hàng Tây An ăn tối.' } },
      { id: 'l6_nabian', zh: '那边', py: 'nàbiān', pos: 'đt.', vn: 'bên kia, chỗ đó', col: ['这边', '那边的包子'], ex: { zh: '那边的包子非常好吃。', py: 'Nàbiān de bāozi fēicháng hǎochī.', vn: 'Bánh bao ở đó rất ngon.' } },
      { id: 'l6_baozi', zh: '包子', py: 'bāozi', pos: 'dt.', vn: 'bánh bao (có nhân)', col: ['吃包子', '大包子'], ex: { zh: '那边的包子非常好吃。', py: 'Nàbiān de bāozi fēicháng hǎochī.', vn: 'Bánh bao ở đó rất ngon.' } },
      { id: 'l6_feichang', zh: '非常', py: 'fēicháng', pos: 'phó.', vn: 'rất, vô cùng, cực kỳ', col: ['非常好吃', '非常忙', '非常漂亮'], ex: { zh: '那边的包子非常好吃。', py: 'Nàbiān de bāozi fēicháng hǎochī.', vn: 'Bánh bao ở đó vô cùng ngon.' } },
      { id: 'l6_haochi', zh: '好吃', py: 'hǎochī', pos: 'tt.', vn: 'ngon', col: ['非常好吃', '不太好吃'], ex: { zh: '那边的包子非常好吃。', py: 'Nàbiān de bāozi fēicháng hǎochī.', vn: 'Bánh bao ở đó rất ngon.' } },
      { id: 'l6_mifan', zh: '米饭', py: 'mǐfàn', pos: 'dt.', vn: 'cơm (cơm trắng)', col: ['吃米饭'], ex: { zh: '我想吃米饭。', py: 'Wǒ xiǎng chī mǐfàn.', vn: 'Con muốn ăn cơm trắng.' } },
      { id: 'l6_zenme', zh: '怎么', py: 'zěnme', pos: 'đt.', vn: 'thế nào, bằng cách nào, như thế nào', col: ['怎么去', '怎么做'], ex: { zh: '我们怎么去？', py: 'Wǒmen zěnme qù?', vn: 'Chúng ta đi bằng cách nào?' } },
      { id: 'l6_zuo', zh: '坐', py: 'zuò', pos: 'đgt.', vn: 'ngồi; đi (xe, tàu, máy bay...)', col: ['坐出租车', '坐飞机', '请坐'], ex: { zh: '坐出租车去。', py: 'Zuò chūzūchē qù.', vn: 'Đi bằng xe taxi.' } },
      { id: 'l6_chuzuche', zh: '出租车', py: 'chūzūchē', pos: 'dt.', vn: 'xe taxi', col: ['坐出租车'], ex: { zh: '我们坐出租车去西安饭店。', py: 'Wǒmen zuò chūzūchē qù Xī’ān Fàndiàn.', vn: 'Chúng tôi đi taxi tới nhà hàng Tây An.' } },
      { id: 'l6_xianfandian', zh: '西安饭店', py: 'Xī’ān Fàndiàn', pos: 'danh từ riêng', vn: 'nhà hàng Tây An', proper: true, col: ['去西安饭店'], ex: { zh: '我还想去西安饭店。', py: 'Wǒ hái xiǎng qù Xī’ān Fàndiàn.', vn: 'Bố vẫn muốn đến nhà hàng Tây An.' } }
    ],
    grammar: [
      {
        title: '1. Động từ năng nguyện “想” (能愿动词“想”)',
        formula: 'Chủ ngữ + 想 / 不想 + Động từ',
        explanation: '“想” đặt trước động từ để biểu thị mong muốn hoặc dự định làm việc gì đó.',
        examples: [
          { zh: '我想去超市。', py: 'Wǒ xiǎng qù chāoshì.', vn: 'Tôi muốn đi siêu thị.' },
          { zh: '我哥哥不想休息。', py: 'Wǒ gēge bù xiǎng xiūxi.', vn: 'Anh trai tôi không muốn nghỉ ngơi.' }
        ]
      },
      {
        title: '2. Câu liên động (1) (连动句)',
        formula: 'Chủ ngữ + V1 (đi đâu / phương tiện) + V2 (mục đích / hành động)',
        explanation: 'Câu liên động có vị ngữ gồm hai hay nhiều cụm động từ nối tiếp nhau theo trình tự hợp lý: (1) Chỉ mục đích hành động (去超市买东西); (2) Chỉ phương thức hành động (坐出租车去西安饭店).',
        examples: [
          { zh: '我想去超市买东西。', py: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.', vn: 'Mình muốn đi siêu thị mua đồ.' },
          { zh: '我们去西安饭店吃晚饭。', py: 'Wǒmen qù Xī’ān Fàndiàn chī wǎnfàn.', vn: 'Chúng ta đến nhà hàng Tây An ăn tối.' },
          { zh: '她坐出租车去超市。', py: 'Tā zuò chūzūchē qù chāoshì.', vn: 'Cô ấy đi taxi đến siêu thị.' }
        ]
      },
      {
        title: '3. Đại từ nghi vấn “怎么” (疑问代词“怎么”)',
        formula: 'Chủ ngữ + 怎么 + Động từ？',
        explanation: '“怎么” đặt trước động từ dùng để hỏi về phương thức, cách thức thực hiện hành động.',
        examples: [
          { zh: '我们怎么去？', py: 'Wǒmen zěnme qù?', vn: 'Chúng ta đi thế nào?' },
          { zh: '她怎么去超市？', py: 'Tā zěnme qù chāoshì?', vn: 'Cô ấy đi siêu thị bằng cách nào?' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 6, questionType: 'read_fill', hintLevel: 'none', answer: "去 / 买", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền hai từ thích hợp: 我想____超市____牛奶。', opts: ['去 / 买', '坐 / 买', '吃 / 去', '多少 / 买'], ans: 0, exp: 'Câu liên động chỉ mục đích: 我想去超市买牛奶 (Tôi muốn đi siêu thị mua sữa).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 6, questionType: 'read_fill', hintLevel: 'none', answer: "坐", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 我们____出租车去西安饭店吃晚饭。', opts: ['去', '买', '坐', '多少'], ans: 2, exp: 'Đi bằng phương tiện giao thông dùng động từ “坐”: 坐出租车.' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 6, questionType: 'read_situation', hintLevel: 'none', answer: "yāo", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: 'Trong số điện thoại 13552721160, chữ số “1” được đọc là gì?', opts: ['yī', 'yāo', 'yí', 'èr'], ans: 1, exp: 'Khi đọc số điện thoại, số “1” luôn đọc là “yāo” để tránh nhầm với số 7 (qī).' }
    ]
  },
  {
    id: 7,
    zh: '我晚上六点半下班',
    pinyin: 'Wǒ wǎnshang liù diǎn bàn xiàbān',
    vn: 'Em tan làm lúc 6 rưỡi tối',
    objectives: [
      'Có thể nghe hiểu và miêu tả được thời gian xảy ra sự việc (giờ “点”, phút “分”, rưỡi “半”, buổi trong ngày).',
      'Nắm vững cách dùng trợ từ ngữ khí “吧” (1) khi đưa ra lời đề nghị, thương lượng.',
      'Nắm vững cách dùng trợ từ ngữ khí “呢” (2) để xác nhận sự việc.',
      'Nắm vững vị trí của phó từ và từ ngữ chỉ thời gian khi làm trạng ngữ.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Bạch Gia Nguyệt và Annie đang nói chuyện điện thoại.',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vn: 'Bây giờ là mấy giờ rồi?' },
          { speaker: '安妮 (Annie)', zh: '早上八点四十。', py: 'Zǎoshang bā diǎn sìshí.', vn: '8 giờ 40 sáng.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我上午十点十分有课。', py: 'Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.', vn: 'Mình có tiết học lúc 10 giờ 10 phút sáng.' },
          { speaker: '安妮 (Annie)', zh: '好的，我们下午两点见吧。', py: 'Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba.', vn: 'Ừ, vậy chúng ta gặp nhau lúc 2 giờ chiều nhé.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Lý Văn gặp Bạch Gia Nguyệt trong khuôn viên trường.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '下午我想去电影院看电影，你去吗？', py: 'Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ qù ma?', vn: 'Chiều nay mình muốn đi xem phim ở rạp chiếu phim. Bạn có đi không?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我不想去，下午还有事。', py: 'Wǒ bù xiǎng qù, xiàwǔ hái yǒu shì.', vn: 'Mình không muốn đi. Chiều nay mình còn có việc.' },
          { speaker: '李文 (Lý Văn)', zh: '好的。明天呢？', py: 'Hǎo de. Míngtiān ne?', vn: 'Ừ. Vậy ngày mai thì sao?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我明天下午两点还上课呢，四点半下课。', py: 'Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne, sì diǎn bàn xiàkè.', vn: '2 giờ chiều mai mình phải lên lớp, 4 giờ rưỡi tan học.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Vương Nhất Tuyết đang gọi điện cho Lưu Minh ở trong phòng làm việc.',
        note: 'Tiểu Ngữ giúp sức: Khi “里” là phương vị từ đứng sau danh từ (家里, 超市里) đọc thanh nhẹ “li”; trong “里边” đọc thanh ba “lǐ”.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '喂，你在哪儿呢？', py: 'Wèi, nǐ zài nǎr ne?', vn: 'A lô, anh đang ở đâu thế?' },
          { speaker: '刘明 (Lưu Minh)', zh: '我在家里呢。', py: 'Wǒ zài jiā li ne.', vn: 'Anh đang ở nhà.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我晚上六点半下班。', py: 'Wǒ wǎnshang liù diǎn bàn xiàbān.', vn: 'Em tan làm lúc 6 rưỡi tối.' },
          { speaker: '刘明 (Lưu Minh)', zh: '我八点去医院上班。', py: 'Wǒ bā diǎn qù yīyuàn shàngbān.', vn: '8 giờ anh đến bệnh viện làm việc.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '好的，你去店里买些菜吧。', py: 'Hǎo de, nǐ qù diàn li mǎi xiē cài ba.', vn: 'Vâng, anh ra cửa hàng mua ít thức ăn nhé.' },
          { speaker: '刘明 (Lưu Minh)', zh: '好，我十分钟后去。', py: 'Hǎo, wǒ shí fēnzhōng hòu qù.', vn: 'Ừ, 10 phút nữa anh đi.' }
        ]
      }
    ],
    vocab: [
      { id: 'l7_xianzai', zh: '现在', py: 'xiànzài', pos: 'dt.', vn: 'bây giờ, hiện tại', col: ['现在几点', '现在有事'], ex: { zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vn: 'Bây giờ mấy giờ?' } },
      { id: 'l7_dian', zh: '点', py: 'diǎn', pos: 'lượng.', vn: 'giờ', col: ['几点', '两点半', '八点'], ex: { zh: '我们下午两点见吧。', py: 'Wǒmen xiàwǔ liǎng diǎn jiàn ba.', vn: 'Chiều 2 giờ chúng ta gặp nhau nhé.' } },
      { id: 'l7_zaoshang', zh: '早上', py: 'zǎoshang', pos: 'dt.', vn: 'buổi sáng, sáng sớm', col: ['早上八点', '早上好'], ex: { zh: '早上八点四十。', py: 'Zǎoshang bā diǎn sìshí.', vn: '8 giờ 40 sáng.' } },
      { id: 'l7_shangwu', zh: '上午', py: 'shàngwǔ', pos: 'dt.', vn: 'buổi sáng (trước trưa)', col: ['上午十点', '明天上午'], ex: { zh: '我上午十点十分有课。', py: 'Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.', vn: 'Buổi sáng 10 giờ 10 mình có tiết.' } },
      { id: 'l7_fen', zh: '分', py: 'fēn', pos: 'lượng.', vn: 'phút', col: ['十分', '零五分'], ex: { zh: '十点十分', py: 'shí diǎn shí fēn', vn: '10 giờ 10 phút' } },
      { id: 'l7_ke', zh: '课', py: 'kè', pos: 'dt.', vn: 'tiết học, giờ học', col: ['有课', '上课', '下课', '中文课'], ex: { zh: '我上午十点十分有课。', py: 'Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.', vn: 'Sáng 10 giờ 10 mình có tiết học.' } },
      { id: 'l7_xiawu', zh: '下午', py: 'xiàwǔ', pos: 'dt.', vn: 'buổi chiều', col: ['下午两点', '明天下午'], ex: { zh: '下午我想去电影院看电影。', py: 'Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng.', vn: 'Chiều nay mình muốn đi rạp xem phim.' } },
      { id: 'l7_jian', zh: '见', py: 'jiàn', pos: 'đgt.', vn: 'gặp, gặp mặt', col: ['再见', '两点见', '大兴机场见'], ex: { zh: '我们下午两点见吧。', py: 'Wǒmen xiàwǔ liǎng diǎn jiàn ba.', vn: 'Chiều 2 giờ chúng ta gặp nhé.' } },
      { id: 'l7_ba', zh: '吧', py: 'ba', pos: 'trợ.', vn: 'nhé, đi (đề nghị, gợi ý, thương lượng)', col: ['走吧', '见吧', '买些菜吧'], ex: { zh: '你去店里买些菜吧。', py: 'Nǐ qù diàn li mǎi xiē cài ba.', vn: 'Anh ra cửa hàng mua ít thức ăn nhé.' } },
      { id: 'l7_dianyingyuan', zh: '电影院', py: 'diànyǐngyuàn', pos: 'dt.', vn: 'rạp chiếu phim, rạp chiếu bóng', col: ['去电影院', '一家电影院'], ex: { zh: '下午我想去电影院看电影。', py: 'Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng.', vn: 'Chiều nay mình muốn đi rạp xem phim.' } },
      { id: 'l7_kan', zh: '看', py: 'kàn', pos: 'đgt.', vn: 'xem, nhìn, đọc', col: ['看电影', '看书', '看电视', '看病'], ex: { zh: '下午我想去电影院看电影。', py: 'Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng.', vn: 'Chiều nay mình muốn đi rạp xem phim.' } },
      { id: 'l7_dianying', zh: '电影', py: 'diànyǐng', pos: 'dt.', vn: 'phim, điện ảnh', col: ['看电影', '一个电影'], ex: { zh: '我看了一个电影。', py: 'Wǒ kànle yí gè diànyǐng.', vn: 'Mình đã xem một bộ phim.' } },
      { id: 'l7_shi', zh: '事', py: 'shì', pos: 'dt.', vn: 'việc, sự việc', col: ['有事', '没事'], ex: { zh: '下午还有事。', py: 'Xiàwǔ hái yǒu shì.', vn: 'Buổi chiều còn có việc.' } },
      { id: 'l7_shangke', zh: '上课', py: 'shàngkè', pos: 'đgt.', vn: 'lên lớp, đi học', col: ['去上课', '上了课'], ex: { zh: '我明天下午两点还上课呢。', py: 'Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne.', vn: '2 giờ chiều mai mình vẫn lên lớp.' } },
      { id: 'l7_ban', zh: '半', py: 'bàn', pos: 'số.', vn: 'một nửa, rưỡi', col: ['六点半', '四点半', '半天', '一半'], ex: { zh: '我晚上六点半下班。', py: 'Wǒ wǎnshang liù diǎn bàn xiàbān.', vn: 'Em tan làm lúc 6 rưỡi tối.' } },
      { id: 'l7_xiake', zh: '下课', py: 'xiàkè', pos: 'đgt.', vn: 'tan học', col: ['四点半下课', '下课后'], ex: { zh: '四点半下课。', py: 'Sì diǎn bàn xiàkè.', vn: '4 giờ rưỡi tan học.' } },
      { id: 'l7_zai', zh: '在', py: 'zài', pos: 'đgt. / giới. / phó.', vn: 'ở, tại (Bài 7, 8) / đang (Bài 11)', col: ['在家里', '在学校学习', '在看书'], ex: { zh: '我在家里呢。', py: 'Wǒ zài jiā li ne.', vn: 'Anh đang ở nhà.' } },
      { id: 'l7_li', zh: '里', py: 'li/lǐ', pos: 'dt.', vn: 'trong, bên trong', col: ['家里', '店里', '医院里'], ex: { zh: '我在家里呢。', py: 'Wǒ zài jiā li ne.', vn: 'Anh đang ở nhà.' } },
      { id: 'l7_wanshang', zh: '晚上', py: 'wǎnshang', pos: 'dt.', vn: 'buổi tối', col: ['晚上六点半', '晚上七点'], ex: { zh: '我晚上六点半下班。', py: 'Wǒ wǎnshang liù diǎn bàn xiàbān.', vn: 'Em tan làm lúc 6 rưỡi tối.' } },
      { id: 'l7_yiyuan', zh: '医院', py: 'yīyuàn', pos: 'dt.', vn: 'bệnh viện', col: ['大医院', '去医院', '在医院工作'], ex: { zh: '我八点去医院上班。', py: 'Wǒ bā diǎn qù yīyuàn shàngbān.', vn: '8 giờ anh đến bệnh viện làm việc.' } },
      { id: 'l7_shangban', zh: '上班', py: 'shàngbān', pos: 'đgt.', vn: 'đi làm, vào ca', col: ['去上班', '下班'], ex: { zh: '我八点去医院上班。', py: 'Wǒ bā diǎn qù yīyuàn shàngbān.', vn: '8 giờ anh đến bệnh viện làm việc.' } },
      { id: 'l7_dian_shop', zh: '店', py: 'diàn', pos: 'dt.', vn: 'cửa hàng, cửa tiệm', col: ['店里', '小店', '书店', '商店'], ex: { zh: '你去店里买些菜吧。', py: 'Nǐ qù diàn li mǎi xiē cài ba.', vn: 'Anh ra cửa hàng mua ít thức ăn nhé.' } },
      { id: 'l7_fenzhong', zh: '分钟', py: 'fēnzhōng', pos: 'lượng.', vn: 'phút (khoảng thời gian)', col: ['十分钟', '五分钟后'], ex: { zh: '我十分钟后去。', py: 'Wǒ shí fēnzhōng hòu qù.', vn: '10 phút nữa anh đi.' } },
      { id: 'l7_hou', zh: '后', py: 'hòu', pos: 'dt.', vn: 'sau, sau đó', col: ['十分钟后', '上学后', '回家后'], ex: { zh: '我十分钟后去。', py: 'Wǒ shí fēnzhōng hòu qù.', vn: '10 phút nữa anh đi.' } }
    ],
    grammar: [
      {
        title: '1. Cách diễn đạt thời gian (2) (时间的表达)',
        formula: '[Buổi: 早上/上午/中午/下午/晚上] + [Số giờ]点 + [Số phút]分 / 半',
        explanation: 'Giờ chẵn dùng “点”; có phút dùng “分”. Khi phút là “十分” không được lược bỏ “分”; khi phút dưới 10 cần đọc thêm “零” (22:05 = 二十二点零五). Danh từ chỉ buổi đặt trước giờ.',
        examples: [
          { zh: '二十一点十分 (21:10) / 二十二点零五 (22:05)', py: 'èrshíyī diǎn shí fēn / èrshí’èr diǎn líng wǔ', vn: '21:10 / 22:05' },
          { zh: '下午两点半 / 晚上九点十分', py: 'xiàwǔ liǎng diǎn bàn / wǎnshang jiǔ diǎn shí fēn', vn: '2 giờ rưỡi chiều / 9 giờ 10 tối' }
        ]
      },
      {
        title: '2. Trợ từ ngữ khí “吧” (1) (语气助词“吧”)',
        formula: 'Câu đề nghị + 吧。',
        explanation: '“吧” đọc thanh nhẹ (ba), đứng cuối câu để biểu thị đề nghị, gợi ý, bàn bạc hoặc yêu cầu nhẹ nhàng.',
        examples: [
          { zh: '我们下午三点见吧。', py: 'Wǒmen xiàwǔ sān diǎn jiàn ba.', vn: 'Chiều 3 giờ chúng ta gặp nhé.' },
          { zh: '我们去西安饭店吃晚饭吧。', py: 'Wǒmen qù Xī’ān Fàndiàn chī wǎnfàn ba.', vn: 'Chúng ta đến nhà hàng Tây An ăn tối đi.' }
        ]
      },
      {
        title: '3. Vị trí của phó từ và từ ngữ chỉ thời gian làm trạng ngữ',
        formula: 'Chủ ngữ + [Từ thời gian] + [Phó từ] + Động từ / Tính từ',
        explanation: 'Trong tiếng Trung, phó từ (很, 不, 也, 还...) và từ ngữ chỉ thời gian làm trạng ngữ thường đứng TRƯỚC động từ hoặc tính từ (từ thời gian cũng có thể đứng đầu câu trước chủ ngữ).',
        examples: [
          { zh: '她上午十点半上课。', py: 'Tā shàngwǔ shí diǎn bàn shàngkè.', vn: 'Sáng 10 giờ rưỡi cô ấy lên lớp.' },
          { zh: '我不想去。', py: 'Wǒ bù xiǎng qù.', vn: 'Tôi không muốn đi.' }
        ]
      },
      {
        title: '4. Trợ từ ngữ khí “呢” (2) (语气助词“呢”)',
        formula: 'Câu trần thuật + 呢。',
        explanation: 'Đặt ở cuối câu trần thuật để nhấn mạnh hoặc xác nhận một sự thực, tình huống đang tồn tại.',
        examples: [
          { zh: '我明天下午两点还上课呢。', py: 'Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne.', vn: '2 giờ chiều mai mình vẫn còn lên lớp đấy.' },
          { zh: '李文晚上还有事呢。', py: 'Lǐ Wén wǎnshang hái yǒu shì ne.', vn: 'Tối nay Lý Văn vẫn còn việc đấy.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 7, questionType: 'read_fill', hintLevel: 'none', answer: "课", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 她星期天没有____。', opts: ['医院', '课', '现在', '见'], ans: 1, exp: '没有课 (không có tiết học).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 7, questionType: 'read_fill', hintLevel: 'none', answer: "十二点半 / 见", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '我们中午____下课，下午两点____吧。', opts: ['十二点半 / 见', '现在 / 课', '医院 / 见', '课 / 现在'], ans: 0, exp: '12 giờ rưỡi tan học, 2 giờ chiều gặp nhau nhé.' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 7, questionType: 'read_grammar', hintLevel: 'none', answer: "二十二点零五", rubric: "Nhận diện đúng quy tắc ngữ pháp/trật tự câu của bài học.", q: '22:05 đọc đúng theo quy tắc giáo trình là:', opts: ['二十二点五', '二十二点零五', '二十二点半', '二十二点五分'], ans: 1, exp: 'Khi số phút dưới 10 cần đọc thêm “零”: 二十二点零五.' }
    ]
  },
  {
    id: 8,
    zh: '我爸爸也在医院工作',
    pinyin: 'Wǒ bàba yě zài yīyuàn gōngzuò',
    vn: 'Bố em cũng làm việc ở bệnh viện',
    objectives: [
      'Có thể nghe hiểu và miêu tả được thông tin về vị trí, địa điểm (phương vị từ 上、下、里、外、前、后、外边).',
      'Nắm vững cách dùng của giới từ “在” để chỉ địa điểm diễn ra hành động.',
      'Nắm vững cách dùng của động từ năng nguyện “能”.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Bạch Gia Nguyệt và Trần Thiên Trung đến thăm nhà Vương Nhất Phi.',
        note: 'Tiểu Ngữ giúp sức: Lượng từ có thể kết hợp trực tiếp với đại từ chỉ thị (这只小猫).',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '房间外有一只小猫。', py: 'Fángjiān wài yǒu yì zhī xiǎo māo.', vn: 'Bên ngoài phòng có một con mèo nhỏ.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '我没看见，它在哪儿呢？', py: 'Wǒ méi kànjiàn, tā zài nǎr ne?', vn: 'Mình không nhìn thấy, nó ở đâu thế?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '它在桌子下呢。', py: 'Tā zài zhuōzi xià ne.', vn: 'Nó ở dưới cái bàn kia.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '这只小猫真漂亮！', py: 'Zhè zhī xiǎo māo zhēn piàoliang!', vn: 'Con mèo nhỏ này xinh thật!' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Bạch Gia Nguyệt gọi điện thoại cho Lý Văn ở trong lớp sau khi tan học.',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我们在哪儿见呢？', py: 'Wǒmen zài nǎr jiàn ne?', vn: 'Chúng mình gặp nhau ở đâu nhỉ?' },
          { speaker: '李文 (Lý Văn)', zh: '在学校书店前见吧。', py: 'Zài xuéxiào shūdiàn qián jiàn ba.', vn: 'Ở trước cửa hiệu sách của trường nhé.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '好的。下午两点你能到吗？', py: 'Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?', vn: 'Ừ. 2 giờ chiều bạn đến được không?' },
          { speaker: '李文 (Lý Văn)', zh: '我能到。我在学校吃午饭。', py: 'Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn.', vn: 'Mình đến được. Mình ăn trưa ở trường.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Lưu Minh đang trò chuyện với đồng nghiệp của anh là bác sĩ Hồ ở trong bệnh viện.',
        note: 'Tiểu Ngữ giúp sức: “小 + họ” (như 小胡) là cách xưng hô thân mật với người ít tuổi hơn mình.',
        lines: [
          { speaker: '刘明 (Lưu Minh)', zh: '小胡，还没吃饭呢？', py: 'Xiǎo Hú, hái méi chī fàn ne?', vn: 'Tiểu Hồ, em vẫn chưa ăn cơm à?' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '没吃呢。', py: 'Méi chī ne.', vn: 'Em chưa ăn ạ.' },
          { speaker: '刘明 (Lưu Minh)', zh: '大医院病人多，医生非常忙。', py: 'Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.', vn: 'Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận.' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '是的。我爸爸也在医院工作，他也非常忙。', py: 'Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.', vn: 'Vâng. Bố em cũng làm việc ở bệnh viện, ông ấy cũng bận lắm.' },
          { speaker: '刘明 (Lưu Minh)', zh: '你家有两个医生？', py: 'Nǐ jiā yǒu liǎng gè yīshēng?', vn: 'Nhà em có hai bác sĩ cơ à?' },
          { speaker: '胡医生 (Bác sĩ Hồ)', zh: '对。', py: 'Duì.', vn: 'Vâng.' }
        ]
      }
    ],
    vocab: [
      { id: 'l8_fangjian', zh: '房间', py: 'fángjiān', pos: 'dt.', vn: 'căn phòng', col: ['房间里', '房间外'], ex: { zh: '房间外有一只小猫。', py: 'Fángjiān wài yǒu yì zhī xiǎo māo.', vn: 'Bên ngoài phòng có một con mèo nhỏ.' } },
      { id: 'l8_wai', zh: '外', py: 'wài', pos: 'dt.', vn: 'ngoài, bên ngoài', col: ['房间外', '书店外', '外边'], ex: { zh: '我们去书店外吧。', py: 'Wǒmen qù shūdiàn wài ba.', vn: 'Chúng ta ra ngoài hiệu sách đi.' } },
      { id: 'l8_zhi', zh: '只', py: 'zhī', pos: 'lượng.', vn: 'con (chim, chó, mèo, hổ...)', col: ['一只小猫', '一只小狗'], ex: { zh: '这只小猫真漂亮！', py: 'Zhè zhī xiǎo māo zhēn piàoliang!', vn: 'Con mèo nhỏ này xinh thật!' } },
      { id: 'l8_xiao', zh: '小', py: 'xiǎo', pos: 'tt.', vn: 'nhỏ, bé', col: ['小猫', '小狗', '小学', '小店'], ex: { zh: '这只小猫真漂亮！', py: 'Zhè zhī xiǎo māo zhēn piàoliang!', vn: 'Con mèo nhỏ này xinh thật!' } },
      { id: 'l8_mao', zh: '猫', py: 'māo', pos: 'dt.', vn: 'mèo', col: ['小猫', '一只猫'], ex: { zh: '房间里有一只小猫。', py: 'Fángjiān li yǒu yì zhī xiǎo māo.', vn: 'Trong phòng có một con mèo nhỏ.' } },
      { id: 'l8_mei', zh: '没', py: 'méi', pos: 'phó.', vn: 'không, chưa', col: ['没看见', '没吃', '没去'], ex: { zh: '我没看见。', py: 'Wǒ méi kànjiàn.', vn: 'Mình không nhìn thấy.' } },
      { id: 'l8_kanjian', zh: '看见', py: 'kànjiàn', pos: 'đgt.', vn: 'nhìn thấy, trông thấy', col: ['没看见', '看见了'], ex: { zh: '我没看见，它在哪儿呢？', py: 'Wǒ méi kànjiàn, tā zài nǎr ne?', vn: 'Mình không thấy, nó ở đâu thế?' } },
      { id: 'l8_zhuozi', zh: '桌子', py: 'zhuōzi', pos: 'dt.', vn: 'bàn, cái bàn', col: ['桌子上', '桌子下'], ex: { zh: '它在桌子下呢。', py: 'Tā zài zhuōzi xià ne.', vn: 'Nó ở dưới cái bàn kia.' } },
      { id: 'l8_xia', zh: '下', py: 'xià', pos: 'dt. / đgt.', vn: 'dưới, bên dưới (Bài 8) / rơi (mưa, tuyết - Bài 12)', col: ['桌子下', '下雨', '下雪'], ex: { zh: '它在桌子下呢。', py: 'Tā zài zhuōzi xià ne.', vn: 'Nó ở dưới bàn kia.' } },
      { id: 'l8_piaoliang', zh: '漂亮', py: 'piàoliang', pos: 'tt.', vn: 'đẹp, xinh đẹp', col: ['真漂亮', '非常漂亮'], ex: { zh: '这只小猫真漂亮！', py: 'Zhè zhī xiǎo māo zhēn piàoliang!', vn: 'Con mèo nhỏ này xinh thật!' } },
      { id: 'l8_xuexiao', zh: '学校', py: 'xuéxiào', pos: 'dt.', vn: 'trường học', col: ['在学校', '去学校'], ex: { zh: '我在学校吃午饭。', py: 'Wǒ zài xuéxiào chī wǔfàn.', vn: 'Mình ăn trưa ở trường.' } },
      { id: 'l8_shudian', zh: '书店', py: 'shūdiàn', pos: 'dt.', vn: 'hiệu sách, nhà sách', col: ['学校书店', '书店前'], ex: { zh: '在学校书店前见吧。', py: 'Zài xuéxiào shūdiàn qián jiàn ba.', vn: 'Gặp trước hiệu sách trường nhé.' } },
      { id: 'l8_qian', zh: '前', py: 'qián', pos: 'dt.', vn: 'phía trước', col: ['书店前', '前边', '前几年'], ex: { zh: '在学校书店前见吧。', py: 'Zài xuéxiào shūdiàn qián jiàn ba.', vn: 'Gặp trước cửa hiệu sách trường nhé.' } },
      { id: 'l8_neng', zh: '能', py: 'néng', pos: 'đtnn.', vn: 'có thể (năng lực, điều kiện)', col: ['能到', '不能去', '能穿'], ex: { zh: '下午两点你能到吗？', py: 'Xiàwǔ liǎng diǎn nǐ néng dào ma?', vn: '2 giờ chiều bạn đến được không?' } },
      { id: 'l8_dao', zh: '到', py: 'dào', pos: 'đgt.', vn: 'đến', col: ['能到', '到学校', '到北京'], ex: { zh: '我能到。', py: 'Wǒ néng dào.', vn: 'Mình đến được.' } },
      { id: 'l8_wufan', zh: '午饭', py: 'wǔfàn', pos: 'dt.', vn: 'bữa trưa', col: ['吃午饭'], ex: { zh: '我在学校吃午饭。', py: 'Wǒ zài xuéxiào chī wǔfàn.', vn: 'Mình ăn trưa ở trường.' } },
      { id: 'l8_fan', zh: '饭', py: 'fàn', pos: 'dt.', vn: 'cơm', col: ['吃饭', '做饭', '早饭', '午饭', '晚饭'], ex: { zh: '小胡，还没吃饭呢？', py: 'Xiǎo Hú, hái méi chī fàn ne?', vn: 'Tiểu Hồ, em vẫn chưa ăn cơm à?' } },
      { id: 'l8_bingren', zh: '病人', py: 'bìngrén', pos: 'dt.', vn: 'bệnh nhân', outOfSyllabus: true, col: ['病人多'], ex: { zh: '大医院病人多。', py: 'Dà yīyuàn bìngrén duō.', vn: 'Bệnh viện lớn bệnh nhân đông.' }, tip: 'Trong Bảng từ vựng cuối sách có dấu ★ (từ vượt khung HSK 1, bổ trợ bài khóa).' },
      { id: 'l8_yisheng', zh: '医生', py: 'yīshēng', pos: 'dt.', vn: 'bác sĩ', col: ['胡医生', '两个医生'], ex: { zh: '你家有两个医生？', py: 'Nǐ jiā yǒu liǎng gè yīshēng?', vn: 'Nhà em có hai bác sĩ à?' } },
      { id: 'l8_huyisheng', zh: '胡医生', py: 'Hú yīshēng', pos: 'danh từ riêng', vn: 'bác sĩ Hồ', proper: true, col: ['小胡'], ex: { zh: '胡医生的爸爸在医院工作。', py: 'Hú yīshēng de bàba zài yīyuàn gōngzuò.', vn: 'Bố của bác sĩ Hồ làm việc ở bệnh viện.' } }
    ],
    grammar: [
      {
        title: '1. Phương vị từ (方位词)',
        formula: 'Danh từ + 上 / 下 / 里 / 外 / 前 / 后 / 外边',
        explanation: 'Phương vị từ đặt SAU danh từ để diễn đạt phương hướng, vị trí (ngược với tiếng Việt: 桌子上 = trên bàn).',
        examples: [
          { zh: '房间里有一只小猫。', py: 'Fángjiān li yǒu yì zhī xiǎo māo.', vn: 'Trong phòng có một con mèo nhỏ.' },
          { zh: '小雪的手机在桌子上呢。', py: 'Xiǎoxuě de shǒujī zài zhuōzi shang ne.', vn: 'Điện thoại của Tiểu Tuyết ở trên bàn kia.' }
        ]
      },
      {
        title: '2. Giới từ “在” (介词“在”)',
        formula: 'Chủ ngữ + 在 + Địa điểm + Động từ',
        explanation: 'Cụm giới từ “在 + nơi chốn” đứng TRƯỚC động từ để biểu thị hành động diễn ra ở đâu (không đặt sau động từ như tiếng Việt).',
        examples: [
          { zh: '我在学校吃午饭。', py: 'Wǒ zài xuéxiào chī wǔfàn.', vn: 'Mình ăn trưa ở trường.' },
          { zh: '他爸爸在医院工作。', py: 'Tā bàba zài yīyuàn gōngzuò.', vn: 'Bố anh ấy làm việc ở bệnh viện.' },
          { zh: '你在哪儿买菜？', py: 'Nǐ zài nǎr mǎi cài?', vn: 'Bạn mua rau ở đâu?' }
        ]
      },
      {
        title: '3. Động từ năng nguyện “能” (能愿动词“能”)',
        formula: 'Chủ ngữ + 能 / 不能 + Động từ',
        explanation: '“能” đứng trước động từ biểu thị năng lực, điều kiện khách quan hoặc khả năng thực hiện việc gì đó.',
        examples: [
          { zh: '下午两点你能到吗？', py: 'Xiàwǔ liǎng diǎn nǐ néng dào ma?', vn: '2 giờ chiều bạn đến được không?' },
          { zh: '我不能去学校吃午饭。', py: 'Wǒ bù néng qù xuéxiào chī wǔfàn.', vn: 'Tôi không thể đến trường ăn trưa.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 8, questionType: 'read_fill', hintLevel: 'none', answer: "在", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 胡医生的爸爸____医院工作。', opts: ['哪儿', '在', '桌子', '能'], ans: 1, exp: 'Cấu trúc 在 + địa điểm + động từ: 在医院工作 (làm việc ở bệnh viện).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 8, questionType: 'read_fill', hintLevel: 'none', answer: "能", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '我下午两点____到学校。', opts: ['哪儿', '桌子', '书店', '能'], ans: 3, exp: '能到 (có thể đến được).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 8, questionType: 'read_fill', hintLevel: 'none', answer: "哪儿 / 桌子", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '陈天中：小猫在____呢？ 白家月：小猫在____下。', opts: ['哪儿 / 桌子', '书店 / 能', '在 / 桌子', '哪儿 / 书店'], ans: 0, exp: '小猫在哪儿呢？— 小猫在桌子下。(Mèo con ở đâu? — Ở dưới bàn.)' }
    ]
  },
  {
    id: 9,
    zh: '我明天上午在学校学习',
    pinyin: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí',
    vn: 'Sáng mai mình học ở trường',
    objectives: [
      'Có thể nghe hiểu và sử dụng được câu tồn hiện với “有/是” để diễn đạt sự tồn tại.',
      'Nắm vững trật tự của từ ngữ chỉ thời gian và từ ngữ chỉ nơi chốn khi cùng làm trạng ngữ (Thời gian → Nơi chốn → Hành động).',
      'Nắm vững cách dùng tiền tố “第” biểu thị số thứ tự.',
      'Hiểu về các hoạt động giải trí cuối tuần.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lý Văn và Bạch Gia Nguyệt đang trò chuyện ở trong khuôn viên trường.',
        note: 'Tiểu Ngữ giúp sức: “前边” có thể uốn lưỡi thành “前边儿”. “边” là hậu tố đọc thanh nhẹ (bian), là danh từ đọc “biān”. Trong văn nói “那个” có thể đọc “nèige”.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '学校前边有一家电影院。', py: 'Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.', vn: 'Phía trước trường học có một rạp chiếu phim.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '对。我们晚上去那个电影院看电影吧。', py: 'Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.', vn: 'Đúng vậy. Tối chúng mình đến đó xem phim nhé.' },
          { speaker: '李文 (Lý Văn)', zh: '好！我们七点在电影院外边见，好吗？', py: 'Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?', vn: 'Được, chúng mình gặp nhau lúc 7 giờ ở bên ngoài rạp chiếu phim, được không?' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '好的，晚上七点见！', py: 'Hǎo de, wǎnshang qī diǎn jiàn!', vn: 'Ừ, tối 7 giờ gặp nhau nhé.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Bạch Gia Nguyệt đang trò chuyện với Trần Thiên Trung ở trong lớp sau khi tan học.',
        note: 'Tiểu Ngữ giúp sức: Khi “上” đứng sau danh từ chỉ vị trí (椅子上, 书上) đọc thanh nhẹ “shang”; khi chỉ vị trí cao/thứ tự/thời gian trước (上方, 上半年) đọc thanh 4 “shàng”.',
        lines: [
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '椅子上有一本中文书，那是谁的书？', py: 'Yǐzi shang yǒu yì běn Zhōngwén shū, nà shì shéi de shū?', vn: 'Có một quyển sách tiếng Trung Quốc ở trên ghế. Đó là sách của ai vậy?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '是我的书，谢谢。这是我的第二本中文书。', py: 'Shì wǒ de shū, xièxie. Zhè shì wǒ de dì-èr běn Zhōngwén shū.', vn: 'Là sách của mình, cảm ơn bạn. Đây là quyển sách tiếng Trung Quốc thứ hai của mình.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '不客气。你明天上午在哪儿？', py: 'Bú kèqi. Nǐ míngtiān shàngwǔ zài nǎr?', vn: 'Đừng khách sáo nhé. Sáng mai bạn ở đâu?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '我明天上午在学校学习。', py: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.', vn: 'Sáng mai mình học ở trường.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Vương Nhất Tuyết và Dương Đồng Lạc đang trò chuyện về cuộc sống cuối tuần trong lúc nghỉ ngơi ở văn phòng.',
        note: 'Tiểu Ngữ giúp sức: Trong văn nói “玩” thường thêm âm uốn lưỡi thành “玩儿” (wánr).',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '明天星期六，你做什么？', py: 'Míngtiān Xīngqīliù, nǐ zuò shénme?', vn: 'Mai là thứ Bảy rồi, em định làm gì?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我白天在家里读书，晚上和朋友们去外边唱歌。', py: 'Wǒ báitiān zài jiā li dúshū, wǎnshang hé péngyoumen qù wàibian chàng gē.', vn: 'Ban ngày em sẽ ở nhà đọc sách, buổi tối sẽ ra ngoài hát cùng bạn bè.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你唱歌很好听。', py: 'Nǐ chàng gē hěn hǎotīng.', vn: 'Em hát rất hay.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '谢谢！您星期六做什么？', py: 'Xièxie! Nín Xīngqīliù zuò shénme?', vn: 'Cảm ơn chị! Thứ Bảy chị làm gì?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我在家里做饭、看电视，和孩子们、小狗玩。', py: 'Wǒ zài jiā li zuò fàn, kàn diànshì, hé háizimen, xiǎo gǒu wán.', vn: 'Chị ở nhà nấu ăn, xem ti vi, chơi với các con và con chó nhỏ của chị.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我也有一只小狗。', py: 'Wǒ yě yǒu yì zhī xiǎo gǒu.', vn: 'Em cũng có một con chó nhỏ đấy.' }
        ]
      }
    ],
    vocab: [
      { id: 'l9_qianbian', zh: '前边', py: 'qiánbian', pos: 'dt.', vn: 'phía trước', col: ['学校前边', '电影院前边'], ex: { zh: '学校前边有一家电影院。', py: 'Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.', vn: 'Phía trước trường có một rạp chiếu phim.' } },
      { id: 'l9_bian', zh: '边', py: 'bian/biān', pos: 'htố./dt.', vn: 'phía, bên', col: ['前边', '外边', '这边', '那边'], ex: { zh: '电影院外边见。', py: 'Diànyǐngyuàn wàibian jiàn.', vn: 'Gặp ở ngoài rạp chiếu phim.' } },
      { id: 'l9_nage', zh: '那个', py: 'nàge', pos: 'đt.', vn: 'đó, cái đó', col: ['那个电影院', '那个苹果'], ex: { zh: '我们晚上去那个电影院看电影吧。', py: 'Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.', vn: 'Tối chúng mình đi rạp đó xem phim nhé.' } },
      { id: 'l9_waibian', zh: '外边', py: 'wàibian', pos: 'dt.', vn: 'phía ngoài, bên ngoài', col: ['电影院外边', '去外边'], ex: { zh: '晚上和朋友们去外边唱歌。', py: 'Wǎnshang hé péngyoumen qù wàibian chàng gē.', vn: 'Tối đi ra ngoài hát cùng bạn bè.' } },
      { id: 'l9_yizi', zh: '椅子', py: 'yǐzi', pos: 'dt.', vn: 'ghế', col: ['椅子上'], ex: { zh: '椅子上有一本中文书。', py: 'Yǐzi shang yǒu yì běn Zhōngwén shū.', vn: 'Trên ghế có một quyển sách tiếng Trung.' } },
      { id: 'l9_shang', zh: '上', py: 'shang/shàng', pos: 'dt. / đgt.', vn: 'trên (Bài 9) / lên (xe, học - Bài 14)', col: ['椅子上', '桌子上', '上火车', '上中学'], ex: { zh: '椅子上有一本中文书。', py: 'Yǐzi shang yǒu yì běn Zhōngwén shū.', vn: 'Trên ghế có một quyển sách tiếng Trung.' } },
      { id: 'l9_ben', zh: '本', py: 'běn', pos: 'lượng.', vn: 'quyển, cuốn', col: ['一本书', '第二本中文书'], ex: { zh: '这是我的第二本中文书。', py: 'Zhè shì wǒ de dì-èr běn Zhōngwén shū.', vn: 'Đây là quyển sách tiếng Trung thứ hai của mình.' } },
      { id: 'l9_shu', zh: '书', py: 'shū', pos: 'dt.', vn: 'sách', col: ['中文书', '看书', '读书', '书店'], ex: { zh: '那是谁的书？', py: 'Nà shì shéi de shū?', vn: 'Đó là sách của ai?' } },
      { id: 'l9_na_that', zh: '那', py: 'nà', pos: 'đt. / liên.', vn: 'kia, đó (Bài 9) / vậy thì, thế thì (Bài 15)', col: ['那是', '那我们'], ex: { zh: '那是谁的书？', py: 'Nà shì shéi de shū?', vn: 'Đó là sách của ai?' } },
      { id: 'l9_di', zh: '第', py: 'dì', pos: 'ttố.', vn: 'thứ (dùng để biểu thị số thứ tự)', col: ['第一', '第二本', '第一个学生'], ex: { zh: '这是我的第二本中文书。', py: 'Zhè shì wǒ de dì-èr běn Zhōngwén shū.', vn: 'Đây là quyển sách tiếng Trung thứ hai của mình.' } },
      { id: 'l9_xuexi', zh: '学习', py: 'xuéxí', pos: 'đgt.', vn: 'học, học tập', col: ['在学校学习', '学习汉语'], ex: { zh: '我明天上午在学校学习。', py: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.', vn: 'Sáng mai mình học ở trường.' } },
      { id: 'l9_baitian', zh: '白天', py: 'báitiān', pos: 'dt.', vn: 'ban ngày', col: ['白天读书'], ex: { zh: '我白天在家里读书。', py: 'Wǒ báitiān zài jiā li dúshū.', vn: 'Ban ngày em đọc sách ở nhà.' } },
      { id: 'l9_dushu', zh: '读书', py: 'dúshū', pos: 'đgt.', vn: 'đọc sách, xem sách', col: ['在家读书'], ex: { zh: '我白天在家里读书。', py: 'Wǒ báitiān zài jiā li dúshū.', vn: 'Ban ngày em ở nhà đọc sách.' } },
      { id: 'l9_pengyou', zh: '朋友', py: 'péngyou', pos: 'dt.', vn: 'bạn, bạn bè', col: ['朋友们', '好朋友', '女朋友', '男朋友'], ex: { zh: '晚上和朋友们去外边唱歌。', py: 'Wǎnshang hé péngyoumen qù wàibian chàng gē.', vn: 'Tối đi ra ngoài hát cùng bạn bè.' } },
      { id: 'l9_chang', zh: '唱', py: 'chàng', pos: 'đgt.', vn: 'hát', col: ['唱歌'], ex: { zh: '你唱歌很好听。', py: 'Nǐ chàng gē hěn hǎotīng.', vn: 'Em hát rất hay.' } },
      { id: 'l9_ge_song', zh: '歌', py: 'gē', pos: 'dt.', vn: 'bài hát', col: ['唱歌'], ex: { zh: '晚上和朋友们去外边唱歌。', py: 'Wǎnshang hé péngyoumen qù wàibian chàng gē.', vn: 'Tối đi ra ngoài hát cùng bạn bè.' } },
      { id: 'l9_haoting', zh: '好听', py: 'hǎotīng', pos: 'tt.', vn: 'hay, nghe hay', col: ['很好听', '不好听'], ex: { zh: '你唱歌很好听。', py: 'Nǐ chàng gē hěn hǎotīng.', vn: 'Em hát rất hay.' } },
      { id: 'l9_dianshi', zh: '电视', py: 'diànshì', pos: 'dt.', vn: 'ti vi, vô tuyến', col: ['看电视'], ex: { zh: '我在家里看电视。', py: 'Wǒ zài jiā li kàn diànshì.', vn: 'Chị xem ti vi ở nhà.' } },
      { id: 'l9_gou', zh: '狗', py: 'gǒu', pos: 'dt.', vn: 'chó', col: ['小狗', '一只小狗'], ex: { zh: '我也有一只小狗。', py: 'Wǒ yě yǒu yì zhī xiǎo gǒu.', vn: 'Em cũng có một con chó nhỏ.' } },
      { id: 'l9_wan', zh: '玩', py: 'wán', pos: 'đgt.', vn: 'chơi', col: ['和小朋友玩', '好玩儿'], ex: { zh: '和孩子们、小狗玩。', py: 'Hé háizimen, xiǎo gǒu wán.', vn: 'Chơi với các con và chú chó nhỏ.' } }
    ],
    grammar: [
      {
        title: '1. Câu tồn hiện (1) (存现句)',
        formula: 'Từ chỉ nơi chốn + 有 / 是 + Người hoặc Vật',
        explanation: 'Biểu thị ở một địa điểm nào đó tồn tại người hoặc vật. Khi phủ định với “没有”, trước tân ngữ không dùng cụm số lượng từ (桌子上没有小猫).',
        examples: [
          { zh: '学校前边有一家电影院。', py: 'Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.', vn: 'Phía trước trường có một rạp chiếu phim.' },
          { zh: '电影院前边是一家超市。', py: 'Diànyǐngyuàn qiánbian shì yì jiā chāoshì.', vn: 'Phía trước rạp chiếu phim là một siêu thị.' },
          { zh: '桌子上没有小猫。', py: 'Zhuōzi shang méiyǒu xiǎo māo.', vn: 'Trên bàn không có mèo con.' }
        ]
      },
      {
        title: '2. Trật tự từ chỉ thời gian và từ chỉ nơi chốn khi cùng làm trạng ngữ',
        formula: 'Chủ ngữ + [Thời gian] + [在 + Nơi chốn] + Động từ',
        explanation: 'Khi từ chỉ thời gian và từ chỉ nơi chốn cùng xuất hiện làm trạng ngữ, từ chỉ thời gian luôn đứng TRƯỚC từ chỉ nơi chốn.',
        examples: [
          { zh: '我们七点在电影院外边见。', py: 'Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn.', vn: '7 giờ chúng ta gặp nhau ngoài rạp chiếu phim.' },
          { zh: '陈天中明天中午在学校吃午饭。', py: 'Chén Tiānzhōng míngtiān zhōngwǔ zài xuéxiào chī wǔfàn.', vn: 'Trưa mai Trần Thiên Trung ăn trưa ở trường.' }
        ]
      },
      {
        title: '3. “第” biểu thị số thứ tự (表示序数的“第”)',
        formula: '第 + Số nguyên (+ Lượng từ + Danh từ)',
        explanation: 'Đặt “第” trước số nguyên để tạo số thứ tự (第一, 第二, 第三; 第一本书). Lưu ý dùng “二” chứ không dùng “两” sau “第” (第二本).',
        examples: [
          { zh: '第一，第二，第三', py: 'dì-yī, dì-èr, dì-sān', vn: 'Thứ nhất, thứ hai, thứ ba' },
          { zh: '第一个学生，第一本书', py: 'dì-yī gè xuésheng, dì-yī běn shū', vn: 'Học sinh thứ nhất, quyển sách thứ nhất' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 9, questionType: 'read_fill', hintLevel: 'none', answer: "椅子 / 是", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền hai từ thích hợp: ____上有一只小猫，房间外____一只小狗。', opts: ['椅子 / 是', '好听 / 是', '在学校 / 椅子', '今天上午 / 是'], ans: 0, exp: 'Câu tồn hiện: 椅子上有一只小猫，房间外是一只小狗。' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 9, questionType: 'read_grammar', hintLevel: 'none', answer: "我明天上午在学校学习。", rubric: "Nhận diện đúng quy tắc ngữ pháp/trật tự câu của bài học.", q: 'Câu nào đúng trật tự thời gian & nơi chốn?', opts: ['我在学校明天上午学习。', '我明天上午在学校学习。', '我学习在学校明天上午。', '在学校我学习明天上午。'], ans: 1, exp: 'Trật tự chuẩn: Chủ ngữ + Thời gian (明天上午) + Nơi chốn (在学校) + Động từ (学习).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 9, questionType: 'read_situation', hintLevel: 'none', answer: "第二本书", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: '“Quyển sách thứ hai” nói thế nào cho đúng?', opts: ['第两本书', '第二本书', '二第本书', '两本书第'], ans: 1, exp: 'Sau “第” luôn dùng “二” (không dùng “两”): 第二本书.' }
    ]
  },
  {
    id: 10,
    zh: '这儿的苹果真便宜！',
    pinyin: 'Zhèr de píngguǒ zhēn piányi!',
    vn: 'Táo ở đây rẻ thật!',
    objectives: [
      'Có thể nghe hiểu, đọc hiểu và trao đổi đơn giản về giá cả hàng hóa và đơn vị Nhân dân tệ (元/块, 角/毛, 分).',
      'Nắm vững cách sử dụng của câu vị ngữ tính từ.',
      'Nắm vững cách dùng của đại từ nghi vấn “怎么样”.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Vương Nhất Tuyết mua cốc ở một cửa hàng nhỏ.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '请问，有杯子吗？', py: 'Qǐngwèn, yǒu bēizi ma?', vn: 'Xin hỏi, ở đây có bán cốc không?' },
          { speaker: '售货员 (Nhân viên bán hàng)', zh: '有，杯子在这边。', py: 'Yǒu, bēizi zài zhèbiān.', vn: 'Có ạ, cốc ở phía bên này.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '多少钱一个？', py: 'Duōshao qián yí gè?', vn: 'Bao nhiêu tiền một chiếc vậy?' },
          { speaker: '售货员 (Nhân viên bán hàng)', zh: '这些五块钱一个，那些十块钱一个。', py: 'Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.', vn: 'Những chiếc này 5 đồng một chiếc, còn những chiếc kia 10 đồng một chiếc.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我买这个吧。', py: 'Wǒ mǎi zhège ba.', vn: 'Tôi lấy chiếc này.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Tuyết đang mua hoa quả ở chợ.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '这儿的水果真不少！', py: 'Zhèr de shuǐguǒ zhēn bù shǎo!', vn: 'Hoa quả ở đây nhiều nhỉ!' },
          { speaker: '售货员 (Người bán hàng)', zh: '您想买什么？', py: 'Nín xiǎng mǎi shénme?', vn: 'Chị muốn mua gì?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我想买两斤苹果。', py: 'Wǒ xiǎng mǎi liǎng jīn píngguǒ.', vn: 'Tôi muốn mua hai cân táo.' },
          { speaker: '售货员 (Người bán hàng)', zh: '苹果三块五一斤。这些七块二，七块钱吧。', py: 'Píngguǒ sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba.', vn: 'Táo 3 đồng rưỡi một cân. Chỗ này 7,2 đồng, lấy chị 7 đồng nhé.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '好的，这儿的苹果真便宜！', py: 'Hǎo de, zhèr de píngguǒ zhēn piányi!', vn: 'Vâng, táo ở đây rẻ thật!' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Lưu Minh và Vương Nhất Tuyết đang mua quần áo cho các con trong trung tâm thương mại.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '这家商店衣服真多！这件一百元，怎么样？', py: 'Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?', vn: 'Cửa hàng này nhiều quần áo thật đấy! Chiếc này 100 đồng, anh thấy thế nào?' },
          { speaker: '刘明 (Lưu Minh)', zh: '好看，也不贵。', py: 'Hǎokàn, yě bú guì.', vn: 'Đẹp đấy, mà cũng không đắt.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '小雪能穿，买一件吧。', py: 'Xiǎoxuě néng chuān, mǎi yí jiàn ba.', vn: 'Tiểu Tuyết mặc được đấy, mua một chiếc nhé.' },
          { speaker: '刘明 (Lưu Minh)', zh: '好的。小明能穿吗？', py: 'Hǎo de. Xiǎomíng néng chuān ma?', vn: 'Ừ. Tiểu Minh có mặc được không?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。', py: 'Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr.', vn: 'Không được đâu. Những cái này là quần áo cho bé gái. Quần áo bé trai ở đằng kia cơ.' },
          { speaker: '刘明 (Lưu Minh)', zh: '好的。', py: 'Hǎo de.', vn: 'Ừ nhỉ.' }
        ]
      }
    ],
    vocab: [
      { id: 'l10_beizi', zh: '杯子', py: 'bēizi', pos: 'dt.', vn: 'cốc, ly', col: ['一个杯子', '买杯子'], ex: { zh: '请问，有杯子吗？', py: 'Qǐngwèn, yǒu bēizi ma?', vn: 'Xin hỏi, có bán cốc không?' } },
      { id: 'l10_shouhuoyuan', zh: '售货员', py: 'shòuhuòyuán', pos: 'dt.', vn: 'nhân viên bán hàng', outOfSyllabus: true, col: ['商店售货员'], ex: { zh: '售货员：您想买什么？', py: 'Shòuhuòyuán: Nín xiǎng mǎi shénme?', vn: 'Nhân viên bán hàng: Chị muốn mua gì?' }, tip: 'Từ có dấu ★ trong bảng từ vựng giáo trình (vượt khung HSK 1, phục vụ ngữ cảnh mua sắm).' },
      { id: 'l10_zhebian', zh: '这边', py: 'zhèbiān', pos: 'đt.', vn: 'bên này, phía này', col: ['在这边', '那边'], ex: { zh: '杯子在这边。', py: 'Bēizi zài zhèbiān.', vn: 'Cốc ở phía bên này.' } },
      { id: 'l10_qian', zh: '钱', py: 'qián', pos: 'dt.', vn: 'tiền', col: ['多少钱', '五块钱'], ex: { zh: '多少钱一个？', py: 'Duōshao qián yí gè?', vn: 'Bao nhiêu tiền một chiếc?' } },
      { id: 'l10_zhexie', zh: '这些', py: 'zhèxiē', pos: 'đt.', vn: 'những cái này', col: ['这些杯子', '这些菜'], ex: { zh: '这些五块钱一个。', py: 'Zhèxiē wǔ kuài qián yí gè.', vn: 'Những chiếc này 5 đồng một chiếc.' } },
      { id: 'l10_kuai', zh: '块', py: 'kuài', pos: 'lượng.', vn: 'đồng (đơn vị tiền tệ trong văn nói)', col: ['五块钱', '三块五'], ex: { zh: '苹果三块五一斤。', py: 'Píngguǒ sān kuài wǔ yì jīn.', vn: 'Táo 3 đồng rưỡi một cân.' } },
      { id: 'l10_naxie', zh: '那些', py: 'nàxiē', pos: 'đt.', vn: 'những cái kia', col: ['那些杯子'], ex: { zh: '那些十块钱一个。', py: 'Nàxiē shí kuài qián yí gè.', vn: 'Những chiếc kia 10 đồng một chiếc.' } },
      { id: 'l10_zher', zh: '这儿', py: 'zhèr', pos: 'đt.', vn: 'ở đây, chỗ này', col: ['这儿的水果', '坐这儿'], ex: { zh: '这儿的苹果真便宜！', py: 'Zhèr de píngguǒ zhēn piányi!', vn: 'Táo ở đây rẻ thật!' } },
      { id: 'l10_shuiguo', zh: '水果', py: 'shuǐguǒ', pos: 'dt.', vn: 'hoa quả, trái cây', col: ['买水果', '吃水果'], ex: { zh: '这儿的水果真不少！', py: 'Zhèr de shuǐguǒ zhēn bù shǎo!', vn: 'Hoa quả ở đây thật nhiều!' } },
      { id: 'l10_shao', zh: '少', py: 'shǎo', pos: 'tt.', vn: 'ít', col: ['真不少', '很少', '多少'], ex: { zh: '这儿的水果真不少！', py: 'Zhèr de shuǐguǒ zhēn bù shǎo!', vn: 'Hoa quả ở đây không ít đâu!' } },
      { id: 'l10_jin', zh: '斤', py: 'jīn', pos: 'lượng.', vn: 'cân (đơn vị Trung Quốc, 1 cân = 0,5 kg)', outOfSyllabus: true, col: ['两斤苹果', '一斤饺子', '半斤'], ex: { zh: '我想买两斤苹果。', py: 'Wǒ xiǎng mǎi liǎng jīn píngguǒ.', vn: 'Tôi muốn mua 2 cân táo (1 kg).' }, tip: 'Từ có dấu ★ trong giáo trình; lưu ý 1 斤 = 0,5 kg.' },
      { id: 'l10_pingguo', zh: '苹果', py: 'píngguǒ', pos: 'dt.', vn: 'táo', col: ['吃苹果', '两斤苹果'], ex: { zh: '这儿的苹果真便宜！', py: 'Zhèr de píngguǒ zhēn piányi!', vn: 'Táo ở đây rẻ thật!' } },
      { id: 'l10_pianyi', zh: '便宜', py: 'piányi', pos: 'tt.', vn: 'rẻ', col: ['真便宜', '不便宜'], ex: { zh: '这儿的苹果真便宜！', py: 'Zhèr de píngguǒ zhēn piányi!', vn: 'Táo ở đây rẻ thật!' } },
      { id: 'l10_shangdian', zh: '商店', py: 'shāngdiàn', pos: 'dt.', vn: 'cửa hàng', col: ['这家商店', '去商店'], ex: { zh: '这家商店衣服真多！', py: 'Zhè jiā shāngdiàn yīfu zhēn duō!', vn: 'Cửa hàng này nhiều quần áo thật!' } },
      { id: 'l10_yifu', zh: '衣服', py: 'yīfu', pos: 'dt.', vn: 'quần áo', col: ['一件衣服', '买衣服', '穿衣服'], ex: { zh: '这件衣服怎么样？', py: 'Zhè jiàn yīfu zěnmeyàng?', vn: 'Chiếc áo này thế nào?' } },
      { id: 'l10_jian_cl', zh: '件', py: 'jiàn', pos: 'lượng.', vn: 'chiếc, cái (dùng cho quần áo)', col: ['一件衣服', '这件'], ex: { zh: '买一件吧。', py: 'Mǎi yí jiàn ba.', vn: 'Mua một chiếc đi.' } },
      { id: 'l10_yuan', zh: '元', py: 'yuán', pos: 'lượng.', vn: 'đồng (Nhân dân tệ, văn viết)', col: ['一百元', '三元'], ex: { zh: '这件一百元。', py: 'Zhè jiàn yìbǎi yuán.', vn: 'Chiếc này 100 tệ.' } },
      { id: 'l10_zenmeyang', zh: '怎么样', py: 'zěnmeyàng', pos: 'đt.', vn: 'thế nào, như thế nào', col: ['天气怎么样', '这件衣服怎么样'], ex: { zh: '这个杯子怎么样？', py: 'Zhège bēizi zěnmeyàng?', vn: 'Chiếc cốc này thế nào?' } },
      { id: 'l10_gui', zh: '贵', py: 'guì', pos: 'tt.', vn: 'đắt', col: ['不贵', '太贵了', '贵不贵'], ex: { zh: '好看，也不贵。', py: 'Hǎokàn, yě bú guì.', vn: 'Đẹp, mà cũng không đắt.' } },
      { id: 'l10_chuan', zh: '穿', py: 'chuān', pos: 'đgt.', vn: 'mặc', col: ['穿衣服', '能穿'], ex: { zh: '小雪能穿。', py: 'Xiǎoxuě néng chuān.', vn: 'Tiểu Tuyết mặc được.' } },
      { id: 'l10_nu', zh: '女', py: 'nǚ', pos: 'tt.', vn: 'nữ, con gái', col: ['女孩子', '女儿', '女朋友', '女士'], ex: { zh: '这些是女孩子穿的衣服。', py: 'Zhèxiē shì nǚ háizi chuān de yīfu.', vn: 'Đây là quần áo của bé gái.' } },
      { id: 'l10_nan', zh: '男', py: 'nán', pos: 'tt.', vn: 'nam, con trai', col: ['男孩子', '男朋友'], ex: { zh: '男孩子的衣服在那儿。', py: 'Nán háizi de yīfu zài nàr.', vn: 'Quần áo bé trai ở đằng kia.' } },
      { id: 'l10_nar_there', zh: '那儿', py: 'nàr', pos: 'đt.', vn: 'ở kia, chỗ đó', col: ['在那儿', '去那儿'], ex: { zh: '男孩子的衣服在那儿。', py: 'Nán háizi de yīfu zài nàr.', vn: 'Quần áo bé trai ở đằng kia.' } }
    ],
    grammar: [
      {
        title: '1. Cách diễn đạt số tiền (钱数的表达)',
        formula: 'Văn viết: 元 → 角 → 分  |  Văn nói: 块 → 毛 → 分',
        explanation: 'Đơn vị tiền tệ Trung Quốc là Nhân dân tệ (RMB). Đọc theo thứ tự từ lớn đến nhỏ: 元/块 (đồng) → 角/毛 (hào) → 分 (xu). Ví dụ: 3.2元 = 三块二; 6.02元 = 六块零两分.',
        examples: [
          { zh: '3.2元 → 三块二', py: 'sān kuài èr', vn: '3 đồng 2 hào' },
          { zh: '6.02元 → 六块零两分', py: 'liù kuài líng liǎng fēn', vn: '6 đồng 2 xu' },
          { zh: '202.2元 → 二百零二块两毛', py: 'èrbǎi líng èr kuài liǎng máo', vn: '202 đồng 2 hào' }
        ]
      },
      {
        title: '2. Câu vị ngữ tính từ (形容词谓语句)',
        formula: 'Chủ ngữ + [Phó từ mức độ: 很/真/非常 hoặc 不] + Tính từ',
        explanation: 'Tính từ có thể trực tiếp làm vị ngữ mà KHÔNG dùng “是”. Trước tính từ thường có phó từ mức độ (很, 真, 非常) hoặc phó từ phủ định (不).',
        examples: [
          { zh: '这儿的水果真不少！', py: 'Zhèr de shuǐguǒ zhēn bù shǎo!', vn: 'Hoa quả ở đây nhiều thật!' },
          { zh: '我的房间不大。', py: 'Wǒ de fángjiān bú dà.', vn: 'Phòng của tôi không lớn.' },
          { zh: '那个苹果好吃。', py: 'Nàge píngguǒ hǎochī.', vn: 'Quả táo kia ngon.' }
        ]
      },
      {
        title: '3. Đại từ nghi vấn “怎么样” (疑问代词“怎么样”)',
        formula: 'Chủ ngữ + 怎么样？',
        explanation: 'Dùng để hỏi ý kiến, nhận xét hoặc hỏi thăm tình hình của người/sự vật.',
        examples: [
          { zh: '这个杯子怎么样？— 我很喜欢，也不贵。', py: 'Zhège bēizi zěnmeyàng? — Wǒ hěn xǐhuan, yě bú guì.', vn: 'Cái cốc này thế nào? — Tôi rất thích, cũng không đắt.' },
          { zh: '这本书怎么样？— 很好看。', py: 'Zhè běn shū zěnmeyàng? — Hěn hǎokàn.', vn: 'Quyển sách này thế nào? — Rất hay/đẹp.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 10, questionType: 'read_fill', hintLevel: 'none', answer: "多少", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '请问，这本书____钱？', opts: ['杯子', '怎么样', '多少', '块'], ans: 2, exp: 'Hỏi giá dùng “多少钱？” (bao nhiêu tiền?).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 10, questionType: 'read_fill', hintLevel: 'none', answer: "杯子 / 块", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '这个____不便宜，六十五____钱一个。', opts: ['杯子 / 块', '这些 / 多少', '块 / 杯子', '怎么样 / 块'], ans: 0, exp: '这个杯子不便宜，六十五块钱一个。' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 10, questionType: 'read_fill', hintLevel: 'none', answer: "怎么样", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '安妮：这件衣服____？ 白家月：很好看。', opts: ['多少', '怎么样', '这些', '块'], ans: 1, exp: 'Hỏi ý kiến, nhận xét dùng “怎么样？”.' }
    ]
  }
);
