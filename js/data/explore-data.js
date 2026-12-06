/**
 * KHÁM PHÁ TIẾNG TRUNG — Communication Topics & Listening Practice
 * Clearly labeled KIẾN THỨC MỞ RỘNG (building naturally upon HSK 1 3.0 vocabulary).
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};

window.TCN.data.exploreTopics = [
  {
    id: 'greetings',
    title: 'Chào hỏi & Lịch sự',
    zhTitle: '打招呼与礼貌用语',
    icon: '👋',
    desc: 'Cách chào hỏi tự nhiên theo đối tượng, nói cảm ơn, xin lỗi và tạm biệt trong đời sống.',
    patterns: [
      { zh: '你好！/ 您好！', py: 'Nǐ hǎo! / Nín hǎo!', vn: 'Xin chào! / Chào ngài (thầy, cô, người lớn tuổi)!' },
      { zh: '早上好！/ 晚上好！', py: 'Zǎoshang hǎo! / Wǎnshang hǎo!', vn: 'Chào buổi sáng! / Chào buổi tối!' },
      { zh: '谢谢你！— 不客气！', py: 'Xièxie nǐ! — Bú kèqi!', vn: 'Cảm ơn bạn! — Đừng khách sáo!' },
      { zh: '对不起！— 没关系 / 没事！', py: 'Duìbuqǐ! — Méi guānxi / Méishì!', vn: 'Xin lỗi! — Không sao đâu!' }
    ],
    dialogue: [
      { sp: 'A', zh: '王老师，早上好！', py: 'Wáng lǎoshī, zǎoshang hǎo!', vn: 'Chào buổi sáng cô Vương ạ!' },
      { sp: 'B', zh: '早上好！你今天忙吗？', py: 'Zǎoshang hǎo! Nǐ jīntiān máng ma?', vn: 'Chào buổi sáng! Hôm nay em có bận không?' },
      { sp: 'A', zh: '不太忙。谢谢老师！', py: 'Bú tài máng. Xièxie lǎoshī!', vn: 'Không bận lắm ạ. Cảm ơn cô!' },
      { sp: 'B', zh: '不客气，明天见！', py: 'Bú kèqi, míngtiān jiàn!', vn: 'Đừng khách sáo, hẹn gặp lại ngày mai!' }
    ],
    vocabRefs: ['l1_nihao', 'l1_nin', 'l1_dajia', 'l1_xiexie', 'l1_bukeqi', 'l1_zaijian', 'l2_duibuqi', 'l2_meiguanxi']
  },
  {
    id: 'self_intro',
    title: 'Giới thiệu bản thân',
    zhTitle: '自我介绍',
    icon: '🪪',
    desc: 'Giới thiệu tên, quốc tịch, nghề nghiệp học tập và làm quen bạn mới.',
    patterns: [
      { zh: '请问，你叫什么名字？', py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, bạn tên là gì?' },
      { zh: '我叫……，我是……人。', py: 'Wǒ jiào ..., wǒ shì ... rén.', vn: 'Tôi tên là..., tôi là người...' },
      { zh: '很高兴认识你！', py: 'Hěn gāoxìng rènshi nǐ!', vn: 'Rất vui được làm quen với bạn!' }
    ],
    dialogue: [
      { sp: 'A', zh: '你好！请问，你叫什么名字？', py: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin chào! Xin hỏi bạn tên là gì?' },
      { sp: 'B', zh: '你好！我叫李文，我是中国人。你呢？', py: 'Nǐ hǎo! Wǒ jiào Lǐ Wén, wǒ shì Zhōngguó rén. Nǐ ne?', vn: 'Chào bạn! Mình tên Lý Văn, người Trung Quốc. Còn bạn?' },
      { sp: 'A', zh: '我叫白家月，我是大学生。很高兴认识你！', py: 'Wǒ jiào Bái Jiāyuè, wǒ shì dàxuéshēng. Hěn gāoxìng rènshi nǐ!', vn: 'Mình là Bạch Gia Nguyệt, mình là sinh viên. Rất vui được làm quen!' },
      { sp: 'B', zh: '认识你我也很高兴！', py: 'Rènshi nǐ wǒ yě hěn gāoxìng!', vn: 'Mình cũng rất vui được làm quen với bạn!' }
    ],
    vocabRefs: ['l2_qingwen', 'l2_jiao', 'l2_mingzi', 'l2_renshi', 'l2_gaoxing', 'l3_zhongguo', 'l11_daxuesheng']
  },
  {
    id: 'family',
    title: 'Gia đình & Tuổi tác',
    zhTitle: '家庭与年龄',
    icon: '🏡',
    desc: 'Hỏi thăm số thành viên trong gia đình, giới thiệu người thân và hỏi tuổi lịch sự.',
    patterns: [
      { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà bạn có mấy người?' },
      { zh: '我家有四口人：爸爸、妈妈、姐姐和我。', py: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', vn: 'Nhà tôi có 4 người: bố, mẹ, chị gái và tôi.' },
      { zh: '你儿子几岁？/ 你女儿多大？', py: 'Nǐ érzi jǐ suì? / Nǐ nǚ’ér duō dà?', vn: 'Con trai bạn mấy tuổi? / Con gái bạn bao nhiêu tuổi?' }
    ],
    dialogue: [
      { sp: 'A', zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà bạn có mấy người?' },
      { sp: 'B', zh: '我家有四口人，爸爸、妈妈、弟弟和我。', py: 'Wǒ jiā yǒu sì kǒu rén, bàba, māma, dìdi hé wǒ.', vn: 'Nhà mình có 4 người: bố, mẹ, em trai và mình.' },
      { sp: 'A', zh: '你弟弟今年几岁？', py: 'Nǐ dìdi jīnnián jǐ suì?', vn: 'Em trai bạn năm nay mấy tuổi?' },
      { sp: 'B', zh: '他今年八岁，是小学生。', py: 'Tā jīnnián bā suì, shì xiǎoxuéshēng.', vn: 'Em ấy năm nay 8 tuổi, là học sinh tiểu học.' }
    ],
    vocabRefs: ['l4_jia', 'l4_kou', 'l4_baba', 'l4_mama', 'l4_gege', 'l3_jiejie', 'l11_didi', 'l4_meimei', 'l4_sui']
  },
  {
    id: 'school',
    title: 'Trường học & Học tập',
    zhTitle: '学校与学习',
    icon: '📚',
    desc: 'Trao đổi về giờ học, môn học tiếng Trung, sách vở và việc luyện viết chữ Hán.',
    patterns: [
      { zh: '你今天上午有课吗？', py: 'Nǐ jīntiān shàngwǔ yǒu kè ma?', vn: 'Sáng nay bạn có tiết học không?' },
      { zh: '我在学校学习汉语。', py: 'Wǒ zài xuéxiào xuéxí Hànyǔ.', vn: 'Tôi học tiếng Trung ở trường.' },
      { zh: '老师，我可以问您一个问题吗？', py: 'Lǎoshī, wǒ kěyǐ wèn nín yí gè wèntí ma?', vn: 'Thưa cô/thầy, em có thể hỏi một câu không ạ?' }
    ],
    dialogue: [
      { sp: 'A', zh: '你明天上午在哪儿学习？', py: 'Nǐ míngtiān shàngwǔ zài nǎr xuéxí?', vn: 'Sáng mai bạn học ở đâu?' },
      { sp: 'B', zh: '我在学校上课，十一点半下课。', py: 'Wǒ zài xuéxiào shàngkè, shíyī diǎn bàn xiàkè.', vn: 'Mình lên lớp ở trường, 11 giờ rưỡi tan học.' },
      { sp: 'A', zh: '你会写汉字了吗？', py: 'Nǐ huì xiě Hànzì le ma?', vn: 'Bạn đã biết viết chữ Hán chưa?' },
      { sp: 'B', zh: '会写一些字了！', py: 'Huì xiě yìxiē zì le!', vn: 'Biết viết một số chữ rồi!' }
    ],
    vocabRefs: ['l8_xuexiao', 'l9_xuexi', 'l7_shangke', 'l7_xiake', 'l9_shu', 'l14_hanyu', 'l14_hanzi', 'l14_xie']
  },
  {
    id: 'time',
    title: 'Thời gian & Lịch hẹn',
    zhTitle: '时间与约定',
    icon: '🕰️',
    desc: 'Hỏi ngày tháng, thứ trong tuần, giờ giấc và hẹn gặp nhau.',
    patterns: [
      { zh: '今天几号？星期几？', py: 'Jīntiān jǐ hào? Xīngqī jǐ?', vn: 'Hôm nay ngày mấy? Thứ mấy?' },
      { zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vn: 'Bây giờ là mấy giờ?' },
      { zh: '我们下午两点在书店前见吧。', py: 'Wǒmen xiàwǔ liǎng diǎn zài shūdiàn qián jiàn ba.', vn: 'Chiều 2 giờ chúng ta gặp trước hiệu sách nhé.' }
    ],
    dialogue: [
      { sp: 'A', zh: '今天星期几？', py: 'Jīntiān xīngqī jǐ?', vn: 'Hôm nay thứ mấy?' },
      { sp: 'B', zh: '今天星期六，我休息。', py: 'Jīntiān Xīngqīliù, wǒ xiūxi.', vn: 'Hôm nay thứ Bảy, mình được nghỉ.' },
      { sp: 'A', zh: '我们下午三点去看电影吧！', py: 'Wǒmen xiàwǔ sān diǎn qù kàn diànyǐng ba!', vn: 'Chiều 3 giờ chúng mình đi xem phim nhé!' },
      { sp: 'B', zh: '好的，三点在电影院外边见！', py: 'Hǎo de, sān diǎn zài diànyǐngyuàn wàibian jiàn!', vn: 'Ừ, 3 giờ gặp ngoài rạp chiếu phim nhé!' }
    ],
    vocabRefs: ['l5_jintian', 'l6_mingtian', 'l11_zuotian', 'l5_xingqi', 'l7_xianzai', 'l7_dian', 'l7_ban', 'l15_shijian']
  },
  {
    id: 'food',
    title: 'Ăn uống & Gọi món',
    zhTitle: '饮食与点餐',
    icon: '🥟',
    desc: 'Gọi món ở nhà hàng, quán cà phê, hỏi món ăn yêu thích và mời nhau ăn uống.',
    patterns: [
      { zh: '您想吃什么？/ 您喝什么？', py: 'Nín xiǎng chī shénme? / Nín hē shénme?', vn: 'Anh/chị muốn ăn gì? / uống gì?' },
      { zh: '请给我一杯茶 / 一杯牛奶。', py: 'Qǐng gěi wǒ yì bēi chá / yì bēi niúnǎi.', vn: 'Xin cho tôi một cốc trà / một cốc sữa.' },
      { zh: '这个菜非常好吃！', py: 'Zhège cài fēicháng hǎochī!', vn: 'Món này cực kỳ ngon!' }
    ],
    dialogue: [
      { sp: '服务员', zh: '您好，请坐！您要什么？', py: 'Nín hǎo, qǐng zuò! Nín yào shénme?', vn: 'Xin chào, mời ngồi! Anh/chị dùng gì ạ?' },
      { sp: '客人', zh: '我要半斤饺子，再给我一杯热茶吧。', py: 'Wǒ yào bàn jīn jiǎozi, zài gěi wǒ yì bēi rè chá ba.', vn: 'Cho tôi nửa cân sủi cảo và một cốc trà nóng nhé.' },
      { sp: '服务员', zh: '好的，请等一下。', py: 'Hǎo de, qǐng děng yíxià.', vn: 'Vâng, xin đợi một chút ạ.' }
    ],
    vocabRefs: ['l6_chi', 'l12_he', 'l5_jiaozi', 'l5_miantiaor', 'l6_baozi', 'l6_mifan', 'l13_mianbao', 'l13_cha', 'l6_haochi']
  },
  {
    id: 'shopping',
    title: 'Mua sắm & Hỏi giá',
    zhTitle: '购物与问价',
    icon: '🛍️',
    desc: 'Hỏi hàng hóa, hỏi giá tiền, nhận xét đắt/rẻ và chọn mua sản phẩm.',
    patterns: [
      { zh: '请问，有……吗？', py: 'Qǐngwèn, yǒu ... ma?', vn: 'Xin hỏi, ở đây có ... không?' },
      { zh: '这个多少钱？', py: 'Zhège duōshao qián?', vn: 'Cái này bao nhiêu tiền?' },
      { zh: '这件衣服很好看，也不贵。', py: 'Zhè jiàn yīfu hěn hǎokàn, yě bú guì.', vn: 'Chiếc áo này đẹp, mà cũng không đắt.' }
    ],
    dialogue: [
      { sp: '顾客', zh: '请问，苹果多少钱一斤？', py: 'Qǐngwèn, píngguǒ duōshao qián yì jīn?', vn: 'Xin hỏi táo bao nhiêu tiền một cân?' },
      { sp: '售货员', zh: '三块五一斤，非常好吃。', py: 'Sān kuài wǔ yì jīn, fēicháng hǎochī.', vn: '3 đồng rưỡi một cân, rất ngon ạ.' },
      { sp: '顾客', zh: '真便宜！我要两斤吧。', py: 'Zhēn piányi! Wǒ yào liǎng jīn ba.', vn: 'Rẻ thật! Lấy cho tôi 2 cân nhé.' }
    ],
    vocabRefs: ['l6_chaoshi', 'l10_shangdian', 'l6_mai', 'l13_mai_sell', 'l10_qian', 'l10_kuai', 'l10_pianyi', 'l10_gui', 'l10_yifu']
  },
  {
    id: 'travel',
    title: 'Đi lại & Du lịch',
    zhTitle: '出行与旅游',
    icon: '✈️',
    desc: 'Hỏi phương tiện di chuyển, thời gian đi tàu/máy bay và kế hoạch du lịch.',
    patterns: [
      { zh: '我们怎么去？— 坐出租车去。', py: 'Wǒmen zěnme qù? — Zuò chūzūchē qù.', vn: 'Chúng ta đi thế nào? — Đi taxi.' },
      { zh: '坐飞机到北京要几个小时？', py: 'Zuò fēijī dào Běijīng yào jǐ gè xiǎoshí?', vn: 'Đi máy bay đến Bắc Kinh mất mấy tiếng?' },
      { zh: '我去机场接你们！', py: 'Wǒ qù jīchǎng jiē nǐmen!', vn: 'Tôi ra sân bay đón các bạn!' }
    ],
    dialogue: [
      { sp: 'A', zh: '今年你想去哪儿玩？', py: 'Jīnnián nǐ xiǎng qù nǎr wán?', vn: 'Năm nay bạn muốn đi đâu chơi?' },
      { sp: 'B', zh: '我想坐飞机去北京。', py: 'Wǒ xiǎng zuò fēijī qù Běijīng.', vn: 'Mình muốn đi máy bay tới Bắc Kinh.' },
      { sp: 'A', zh: '到北京要几个小时？', py: 'Dào Běijīng yào jǐ gè xiǎoshí?', vn: 'Đến Bắc Kinh mất mấy tiếng?' },
      { sp: 'B', zh: '大概要三个小时，北京非常漂亮！', py: 'Dàgài yào sān gè xiǎoshí, Běijīng fēicháng piàoliang!', vn: 'Khoảng 3 tiếng, Bắc Kinh đẹp lắm!' }
    ],
    vocabRefs: ['l6_zenme', 'l6_zuo', 'l6_chuzuche', 'l14_huoche', 'l15_feiji', 'l15_jichang', 'l15_beijing', 'l15_xiaoshi']
  }
];

window.TCN.data.listeningSets = [
  {
    id: 'listen_1',
    title: 'Bài nghe 1: Làm quen & Quốc tịch',
    level: 'Tương ứng Bài 1–3',
    lines: [
      { sp: '李文', zh: '你好！请问，你叫什么名字？', py: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Chào bạn! Xin hỏi bạn tên là gì?' },
      { sp: '白家月', zh: '我叫白家月，我是法国人。你呢？', py: 'Wǒ jiào Bái Jiāyuè, wǒ shì Fǎguó rén. Nǐ ne?', vn: 'Mình là Bạch Gia Nguyệt, mình là người Pháp. Còn bạn?' },
      { sp: '李文', zh: '我叫李文，我是中国人。很高兴认识你！', py: 'Wǒ jiào Lǐ Wén, wǒ shì Zhōngguó rén. Hěn gāoxìng rènshi nǐ!', vn: 'Mình là Lý Văn, mình là người Trung Quốc. Rất vui được làm quen!' },
      { sp: '白家月', zh: '认识你我也很高兴！我的中文老师也是中国人。', py: 'Rènshi nǐ wǒ yě hěn gāoxìng! Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.', vn: 'Mình cũng rất vui! Giáo viên tiếng Trung của mình cũng là người Trung Quốc.' }
    ],
    questions: [
      { q: '白家月是哪国人？(Bạch Gia Nguyệt là người nước nào?)', opts: ['中国人', '法国人', '泰国人', '不知道'], ans: 1, exp: 'Trong bài nghe: “我叫白家月，我是法国人。”' },
      { q: '白家月的中文老师是哪国人？(Giáo viên tiếng Trung của cô ấy là người nước nào?)', opts: ['法国人', '泰国人', '中国人', '美国人'], ans: 2, exp: 'Trong bài nghe: “我的中文老师也是中国人。”' }
    ]
  },
  {
    id: 'listen_2',
    title: 'Bài nghe 2: Gia đình & Cuối tuần',
    level: 'Tương ứng Bài 4–5',
    lines: [
      { sp: '王一雪', zh: '杨同乐，你家有几口人？', py: 'Yáng Tónglè, nǐ jiā yǒu jǐ kǒu rén?', vn: 'Dương Đồng Lạc, nhà em có mấy người?' },
      { sp: '杨同乐', zh: '我家有四口人：爸爸、妈妈、妹妹和我。', py: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ.', vn: 'Nhà em có 4 người: bố, mẹ, em gái và em.' },
      { sp: '王一雪', zh: '星期天你在家做什么？', py: 'Xīngqītiān nǐ zài jiā zuò shénme?', vn: 'Chủ nhật em ở nhà làm gì?' },
      { sp: '杨同乐', zh: '我休息，也做饭。我会做面条儿和饺子。', py: 'Wǒ xiūxi, yě zuò fàn. Wǒ huì zuò miàntiáor hé jiǎozi.', vn: 'Em nghỉ ngơi và nấu ăn. Em biết nấu mì và sủi cảo.' }
    ],
    questions: [
      { q: '杨同乐家有几口人？(Nhà Dương Đồng Lạc có mấy người?)', opts: ['三口人', '四口人', '五口人', '两口人'], ans: 1, exp: 'Trong bài nghe: “我家有四口人”.' },
      { q: '杨同乐会做什么？(Dương Đồng Lạc biết nấu món gì?)', opts: ['米饭和包子', '面条儿和饺子', '面包和鸡蛋', '水果和茶'], ans: 1, exp: 'Trong bài nghe: “我会做面条儿和饺子。”' }
    ]
  },
  {
    id: 'listen_3',
    title: 'Bài nghe 3: Hẹn đi xem phim & Thời gian',
    level: 'Tương ứng Bài 6–9',
    lines: [
      { sp: '李文', zh: '家月，明天下午你有课吗？', py: 'Jiāyuè, míngtiān xiàwǔ nǐ yǒu kè ma?', vn: 'Gia Nguyệt, chiều mai bạn có tiết không?' },
      { sp: '白家月', zh: '有，两点上课，四点半下课。', py: 'Yǒu, liǎng diǎn shàngkè, sì diǎn bàn xiàkè.', vn: 'Có, 2 giờ lên lớp, 4 giờ rưỡi tan học.' },
      { sp: '李文', zh: '那我们晚上七点去学校前边的电影院看电影吧！', py: 'Nà wǒmen wǎnshang qī diǎn qù xuéxiào qiánbian de diànyǐngyuàn kàn diànyǐng ba!', vn: 'Vậy tối 7 giờ chúng ta đi rạp chiếu phim phía trước trường xem phim nhé!' },
      { sp: '白家月', zh: '好的，七点在电影院外边见！', py: 'Hǎo de, qī diǎn zài diànyǐngyuàn wàibian jiàn!', vn: 'Ừ, 7 giờ gặp ngoài rạp chiếu phim nhé!' }
    ],
    questions: [
      { q: '白家月明天下午几点下课？(Chiều mai mấy giờ Bạch Gia Nguyệt tan học?)', opts: ['两点', '四点', '四点半', '七点'], ans: 2, exp: 'Trong bài nghe: “两点上课，四点半下课。”' },
      { q: '他们晚上七点在哪儿见？(Tối 7 giờ họ gặp nhau ở đâu?)', opts: ['学校书店前', '电影院外边', '超市里', '西安饭店'], ans: 1, exp: 'Trong bài nghe: “七点在电影院外边见！”' }
    ]
  },
  {
    id: 'listen_4',
    title: 'Bài nghe 4: Mua hoa quả & Quần áo',
    level: 'Tương ứng Bài 10',
    lines: [
      { sp: '王一雪', zh: '这儿的水果真多！苹果多少钱一斤？', py: 'Zhèr de shuǐguǒ zhēn duō! Píngguǒ duōshao qián yì jīn?', vn: 'Hoa quả ở đây nhiều thật! Táo bao nhiêu tiền một cân?' },
      { sp: '售货员', zh: '苹果三块五一斤，您要几斤？', py: 'Píngguǒ sān kuài wǔ yì jīn, nín yào jǐ jīn?', vn: 'Táo 3 đồng rưỡi một cân, chị lấy mấy cân ạ?' },
      { sp: '王一雪', zh: '真便宜！我要两斤苹果。', py: 'Zhēn piányi! Wǒ yào liǎng jīn píngguǒ.', vn: 'Rẻ thật! Lấy cho tôi 2 cân táo.' },
      { sp: '售货员', zh: '两斤七块钱。', py: 'Liǎng jīn qī kuài qián.', vn: 'Hai cân hết 7 đồng ạ.' }
    ],
    questions: [
      { q: '苹果多少钱一斤？(Táo bao nhiêu tiền một cân?)', opts: ['三块', '三块五', '五块', '七块'], ans: 1, exp: 'Trong bài nghe: “苹果三块五一斤”.' },
      { q: '王一雪买了两斤苹果，一共多少钱？(Tổng cộng hết bao nhiêu tiền?)', opts: ['三块五', '五块', '七块', '十块'], ans: 2, exp: 'Trong bài nghe: “两斤七块钱。”' }
    ]
  },
  {
    id: 'listen_5',
    title: 'Bài nghe 5: Thời tiết & Khám bệnh',
    level: 'Tương ứng Bài 11–13',
    lines: [
      { sp: '王一雪', zh: '同乐，你昨天没来公司，怎么了？', py: 'Tónglè, nǐ zuótiān méi lái gōngsī, zěnme le?', vn: 'Đồng Lạc, hôm qua em không đến công ty, có chuyện gì thế?' },
      { sp: '杨同乐', zh: '昨天下雪了，太冷了，我生病了。', py: 'Zuótiān xià xuě le, tài lěng le, wǒ shēngbìng le.', vn: 'Hôm qua tuyết rơi, lạnh quá, em bị ốm rồi.' },
      { sp: '王一雪', zh: '你去医院看病了吗？', py: 'Nǐ qù yīyuàn kànbìng le ma?', vn: 'Em đi bệnh viện khám chưa?' },
      { sp: '杨同乐', zh: '去了，医生说让我吃一点儿药，回家后多喝热水。', py: 'Qùle, yīshēng shuō ràng wǒ chī yìdiǎnr yào, huí jiā hòu duō hē rè shuǐ.', vn: 'Đi rồi ạ, bác sĩ bảo em uống ít thuốc, về nhà uống nhiều nước ấm.' }
    ],
    questions: [
      { q: '昨天天气怎么样？(Thời tiết hôm qua thế nào?)', opts: ['下雨了', '下雪了，太冷了', '很热', '很好'], ans: 1, exp: 'Trong bài nghe: “昨天下雪了，太冷了”.' },
      { q: '医生让杨同乐回家后做什么？(Bác sĩ dặn về nhà làm gì?)', opts: ['去超市买东西', '看电影', '多喝热水', '上课'], ans: 2, exp: 'Trong bài nghe: “回家后多喝热水。”' }
    ]
  },
  {
    id: 'listen_6',
    title: 'Bài nghe 6: Kế hoạch du lịch Bắc Kinh',
    level: 'Tương ứng Bài 14–15',
    lines: [
      { sp: '王一飞', zh: '你们今年想去北京玩，坐火车还是坐飞机去？', py: 'Nǐmen jīnnián xiǎng qù Běijīng wán, zuò huǒchē háishi zuò fēijī qù?', vn: 'Năm nay các em muốn đi Bắc Kinh chơi, đi tàu hỏa hay máy bay?' },
      { sp: '白家月', zh: '我们坐飞机去，要九个小时。', py: 'Wǒmen zuò fēijī qù, yào jiǔ gè xiǎoshí.', vn: 'Chúng em đi máy bay, mất 9 tiếng ạ.' },
      { sp: '王一飞', zh: '我姐姐在北京，星期天她有时间，可以去大兴机场接你们！', py: 'Wǒ jiějie zài Běijīng, Xīngqītiān tā yǒu shíjiān, kěyǐ qù Dàxīng Jīchǎng jiē nǐmen!', vn: 'Chị gái cô ở Bắc Kinh, Chủ nhật chị ấy rảnh, có thể ra sân bay Đại Hưng đón các em!' },
      { sp: '安妮', zh: '太好了，谢谢老师！那我们在大兴机场见！', py: 'Tài hǎo le, xièxie lǎoshī! Nà wǒmen zài Dàxīng Jīchǎng jiàn!', vn: 'Tuyệt quá, cảm ơn cô ạ! Vậy hẹn gặp ở sân bay Đại Hưng!' }
    ],
    questions: [
      { q: '白家月和安妮怎么去北京？(Họ đi Bắc Kinh bằng gì?)', opts: ['坐火车', '坐出租车', '坐飞机', '开车'], ans: 2, exp: 'Trong bài nghe: “我们坐飞机去”.' },
      { q: '谁去大兴机场接她们？(Ai ra sân bay Đại Hưng đón họ?)', opts: ['李文', '王老师的姐姐', '陈天中', '胡医生'], ans: 1, exp: 'Trong bài nghe: “我姐姐在北京……可以去大兴机场接你们！”' }
    ]
  }
];
