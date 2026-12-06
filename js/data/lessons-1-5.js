/**
 * Giáo trình New HSK 1 (新HSK教程1 — HSK 1 3.0)
 * Official Lessons 1 to 5 — strictly faithful to the provided PDF textbook.
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};
window.TCN.data.lessons = window.TCN.data.lessons || [];

window.TCN.data.lessons.push(
  {
    id: 1,
    reviewStatus: 'draft',
    zh: 'AI小语，你好！',
    pinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
    vn: 'Xin chào AI Tiểu Ngữ!',
    objectives: [
      'Có thể nghe hiểu và sử dụng được ngôn ngữ lịch sự để chào hỏi, cảm ơn và tạm biệt.',
      'Hiểu về nghi thức giao tiếp tiếng Trung Quốc, có thể nghe hiểu và sử dụng được đại từ nhân xưng ngôi thứ hai mang tính trang trọng “您”.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Ngày đầu tiên đi học, Vương Nhất Phi chào hỏi trợ giảng AI Tiểu Ngữ ở trong văn phòng.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: 'AI小语，你好！', py: 'AI Xiǎoyǔ, nǐ hǎo!', vn: 'Xin chào AI Tiểu Ngữ!' },
          { speaker: '小语 (Tiểu Ngữ)', zh: '王老师，你好！', py: 'Wáng lǎoshī, nǐ hǎo!', vn: 'Chào cô Vương!' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Ngày đầu tiên đi học, các bạn học sinh học cách diễn đạt chào hỏi tại lớp.',
        note: 'Tiểu Ngữ giúp sức: “您” là đại từ nhân xưng mang sắc thái trang trọng, được dùng để xưng hô với người lớn tuổi hoặc những người mà bạn kính trọng.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '大家好！', py: 'Dàjiā hǎo!', vn: 'Chào cả lớp!' },
          { speaker: '学生们 (Học sinh)', zh: '老师，您好！', py: 'Lǎoshī, nín hǎo!', vn: 'Chào cô ạ!' },
          { speaker: '小语 (Tiểu Ngữ)', zh: '你们好！', py: 'Nǐmen hǎo!', vn: 'Chào các bạn!' },
          { speaker: '学生们 (Học sinh)', zh: '你好，小语！', py: 'Nǐ hǎo, Xiǎoyǔ!', vn: 'Chào Tiểu Ngữ!' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Ngày đầu tiên đi học, các bạn học sinh học các mẫu câu cảm ơn và tạm biệt ở trong lớp học.',
        lines: [
          { speaker: '学生们 (Học sinh)', zh: '谢谢！', py: 'Xièxie!', vn: 'Cảm ơn bạn!' },
          { speaker: '小语 (Tiểu Ngữ)', zh: '不客气！', py: 'Bú kèqi!', vn: 'Đừng khách sáo!' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '同学们，再见！', py: 'Tóngxuémen, zàijiàn!', vn: 'Tạm biệt các em!' },
          { speaker: '学生们 (Học sinh)', zh: '老师，再见！', py: 'Lǎoshī, zàijiàn!', vn: 'Tạm biệt cô ạ!' }
        ]
      }
    ],
    vocab: [
      { id: 'l1_nihao', zh: '你好', py: 'nǐ hǎo', pos: 'cụm từ', vn: 'xin chào, chào bạn', col: ['大家好', '老师好'], colExtended: ['你好吗'], ex: { zh: 'AI小语，你好！', py: 'AI Xiǎoyǔ, nǐ hǎo!', vn: 'Xin chào AI Tiểu Ngữ!' }, tip: 'Hai thanh 3 đứng cạnh nhau: 你 (nǐ) đọc biến điệu thành thanh 2 (ní hǎo).' },
      { id: 'l1_wanglaoshi', zh: '王老师', py: 'Wáng lǎoshī', pos: 'danh từ riêng', vn: 'cô Vương / thầy Vương', proper: true, col: [], colExtended: ['李老师', '中文老师'], ex: { zh: '王老师，你好！', py: 'Wáng lǎoshī, nǐ hǎo!', vn: 'Chào cô Vương!' }, tip: 'Trong tiếng Trung, họ đứng trước chức danh: Họ + 老师.' },
      { id: 'l1_dajia', zh: '大家', py: 'dàjiā', pos: 'đt.', vn: 'mọi người', col: ['大家好', '大家再见'], ex: { zh: '大家好！', py: 'Dàjiā hǎo!', vn: 'Chào mọi người / Chào cả lớp!' } },
      { id: 'l1_hao', zh: '好', py: 'hǎo', pos: 'tt.', vn: 'tốt, khỏe', col: ['你好', '大家好'], colExtended: ['好看', '好吃'], ex: { zh: '老师，您好！', py: 'Lǎoshī, nín hǎo!', vn: 'Chào cô ạ!' } },
      { id: 'l1_xuesheng', zh: '学生', py: 'xuésheng', pos: 'dt.', vn: 'học sinh, sinh viên', col: ['学生们'], colExtended: ['小学生', '大学生'], ex: { zh: '学生们好！', py: 'Xuéshengmen hǎo!', vn: 'Chào các bạn học sinh!' } },
      { id: 'l1_men', zh: '们', py: 'men', pos: 'htố.', vn: 'dùng sau đại từ nhân xưng hoặc danh từ để chỉ số nhiều', col: ['你们', '同学们', '学生们'], colExtended: ['我们'], ex: { zh: '同学们，再见！', py: 'Tóngxuémen, zàijiàn!', vn: 'Tạm biệt các em!' }, tip: 'Không dùng 们 khi phía trước đã có số từ cụ thể (không nói 三个学生们).' },
      { id: 'l1_laoshi', zh: '老师', py: 'lǎoshī', pos: 'dt.', vn: 'thầy giáo, cô giáo, giáo viên', col: ['王老师', '老师好'], colExtended: ['中文老师'], ex: { zh: '老师，再见！', py: 'Lǎoshī, zàijiàn!', vn: 'Tạm biệt cô ạ!' } },
      { id: 'l1_nin', zh: '您', py: 'nín', pos: 'đt.', vn: 'ngài, ông, bà... (đại từ nhân xưng ngôi thứ hai trang trọng)', col: ['您好'], colExtended: ['您贵姓'], ex: { zh: '老师，您好！', py: 'Lǎoshī, nín hǎo!', vn: 'Chào cô ạ!' }, tip: 'Dùng với thầy cô, người lớn tuổi hoặc khi cần sự lịch sự.' },
      { id: 'l1_nimen', zh: '你们', py: 'nǐmen', pos: 'đt.', vn: 'các bạn, các anh, các chị... (ngôi thứ hai số nhiều)', col: ['你们好'], colExtended: ['你们学习'], ex: { zh: '你们好！', py: 'Nǐmen hǎo!', vn: 'Chào các bạn!' } },
      { id: 'l1_xiexie', zh: '谢谢', py: 'xièxie', pos: 'đgt.', vn: 'cảm ơn', col: ['谢谢老师', '谢谢大家'], colExtended: ['谢谢你'], ex: { zh: '谢谢！', py: 'Xièxie!', vn: 'Cảm ơn bạn!' }, tip: 'Chữ 谢 thứ hai đọc thanh nhẹ (xièxie).' },
      { id: 'l1_bukeqi', zh: '不客气', py: 'bú kèqi', pos: 'cụm từ', vn: 'đừng khách sáo, không cần khách khí', col: [], colExtended: ['别客气'], ex: { zh: '不客气！', py: 'Bú kèqi!', vn: 'Đừng khách sáo!' }, tip: 'Chữ 不 (bù) đứng trước thanh 4 (kè) biến điệu thành thanh 2 (bú).' },
      { id: 'l1_tongxue', zh: '同学', py: 'tóngxué', pos: 'dt.', vn: 'bạn học', col: ['同学们', '好同学'], ex: { zh: '同学们，再见！', py: 'Tóngxuémen, zàijiàn!', vn: 'Tạm biệt các em!' } },
      { id: 'l1_zaijian', zh: '再见', py: 'zàijiàn', pos: 'đgt.', vn: 'tạm biệt', col: ['老师再见', '大家再见'], colExtended: ['明天见'], ex: { zh: '老师，再见！', py: 'Lǎoshī, zàijiàn!', vn: 'Tạm biệt cô ạ!' } }
    ],
    grammar: [
      {
        title: 'Nghi thức chào hỏi, cảm ơn và tạm biệt cơ bản (Nội dung trọng tâm Bài 1)',
        scope: 'core',
        formula: 'Chào hỏi: 你好 / 您好 / 大家好 · Cảm ơn: 谢谢 → 不客气 · Tạm biệt: 再见',
        explanation: 'Trong Bài 1 của giáo trình New HSK 1 chưa mở mục ngữ pháp riêng mà tập trung luyện phản xạ giao tiếp lịch sự và phân biệt “你” (thân mật) với “您” (trang trọng), cùng hậu tố số nhiều “们”.',
        examples: [
          { zh: '老师，您好！', py: 'Lǎoshī, nín hǎo!', vn: 'Thưa cô/thầy, em chào cô/thầy ạ!' },
          { zh: '谢谢！— 不客气！', py: 'Xièxie! — Bú kèqi!', vn: 'Cảm ơn! — Đừng khách sáo!' },
          { zh: '同学们，再见！', py: 'Tóngxuémen, zàijiàn!', vn: 'Tạm biệt các em!' }
        ],
        compare: [
          {
            title: '“你好” (nǐ hǎo) và “您好” (nín hǎo)',
            same: 'Cả hai đều dùng để chào hỏi (“xin chào”) khi gặp mặt.',
            diff: '“你好” dùng với bạn bè, người ngang hàng hoặc nhỏ tuổi hơn; “您好” mang sắc thái kính trọng, dùng khi chào thầy cô, người lớn tuổi hoặc người cần giữ lễ phép.'
          },
          {
            title: '“同学们” và “学生们”',
            same: 'Cả hai đều chỉ số nhiều cho người đang đi học.',
            diff: '“同学们” là cách gọi thân mật trong lớp học (“các em / các bạn học”); “学生们” chỉ chung nhóm đối tượng “các học sinh” mang tính khách quan.'
          }
        ],
        commonMistakes: [
          {
            wrong: '老师王，您好！(đặt chức danh trước họ theo thói quen tiếng Việt).',
            right: '王老师，您好！(Họ đứng trước chức danh: Họ + 老师).'
          },
          {
            wrong: 'Dùng “们” sau số từ cụ thể (ví dụ: 三个同学们).',
            right: 'Khi đã có số lượng cụ thể thì bỏ “们” (三个同学).'
          },
          {
            wrong: 'Chào thầy cô nhưng quên sắc thái kính trọng hoặc đọc sai biến điệu: nǐ hǎo / bù kèqi.',
            right: 'Dùng “您好” với thầy cô; đọc biến điệu chuẩn: “你好” → ní hǎo, “不客气” → bú kèqi.'
          }
        ]
      }
    ],
    appliedSituations: [
      {
        title: 'Tình huống 1: Gặp thầy cô ở hành lang trường',
        context: 'Học sinh chủ động chào thầy cô giáo và chào tạm biệt khi vào lớp.',
        scope: 'support',
        lines: [
          { speaker: 'Học sinh', zh: '王老师，您好！', py: 'Wáng lǎoshī, nín hǎo!', vn: 'Thưa cô Vương, em chào cô ạ!' },
          { speaker: 'Cô Vương', zh: '同学们好！', py: 'Tóngxuémen hǎo!', vn: 'Chào các em!' }
        ]
      },
      {
        title: 'Tình huống 2: Cảm ơn khi được bạn hoặc thầy cô giúp đỡ',
        context: 'Đáp lại lời cảm ơn một cách tự nhiên, lịch sự.',
        scope: 'support',
        lines: [
          { speaker: 'Bạn A', zh: '谢谢老师！谢谢大家！', py: 'Xièxie lǎoshī! Xièxie dàjiā!', vn: 'Em cảm ơn cô! Cảm ơn mọi người!' },
          { speaker: 'Bạn B', zh: '不客气！', py: 'Bú kèqi!', vn: 'Đừng khách sáo!' }
        ]
      }
    ],
    reviewSummary: {
      keyPoints: [
        'Biết cách chào hỏi phù hợp đối tượng: 你好 (bạn bè), 您好 (thầy cô/người lớn), 大家好 (mọi người).',
        'Biết đáp lại lời cảm ơn bằng “不客气！” (bú kèqi) và nói tạm biệt “再见！” (zàijiàn).',
        'Biết dùng hậu tố “们” sau đại từ/danh từ chỉ người (你们, 同学们, 学生们) để chỉ số nhiều.'
      ],
      keywords: ['你好', '您', '大家好', '老师', '同学', '谢谢', '不客气', '再见'],
      commonMistakes: [
        'Quên biến điệu khi hai thanh 3 đi liền nhau (你好 → ní hǎo).',
        'Quên biến điệu “不” trước thanh 4 (不客气 → bú kèqi).',
        'Gọi tên + chức danh ngược theo kiểu tiếng Việt (phải là Họ + 老师, ví dụ 王老师).'
      ]
    },
    featuredChars: ['好', '您', '谢', '再', '学', '老', '师', '家', '们'],
    confusedChars: {
      '好': [{ ch: '女', note: '“女” (nữ) là bộ đứng một mình; ghép thêm “子” bên phải mới thành “好” (tốt).' }],
      '您': [{ ch: '你', note: '“您” có thêm bộ tâm 心 ở dưới (kính trọng), còn “你” không có 心 (thân mật).' }],
      '们': [{ ch: '门', note: '“们” có bộ nhân đứng 亻 ở bên trái (chỉ người số nhiều); “门” là cái cửa.' }],
      '再': [{ ch: '在', note: 'Cùng đọc zài nhưng “再” (再见) là lại/nữa, khác hoàn toàn với “在” (ở/đang).' }],
      '学': [{ ch: '字', note: 'Cả hai đều có 冖/宀 và 子 ở dưới, nhưng “学” có 3 chấm ở trên còn “字” chỉ có 1 chấm.' }]
    },
    tongueTwister: {
      scope: 'extended',
      zh: '妈种麻，我放马。马吃麻，妈骂马。',
      py: 'Mā zhòng má, wǒ fàng mǎ. Mǎ chī má, mā mà mǎ.',
      vn: 'Mẹ trồng cây gai, tôi thả ngựa. Ngựa ăn cây gai, mẹ mắng ngựa.'
    },
    extraPractice: {
      fill: [
        { q: 'Điền từ thích hợp để chào cô Vương: “____，您好！”', opts: ['王老师', '同学们', '不客气', '再见'], ans: 0, exp: 'Họ + 老师: 王老师，您好！ (Thưa cô Vương, em chào cô ạ!).' },
        { q: 'Điền từ đáp lại lời cảm ơn: “谢谢大家！” — “____！”', opts: ['你好', '不客气', '再见', '大家好'], ans: 1, exp: 'Khi người khác nói “谢谢” (cảm ơn), đáp lại bằng “不客气！” (đừng khách sáo).' },
        { q: 'Điền hậu tố số nhiều: “____，再见！” (Tạm biệt các em học sinh)', opts: ['学生好', '老师们', '同学们', '大家们'], ans: 2, exp: '“同学们” (tóngxuémen) nghĩa là “các bạn học / các em”; không dùng “大家们”.' }
      ],
      reading: [
        { q: 'Đọc đoạn hội thoại ngắn: “学生：老师，您好！ — 王老师：同学们好！” — Ai là người chào trước?', opts: ['Học sinh chào cô Vương trước', 'Cô Vương chào học sinh trước', 'Hai bạn học chào nhau', 'Không ai chào ai'], ans: 0, exp: 'Học sinh nói “老师，您好！” trước, sau đó cô Vương đáp “同学们好！”.' },
        { q: 'Trong câu “王老师，再见！”, người nói đang làm gì?', opts: ['Chào buổi sáng cô Vương', 'Cảm ơn cô Vương', 'Chào tạm biệt cô Vương', 'Hỏi thăm sức khỏe cô Vương'], ans: 2, exp: '“再见” (zàijiàn) nghĩa là tạm biệt.' }
      ],
      writing: [
        { qType: 'text', q: 'Nhìn Pinyin “nǐ hǎo” (xin chào), hãy gõ chữ Hán tương ứng:', expectedText: '你好', acceptedTexts: ['你好'], exp: 'Đáp án đúng: 你好 (nǐ hǎo).' },
        { qType: 'text', q: 'Nhìn nghĩa tiếng Việt “cảm ơn” (xièxie), hãy gõ chữ Hán tương ứng:', expectedText: '谢谢', acceptedTexts: ['谢谢'], exp: 'Đáp án đúng: 谢谢 (xièxie).' },
        { qType: 'text', q: 'Nhìn nghĩa tiếng Việt “tạm biệt” (zàijiàn), hãy gõ chữ Hán tương ứng:', expectedText: '再见', acceptedTexts: ['再见'], exp: 'Đáp án đúng: 再见 (zàijiàn).' }
      ],
      translation: [
        { qType: 'text', isTranslation: true, speak: '老师，您好！', q: 'Dịch câu tiếng Trung sau sang tiếng Việt: “老师，您好！”', expectedText: 'Chào thầy cô ạ', acceptedTexts: ['Chào thầy cô ạ', 'Chào cô ạ', 'Chào thầy ạ'], exp: 'Đáp án mẫu: “Thưa thầy/cô, em chào thầy/cô ạ!”' },
        { qType: 'text', q: 'Dịch câu sau sang tiếng Trung (chữ Hán): “Đừng khách sáo!”', expectedText: '不客气！', acceptedTexts: ['不客气！', '不客气'], exp: 'Đáp án mẫu: 不客气！ (bú kèqi).' }
      ],
      speaking: [
        { qType: 'speaking', speak: '王老师，您好！', q: 'Hãy đọc to câu chào cô giáo Vương (chú ý thanh điệu của 您):', promptZh: '王老师，您好！', promptPy: 'Wáng lǎoshī, nín hǎo!', promptVn: 'Em chào cô Vương ạ!', exp: 'Đọc rõ: Wáng lǎoshī, nín hǎo!' },
        { qType: 'speaking', speak: '同学们，再见！', q: 'Hãy đọc to câu chào tạm biệt cả lớp:', promptZh: '同学们，再见！', promptPy: 'Tóngxuémen, zàijiàn!', promptVn: 'Tạm biệt các em!', exp: 'Đọc rõ: Tóngxuémen, zàijiàn!' }
      ]
    },
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 1, questionType: 'read_situation', hintLevel: 'none', answer: '老师，您好！', rubric: 'Phân biệt được cách chào trang trọng với thầy cô.', q: 'Khi gặp thầy giáo/cô giáo, câu chào nào thể hiện sự kính trọng nhất?', opts: ['老师，您好！', '老师，你们好！', '老师，再见！', '不客气！'], ans: 0, exp: 'Dùng “您” (nín) để chào người lớn tuổi hoặc thầy cô giáo.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 1, questionType: 'read_situation', hintLevel: 'none', answer: '不客气！', rubric: 'Chọn đúng câu đáp lại lời cảm ơn.', q: 'Khi có người nói “谢谢！”, bạn đáp lại thế nào?', opts: ['你好！', '再见！', '不客气！', '大家好！'], ans: 2, exp: '“不客气！” (bú kèqi) nghĩa là “Đừng khách sáo / Không có gì”.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 1, questionType: 'read_vocab', hintLevel: 'none', answer: '大家', rubric: 'Nhận diện đúng nghĩa từ vựng Bài 1.', q: 'Từ nào chỉ “mọi người”?', opts: ['同学', '大家', '学生', '老师'], ans: 1, exp: '大家 (dàjiā) nghĩa là mọi người.' }
    ]
  },
  {
    id: 2,
    zh: '我叫李文',
    pinyin: 'Wǒ jiào Lǐ Wén',
    vn: 'Mình tên là Lý Văn',
    objectives: [
      'Có thể nghe hiểu và tự giới thiệu họ tên mình bằng tiếng Trung Quốc.',
      'Có thể nghe hiểu và sử dụng được cách nói xin lỗi, biết dùng “对不起” để xin lỗi và đáp lại bằng “没关系”.',
      'Nắm vững trật tự từ cơ bản của câu trong tiếng Trung Quốc.',
      'Hiểu về cấu trúc họ tên của người Trung Quốc (姓 + 名).'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Vương Nhất Phi đang làm quen với học sinh ở trong lớp học.',
        note: 'Tiểu Ngữ giúp sức: “请问” là một kính ngữ, được sử dụng khi đề nghị ai đó trả lời câu hỏi.',
        lines: [
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '请问，你叫什么名字？', py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, em tên là gì?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '我叫陈天中。', py: 'Wǒ jiào Chén Tiānzhōng.', vn: 'Em tên là Trần Thiên Trung ạ.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Trần Thiên Trung đã nhầm Bạch Gia Nguyệt với người khác khi chào hỏi cô ấy ở trong khuôn viên trường.',
        note: 'Tiểu Ngữ giúp sức: Trong văn nói, ngoài “没关系”, mọi người cũng dùng “没事” hoặc “没事没事”.',
        lines: [
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '你好，安妮！', py: 'Nǐ hǎo, Ānnī!', vn: 'Chào Annie!' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '你好，陈天中！我不是安妮，我是白家月。', py: 'Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.', vn: 'Chào Trần Thiên Trung! Mình không phải là Annie, mình là Bạch Gia Nguyệt.' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '对不起！', py: 'Duìbuqǐ!', vn: 'Xin lỗi bạn!' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '没关系！', py: 'Méi guānxi!', vn: 'Không sao đâu!' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Lý Văn và Bạch Gia Nguyệt lần đầu gặp nhau trong khuôn viên trường.',
        note: 'Tiểu Ngữ giúp sức: Họ tên của người Trung Quốc gồm: Họ (姓) + Tên (名).',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '你好！我叫李文。', py: 'Nǐ hǎo! Wǒ jiào Lǐ Wén.', vn: 'Chào bạn! Mình tên là Lý Văn.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '你好！我叫白家月。', py: 'Nǐ hǎo! Wǒ jiào Bái Jiāyuè.', vn: 'Xin chào! Mình tên là Bạch Gia Nguyệt.' },
          { speaker: '李文 (Lý Văn)', zh: '很高兴认识你。', py: 'Hěn gāoxìng rènshi nǐ.', vn: 'Rất vui được làm quen với bạn.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '认识你我也很高兴。', py: 'Rènshi nǐ wǒ yě hěn gāoxìng.', vn: 'Mình cũng rất vui được làm quen với bạn.' }
        ]
      }
    ],
    vocab: [
      { id: 'l2_qingwen', zh: '请问', py: 'qǐngwèn', pos: 'đgt.', vn: 'xin hỏi', col: ['请问您', '请问一下'], ex: { zh: '请问，你叫什么名字？', py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, bạn tên là gì?' } },
      { id: 'l2_ni', zh: '你', py: 'nǐ', pos: 'đt.', vn: 'bạn, anh, chị, em... (ngôi thứ hai số ít)', col: ['你好', '你们', '你的'], ex: { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vn: 'Bạn tên là gì?' } },
      { id: 'l2_jiao', zh: '叫', py: 'jiào', pos: 'đgt.', vn: 'gọi là, tên là', col: ['叫什么', '我叫……'], ex: { zh: '我叫李文。', py: 'Wǒ jiào Lǐ Wén.', vn: 'Mình tên là Lý Văn.' } },
      { id: 'l2_shenme', zh: '什么', py: 'shénme', pos: 'đt.', vn: 'gì, cái gì', col: ['什么名字', '什么人', '什么时候'], ex: { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vn: 'Bạn tên là gì?' } },
      { id: 'l2_mingzi', zh: '名字', py: 'míngzi', pos: 'dt.', vn: 'tên', col: ['中文名字', '什么名字'], ex: { zh: '请问，你叫什么名字？', py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, bạn tên là gì?' } },
      { id: 'l2_wo', zh: '我', py: 'wǒ', pos: 'đt.', vn: 'tôi, mình... (ngôi thứ nhất số ít)', col: ['我们', '我的', '我是'], ex: { zh: '我叫白家月。', py: 'Wǒ jiào Bái Jiāyuè.', vn: 'Mình tên là Bạch Gia Nguyệt.' } },
      { id: 'l2_bu', zh: '不', py: 'bù', pos: 'phó.', vn: 'không', col: ['不是', '不客气', '不好'], ex: { zh: '我不是安妮。', py: 'Wǒ bú shì Ānnī.', vn: 'Mình không phải là Annie.' }, tip: 'Trước thanh 4 đọc biến điệu thành bú (bú shì, bú kèqi).' },
      { id: 'l2_shi', zh: '是', py: 'shì', pos: 'đgt.', vn: 'là', col: ['不是', '是的', '我是学生'], ex: { zh: '我是白家月。', py: 'Wǒ shì Bái Jiāyuè.', vn: 'Mình là Bạch Gia Nguyệt.' } },
      { id: 'l2_duibuqi', zh: '对不起', py: 'duìbuqǐ', pos: 'đgt.', vn: 'xin lỗi', col: ['对不起老师'], ex: { zh: '对不起！', py: 'Duìbuqǐ!', vn: 'Xin lỗi!' } },
      { id: 'l2_meiguanxi', zh: '没关系', py: 'méi guānxi', pos: 'cụm từ', vn: 'không sao, không có gì', col: ['没事'], ex: { zh: '没关系！', py: 'Méi guānxi!', vn: 'Không sao đâu!' } },
      { id: 'l2_meishi', zh: '没事', py: 'méishì', pos: 'đgt.', vn: 'không sao, không có gì', col: ['没事没事'], ex: { zh: '没事，没关系！', py: 'Méishì, méi guānxi!', vn: 'Không sao đâu, không có gì!' } },
      { id: 'l2_hen', zh: '很', py: 'hěn', pos: 'phó.', vn: 'rất', col: ['很高兴', '很好', '很忙'], ex: { zh: '很高兴认识你。', py: 'Hěn gāoxìng rènshi nǐ.', vn: 'Rất vui được làm quen với bạn.' } },
      { id: 'l2_gaoxing', zh: '高兴', py: 'gāoxìng', pos: 'tt.', vn: 'vui, vui vẻ', col: ['很高兴', '太高兴了'], ex: { zh: '认识你我也很高兴。', py: 'Rènshi nǐ wǒ yě hěn gāoxìng.', vn: 'Mình cũng rất vui được làm quen với bạn.' } },
      { id: 'l2_renshi', zh: '认识', py: 'rènshi', pos: 'đgt.', vn: 'quen, làm quen', col: ['认识你', '认识汉字'], ex: { zh: '很高兴认识你。', py: 'Hěn gāoxìng rènshi nǐ.', vn: 'Rất vui được làm quen với bạn.' } },
      { id: 'l2_ye', zh: '也', py: 'yě', pos: 'phó.', vn: 'cũng', col: ['也是', '也很高兴', '我也去'], ex: { zh: '认识你我也很高兴。', py: 'Rènshi nǐ wǒ yě hěn gāoxìng.', vn: 'Mình cũng rất vui được làm quen với bạn.' }, tip: 'Phó từ 也 luôn đứng trước động từ hoặc tính từ (我也很高兴).' }
    ],
    grammar: [
      {
        title: '1. Trật tự từ cơ bản của câu trong tiếng Trung Quốc (汉语的基本语序)',
        formula: 'Chủ ngữ (主语) + Vị ngữ (谓语) + Tân ngữ (宾语)',
        explanation: 'Trật tự câu trần thuật cơ bản trong tiếng Trung theo cấu trúc S + V + O, tương tự tiếng Việt. Ví dụ: 我 (chủ ngữ) 叫 (vị ngữ) 陈天中 (tân ngữ).',
        examples: [
          { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vn: 'Bạn tên là gì?' },
          { zh: '我叫白家月。', py: 'Wǒ jiào Bái Jiāyuè.', vn: 'Mình tên là Bạch Gia Nguyệt.' },
          { zh: '我是学生。', py: 'Wǒ shì xuésheng.', vn: 'Tôi là học sinh.' }
        ]
      }
    ],
    tongueTwister: {
      zh: '七加一，再减一，加完减完等于几？加完减完还是七。',
      py: 'Qī jiā yī, zài jiǎn yī, jiāwán jiǎnwán děngyú jǐ? Jiāwán jiǎnwán hái shì qī.',
      vn: 'Bảy cộng một, lại trừ một. Cộng xong trừ xong thì bằng mấy? Cộng xong trừ xong vẫn là bảy.'
    },
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 2, questionType: 'read_situation', hintLevel: 'none', answer: "请问，你叫什么名字？", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: 'Để hỏi tên ai đó một cách lịch sự, ta nói:', opts: ['请问，你叫什么名字？', '请问，你认识什么？', '请问，你是名字？', '对不起，你叫我？'], ans: 0, exp: '请问，你叫什么名字？ nghĩa là "Xin hỏi, bạn tên là gì?".' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 2, questionType: 'read_situation', hintLevel: 'none', answer: "没关系！", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: 'Đáp lại lời xin lỗi “对不起！”, ta dùng:', opts: ['不客气！', '没关系！', '再见！', '很高兴！'], ans: 1, exp: 'Đáp lại 对不起 (xin lỗi) dùng 没关系 hoặc 没事 (không sao đâu).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 2, questionType: 'read_grammar', hintLevel: 'none', answer: "认识你我也很高兴。", rubric: "Nhận diện đúng quy tắc ngữ pháp/trật tự câu của bài học.", q: 'Câu nào sắp xếp đúng trật tự từ tiếng Trung?', opts: ['我也高兴很认识你。', '认识你我也很高兴。', '我认识你高兴也很。', '很也高兴认识你我。'], ans: 1, exp: 'Phó từ 也 đứng trước 很 + tính từ 高兴: 认识你我也很高兴。' }
    ]
  },
  {
    id: 3,
    zh: '我是中国人',
    pinyin: 'Wǒ shì Zhōngguó rén',
    vn: 'Mình là người Trung Quốc',
    objectives: [
      'Có thể nghe hiểu và sử dụng được câu chữ “是” để diễn đạt sự đồng nhất hoặc phân loại.',
      'Nắm vững cách dùng của trợ từ kết cấu “的”.',
      'Nắm vững cách dùng của câu hỏi “có... (hay) không?” sử dụng từ “吗”.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lý Văn và Bạch Gia Nguyệt gặp nhau lần đầu, hai người tiếp tục trò chuyện trong khuôn viên trường.',
        lines: [
          { speaker: '李文 (Lý Văn)', zh: '我是中国人。', py: 'Wǒ shì Zhōngguó rén.', vn: 'Mình là người Trung Quốc.' },
          { speaker: '白家月 (Bạch Gia Nguyệt)', zh: '我是法国人。我的中文老师也是中国人。', py: 'Wǒ shì Fǎguó rén. Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.', vn: 'Mình là người Pháp. Giáo viên tiếng Trung Quốc của mình cũng là người Trung Quốc.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Sau giờ học, Annie đang xem ảnh trên điện thoại di động của Trần Thiên Trung ở trong lớp học.',
        note: 'Tiểu Ngữ giúp sức: Từ “谁” có thể đọc là “shéi” hoặc “shuí”.',
        lines: [
          { speaker: '安妮 (Annie)', zh: '这是谁？', py: 'Zhè shì shéi?', vn: 'Đây là ai vậy?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '这是我女朋友。', py: 'Zhè shì wǒ nǚpéngyou.', vn: 'Đây là bạn gái mình.' },
          { speaker: '安妮 (Annie)', zh: '你女朋友是哪国人？', py: 'Nǐ nǚpéngyou shì nǎ guó rén?', vn: 'Bạn gái của bạn là người nước nào?' },
          { speaker: '陈天中 (Trần Thiên Trung)', zh: '她也是泰国人。', py: 'Tā yě shì Tàiguó rén.', vn: 'Cô ấy cũng là người Thái Lan.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Vương Nhất Tuyết đang gọi video cho Vương Nhất Phi ở trong nhà.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '喂，一飞！', py: 'Wèi, Yīfēi!', vn: 'A lô, Nhất Phi à!' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '姐姐！', py: 'Jiějie!', vn: 'Vâng, chị!' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你工作还忙吗？', py: 'Nǐ gōngzuò hái máng ma?', vn: 'Công việc của em vẫn bận lắm à?' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '对，还很忙。你也很忙吗？', py: 'Duì, hái hěn máng. Nǐ yě hěn máng ma?', vn: 'Vâng, vẫn rất bận. Chị cũng bận lắm phải không?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我不太忙。我们很想你。', py: 'Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ.', vn: 'Chị không bận lắm. Mọi người đều rất nhớ em.' },
          { speaker: '王一飞 (Vương Nhất Phi)', zh: '我也想你们。', py: 'Wǒ yě xiǎng nǐmen.', vn: 'Em cũng nhớ mọi người.' }
        ]
      }
    ],
    vocab: [
      { id: 'l3_ren', zh: '人', py: 'rén', pos: 'dt.', vn: 'người', col: ['中国人', '法国人', '哪国人'], ex: { zh: '我是中国人。', py: 'Wǒ shì Zhōngguó rén.', vn: 'Mình là người Trung Quốc.' } },
      { id: 'l3_de', zh: '的', py: 'de', pos: 'trợ.', vn: 'của (dùng sau định ngữ)', col: ['我的老师', '你的名字'], ex: { zh: '我的中文老师也是中国人。', py: 'Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.', vn: 'Giáo viên tiếng Trung của mình cũng là người Trung Quốc.' } },
      { id: 'l3_zhongguo', zh: '中国', py: 'Zhōngguó', pos: 'danh từ riêng', vn: 'Trung Quốc (tên nước)', proper: true, col: ['中国人', '中国菜', '中国茶'], ex: { zh: '我是中国人。', py: 'Wǒ shì Zhōngguó rén.', vn: 'Mình là người Trung Quốc.' } },
      { id: 'l3_faguo', zh: '法国', py: 'Fǎguó', pos: 'danh từ riêng', vn: 'Pháp (tên nước)', proper: true, col: ['法国人'], ex: { zh: '我是法国人。', py: 'Wǒ shì Fǎguó rén.', vn: 'Mình là người Pháp.' } },
      { id: 'l3_zhongwen', zh: '中文', py: 'Zhōngwén', pos: 'danh từ riêng', vn: 'tiếng Trung', proper: true, col: ['中文老师', '中文书', '学中文'], ex: { zh: '她是中文老师。', py: 'Tā shì Zhōngwén lǎoshī.', vn: 'Cô ấy là giáo viên tiếng Trung.' } },
      { id: 'l3_zhe', zh: '这', py: 'zhè', pos: 'đt.', vn: 'này, đây', col: ['这是', '这个', '这儿'], ex: { zh: '这是谁？', py: 'Zhè shì shéi?', vn: 'Đây là ai vậy?' } },
      { id: 'l3_shei', zh: '谁', py: 'shéi/shuí', pos: 'đt.', vn: 'ai', col: ['这是谁', '谁的书'], ex: { zh: '这是谁？', py: 'Zhè shì shéi?', vn: 'Đây là ai vậy?' } },
      { id: 'l3_nupengyou', zh: '女朋友', py: 'nǚpéngyou', pos: 'dt.', vn: 'bạn gái, người yêu', col: ['我女朋友', '男朋友'], ex: { zh: '这是我女朋友。', py: 'Zhè shì wǒ nǚpéngyou.', vn: 'Đây là bạn gái mình.' } },
      { id: 'l3_na', zh: '哪', py: 'nǎ', pos: 'đt.', vn: 'nào', col: ['哪国人', '哪儿', '哪个'], ex: { zh: '你女朋友是哪国人？', py: 'Nǐ nǚpéngyou shì nǎ guó rén?', vn: 'Bạn gái của bạn là người nước nào?' } },
      { id: 'l3_guo', zh: '国', py: 'guó', pos: 'dt.', vn: 'quốc gia, đất nước', col: ['中国', '法国', '泰国', '哪国人'], ex: { zh: '你是哪国人？', py: 'Nǐ shì nǎ guó rén?', vn: 'Bạn là người nước nào?' } },
      { id: 'l3_ta_f', zh: '她', py: 'tā', pos: 'đt.', vn: 'cô ấy, chị ấy, bạn ấy... (nữ)', col: ['她们', '她的'], ex: { zh: '她也是泰国人。', py: 'Tā yě shì Tàiguó rén.', vn: 'Cô ấy cũng là người Thái Lan.' } },
      { id: 'l3_taiguo', zh: '泰国', py: 'Tàiguó', pos: 'danh từ riêng', vn: 'Thái Lan (tên nước)', proper: true, col: ['泰国人'], ex: { zh: '她也是泰国人。', py: 'Tā yě shì Tàiguó rén.', vn: 'Cô ấy cũng là người Thái Lan.' } },
      { id: 'l3_wei', zh: '喂', py: 'wèi', pos: 'ct.', vn: 'a lô', col: ['喂，你好'], ex: { zh: '喂，一飞！', py: 'Wèi, Yīfēi!', vn: 'A lô, Nhất Phi à!' } },
      { id: 'l3_jiejie', zh: '姐姐', py: 'jiějie', pos: 'dt.', vn: 'chị gái', col: ['我姐姐'], ex: { zh: '姐姐！', py: 'Jiějie!', vn: 'Chị ơi!' } },
      { id: 'l3_gongzuo', zh: '工作', py: 'gōngzuò', pos: 'dt. / đgt.', vn: 'công việc (Bài 3) / làm việc (Bài 8)', col: ['工作很忙', '在医院工作'], ex: { zh: '你工作还忙吗？', py: 'Nǐ gōngzuò hái máng ma?', vn: 'Công việc của em vẫn bận à?' } },
      { id: 'l3_hai', zh: '还', py: 'hái', pos: 'phó.', vn: 'vẫn, còn', col: ['还很忙', '还有', '还想'], ex: { zh: '对，还很忙。', py: 'Duì, hái hěn máng.', vn: 'Vâng, vẫn rất bận.' } },
      { id: 'l3_mang', zh: '忙', py: 'máng', pos: 'tt.', vn: 'bận, bận rộn', col: ['很忙', '不太忙', '忙吗'], ex: { zh: '我不太忙。', py: 'Wǒ bú tài máng.', vn: 'Chị không bận lắm.' } },
      { id: 'l3_ma', zh: '吗', py: 'ma', pos: 'trợ.', vn: '... phải không? (dùng ở cuối câu để hỏi)', col: ['你好吗', '忙吗', '是吗'], ex: { zh: '你也很忙吗？', py: 'Nǐ yě hěn máng ma?', vn: 'Chị cũng rất bận phải không?' } },
      { id: 'l3_dui', zh: '对', py: 'duì', pos: 'tt. / giới.', vn: 'đúng (Bài 3) / đối với (Bài 11)', col: ['对不起', '对我说'], ex: { zh: '对，还很忙。', py: 'Duì, hái hěn máng.', vn: 'Đúng vậy, vẫn rất bận.' } },
      { id: 'l3_tai', zh: '太', py: 'tài', pos: 'phó.', vn: 'quá, lắm', col: ['不太忙', '太冷了', '太好了'], ex: { zh: '我不太忙。', py: 'Wǒ bú tài máng.', vn: 'Chị không bận lắm.' } },
      { id: 'l3_women', zh: '我们', py: 'wǒmen', pos: 'đt.', vn: 'chúng tôi, chúng ta (ngôi thứ nhất số nhiều)', col: ['我们去', '我们都'], ex: { zh: '我们很想你。', py: 'Wǒmen hěn xiǎng nǐ.', vn: 'Mọi người đều rất nhớ em.' } },
      { id: 'l3_xiang', zh: '想', py: 'xiǎng', pos: 'đgt. / đtnn.', vn: 'nhớ (Bài 3) / muốn (Bài 6)', col: ['很想你', '想去', '想吃'], ex: { zh: '我也想你们。', py: 'Wǒ yě xiǎng nǐmen.', vn: 'Em cũng nhớ mọi người.' } }
    ],
    grammar: [
      {
        title: '1. Câu chữ “是” (“是”字句)',
        formula: 'A + 是 / 不是 + B',
        explanation: 'Câu chữ “是” dùng để định danh hoặc phân loại người hay sự vật. Hình thức phủ định là “不是” (bú shì).',
        examples: [
          { zh: '我是法国人。', py: 'Wǒ shì Fǎguó rén.', vn: 'Mình là người Pháp.' },
          { zh: '她是中文老师。', py: 'Tā shì Zhōngwén lǎoshī.', vn: 'Cô ấy là giáo viên tiếng Trung.' },
          { zh: '我老师不是法国人。', py: 'Wǒ lǎoshī bú shì Fǎguó rén.', vn: 'Giáo viên của tôi không phải người Pháp.' }
        ]
      },
      {
        title: '2. Trợ từ kết cấu “的” (结构助词“的”)',
        formula: 'Định ngữ + 的 + Trung tâm ngữ',
        explanation: 'Trợ từ “的” đứng giữa định ngữ và trung tâm ngữ để biểu thị quan hệ sở hữu. Khi trước “的” là đại từ nhân xưng và sau là danh từ chỉ quan hệ thân thuộc hoặc chỉ người thân quen (老师, 学生, 同学, 妈妈...), “的” có thể lược bỏ.',
        examples: [
          { zh: '白家月的中文老师', py: 'Bái Jiāyuè de Zhōngwén lǎoshī', vn: 'Giáo viên tiếng Trung của Bạch Gia Nguyệt' },
          { zh: '你的名字', py: 'nǐ de míngzi', vn: 'Tên của bạn' },
          { zh: '我老师 / 我同学 / 我妈妈', py: 'wǒ lǎoshī / wǒ tóngxué / wǒ māma', vn: 'Giáo viên của tôi / bạn học của tôi / mẹ tôi (lược bỏ 的)' }
        ]
      },
      {
        title: '3. Câu hỏi “có... (hay) không?” sử dụng “吗” (用“吗”的是非问句)',
        formula: 'Câu trần thuật + 吗？',
        explanation: '“吗” là trợ từ ngữ khí đặt ở cuối câu trần thuật để tạo thành câu hỏi đúng/sai (“... phải không?”).',
        examples: [
          { zh: '你也很忙吗？', py: 'Nǐ yě hěn máng ma?', vn: 'Bạn cũng rất bận phải không?' },
          { zh: '你是他的中文老师吗？', py: 'Nǐ shì tā de Zhōngwén lǎoshī ma?', vn: 'Bạn là giáo viên tiếng Trung của anh ấy phải không?' },
          { zh: '你有姐姐吗？', py: 'Nǐ yǒu jiějie ma?', vn: 'Bạn có chị gái không?' }
        ]
      }
    ],
    tongueTwister: {
      zh: '四是四，十是十。十四是十四，四十是四十。',
      py: 'Sì shì sì, shí shì shí. Shísì shì shísì, sìshí shì sìshí.',
      vn: 'Bốn là bốn, mười là mười. Mười bốn là mười bốn, bốn mươi là bốn mươi.'
    },
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 3, questionType: 'read_fill', hintLevel: 'none', answer: "吗", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 你工作忙____？', opts: ['哪', '吗', '谁', '想'], ans: 1, exp: 'Đặt “吗” cuối câu để tạo câu hỏi có/không.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 3, questionType: 'read_fill', hintLevel: 'none', answer: "想", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 我很____你们。', opts: ['哪', '吗', '谁', '想'], ans: 3, exp: '想 (xiǎng) trong Bài 3 nghĩa là “nhớ”: 我很想你们 (Mình rất nhớ các bạn).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 3, questionType: 'read_fill', hintLevel: 'none', answer: "哪 / 中国人", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền vào hội thoại — 白家月：你是____国人？ 李文：我是____。', opts: ['谁 / 法国', '哪 / 中国人', '吗 / 中国', '哪 / 老师'], ans: 1, exp: '你是哪国人？(Bạn là người nước nào?) — 我是中国人。(Mình là người Trung Quốc.)' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 3, questionType: 'read_fill', hintLevel: 'none', answer: "谁", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '白家月：她是____？ 安妮：她是陈天中的女朋友。', opts: ['谁', '哪', '吗', '想'], ans: 0, exp: '谁 (shéi) dùng để hỏi người: Cô ấy là ai?' }
    ]
  },
  {
    id: 4,
    zh: '我有两个孩子',
    pinyin: 'Wǒ yǒu liǎng gè háizi',
    vn: 'Chị có hai con',
    objectives: [
      'Có thể nghe hiểu và sử dụng được câu chữ “有” (1) để diễn đạt sự sở hữu đối với người hoặc vật.',
      'Nắm vững cách sử dụng của cấu trúc “A……，B呢？”.',
      'Nắm vững cách sử dụng của số từ và lượng từ trong bài.',
      'Hiểu về cách người Trung Quốc hỏi và trả lời về tuổi tác (“几岁” và “多大”).'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lưu Minh và Vương Nhất Tuyết đang trò chuyện ở trong nhà.',
        lines: [
          { speaker: '刘明 (Lưu Minh)', zh: '一飞忙吗？', py: 'Yīfēi máng ma?', vn: 'Nhất Phi có bận không?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '她很忙。', py: 'Tā hěn máng.', vn: 'Dì ấy rất bận.' },
          { speaker: '刘明 (Lưu Minh)', zh: '她有多少个学生？', py: 'Tā yǒu duōshao gè xuésheng?', vn: 'Dì ấy có bao nhiêu học sinh?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '她有二十个学生。', py: 'Tā yǒu èrshí gè xuésheng.', vn: 'Dì ấy có hai mươi học sinh.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Tuyết và Dương Đồng Lạc trò chuyện với nhau trong giờ nghỉ ở công ty.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '我有两个哥哥，你呢？', py: 'Wǒ yǒu liǎng gè gēge, nǐ ne?', vn: 'Chị có hai anh trai. Em thì sao?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我没有哥哥。', py: 'Wǒ méiyǒu gēge.', vn: 'Em không có anh trai.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà em có mấy người?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我家有四口人，爸爸、妈妈、妹妹和我。', py: 'Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.', vn: 'Nhà em có bốn người: bố, mẹ, em gái và em.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Khi Vương Nhất Tuyết đang đi cùng con trai trên phố thì tình cờ gặp Dương Đồng Lạc.',
        note: 'Tiểu Ngữ giúp sức: “几岁” là cách hỏi tuổi trẻ em dưới 10 tuổi; đối với người trên 10 tuổi thường hỏi “多大”, không hỏi “几岁”.',
        lines: [
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '这是您儿子吗？', py: 'Zhè shì nín érzi ma?', vn: 'Đây là con trai chị phải không?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '是的。我有两个孩子，一个儿子，一个女儿。', py: 'Shì de. Wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ’ér.', vn: 'Đúng vậy. Chị có hai con, một con trai và một con gái.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '您儿子几岁？', py: 'Nín érzi jǐ suì?', vn: 'Con trai chị mấy tuổi rồi?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '他今年五岁。', py: 'Tā jīnnián wǔ suì.', vn: 'Cháu năm nay năm tuổi.' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '您女儿多大？', py: 'Nín nǚ’ér duō dà?', vn: 'Con gái chị bao nhiêu tuổi?' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '她今年十二。', py: 'Tā jīnnián shí’èr.', vn: 'Cháu năm nay mười hai tuổi.' }
        ]
      }
    ],
    vocab: [
      { id: 'l4_you', zh: '有', py: 'yǒu', pos: 'đgt.', vn: 'có', col: ['没有', '有两个孩子', '有事'], ex: { zh: '她有二十个学生。', py: 'Tā yǒu èrshí gè xuésheng.', vn: 'Cô ấy có hai mươi học sinh.' } },
      { id: 'l4_duoshao', zh: '多少', py: 'duōshao', pos: 'đt.', vn: 'bao nhiêu', col: ['多少个', '多少钱'], ex: { zh: '她有多少个学生？', py: 'Tā yǒu duōshao gè xuésheng?', vn: 'Cô ấy có bao nhiêu học sinh?' } },
      { id: 'l4_ge', zh: '个', py: 'gè', pos: 'lượng.', vn: 'cái, người (lượng từ dùng chung cho nhiều danh từ)', col: ['一个', '两个孩子', '二十个学生'], ex: { zh: '我有两个孩子。', py: 'Wǒ yǒu liǎng gè háizi.', vn: 'Tôi có hai người con.' } },
      { id: 'l4_gege', zh: '哥哥', py: 'gēge', pos: 'dt.', vn: 'anh trai', col: ['两个哥哥', '我哥哥'], ex: { zh: '我有两个哥哥。', py: 'Wǒ yǒu liǎng gè gēge.', vn: 'Chị có hai anh trai.' } },
      { id: 'l4_ne', zh: '呢', py: 'ne', pos: 'trợ.', vn: 'thì sao (dùng ở cuối câu hỏi)', col: ['你呢', '明天呢'], ex: { zh: '我有两个哥哥，你呢？', py: 'Wǒ yǒu liǎng gè gēge, nǐ ne?', vn: 'Chị có hai anh trai, em thì sao?' } },
      { id: 'l4_meiyou', zh: '没有', py: 'méiyǒu', pos: 'đgt.', vn: 'không có', col: ['没有哥哥', '没孩子'], ex: { zh: '我没有哥哥。', py: 'Wǒ méiyǒu gēge.', vn: 'Em không có anh trai.' }, tip: 'Phủ định của 有 LUÔN là 没有 (hoặc 没), không dùng 不有.' },
      { id: 'l4_jia', zh: '家', py: 'jiā', pos: 'dt. / lượng.', vn: 'gia đình, nhà (Bài 4, 7) / lượng từ cửa hàng (Bài 9)', col: ['我家', '家里', '家人', '一家商店'], ex: { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà em có mấy người?' } },
      { id: 'l4_ji', zh: '几', py: 'jǐ', pos: 'đt. / số.', vn: 'mấy (Bài 4) / vài (Bài 15)', col: ['几口人', '几岁', '几点', '几号'], ex: { zh: '您儿子几岁？', py: 'Nín érzi jǐ suì?', vn: 'Con trai chị mấy tuổi?' } },
      { id: 'l4_kou', zh: '口', py: 'kǒu', pos: 'lượng.', vn: 'người (lượng từ chỉ thành viên trong gia đình)', col: ['四口人', '几口人'], ex: { zh: '我家有四口人。', py: 'Wǒ jiā yǒu sì kǒu rén.', vn: 'Nhà em có bốn người.' } },
      { id: 'l4_baba', zh: '爸爸', py: 'bàba', pos: 'dt.', vn: 'bố, ba', col: ['我爸爸', '爸爸妈妈'], ex: { zh: '我爸爸也在医院工作。', py: 'Wǒ bàba yě zài yīyuàn gōngzuò.', vn: 'Bố em cũng làm việc ở bệnh viện.' } },
      { id: 'l4_mama', zh: '妈妈', py: 'māma', pos: 'dt.', vn: 'mẹ', col: ['我妈妈', '爸爸妈妈'], ex: { zh: '我家有爸爸、妈妈、妹妹和我。', py: 'Wǒ jiā yǒu bàba, māma, mèimei hé wǒ.', vn: 'Nhà em có bố, mẹ, em gái và em.' } },
      { id: 'l4_meimei', zh: '妹妹', py: 'mèimei', pos: 'dt.', vn: 'em gái', col: ['我妹妹'], ex: { zh: '我妹妹12岁。', py: 'Wǒ mèimei shí’èr suì.', vn: 'Em gái tôi 12 tuổi.' } },
      { id: 'l4_he', zh: '和', py: 'hé', pos: 'liên. / giới.', vn: 'và (Bài 4) / với, cùng (Bài 9)', col: ['爸爸和妈妈', '和朋友'], ex: { zh: '爸爸、妈妈、妹妹和我。', py: 'Bàba, māma, mèimei hé wǒ.', vn: 'Bố, mẹ, em gái và em.' } },
      { id: 'l4_erzi', zh: '儿子', py: 'érzi', pos: 'dt.', vn: 'con trai', col: ['一个儿子', '您儿子'], ex: { zh: '这是您儿子吗？', py: 'Zhè shì nín érzi ma?', vn: 'Đây là con trai chị phải không?' } },
      { id: 'l4_haizi', zh: '孩子', py: 'háizi', pos: 'dt.', vn: 'con, trẻ con, trẻ em', col: ['两个孩子', '女孩子', '男孩子'], ex: { zh: '我有两个孩子。', py: 'Wǒ yǒu liǎng gè háizi.', vn: 'Chị có hai người con.' } },
      { id: 'l4_nuer', zh: '女儿', py: 'nǚ’ér', pos: 'dt.', vn: 'con gái', col: ['一个女儿', '您女儿'], ex: { zh: '您女儿多大？', py: 'Nín nǚ’ér duō dà?', vn: 'Con gái chị bao nhiêu tuổi?' } },
      { id: 'l4_sui', zh: '岁', py: 'suì', pos: 'lượng.', vn: 'tuổi', col: ['五岁', '几岁', '十二岁'], ex: { zh: '他今年五岁。', py: 'Tā jīnnián wǔ suì.', vn: 'Cháu năm nay năm tuổi.' } },
      { id: 'l4_ta_m', zh: '他', py: 'tā', pos: 'đt.', vn: 'anh ấy, cậu ấy, ông ấy... (nam)', col: ['他们', '他的'], ex: { zh: '他今年五岁。', py: 'Tā jīnnián wǔ suì.', vn: 'Cháu năm nay năm tuổi.' } },
      { id: 'l4_jinnian', zh: '今年', py: 'jīnnián', pos: 'dt.', vn: 'năm nay', col: ['今年五岁', '去年', '明年'], ex: { zh: '她今年十二。', py: 'Tā jīnnián shí’èr.', vn: 'Cháu năm nay 12 tuổi.' } },
      { id: 'l4_duo', zh: '多', py: 'duō', pos: 'đt. / tt.', vn: 'bao nhiêu (Bài 4) / nhiều (Bài 8)', col: ['多大', '多少', '病人多'], ex: { zh: '您女儿多大？', py: 'Nín nǚ’ér duō dà?', vn: 'Con gái chị bao nhiêu tuổi?' } },
      { id: 'l4_da', zh: '大', py: 'dà', pos: 'tt.', vn: 'lớn (chỉ tuổi tác - Bài 4; kích thước - Bài 8)', col: ['多大', '大医院', '大学'], ex: { zh: '您女儿多大？', py: 'Nín nǚ’ér duō dà?', vn: 'Con gái chị bao nhiêu tuổi?' } },
      { id: 'l4_liang', zh: '两', py: 'liǎng', pos: 'số.', vn: 'hai (dùng trước lượng từ)', col: ['两个', '两口人', '两本书'], ex: { zh: '我有两个孩子。', py: 'Wǒ yǒu liǎng gè háizi.', vn: 'Chị có hai người con.' }, tip: 'Trước lượng từ dùng 两 (两个人), còn số đếm/thứ tự dùng 二 (十二, 第二).' },
      { id: 'l4_numbers', zh: '零、一～十、百、千', py: 'líng, yī~shí, bǎi, qiān', pos: 'số.', vn: 'các số đếm 0, 1–10, 100 (百), 1000 (千)', col: ['二十', '一百', '一千'], ex: { zh: '二百零八 / 一千五百二十八', py: 'èrbǎi líng bā / yìqiān wǔbǎi èrshíbā', vn: '208 / 1528' } }
    ],
    grammar: [
      {
        title: '1. Câu chữ “有” (1) (“有”字句)',
        formula: 'A + 有 / 没(有) + B',
        explanation: 'Từ “有” biểu thị sự sở hữu. Hình thức phủ định là “没” hoặc “没有” (tuyệt đối không dùng “不有”).',
        examples: [
          { zh: '她有二十个学生。', py: 'Tā yǒu èrshí gè xuésheng.', vn: 'Cô ấy có 20 học sinh.' },
          { zh: '她有一个姐姐。', py: 'Tā yǒu yí gè jiějie.', vn: 'Cô ấy có một chị gái.' },
          { zh: '我没/没有姐姐。', py: 'Wǒ méi/méiyǒu jiějie.', vn: 'Tôi không có chị gái.' }
        ]
      },
      {
        title: '2. Cách diễn đạt các con số (数字的表达)',
        formula: '0 (零), 1–10 (一～十), 100 (百), 1000 (千); Số 2: 二 (số thứ tự/đếm) vs 两 (trước lượng từ)',
        explanation: 'Tiếng Trung có thể viết số Ả Rập hoặc chữ Hán. Khi đứng trước lượng từ dùng “两” (两个人, 两口人, 两本书); khi đếm số hoặc số thứ tự dùng “二” (十二, 二十二, 第二).',
        examples: [
          { zh: '二百零八 (208) / 九百九十九 (999)', py: 'èrbǎi líng bā / jiǔbǎi jiǔshíjiǔ', vn: '208 / 999' },
          { zh: '两个人 / 两口人 / 两本书', py: 'liǎng gè rén / liǎng kǒu rén / liǎng běn shū', vn: '2 người / 2 nhân khẩu / 2 quyển sách' }
        ]
      },
      {
        title: '3. Trợ từ ngữ khí “呢” (1) (语气助词“呢”)',
        formula: 'A……，B呢？',
        explanation: 'Đặt ở cuối câu để biểu thị nghi vấn, hỏi về tình huống tương tự đã đề cập trước đó (“còn B thì sao?”).',
        examples: [
          { zh: '我有两个哥哥，你呢？', py: 'Wǒ yǒu liǎng gè gēge, nǐ ne?', vn: 'Chị có hai anh trai, em thì sao?' },
          { zh: '我是中国人，你呢？', py: 'Wǒ shì Zhōngguó rén, nǐ ne?', vn: 'Mình là người Trung Quốc, bạn thì sao?' }
        ]
      },
      {
        title: '4. Danh lượng từ và cấu trúc danh lượng (名量词和名量结构)',
        formula: 'Số từ + Lượng từ (个 / 口...) + Danh từ',
        explanation: 'Trong tiếng Trung, khi diễn đạt số lượng, sau số từ phải có lượng từ trước danh từ. Bài 4 học hai lượng từ: “个” (phổ biến nhất) và “口” (nhân khẩu trong gia đình).',
        examples: [
          { zh: '四口人', py: 'sì kǒu rén', vn: 'bốn người (trong gia đình)' },
          { zh: '两个学生', py: 'liǎng gè xuésheng', vn: 'hai học sinh' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 4, questionType: 'read_fill', hintLevel: 'none', answer: "二十", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 王一飞老师有____个学生。', opts: ['呢', '二十', '没', '口'], ans: 1, exp: 'Theo bài khóa 1, cô Vương Nhất Phi có 二十 (20) học sinh.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 4, questionType: 'read_fill', hintLevel: 'none', answer: "口", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền lượng từ thích hợp: 杨同乐家有四____人。', opts: ['口', '大', '没', '呢'], ans: 0, exp: 'Dùng lượng từ “口” để đếm số thành viên trong gia đình: 四口人.' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 4, questionType: 'read_fill', hintLevel: 'none', answer: "呢 / 没", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '王一雪：我有两个孩子，你____？ 杨同乐：我____孩子。', opts: ['呢 / 没', '吗 / 不', '大 / 没', '口 / 呢'], ans: 0, exp: 'Hỏi ngược lại dùng “你呢？”; phủ định sở hữu dùng “我没(有)孩子”.' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 4, questionType: 'read_fill', hintLevel: 'none', answer: "大", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '杨同乐：您女儿今年多____？ 王一雪：我女儿今年十二。', opts: ['口', '岁', '大', '呢'], ans: 2, exp: 'Trẻ trên 10 tuổi hỏi bằng “多大？” (bao nhiêu tuổi).' }
    ]
  },
  {
    id: 5,
    zh: '今天我休息',
    pinyin: 'Jīntiān wǒ xiūxi',
    vn: 'Hôm nay anh được nghỉ',
    objectives: [
      'Có thể nghe hiểu, đọc hiểu và miêu tả được ngày tháng xảy ra sự việc theo trật tự tiếng Trung (年→月→日/号→星期).',
      'Có thể nghe hiểu và sử dụng động từ năng nguyện “会” để diễn đạt việc biết hoặc có khả năng làm việc gì đó.',
      'Nắm vững cách sử dụng của câu vị ngữ danh từ.'
    ],
    dialogues: [
      {
        part: 'Bài khóa 1',
        context: 'Lưu Minh và Vương Nhất Tuyết đang trò chuyện ở trong nhà.',
        note: 'Tiểu Ngữ giúp sức: Ngày 8 tháng 9 có thể nói “9月8号” (văn nói) hoặc “9月8日” (văn viết). Chủ nhật nói là “星期日” hoặc “星期天”.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '今天几号？', py: 'Jīntiān jǐ hào?', vn: 'Hôm nay ngày mấy anh nhỉ?' },
          { speaker: '刘明 (Lưu Minh)', zh: '今天9月8号。', py: 'Jīntiān jiǔ yuè bā hào.', vn: 'Hôm nay là ngày 8 tháng 9.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '星期几？', py: 'Xīngqī jǐ?', vn: 'Thứ mấy vậy?' },
          { speaker: '刘明 (Lưu Minh)', zh: '星期日。今天我休息。', py: 'Xīngqīrì. Jīntiān wǒ xiūxi.', vn: 'Chủ nhật. Hôm nay anh được nghỉ.' }
        ]
      },
      {
        part: 'Bài khóa 2',
        context: 'Vương Nhất Tuyết và Dương Đồng Lạc đang trò chuyện trong giờ nghỉ tại công ty.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你会做饭吗？', py: 'Nǐ huì zuò fàn ma?', vn: 'Em có biết nấu ăn không?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我会做。', py: 'Wǒ huì zuò.', vn: 'Em biết.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '你会做什么？', py: 'Nǐ huì zuò shénme?', vn: 'Em biết nấu món gì?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我会做面条儿、饺子，也会做一些菜。星期天我也做饭。', py: 'Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài. Xīngqītiān wǒ yě zuò fàn.', vn: 'Em biết nấu mì, sủi cảo và biết chế biến một số món ăn khác. Chủ nhật em cũng nấu ăn.' }
        ]
      },
      {
        part: 'Bài khóa 3',
        context: 'Vương Nhất Tuyết và Dương Đồng Lạc đang trò chuyện sau giờ làm ở công ty.',
        lines: [
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '同乐，下班吗？', py: 'Tónglè, xiàbān ma?', vn: 'Đồng Lạc, em tan làm chưa?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '下班。', py: 'Xiàbān.', vn: 'Em tan làm rồi.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '这是你的新电脑吗？', py: 'Zhè shì nǐ de xīn diànnǎo ma?', vn: 'Đây là máy tính mới của em à?' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '是的，是我的新电脑。', py: 'Shì de, shì wǒ de xīn diànnǎo.', vn: 'Đúng vậy, đây là máy tính mới của em.' },
          { speaker: '王一雪 (Vương Nhất Tuyết)', zh: '真好看！', py: 'Zhēn hǎokàn!', vn: 'Đẹp thật đấy!' },
          { speaker: '杨同乐 (Dương Đồng Lạc)', zh: '我也很喜欢它。', py: 'Wǒ yě hěn xǐhuan tā.', vn: 'Em cũng rất thích nó.' }
        ]
      }
    ],
    vocab: [
      { id: 'l5_jintian', zh: '今天', py: 'jīntiān', pos: 'dt.', vn: 'hôm nay', col: ['今天几号', '今天休息'], ex: { zh: '今天我休息。', py: 'Jīntiān wǒ xiūxi.', vn: 'Hôm nay anh được nghỉ.' } },
      { id: 'l5_hao', zh: '号', py: 'hào', pos: 'lượng. / dt.', vn: 'ngày, mùng (Bài 5) / số (Bài 6)', col: ['几号', '9月8号', '手机号'], ex: { zh: '今天9月8号。', py: 'Jīntiān jiǔ yuè bā hào.', vn: 'Hôm nay ngày 8 tháng 9.' } },
      { id: 'l5_yue', zh: '月', py: 'yuè', pos: 'dt.', vn: 'tháng', col: ['一月', '九月', '几月'], ex: { zh: '今天9月8号。', py: 'Jīntiān jiǔ yuè bā hào.', vn: 'Hôm nay ngày 8 tháng 9.' } },
      { id: 'l5_ri', zh: '日', py: 'rì', pos: 'lượng.', vn: 'ngày (văn viết)', col: ['星期日', '9月8日'], ex: { zh: '2024年10月22日', py: 'èr líng èr sì nián shí yuè èrshí’èr rì', vn: 'Ngày 22 tháng 10 năm 2024' } },
      { id: 'l5_xingqi', zh: '星期', py: 'xīngqī', pos: 'dt.', vn: 'thứ, tuần', col: ['星期一', '星期六', '星期几'], ex: { zh: '星期几？', py: 'Xīngqī jǐ?', vn: 'Thứ mấy vậy?' }, tip: 'Lưu ý: 星期一 = Thứ Hai (không phải Thứ Một!), 星期六 = Thứ Bảy.' },
      { id: 'l5_xingqiri', zh: '星期日', py: 'Xīngqīrì', pos: 'dt.', vn: 'Chủ nhật', col: ['星期天'], ex: { zh: '星期日，今天我休息。', py: 'Xīngqīrì, jīntiān wǒ xiūxi.', vn: 'Chủ nhật, hôm nay anh được nghỉ.' } },
      { id: 'l5_xingqitian', zh: '星期天', py: 'Xīngqītiān', pos: 'dt.', vn: 'Chủ nhật (văn nói)', col: ['星期日'], ex: { zh: '星期天我也做饭。', py: 'Xīngqītiān wǒ yě zuò fàn.', vn: 'Chủ nhật em cũng nấu ăn.' } },
      { id: 'l5_xiuxi', zh: '休息', py: 'xiūxi', pos: 'đgt.', vn: 'nghỉ, nghỉ ngơi', col: ['休息一下', '休息半天'], ex: { zh: '今天我休息。', py: 'Jīntiān wǒ xiūxi.', vn: 'Hôm nay anh được nghỉ.' } },
      { id: 'l5_hui', zh: '会', py: 'huì', pos: 'đtnn.', vn: 'biết, có thể (qua học tập)', col: ['会做饭', '会说汉语', '不会'], ex: { zh: '你会做饭吗？', py: 'Nǐ huì zuò fàn ma?', vn: 'Em có biết nấu ăn không?' } },
      { id: 'l5_zuofan', zh: '做饭', py: 'zuò fàn', pos: 'cụm đgt.', vn: 'nấu ăn', col: ['会做饭', '在家做饭'], ex: { zh: '我会做饭。', py: 'Wǒ huì zuò fàn.', vn: 'Em biết nấu ăn.' } },
      { id: 'l5_zuo', zh: '做', py: 'zuò', pos: 'đgt.', vn: 'làm, nấu', col: ['做饭', '做菜', '做什么'], ex: { zh: '你会做什么？', py: 'Nǐ huì zuò shénme?', vn: 'Em biết nấu gì?' } },
      { id: 'l5_miantiaor', zh: '面条儿', py: 'miàntiáor', pos: 'dt.', vn: 'mì, mì sợi', col: ['做面条儿', '吃面条儿'], ex: { zh: '我会做面条儿。', py: 'Wǒ huì zuò miàntiáor.', vn: 'Em biết nấu mì.' } },
      { id: 'l5_jiaozi', zh: '饺子', py: 'jiǎozi', pos: 'dt.', vn: 'sủi cảo', col: ['做饺子', '吃饺子', '一斤饺子'], ex: { zh: '我会做面条儿、饺子。', py: 'Wǒ huì zuò miàntiáor, jiǎozi.', vn: 'Em biết nấu mì, sủi cảo.' } },
      { id: 'l5_yixie', zh: '一些', py: 'yìxiē', pos: 'sl.', vn: 'một số, một vài', col: ['一些菜', '买一些东西'], ex: { zh: '也会做一些菜。', py: 'Yě huì zuò yìxiē cài.', vn: 'Cũng biết làm một vài món ăn.' } },
      { id: 'l5_cai', zh: '菜', py: 'cài', pos: 'dt.', vn: 'món ăn, rau', col: ['中国菜', '买菜', '做菜'], ex: { zh: '我不会做菜。', py: 'Wǒ bú huì zuò cài.', vn: 'Tôi không biết nấu món ăn.' } },
      { id: 'l5_xiaban', zh: '下班', py: 'xiàbān', pos: 'đgt.', vn: 'tan làm, tan ca', col: ['六点半下班', '上班'], ex: { zh: '同乐，下班吗？', py: 'Tónglè, xiàbān ma?', vn: 'Đồng Lạc, em tan làm chưa?' } },
      { id: 'l5_xin', zh: '新', py: 'xīn', pos: 'tt.', vn: 'mới', col: ['新电脑', '新书'], ex: { zh: '这是你的新电脑吗？', py: 'Zhè shì nǐ de xīn diànnǎo ma?', vn: 'Đây là máy tính mới của em à?' } },
      { id: 'l5_diannao', zh: '电脑', py: 'diànnǎo', pos: 'dt.', vn: 'máy tính, máy vi tính', col: ['新电脑', '我的电脑'], ex: { zh: '是我的新电脑。', py: 'Shì wǒ de xīn diànnǎo.', vn: 'Là máy tính mới của em.' } },
      { id: 'l5_zhen', zh: '真', py: 'zhēn', pos: 'phó.', vn: 'thật, thực sự', col: ['真好看', '真漂亮', '真便宜'], ex: { zh: '真好看！', py: 'Zhēn hǎokàn!', vn: 'Đẹp thật đấy!' } },
      { id: 'l5_haokan', zh: '好看', py: 'hǎokàn', pos: 'tt.', vn: 'đẹp', col: ['真好看', '很好看'], ex: { zh: '你的电脑真好看！', py: 'Nǐ de diànnǎo zhēn hǎokàn!', vn: 'Máy tính của em đẹp thật!' } },
      { id: 'l5_xihuan', zh: '喜欢', py: 'xǐhuan', pos: 'đgt.', vn: 'thích', col: ['很喜欢', '不喜欢'], ex: { zh: '我也很喜欢它。', py: 'Wǒ yě hěn xǐhuan tā.', vn: 'Em cũng rất thích nó.' } },
      { id: 'l5_ta_it', zh: '它', py: 'tā', pos: 'đt.', vn: 'nó (chỉ sự vật, con vật)', col: ['它们', '喜欢它'], ex: { zh: '我也很喜欢它。', py: 'Wǒ yě hěn xǐhuan tā.', vn: 'Em cũng rất thích nó.' } }
    ],
    grammar: [
      {
        title: '1. Cách diễn đạt thời gian (1) (时间的表达)',
        formula: 'Năm (年) → Tháng (月) → Ngày (日/号) → Thứ (星期)',
        explanation: 'Tiếng Trung diễn đạt thời gian từ đơn vị LỚN đến NHỎ (ngược với tiếng Việt). Thứ Hai là 星期一 ... Thứ Bảy là 星期六, Chủ nhật là 星期日 hoặc 星期天.',
        examples: [
          { zh: '今天9月8号。', py: 'Jīntiān jiǔ yuè bā hào.', vn: 'Hôm nay là ngày 8 tháng 9.' },
          { zh: '今天是2025年5月22号。', py: 'Jīntiān shì èr líng èr wǔ nián wǔ yuè èrshí’èr hào.', vn: 'Hôm nay là ngày 22 tháng 5 năm 2025.' },
          { zh: '明天是2024年8月18号，星期天。', py: 'Míngtiān shì èr líng èr sì nián bā yuè shíbā hào, Xīngqītiān.', vn: 'Ngày mai là Chủ nhật, ngày 18 tháng 8 năm 2024.' }
        ]
      },
      {
        title: '2. Câu vị ngữ danh từ (名词谓语句)',
        formula: 'Chủ ngữ + Danh từ (thời gian / ngày tháng / tuổi tác)',
        explanation: 'Trong câu vị ngữ danh từ, thành phần vị ngữ chỉ gồm danh từ/cụm danh từ (không cần động từ “是”), thường dùng khi nói ngày tháng, thứ, tuổi tác.',
        examples: [
          { zh: '今天5月1号。', py: 'Jīntiān wǔ yuè yī hào.', vn: 'Hôm nay là ngày 1 tháng 5.' },
          { zh: '我妹妹12岁。', py: 'Wǒ mèimei shí’èr suì.', vn: 'Em gái tôi 12 tuổi.' }
        ]
      },
      {
        title: '3. Động từ năng nguyện “会” (能愿动词“会”)',
        formula: 'Chủ ngữ + 会 / 不会 + Động từ',
        explanation: '“会” đặt trước động từ để biểu thị biết hoặc có khả năng làm một việc gì đó thông qua học tập, rèn luyện.',
        examples: [
          { zh: '你会做饭吗？', py: 'Nǐ huì zuò fàn ma?', vn: 'Bạn có biết nấu ăn không?' },
          { zh: '我会做面条儿。', py: 'Wǒ huì zuò miàntiáor.', vn: 'Tôi biết nấu mì.' },
          { zh: '我不会做菜。', py: 'Wǒ bú huì zuò cài.', vn: 'Tôi không biết nấu món ăn.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 5, questionType: 'read_fill', hintLevel: 'none', answer: "新", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: 'Điền từ thích hợp: 杨同乐有一个____电脑。', opts: ['菜', '喜欢', '新', '真'], ans: 2, exp: '新电脑 (máy tính mới).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 5, questionType: 'read_fill', hintLevel: 'none', answer: "菜", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '王一雪：你会做这两个____吗？ 杨同乐：我会做。', opts: ['菜', '新', '真', '喜欢'], ans: 0, exp: '做这两个菜 (nấu hai món ăn này).' },
      { type: 'choice', skill: 'reading', difficulty: 'easy', scope: 'core', sourceLesson: 5, questionType: 'read_fill', hintLevel: 'none', answer: "真 / 喜欢", rubric: "Chọn đúng từ/cụm từ điền vào chỗ trống theo ngữ pháp bài học.", q: '王一雪：你的电脑____好看！ 杨同乐：我也很____。', opts: ['新 / 菜', '真 / 喜欢', '会 / 休息', '菜 / 新'], ans: 1, exp: '真好看 (đẹp thật!) — 我也很喜欢 (em cũng rất thích).' },
      { type: 'choice', skill: 'reading', difficulty: 'medium', scope: 'core', sourceLesson: 5, questionType: 'read_situation', hintLevel: 'none', answer: "星期三", rubric: "Chọn câu/cách diễn đạt phù hợp tình huống giao tiếp trong bài.", q: '“Thứ Tư” trong tiếng Trung viết là gì?', opts: ['星期四', '星期三', '星期二', '星期五'], ans: 1, exp: 'Thứ Hai = 星期一, Thứ Ba = 星期二, Thứ Tư = 星期三.' }
    ]
  }
);
