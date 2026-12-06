/**
 * SPEED TEST SENTENCES — Kho câu tổng hợp dài/ngắn cho Speed Test viết ra giấy
 * Bám sát 100% từ vựng chuẩn New HSK 1 (3.0) từ Bài 1 đến Bài 15.
 * Mỗi câu chỉ sử dụng chữ Hán có trong từ vựng từ Bài 1 đến `lessonId` của câu đó;
 * khi chạy bài test, hệ thống còn lọc lại một lần nữa theo đúng các bài đang tích chọn.
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};

window.TCN.data.speedSentences = [
  // Bài 1
  { id: 'ss_l1_1', lessonId: 1, zh: '王老师，您好！', py: 'Wáng lǎoshī, nín hǎo!', vn: 'Thưa cô Vương, em chào cô ạ!' },
  { id: 'ss_l1_2', lessonId: 1, zh: '同学们，大家好！', py: 'Tóngxuémen, dàjiā hǎo!', vn: 'Chào tất cả các bạn học sinh!' },
  { id: 'ss_l1_3', lessonId: 1, zh: '谢谢老师！再见！', py: 'Xièxie lǎoshī! Zàijiàn!', vn: 'Cảm ơn thầy/cô! Tạm biệt ạ!' },
  { id: 'ss_l1_4', lessonId: 1, zh: '你们好，学生们！', py: 'Nǐmen hǎo, xuéshengmen!', vn: 'Chào các em học sinh!' },

  // Bài 2
  { id: 'ss_l2_1', lessonId: 2, zh: '请问，你叫什么名字？', py: 'Qǐngwèn, nǐ jiào shénme míngzi?', vn: 'Xin hỏi, bạn tên là gì?' },
  { id: 'ss_l2_2', lessonId: 2, zh: '认识您，我很高兴！', py: 'Rènshi nín, wǒ hěn gāoxìng!', vn: 'Rất vui được làm quen với ngài!' },
  { id: 'ss_l2_3', lessonId: 2, zh: '我不是老师，我是学生。', py: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', vn: 'Tôi không phải giáo viên, tôi là học sinh.' },
  { id: 'ss_l2_4', lessonId: 2, zh: '对不起！— 没关系，没事。', py: 'Duìbuqǐ! — Méi guānxi, méishì.', vn: 'Xin lỗi! — Không sao đâu, không có gì.' },
  { id: 'ss_l2_5', lessonId: 2, zh: '王老师，认识您我也很高兴！', py: 'Wáng lǎoshī, rènshi nín wǒ yě hěn gāoxìng!', vn: 'Cô Vương ơi, quen cô em cũng rất vui ạ!' },

  // Bài 3
  { id: 'ss_l3_1', lessonId: 3, zh: '你是哪国人？', py: 'Nǐ shì nǎ guó rén?', vn: 'Bạn là người nước nào?' },
  { id: 'ss_l3_2', lessonId: 3, zh: '我是中国人，她也是中国人。', py: 'Wǒ shì Zhōngguó rén, tā yě shì Zhōngguó rén.', vn: 'Tôi là người Trung Quốc, cô ấy cũng là người Trung Quốc.' },
  { id: 'ss_l3_3', lessonId: 3, zh: '这是我姐姐，她是中文老师。', py: 'Zhè shì wǒ jiějie, tā shì Zhōngwén lǎoshī.', vn: 'Đây là chị gái tôi, chị ấy là giáo viên tiếng Trung.' },
  { id: 'ss_l3_4', lessonId: 3, zh: '请问，你的工作还忙吗？', py: 'Qǐngwèn, nǐ de gōngzuò hái máng ma?', vn: 'Xin hỏi, công việc của bạn còn bận không?' },
  { id: 'ss_l3_5', lessonId: 3, zh: '我姐姐不是泰国人，她是法国人。', py: 'Wǒ jiějie bú shì Tàiguó rén, tā shì Fǎguó rén.', vn: 'Chị gái tôi không phải người Thái Lan, chị ấy là người Pháp.' },
  { id: 'ss_l3_6', lessonId: 3, zh: '我们很想认识王老师。', py: 'Wǒmen hěn xiǎng rènshi Wáng lǎoshī.', vn: 'Chúng tôi rất muốn làm quen với cô Vương.' },

  // Bài 4
  { id: 'ss_l4_1', lessonId: 4, zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vn: 'Nhà bạn có mấy người?' },
  { id: 'ss_l4_2', lessonId: 4, zh: '我有两个哥哥，还有一个妹妹。', py: 'Wǒ yǒu liǎng gè gēge, hái yǒu yí gè mèimei.', vn: 'Tôi có hai anh trai, còn có một em gái.' },
  { id: 'ss_l4_3', lessonId: 4, zh: '我爸爸和妈妈今年很忙。', py: 'Wǒ bàba hé māma jīnnián hěn máng.', vn: 'Bố và mẹ tôi năm nay rất bận.' },
  { id: 'ss_l4_4', lessonId: 4, zh: '老师的儿子今年多大？', py: 'Lǎoshī de érzi jīnnián duō dà?', vn: 'Con trai của thầy/cô năm nay bao nhiêu tuổi?' },
  { id: 'ss_l4_5', lessonId: 4, zh: '我没有姐姐，也没有妹妹。', py: 'Wǒ méiyǒu jiějie, yě méiyǒu mèimei.', vn: 'Tôi không có chị gái, cũng không có em gái.' },
  { id: 'ss_l4_6', lessonId: 4, zh: '他家有两口人吗？不是，他家有爸爸、妈妈和他。', py: 'Tā jiā yǒu liǎng kǒu rén ma? Bú shì, tā jiā yǒu bàba, māma hé tā.', vn: 'Nhà anh ấy có hai người à? Không phải, nhà anh ấy có bố, mẹ và anh ấy.' },

  // Bài 5
  { id: 'ss_l5_1', lessonId: 5, zh: '今天星期几？', py: 'Jīntiān xīngqī jǐ?', vn: 'Hôm nay là thứ mấy?' },
  { id: 'ss_l5_2', lessonId: 5, zh: '今天是星期天，爸爸不工作，他休息。', py: 'Jīntiān shì xīngqītiān, bàba bù gōngzuò, tā xiūxi.', vn: 'Hôm nay là Chủ nhật, bố không làm việc, bố nghỉ ngơi.' },
  { id: 'ss_l5_3', lessonId: 5, zh: '我妈妈会做饺子，也会做很多中国菜。', py: 'Wǒ māma huì zuò jiǎozi, yě huì zuò hěn duō Zhōngguó cài.', vn: 'Mẹ tôi biết làm sủi cảo, cũng biết nấu rất nhiều món Trung Quốc.' },
  { id: 'ss_l5_4', lessonId: 5, zh: '哥哥的新电脑真好看，我很喜欢。', py: 'Gēge de xīn diànnǎo zhēn hǎokàn, wǒ hěn xǐhuan.', vn: 'Máy tính mới của anh trai thật đẹp, tôi rất thích.' },
  { id: 'ss_l5_5', lessonId: 5, zh: '星期日我不忙，我想做一些面条儿。', py: 'Xīngqīrì wǒ bù máng, wǒ xiǎng zuò yìxiē miàntiáor.', vn: 'Chủ nhật tôi không bận, tôi muốn làm một ít mì sợi.' },

  // Bài 6
  { id: 'ss_l6_1', lessonId: 6, zh: '明天你去哪儿？', py: 'Míngtiān nǐ qù nǎr?', vn: 'Ngày mai bạn đi đâu?' },
  { id: 'ss_l6_2', lessonId: 6, zh: '我想坐出租车去超市买一些牛奶和包子。', py: 'Wǒ xiǎng zuò chūzūchē qù chāoshì mǎi yìxiē niúnǎi hé bāozi.', vn: 'Tôi muốn đi taxi đến siêu thị mua một ít sữa và bánh bao.' },
  { id: 'ss_l6_3', lessonId: 6, zh: '西安饭店的米饭和饺子非常好吃！', py: 'Xī’ān Fàndiàn de mǐfàn hé jiǎozi fēicháng hǎochī!', vn: 'Cơm và sủi cảo của nhà hàng Tây An cực kỳ ngon!' },
  { id: 'ss_l6_4', lessonId: 6, zh: '明天我们去西安饭店吃晚饭，好吗？', py: 'Míngtiān wǒmen qù Xī’ān Fàndiàn chī wǎnfàn, hǎo ma?', vn: 'Ngày mai chúng ta đến nhà hàng Tây An ăn cơm tối, được không?' },

  // Bài 7
  { id: 'ss_l7_1', lessonId: 7, zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vn: 'Bây giờ là mấy giờ?' },
  { id: 'ss_l7_2', lessonId: 7, zh: '我们上午上课，下午去看电影吧！', py: 'Wǒmen shàngwǔ shàngkè, xiàwǔ qù kàn diànyǐng ba!', vn: 'Buổi sáng chúng mình đi học, buổi chiều đi xem phim nhé!' },
  { id: 'ss_l7_3', lessonId: 7, zh: '今天下午两点半，我们在电影院见。', py: 'Jīntiān xiàwǔ liǎng diǎn bàn, wǒmen zài diànyǐngyuàn jiàn.', vn: 'Chiều nay 2 giờ rưỡi, chúng mình gặp nhau ở rạp chiếu phim.' },
  { id: 'ss_l7_4', lessonId: 7, zh: '爸爸早上在医院上班，晚上在家吃晚饭。', py: 'Bàba zǎoshang zài yīyuàn shàngbān, wǎnshang zài jiā chī wǎnfàn.', vn: 'Buổi sáng bố đi làm ở bệnh viện, buổi tối ăn cơm tối ở nhà.' },

  // Bài 8
  { id: 'ss_l8_1', lessonId: 8, zh: '桌子下有一只小猫。', py: 'Zhuōzi xià yǒu yì zhī xiǎo māo.', vn: 'Dưới bàn có một chú mèo nhỏ.' },
  { id: 'ss_l8_2', lessonId: 8, zh: '我没有看见胡医生，他在医院里吗？', py: 'Wǒ méiyǒu kànjiàn Hú yīshēng, tā zài yīyuàn lǐ ma?', vn: 'Tôi không nhìn thấy bác sĩ Hồ, ông ấy ở trong bệnh viện phải không?' },
  { id: 'ss_l8_3', lessonId: 8, zh: '学校前有一个书店，非常漂亮。', py: 'Xuéxiào qián yǒu yí gè shūdiàn, fēicháng piàoliang.', vn: 'Phía trước trường học có một hiệu sách, rất đẹp.' },
  { id: 'ss_l8_4', lessonId: 8, zh: '我房间里有一只很漂亮的小猫。', py: 'Wǒ fángjiān lǐ yǒu yì zhī hěn piàoliang de xiǎo māo.', vn: 'Trong phòng của tôi có một chú mèo nhỏ rất xinh đẹp.' },

  // Bài 9
  { id: 'ss_l9_1', lessonId: 9, zh: '椅子上有一本书。', py: 'Yǐzi shàng yǒu yì běn shū.', vn: 'Trên ghế có một quyển sách.' },
  { id: 'ss_l9_2', lessonId: 9, zh: '我朋友很喜欢在学校学习中文。', py: 'Wǒ péngyou hěn xǐhuan zài xuéxiào xuéxí Zhōngwén.', vn: 'Bạn của tôi rất thích học tiếng Trung ở trường.' },
  { id: 'ss_l9_3', lessonId: 9, zh: '白天我们在学校读书，晚上在家看电视。', py: 'Báitiān wǒmen zài xuéxiào dúshū, wǎnshang zài jiā kàn diànshì.', vn: 'Ban ngày chúng tôi đọc sách ở trường, buổi tối xem tivi ở nhà.' },
  { id: 'ss_l9_4', lessonId: 9, zh: '那个小狗在房间外边玩。', py: 'Nàge xiǎo gǒu zài fángjiān wàibian wán.', vn: 'Chú chó nhỏ kia đang chơi ở bên ngoài phòng.' },

  // Bài 10
  { id: 'ss_l10_1', lessonId: 10, zh: '这儿的苹果多少钱一斤？', py: 'Zhèr de píngguǒ duōshao qián yì jīn?', vn: 'Táo ở đây bao nhiêu tiền một cân?' },
  { id: 'ss_l10_2', lessonId: 10, zh: '这些水果很便宜，那些衣服太贵。', py: 'Zhèxiē shuǐguǒ hěn piányi, nàxiē yīfu tài guì.', vn: 'Những hoa quả này rất rẻ, những bộ quần áo kia đắt quá.' },
  { id: 'ss_l10_3', lessonId: 10, zh: '姐姐去商店买一件漂亮的衣服和两个杯子。', py: 'Jiějie qù shāngdiàn mǎi yí jiàn piàoliang de yīfu hé liǎng gè bēizi.', vn: 'Chị gái đi cửa hàng mua một bộ quần áo đẹp và hai cái cốc.' },

  // Bài 11
  { id: 'ss_l11_1', lessonId: 11, zh: '昨天你几点起床？', py: 'Zuótiān nǐ jǐ diǎn qǐchuáng?', vn: 'Hôm qua mấy giờ bạn thức dậy?' },
  { id: 'ss_l11_2', lessonId: 11, zh: '我弟弟是大学生，他在大学学医。', py: 'Wǒ dìdi shì dàxuéshēng, tā zài dàxué xué yī.', vn: 'Em trai tôi là sinh viên đại học, em ấy học y ở trường đại học.' },
  { id: 'ss_l11_3', lessonId: 11, zh: '爸爸正在开车去饭店。', py: 'Bàba zhèngzài kāichē qù fàndiàn.', vn: 'Bố đang lái xe đến nhà hàng.' },
  { id: 'ss_l11_4', lessonId: 11, zh: '我不知道老师在哪里，我去问同学。', py: 'Wǒ bù zhīdào lǎoshī zài nǎlǐ, wǒ qù wèn tóngxué.', vn: 'Tôi không biết thầy giáo ở đâu, tôi đi hỏi bạn học.' },

  // Bài 12
  { id: 'ss_l12_1', lessonId: 12, zh: '这里的天气有点儿冷。', py: 'Zhèlǐ de tiānqì yǒudiǎnr lěng.', vn: 'Thời tiết ở đây hơi lạnh một chút.' },
  { id: 'ss_l12_2', lessonId: 12, zh: '昨天这里下雨了，今天下雪了吗？', py: 'Zuótiān zhèlǐ xiàyǔ le, jīntiān xiàxuě le ma?', vn: 'Hôm qua ở đây mưa rồi, hôm nay có tuyết rơi không?' },
  { id: 'ss_l12_3', lessonId: 12, zh: '妹妹生病了，妈妈和她去医院看病。', py: 'Mèimei shēngbìng le, māma hé tā qù yīyuàn kànbìng.', vn: 'Em gái bị ốm rồi, mẹ cùng em ấy đi bệnh viện khám bệnh.' },
  { id: 'ss_l12_4', lessonId: 12, zh: '老师觉得有点儿冷，您多喝一点儿热水吧！', py: 'Lǎoshī juéde yǒudiǎnr lěng, nín duō hē yìdiǎnr rè shuǐ ba!', vn: 'Thầy/cô thấy hơi lạnh, thầy/cô uống thêm chút nước nóng nhé!' },

  // Bài 13
  { id: 'ss_l13_1', lessonId: 13, zh: '服务员，请给我一杯热茶。', py: 'Fúwùyuán, qǐng gěi wǒ yì bēi rè chá.', vn: 'Phục vụ ơi, làm ơn cho tôi một cốc trà nóng.' },
  { id: 'ss_l13_2', lessonId: 13, zh: '我早上吃面包和鸡蛋，喝一杯牛奶。', py: 'Wǒ zǎoshang chī miànbāo hé jīdàn, hē yì bēi niúnǎi.', vn: 'Buổi sáng tôi ăn bánh mì và trứng gà, uống một cốc sữa.' },
  { id: 'ss_l13_3', lessonId: 13, zh: '请问，我可以问您一个问题吗？', py: 'Qǐngwèn, wǒ kěyǐ wèn nín yí gè wèntí ma?', vn: 'Xin hỏi, tôi có thể hỏi ngài một câu hỏi được không?' },
  { id: 'ss_l13_4', lessonId: 13, zh: '下午哥哥给我打电话，问我明天去不去商店。', py: 'Xiàwǔ gēge gěi wǒ dǎ diànhuà, wèn wǒ míngtiān qù bu qù shāngdiàn.', vn: 'Buổi chiều anh trai gọi điện cho tôi, hỏi tôi ngày mai có đi cửa hàng không.' },

  // Bài 14
  { id: 'ss_l14_1', lessonId: 14, zh: '他们都在学校学习汉语。', py: 'Tāmen dōu zài xuéxiào xuéxí Hànyǔ.', vn: 'Bọn họ đều đang học tiếng Hán ở trường.' },
  { id: 'ss_l14_2', lessonId: 14, zh: '同学们，上课的时候不要说话！', py: 'Tóngxuémen, shàngkè de shíhou búyào shuōhuà!', vn: 'Các bạn ơi, trong giờ học đừng nói chuyện nhé!' },
  { id: 'ss_l14_3', lessonId: 14, zh: '我喜欢写汉字，也喜欢听老师说话。', py: 'Wǒ xǐhuan xiě Hànzì, yě xǐhuan tīng lǎoshī shuōhuà.', vn: 'Tôi thích viết chữ Hán, cũng thích nghe thầy/cô nói chuyện.' },
  { id: 'ss_l14_4', lessonId: 14, zh: '有的学生是小学生，有的学生是中学生。', py: 'Yǒude xuésheng shì xiǎoxuéshēng, yǒude xuésheng shì zhōngxuéshēng.', vn: 'Có bạn là học sinh tiểu học, có bạn là học sinh trung học.' },

  // Bài 15
  { id: 'ss_l15_1', lessonId: 15, zh: '去年我和家人去北京玩。', py: 'Qùnián wǒ hé jiārén qù Běijīng wán.', vn: 'Năm ngoái tôi và gia đình đi Bắc Kinh chơi.' },
  { id: 'ss_l15_2', lessonId: 15, zh: '我非常爱我的爸爸、妈妈和家人。', py: 'Wǒ fēicháng ài wǒ de bàba, māma hé jiārén.', vn: 'Tôi vô cùng yêu bố, mẹ và gia đình của tôi.' },
  { id: 'ss_l15_3', lessonId: 15, zh: '明天上午我开车去大兴机场接我的朋友。', py: 'Míngtiān shàngwǔ wǒ kāichē qù Dàxīng Jīchǎng jiē wǒ de péngyou.', vn: 'Sáng mai tôi lái xe đến sân bay Đại Hưng đón bạn của tôi.' },
  { id: 'ss_l15_4', lessonId: 15, zh: '坐飞机到北京要两个小时。', py: 'Zuò fēijī dào Běijīng yào liǎng gè xiǎoshí.', vn: 'Đi máy bay đến Bắc Kinh mất hai tiếng đồng hồ.' }
];
