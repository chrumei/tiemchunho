/**
 * KIẾN THỨC CĂN BẢN — NHẬP MÔN TIẾNG TRUNG (Independent Foundation Module)
 * Covers ALL 13 required sections clearly labeled KIẾN THỨC NỀN TẢNG.
 */
window.TCN = window.TCN || {};
window.TCN.data = window.TCN.data || {};

window.TCN.data.basics = {
  title: 'Nhập môn tiếng Trung',
  subtitle: 'Bài học nền tảng độc lập giúp bạn làm chủ Pinyin, thanh điệu, bộ thủ, các nét cơ bản và cấu tạo chữ Hán trước khi bước vào giáo trình HSK 1 (3.0).',
  initials: [
    { group: 'Âm hai môi & môi răng (双唇音 / 唇齿音)', items: [
      { py: 'b', ex: '爸 bà', speak: '八', hint: 'Như "p" không bật hơi (gần "b" VN)' },
      { py: 'p', ex: '朋 péng', speak: '怕', hint: 'Bật hơi mạnh từ hai môi' },
      { py: 'm', ex: '妈 mā', speak: '妈', hint: 'Như "m" tiếng Việt' },
      { py: 'f', ex: '法 fǎ', speak: '发', hint: 'Như "ph" tiếng Việt' }
    ]},
    { group: 'Âm đầu lưỡi giữa (舌尖中音)', items: [
      { py: 'd', ex: '大 dà', speak: '大', hint: 'Như "t" không bật hơi' },
      { py: 't', ex: '他 tā', speak: '他', hint: 'Như "th" bật hơi mạnh' },
      { py: 'n', ex: '你 nǐ', speak: '你', hint: 'Như "n" tiếng Việt' },
      { py: 'l', ex: '老 lǎo', speak: '老', hint: 'Như "l" tiếng Việt' }
    ]},
    { group: 'Âm gốc lưỡi (舌根音)', items: [
      { py: 'g', ex: '哥 gē', speak: '哥', hint: 'Như "c/k" không bật hơi' },
      { py: 'k', ex: '客 kè', speak: '课', hint: 'Như "kh" bật hơi nhẹ từ cuống lưỡi' },
      { py: 'h', ex: '好 hǎo', speak: '好', hint: 'Giữa "h" và "kh" tiếng Việt' }
    ]},
    { group: 'Âm mặt lưỡi (舌面音 — đi với i, ü)', items: [
      { py: 'j', ex: '家 jiā', speak: '家', hint: 'Gần "ch" nhẹ, không bật hơi, môi dẹt' },
      { py: 'q', ex: '七 qī', speak: '七', hint: 'Như "ch" bật hơi mạnh, môi dẹt' },
      { py: 'x', ex: '小 xiǎo', speak: '小', hint: 'Như "x" nhẹ, đầu lưỡi đặt sau răng dưới' }
    ]},
    { group: 'Âm đầu lưỡi trước (舌尖前音 — thẳng lưỡi)', items: [
      { py: 'z', ex: '再 zài', speak: '在', hint: 'Như "tr/ch" thẳng lưỡi không bật hơi' },
      { py: 'c', ex: '菜 cài', speak: '菜', hint: 'Thẳng lưỡi, bật hơi mạnh (xì gió)' },
      { py: 's', ex: '四 sì', speak: '四', hint: 'Như "x" sắc, thẳng lưỡi' }
    ]},
    { group: 'Âm đầu lưỡi sau (舌尖后音 — uốn lưỡi)', items: [
      { py: 'zh', ex: '中 zhōng', speak: '中', hint: 'Uốn lưỡi lên vòm miệng, không bật hơi' },
      { py: 'ch', ex: '吃 chī', speak: '吃', hint: 'Uốn lưỡi, bật hơi mạnh' },
      { py: 'sh', ex: '是 shì', speak: '是', hint: 'Như "s" nặng uốn lưỡi' },
      { py: 'r', ex: '人 rén', speak: '人', hint: 'Uốn lưỡi, gần "r" không rung' }
    ]},
    { group: 'Bán nguyên âm mở đầu (零声母拼写)', items: [
      { py: 'y', ex: '一 yī', speak: '一', hint: 'Thay thế/đứng trước âm tiết bắt đầu bằng i, ü' },
      { py: 'w', ex: '我 wǒ', speak: '我', hint: 'Thay thế/đứng trước âm tiết bắt đầu bằng u' }
    ]}
  ],
  finals: [
    { group: '6 Vận mẫu đơn (单韵母)', items: [
      { py: 'a', ex: '妈 mā', speak: '啊', hint: 'Mở miệng rộng, như "a"' },
      { py: 'o', ex: '我 wǒ', speak: '哦', hint: 'Tròn môi, hơi nghiêng về "ua/ô"' },
      { py: 'e', ex: '哥 gē', speak: '鹅', hint: 'Môi dẹt, gần "ơ/ưa"' },
      { py: 'i', ex: '一 yī', speak: '一', hint: 'Như "i" (sau z/c/s/zh/ch/sh/r đọc "ư")' },
      { py: 'u', ex: '五 wǔ', speak: '五', hint: 'Tròn môi nhọn, như "u"' },
      { py: 'ü', ex: '女 nǚ', speak: '鱼', hint: 'Khẩu hình "u" nhưng phát âm "i"' }
    ]},
    { group: 'Vận mẫu kép (复韵母)', items: [
      { py: 'ai', ex: '白 bái', speak: '白', hint: 'Như "ai"' },
      { py: 'ei', ex: '妹 mèi', speak: '杯', hint: 'Như "ây"' },
      { py: 'ao', ex: '好 hǎo', speak: '好', hint: 'Như "ao"' },
      { py: 'ou', ex: '口 kǒu', speak: '口', hint: 'Như "âu"' },
      { py: 'ia / ie', ex: '家 jiā / 谢 xiè', speak: '家', hint: 'i + a / i + ê' },
      { py: 'ua / uo', ex: '话 huà / 做 zuò', speak: '做', hint: 'u + a / u + ô' },
      { py: 'üe', ex: '月 yuè', speak: '月', hint: 'ü + ê (sau j/q/x/y bỏ hai chấm)' },
      { py: 'iao / iu', ex: '小 xiǎo / 六 liù', speak: '六', hint: 'iu = iou' },
      { py: 'uai / ui', ex: '块 kuài / 水 shuǐ', speak: '水', hint: 'ui = uei' },
      { py: 'er', ex: '儿 ér', speak: '二', hint: 'Âm uốn lưỡi "ơ-r"' }
    ]},
    { group: 'Vận mẫu mũi trước & mũi sau (鼻韵母)', items: [
      { py: 'an / en', ex: '班 bān / 人 rén', speak: '人', hint: 'Mũi trước (-n), đầu lưỡi chạm lợi trên' },
      { py: 'in / un', ex: '新 xīn / 问 wèn', speak: '新', hint: 'in / uen' },
      { py: 'ang / eng', ex: '忙 máng / 冷 lěng', speak: '忙', hint: 'Mũi sau (-ng), âm vang sâu ở gốc lưỡi' },
      { py: 'ing / ong', ex: '明 míng / 中 zhōng', speak: '中', hint: 'Vang ở khoang mũi sau' },
      { py: 'ian / iang', ex: '天 tiān / 两 liǎng', speak: '天', hint: 'ian đọc gần "iên"' },
      { py: 'uan / uang', ex: '穿 chuān / 床 chuáng', speak: '床', hint: 'Tròn môi nối an/ang' }
    ]}
  ],
  tones: [
    { num: 1, name: 'Thanh 1 (Âm bình — 阴平)', mark: 'ā', pitch: '55', desc: 'Cao, ngang và đều, không lên không xuống.', ex: '妈 mā (mẹ)', speak: '妈' },
    { num: 2, name: 'Thanh 2 (Dương bình — 阳平)', mark: 'á', pitch: '35', desc: 'Đi từ trung bình lên cao, giống dấu sắc kéo lên (hoặc giọng hỏi "hả?").', ex: '麻 má (cây gai)', speak: '麻' },
    { num: 3, name: 'Thanh 3 (Thượng thanh — 上声)', mark: 'ǎ', pitch: '214', desc: 'Hạ xuống thấp rồi nhẹ nhàng uốn lên (trong giao tiếp thường đọc nửa thanh 3 trầm thấp).', ex: '马 mǎ (con ngựa)', speak: '马' },
    { num: 4, name: 'Thanh 4 (Khứ thanh — 去声)', mark: 'à', pitch: '51', desc: 'Đi dứt khoát từ cao xuống thấp, mạnh và gọn.', ex: '骂 mà (mắng)', speak: '骂' },
    { num: 0, name: 'Thanh nhẹ (Khinh thanh — 轻声)', mark: 'a', pitch: 'Nhẹ, ngắn', desc: 'Không ghi dấu thanh điệu; đọc nhẹ, ngắn và dựa vào âm tiết phía trước.', ex: '吗 ma / 妈妈 māma', speak: '妈妈' }
  ],
  strokes: [
    { name: 'Ngang (横 — héng)', glyph: '一', dir: 'Từ trái sang phải', ex: '一, 二, 三, 十', path: 'M 15 50 L 85 50' },
    { name: 'Sổ (竖 — shù)', glyph: '丨', dir: 'Từ trên xuống dưới', ex: '十, 中, 个, 下', path: 'M 50 15 L 50 85' },
    { name: 'Phẩy (撇 — piě)', glyph: '丿', dir: 'Từ trên phải xiên xuống dưới trái', ex: '人, 八, 大, 千', path: 'M 72 18 Q 55 58 22 84' },
    { name: 'Mác (捺 — nà)', glyph: '㇏', dir: 'Từ trên trái xiên xuống dưới phải, nhấn nhẹ cuối nét', ex: '人, 大, 天, 木', path: 'M 25 22 Q 52 58 84 82' },
    { name: 'Chấm (点 — diǎn)', glyph: '丶', dir: 'Nhấn ngắn từ trên trái xuống dưới phải', ex: '六, 太, 小, 下', path: 'M 40 30 Q 52 46 62 66' },
    { name: 'Hất (提 — tí)', glyph: '㇀', dir: 'Từ dưới trái hất nhanh lên trên phải', ex: '我, 习, 打, 冷', path: 'M 20 75 L 82 32' },
    { name: 'Ngang gập (横折 — héngzhé)', glyph: 'ㄱ', dir: 'Ngang trái→phải rồi gập sổ xuống (1 nét liền)', ex: '口, 日, 国, 见', path: 'M 22 25 L 76 25 L 76 80' },
    { name: 'Sổ móc (竖钩 — shùgōu)', glyph: '亅', dir: 'Sổ thẳng từ trên xuống rồi móc lên trái', ex: '小, 子, 水, 了', path: 'M 55 15 L 55 82 L 38 68' }
  ],
  strokeRules: [
    { rule: '1. Ngang trước, sổ sau (先横后竖)', ex: '十 (一 → 丨), 干', note: 'Khi nét ngang và nét sổ giao nhau, viết nét ngang trước.' },
    { rule: '2. Phẩy trước, mác sau (先撇后捺)', ex: '人 (丿 → ㇏), 八, 大, 木', note: 'Các nét xiên đối xứng viết phẩy bên trái trước, mác bên phải sau.' },
    { rule: '3. Trên trước, dưới sau (从上到下)', ex: '二, 三, 六, 字, 星', note: 'Viết từ phần đỉnh đi dần xuống phần đáy.' },
    { rule: '4. Trái trước, phải sau (从左到右)', ex: '你, 好, 明, 们, 谢', note: 'Hầu hết chữ ghép trái–phải đều viết bộ bên trái trước.' },
    { rule: '5. Ngoài trước, trong sau (从外到内)', ex: '月, 同, 问, 间', note: 'Viết khung bao ngoài trước rồi mới viết phần bên trong.' },
    { rule: '6. Vào nhà trước, đóng cửa sau (先里头后封口)', ex: '日, 回, 国, 四', note: 'Với khung kín (bộ 囗), viết nội dung bên trong xong mới đóng nét ngang đáy cuối cùng.' },
    { rule: '7. Giữa trước, hai bên sau (先中间后两边)', ex: '小, 水, 少', note: 'Với chữ có trục đối xứng giữa, viết nét trục giữa trước rồi đến hai bên.' }
  ],
  structures: [
    { type: 'Độc thể (独体结构)', desc: 'Chữ chỉ gồm một khối duy nhất, không tách thành nhiều bộ phận độc lập.', examples: ['人', '大', '木', '水', '口', '车'] },
    { type: 'Trái – Phải (左右结构)', desc: 'Cấu tạo phổ biến nhất: gồm phần trái và phần phải (thường 1 phần chỉ nghĩa, 1 phần chỉ âm).', examples: ['好', '你', '明', '妈', '喝', '猫'] },
    { type: 'Trên – Dưới (上下结构)', desc: 'Gồm tầng trên và tầng dưới xếp chồng nhau.', examples: ['家', '学', '字', '思', '早', '男'] },
    { type: 'Trái – Giữa – Phải (左中右结构)', desc: 'Gồm ba phần xếp theo hàng ngang.', examples: ['谢', '做', '班', '哪'] },
    { type: 'Bao quanh hoàn toàn (全包围结构)', desc: 'Khung ngoài (thường là bộ 囗) ôm trọn hoàn toàn phần bên trong.', examples: ['国', '回', '四'] },
    { type: 'Bán bao quanh (半包围结构)', desc: 'Một bộ phận ôm lấy 2 hoặc 3 phía của phần còn lại (辶, 门, 广, 走, 疒...).', examples: ['这', '问', '店', '起', '病', '床'] }
  ],
  practiceQuestions: [
    { category: 'Pinyin & Thanh mẫu', q: 'Trong Pinyin, cặp thanh mẫu nào sau đây là âm BẬT HƠI (cần đẩy luồng hơi mạnh)?', opts: ['b, d, g', 'p, t, k', 'm, n, l', 'j, z, zh'], ans: 1, exp: 'p, t, k (và q, c, ch) là nhóm âm bật hơi; còn b, d, g là nhóm không bật hơi.' },
    { category: 'Quy tắc phát âm', q: 'Khi “ü” đứng sau thanh mẫu “j, q, x, y” (như trong 去, 女, 学), quy tắc viết Pinyin nào ĐÚNG?', opts: ['Luôn giữ nguyên hai dấu chấm trên đầu ü', 'Bỏ hai dấu chấm trên ü sau j, q, x, y (nhưng giữ nguyên sau n, l)', 'Đổi ü thành i', 'Bỏ hai dấu chấm trong mọi trường hợp'], ans: 1, exp: 'Sau j, q, x, y, chữ ü bỏ hai dấu chấm (去 qù, 学 xué, 月 yuè), còn sau n, l vẫn giữ nguyên (女 nǚ).' },
    { category: 'Biến điệu thanh 3', q: 'Khi đọc “你好” (nǐ + hǎo), âm tiết thứ nhất biến điệu thế nào?', opts: ['Đọc thành thanh 1 (nī hǎo)', 'Đọc thành thanh 2 (ní hǎo)', 'Đọc thành thanh 4 (nì hǎo)', 'Giữ nguyên hai thanh 3'], ans: 1, exp: 'Hai thanh 3 đứng liền nhau thì thanh 3 thứ nhất biến điệu đọc thành thanh 2: nǐ hǎo → ní hǎo.' },
    { category: 'Biến điệu chữ 不', q: 'Trong cụm “不是” (bù + shì) và “不客气” (bù + kèqi), chữ “不” biến điệu thành:', opts: ['Thanh 1 (bū)', 'Thanh 2 (bú)', 'Thanh 3 (bǔ)', 'Thanh nhẹ (bu)'], ans: 1, exp: 'Chữ “不” (thanh 4) khi đứng trước một âm tiết thanh 4 khác sẽ biến điệu đọc thành thanh 2 (bú).' },
    { category: 'Bộ thủ', q: 'Bộ thủ “氵” (ba chấm thủy) thường gợi ý nhóm nghĩa nào?', opts: ['Lửa và nhiệt độ', 'Cây cối và đồ gỗ', 'Nước và chất lỏng', 'Lời nói và ngôn ngữ'], ans: 2, exp: 'Bộ 氵 (chấm thủy) biểu thị nước, chất lỏng (ví dụ: 没, 法, 汉, 漂).' },
    { category: 'Thứ tự nét', q: 'Với chữ “国” (đất nước) và “回” (trở về), nét nào được viết CUỐI CÙNG?', opts: ['Nét sổ bên trái', 'Phần chữ ở bên trong', 'Nét ngang đóng đáy khung ngoài', 'Nét gập bên phải'], ans: 2, exp: 'Theo quy tắc “Vào nhà trước, đóng cửa sau” (先里头后封口), nét ngang đóng đáy luôn viết sau cùng.' }
  ],
  examQuestions: [
    { category: 'Tổng quan', q: 'Tiếng Trung phổ thông tiêu chuẩn (普通话 — Pǔtōnghuà) có bao nhiêu thanh điệu chính (không tính thanh nhẹ)?', opts: ['3 thanh điệu', '4 thanh điệu', '5 thanh điệu', '6 thanh điệu'], ans: 1, exp: 'Tiếng Trung phổ thông có 4 thanh điệu chính (thanh 1, 2, 3, 4) cùng thanh nhẹ.' },
    { category: 'Thanh điệu', q: 'Thanh điệu nào đi dứt khoát từ cao xuống thấp (độ cao 51)?', opts: ['Thanh 1 (ā)', 'Thanh 2 (á)', 'Thanh 3 (ǎ)', 'Thanh 4 (à)'], ans: 3, exp: 'Thanh 4 (khứ thanh, 51) đi mạnh và dứt khoát từ cao xuống thấp.' },
    { category: 'Quy tắc đánh dấu thanh', q: 'Theo thứ tự ưu tiên đặt dấu thanh điệu (a > o > e > i > u > ü), trong âm tiết “hǎo” và “liù”, dấu thanh đặt đúng ở đâu?', opts: ['Trên chữ o (haǒ) và chữ i (lìu)', 'Trên chữ a (hǎo) và chữ u (liù)', 'Trên chữ h và chữ l', 'Tùy ý đặt trên nguyên âm nào cũng được'], ans: 1, exp: 'Ưu tiên a > o > e > i/u (i và u đứng cạnh nhau thì đánh dấu vào chữ đứng sau: liù, duì).' },
    { category: 'Thanh mẫu', q: 'Nhóm thanh mẫu uốn lưỡi (âm đầu lưỡi sau) trong Pinyin gồm:', opts: ['z, c, s', 'j, q, x', 'zh, ch, sh, r', 'b, p, m, f'], ans: 2, exp: 'zh, ch, sh, r là nhóm âm đầu lưỡi sau (uốn lưỡi).' },
    { category: 'Bộ thủ', q: 'Bộ thủ “讠” (ngôn) xuất hiện trong nhóm chữ nào sau đây?', opts: ['请, 谢, 说, 读', '吃, 喝, 叫, 吗', '好, 妈, 姐, 妹', '杯, 桌, 椅, 校'], ans: 0, exp: '请 (xin), 谢 (cảm ơn), 说 (nói), 读 (đọc) đều mang bộ 讠 (ngôn — lời nói).' },
    { category: 'Bộ thủ', q: 'Chữ “休” (nghỉ ngơi) được ghép từ hai bộ phận nào?', opts: ['女 + 子', '亻 + 木', '日 + 月', '门 + 口'], ans: 1, exp: '休 = 亻 (người) + 木 (cây): hình ảnh người tựa vào gốc cây nghỉ ngơi.' },
    { category: 'Cấu tạo chữ Hán', q: 'Chữ “明” (sáng) và chữ “好” (tốt) thuộc loại cấu tạo kết cấu nào?', opts: ['Độc thể', 'Trái – Phải', 'Trên – Dưới', 'Bao quanh hoàn toàn'], ans: 1, exp: '明 (日 + 月) và 好 (女 + 子) đều thuộc cấu trúc Trái – Phải.' },
    { category: 'Cấu tạo chữ Hán', q: 'Chữ “这” (này) và chữ “问” (hỏi) thuộc loại cấu tạo nào?', opts: ['Bán bao quanh', 'Trên – Dưới', 'Độc thể', 'Trái – Giữa – Phải'], ans: 0, exp: '这 (bộ 辶) và 问 (bộ 门) đều có cấu trúc Bán bao quanh.' },
    { category: 'Thứ tự nét', q: 'Khi viết chữ “小” (nhỏ) và chữ “水” (nước), quy tắc thứ tự nét áp dụng là:', opts: ['Trái trước phải sau', 'Ngang trước sổ sau', 'Giữa trước, hai bên sau', 'Vào trước đóng sau'], ans: 2, exp: 'Chữ đối xứng như 小, 水 viết nét sổ móc ở giữa trước, sau đó viết hai bên trái – phải.' },
    { category: 'Thứ tự nét', q: 'Với chữ mang bộ quai xước “辶” như “这” (zhè), “边” (biān), “还” (hái), thứ tự viết chuẩn là:', opts: ['Viết bộ 辶 trước, phần bên trong sau', 'Viết phần bên trong trước, bộ 辶 viết sau cùng', 'Viết phần trên rồi bộ 辶 rồi phần dưới', 'Viết nét nào trước cũng được'], ans: 1, exp: 'Với bộ 辶 (quai xước), quy chuẩn viết phần bên trong trước, rồi mới viết bộ 辶 sau cùng.' }
  ]
};
