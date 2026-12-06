# Quy tắc làm việc cố định — Tiệm Chữ Nhỏ

## 1. Quy trình chỉnh sửa & Deploy (BẮT BUỘC)
- **Đang hỏi thì chỉ trả lời, chừng nào kêu làm mới làm:** Khi người dùng chỉ đang hỏi, thảo luận hoặc trao đổi ý tưởng, chỉ trả lời rõ ràng; tuyệt đối không tự ý sửa code, sửa file hay chạy thay đổi khi chưa có lệnh đồng ý thực hiện.
- **Thảo luận trước khi sửa:** Khi người dùng đề xuất thay đổi, bổ sung dữ liệu hoặc chỉnh giao diện, luôn trao đổi chốt phương án trước.
- **Chỉ làm trên bản chạy thử nội bộ (local) trước:** Mọi chỉnh sửa phải thực hiện và kiểm tra trên bản nội bộ (`d:\PROJECT\WEB TIỆM CHỮ NHỎ`, chạy thử qua `serve.ps1` / `Mo_Web_Tiem_Chu_Nho.bat`) để người dùng duyệt trước.
- **TUYỆT ĐỐI KHÔNG tự ý deploy lên web chính thức:** Không tự ý push lên nhánh `main` hay kích hoạt workflow deploy lên GitHub Pages (`https://chrumei.github.io/tiemchunho/`, repo `chrumei/tiemchunho`) cho đến khi người dùng ra lệnh đồng ý deploy rõ ràng.
- **Dùng chung cấu hình Production ở Local (Không dùng Staging):** Theo yêu cầu của chủ dự án, `js/supabase-config.js` ở Local trỏ trực tiếp về **Production (`fpricolbzpiapzcczmxv`)** để đăng nhập bằng tài khoản thật; khi kiểm thử ở Local tuyệt đối không sửa/xóa dữ liệu thật của học viên.
- **Sao lưu trước khi sửa lớn hoặc chạy SQL:** Không chạy SQL migration lên Supabase thật nếu chưa sao lưu dữ liệu Production và chưa được người dùng duyệt.
- **Bảo toàn & Cách ly dữ liệu học viên:** Mọi thay đổi ở `store.js` / `auth.js` phải giữ nguyên dữ liệu cũ (Xu, vật phẩm, tiến độ, sổ hay sai), tách riêng dữ liệu cục bộ như `writingPages` theo từng tài khoản, và không tự động xóa dữ liệu chưa sao lưu khi đăng xuất.
- **Báo cáo kiểm thử trung thực:** Tách rõ hạng mục đã kiểm thử thực tế trên trình duyệt/thiết bị với hạng mục mới kiểm tra bằng script/cú pháp; chưa test thực tế thì ghi rõ "Chưa kiểm thử".

## 2. Quy tắc khi có lệnh Deploy lên chính thức (GitHub Pages)
- Việc xuất bản website thực hiện qua **GitHub Actions** (`.github/workflows/deploy.yml`) khi push lên nhánh `main` (hoặc chạy thủ công trên GitHub).
- Workflow chỉ đóng gói đúng các file web sạch (`index.html`, `assets/`, `css/`, `js/`) và `.nojekyll`; **TUYỆT ĐỐI KHÔNG đưa** các file nội bộ (`docs/`, `supabase/`, `*.ps1`, `*.bat`, `*.md`, `AGENTS.md`) vào gói xuất bản GitHub Pages.
- Giữ GitHub Pages ở chế độ công khai để học sinh mở link `https://chrumei.github.io/tiemchunho/` trực tiếp.

## 3. Quy tắc nội dung & bảo mật của dự án
- Chỉ dùng dữ liệu chuẩn **New HSK 1 (3.0)** của **Tiệm Chữ Nhỏ**; không bao giờ trộn dữ liệu từ các dự án khác.
- Không làm suy yếu bảo mật Supabase RLS (`fpricolbzpiapzcczmxv`): học sinh chỉ thấy tiến độ của chính mình; **Góc gia sư** (`#tutor`) chỉ mở cho tài khoản có `role = 'tutor'` trong `public.profiles`.
- Giao tiếp bằng tiếng Việt ngắn gọn, rõ ràng, dễ hiểu (người dùng không chuyên kỹ thuật).

---

# BỘ NGUYÊN TẮC BIÊN SOẠN VÀ TỔ CHỨC NỘI DUNG
## WEBSITE TIỆM CHỮ NHỎ
**Phiên bản 1.0 – Quy chuẩn nội dung**

### I. MỤC ĐÍCH VÀ ĐỊNH HƯỚNG

Tiệm Chữ Nhỏ là nền tảng hỗ trợ học tiếng Trung, phục vụ đồng thời hai đối tượng: học viên tự học và gia sư giảng dạy.

Nội dung trên website phải đáp ứng các yêu cầu:

1. Chính xác về kiến thức tiếng Trung.
2. Bám sát giáo trình và phạm vi học tập đã xác định.
3. Có hệ thống, dễ hiểu, dễ học và dễ ôn tập.
4. Có sự liên kết giữa từ vựng, chữ Hán, ngữ pháp và khả năng vận dụng.
5. Không trùng lặp nội dung giữa các phần.
6. Có thể tái sử dụng, cập nhật và mở rộng cho nhiều bài học.
7. Hỗ trợ gia sư sử dụng nội dung để giảng dạy, giao bài và đánh giá học viên.

Mọi nội dung phải hướng đến mục tiêu giúp học viên hiểu, ghi nhớ và sử dụng được tiếng Trung, không chỉ cung cấp thông tin để đọc.

---

### II. NGUYÊN TẮC VỀ NGUỒN VÀ ĐỘ CHÍNH XÁC

**1. Ưu tiên giáo trình gốc**

- Giáo trình được xác định cho từng khóa học là căn cứ chính để biên soạn.
- Không tự ý thay đổi nội dung, thứ tự kiến thức hoặc phạm vi từ vựng, ngữ pháp của giáo trình.
- Không tự thêm từ mới, mẫu câu hoặc kiến thức ngoài phạm vi vào phần kiến thức gốc.
- Không lấy nội dung của giáo trình khác thay thế khi chưa được xác nhận.

**2. Phân biệt rõ các loại nội dung**

Mỗi nội dung phải được xác định thuộc một trong bốn nhóm:

- KIẾN THỨC GỐC: Nội dung thuộc giáo trình và phạm vi học chính thức.
- KIẾN THỨC BỔ TRỢ: Giải thích thêm để học viên hiểu sâu hơn kiến thức gốc.
- BÀI TẬP LUYỆN THÊM: Bài tập được biên soạn nhằm củng cố kiến thức đã học.
- MỞ RỘNG NGOÀI GIÁO TRÌNH: Kiến thức vượt ngoài phạm vi bài học, được ghi nhãn rõ ràng.

Không được trình bày nội dung bổ trợ hoặc mở rộng như thể đó là nội dung nguyên bản của giáo trình.

**3. Nguyên tắc kiểm chứng**

- Kiểm tra tính chính xác của chữ Hán, pinyin, nghĩa, từ loại, ngữ pháp và ví dụ.
- Ưu tiên nguồn học thuật, từ điển và tài liệu giáo dục đáng tin cậy khi cần kiểm chứng.
- Không tự suy đoán thông tin khi chưa đủ căn cứ.
- Nếu chưa xác minh được, ghi rõ trạng thái cần kiểm tra thay vì tự tạo thông tin.
- Không tạo ví dụ tiếng Trung sai ngữ pháp chỉ để minh họa cho một cấu trúc.

**4. Nguyên tắc sử dụng tài liệu**

Không sao chép nguyên văn toàn bộ giáo trình, sách bài tập hoặc tài liệu có bản quyền khi chưa có quyền sử dụng. Có thể biên soạn lời giải thích, ví dụ và bài tập mới phù hợp với mục tiêu học tập.

---

### III. CẤU TRÚC CHUẨN CỦA MỘT BÀI HỌC

Mỗi bài học sử dụng chung một cấu trúc gồm sáu phần:

#### PHẦN 01. TỪ VỰNG

**Mục tiêu:** Giúp học viên nhận biết, hiểu nghĩa, phát âm và sử dụng từ vựng.

Mỗi mục từ vựng có thể bao gồm:

- Chữ Hán.
- Pinyin có dấu thanh.
- Nghĩa tiếng Việt.
- Từ loại.
- Cụm từ thường dùng.
- Câu ví dụ tiếng Trung.
- Pinyin câu ví dụ khi phù hợp.
- Bản dịch tiếng Việt.
- Âm thanh phát âm.

Nguyên tắc:
- Nghĩa tiếng Việt phải phù hợp với ngữ cảnh.
- Từ loại phải chính xác.
- Cụm từ phải tự nhiên và có tính ứng dụng.
- Ví dụ phải đúng ngữ pháp và phù hợp trình độ.
- Không đưa phân tích bộ thủ, kết cấu chữ hoặc thứ tự nét vào thẻ từ vựng.
- Có thể tạo liên kết sang phần Khám phá chữ Hán để học viên tìm hiểu sâu hơn.

#### PHẦN 02. KHÁM PHÁ CHỮ HÁN

**Mục tiêu:** Giúp học viên hiểu cấu tạo, ghi nhớ và viết đúng chữ Hán.

Không bắt buộc phân tích toàn bộ chữ xuất hiện trong bài. Chỉ lựa chọn những chữ có giá trị học tập.

Nội dung phân tích có thể bao gồm:

- Chữ Hán được lựa chọn.
- Số nét.
- Kết cấu chữ.
- Bộ thủ.
- Các thành phần cấu tạo.
- Thứ tự nét viết.
- Quy tắc viết.
- Hình ảnh hoặc hoạt ảnh thứ tự nét.
- Mẹo ghi nhớ.
- Chữ dễ nhầm lẫn.

Nguyên tắc quan trọng:

1. Phân biệt bộ thủ với các thành phần cấu tạo khác.
2. Phân biệt cấu tạo chữ hiện tại với nguồn gốc lịch sử của chữ.
3. Không tự suy diễn ý nghĩa của từng thành phần để giải thích nguồn gốc chữ.
4. Mẹo ghi nhớ do người biên soạn tạo ra phải được ghi rõ là mẹo ghi nhớ, không phải kiến thức từ nguyên.
5. Thứ tự nét phải được kiểm chứng.
6. Ưu tiên minh họa trực quan, đánh số nét và hoạt ảnh viết chữ.
7. Không lặp lại từ loại, cụm từ và câu ví dụ đã trình bày ở Phần 01.
8. Nếu cần, chỉ hiển thị một dòng nhận diện ngắn về nghĩa của chữ.

#### PHẦN 03. NGỮ PHÁP

**Mục tiêu:** Giúp học viên hiểu cấu trúc và sử dụng đúng ngữ pháp tiếng Trung.

Mỗi điểm ngữ pháp nên có:

- Tên hoặc cấu trúc ngữ pháp.
- Công thức.
- Ý nghĩa.
- Cách sử dụng.
- Vị trí của thành phần trong câu.
- Ví dụ tiếng Trung.
- Pinyin khi cần.
- Bản dịch tiếng Việt.
- So sánh với cấu trúc dễ nhầm lẫn.
- Lỗi thường gặp của người Việt.

Nguyên tắc:
- Giải thích rõ ràng, tránh thuật ngữ quá phức tạp khi không cần thiết.
- Không chỉ đưa công thức mà phải giải thích cách dùng.
- So sánh phải chỉ ra điểm giống và khác.
- Lỗi thường gặp phải có ví dụ sai và cách sửa phù hợp.
- Không thêm cấu trúc ngoài phạm vi vào kiến thức gốc.

#### PHẦN 04. VẬN DỤNG VÀ HỘI THOẠI

**Mục tiêu:** Giúp học viên chuyển kiến thức đã học thành khả năng sử dụng trong giao tiếp.

Có thể bao gồm:

- Mẫu câu ứng dụng.
- Cụm từ theo tình huống.
- Hội thoại.
- Tình huống giao tiếp thực tế.
- Cách phản hồi phù hợp.
- Audio hội thoại.
- Bản dịch tiếng Việt.

Nguyên tắc:
- Hội thoại phải tự nhiên, đúng ngữ cảnh và phù hợp trình độ.
- Ưu tiên sử dụng từ vựng và ngữ pháp đã học.
- Nếu xuất hiện từ mới ngoài phạm vi, phải chú thích hoặc gắn nhãn mở rộng.
- Không lặp lại nguyên văn các câu ví dụ đã có ở phần Từ vựng nếu không có mục đích luyện tập rõ ràng.

#### PHẦN 05. LUYỆN TẬP

**Mục tiêu:** Giúp học viên thực hành và củng cố kiến thức.

Có thể tổ chức các dạng bài:

- Nhận diện từ vựng.
- Chọn nghĩa đúng.
- Điền từ.
- Hoàn thành câu.
- Sắp xếp từ thành câu.
- Nghe và chọn đáp án.
- Đọc hiểu.
- Viết chữ Hán.
- Dịch Trung – Việt.
- Dịch Việt – Trung.
- Luyện nói.

Nguyên tắc:
1. Bài tập phải bám sát kiến thức đã học.
2. Không sử dụng từ vựng hoặc ngữ pháp ngoài phạm vi nếu không được đánh dấu.
3. Có nhiều mức độ từ nhận biết đến vận dụng.
4. Câu hỏi phải có đáp án hợp lý, rõ ràng.
5. Phương án nhiễu phải có tính phân biệt, không tạo đáp án vô lý.
6. Không lặp câu hỏi chỉ bằng cách thay đổi thứ tự hoặc hình thức.
7. Đáp án và lời giải phải được kiểm tra.
8. Bài nói và bài dịch cần hỗ trợ gia sư đánh giá thủ công khi được giao dưới dạng bài cần chấm.

#### PHẦN 06. ÔN TẬP VÀ KIỂM TRA

**Mục tiêu:** Giúp học viên hệ thống hóa và tự đánh giá mức độ nắm vững bài học.

Có thể bao gồm:

- Kiến thức trọng tâm.
- Từ vựng cần ghi nhớ.
- Cấu trúc ngữ pháp quan trọng.
- Những lỗi cần tránh.
- Bài kiểm tra ngắn.
- Đánh giá kết quả học tập.

Nguyên tắc:
- Chỉ tổng hợp nội dung đã học.
- Không đưa kiến thức mới vào phần ôn tập nếu không có nhãn riêng.
- Câu hỏi kiểm tra phải phản ánh đúng mục tiêu bài học.
- Kết quả cần giúp học viên nhận biết phần nào đã nắm vững và phần nào cần ôn lại.

---

### IV. NGUYÊN TẮC CHỐNG TRÙNG LẶP

Mỗi phần phải có một nhiệm vụ học tập riêng:

- Từ vựng: Học từ.
- Khám phá chữ Hán: Hiểu chữ.
- Ngữ pháp: Hiểu cấu trúc.
- Vận dụng: Biết cách sử dụng.
- Luyện tập: Thực hành.
- Ôn tập: Ghi nhớ và tự đánh giá.

Không sao chép nguyên một nội dung từ phần này sang phần khác.

Ví dụ với chữ 好:

- Phần Từ vựng: 好, hǎo, nghĩa tốt/khỏe, từ loại, cụm từ và câu ví dụ.
- Phần Khám phá chữ Hán: kết cấu trái – phải, bộ 女, thành phần cấu tạo, thứ tự nét và mẹo ghi nhớ.
- Phần Ngữ pháp: chỉ đề cập 好 khi cần minh họa cho một cấu trúc cụ thể.
- Phần Luyện tập: sử dụng 好 trong câu hỏi hoặc bài tập phù hợp.

Dữ liệu dùng chung phải được liên kết hoặc tái sử dụng, không tạo nhiều bản sao không cần thiết.

---

### V. NGUYÊN TẮC NGÔN NGỮ VÀ CÁCH GIẢI THÍCH

1. Tiếng Việt là ngôn ngữ giải thích chính.
2. Tiếng Trung phải sử dụng chữ Hán giản thể hoặc phồn thể theo đúng giáo trình đang học.
3. Pinyin phải chính xác, đầy đủ dấu thanh.
4. Dịch sát nghĩa nhưng phải tự nhiên trong tiếng Việt.
5. Không dịch máy móc khiến câu tiếng Việt khó hiểu.
6. Không tự ý thêm hoặc lược bỏ nội dung kiến thức gốc.
7. Thuật ngữ chuyên môn cần được giải thích khi xuất hiện lần đầu.
8. Cách diễn đạt cần ngắn gọn, dễ hiểu, phù hợp với trình độ người học.
9. Ví dụ phải có ngữ cảnh rõ ràng.
10. Phân biệt rõ ví dụ chuẩn, ví dụ sai để minh họa lỗi và mẹo ghi nhớ.

---

### VI. NGUYÊN TẮC THIẾT KẾ VÀ TRẢI NGHIỆM HỌC TẬP

- Giao diện phải hỗ trợ việc học, không trang trí quá mức gây phân tâm.
- Nội dung dài phải được chia thành các nhóm hợp lý.
- Chữ Hán phải dễ nhìn và có kích thước phù hợp.
- Pinyin, nghĩa tiếng Việt và ví dụ cần có thứ bậc trực quan rõ ràng.
- Audio phải gắn với đúng từ hoặc câu.
- Bảng viết phải hoạt động tốt trên cả máy tính và thiết bị cảm ứng.
- Nội dung trên điện thoại phải dễ đọc, không tràn hoặc bị cắt.
- Các phần bài học phải thống nhất về cách trình bày nhưng không bắt buộc mọi bài có số lượng từ, chữ phân tích hoặc bài tập giống nhau.

---

### VII. NGUYÊN TẮC DÙNG CHUNG CHO HỌC VIÊN VÀ GIA SƯ

- Nội dung bài học có một nguồn dữ liệu thống nhất.
- Học viên và gia sư cùng sử dụng nguồn nội dung đó.
- Gia sư có thể lựa chọn nội dung, chuẩn bị bài và giao bài cho học viên.
- Không tạo hai phiên bản bài học độc lập chỉ vì khác vai trò người dùng.
- Nội dung do AI đề xuất phải được gia sư duyệt trước khi công bố chính thức.
- Nội dung chưa được duyệt không được tự động xuất hiện như kiến thức chính thức.
- Bài nói và bài dịch cần có khả năng chuyển sang trạng thái chờ chấm, đã chấm hoặc cần làm lại.
- Kết quả đánh giá cuối cùng của các bài cần chấm thủ công phải do gia sư xác nhận.

---

### VIII. NGUYÊN TẮC KIỂM DUYỆT TRƯỚC KHI ĐƯA BÀI HỌC LÊN WEBSITE

Mỗi bài học phải trải qua các bước:

**Bước 1 – Kiểm tra phạm vi**
- Đúng giáo trình.
- Đúng bài.
- Đúng trình độ.
- Không có kiến thức ngoài phạm vi bị trình bày nhầm thành kiến thức gốc.

**Bước 2 – Kiểm tra chuyên môn**
- Chữ Hán.
- Pinyin.
- Nghĩa.
- Từ loại.
- Bộ thủ và cấu tạo.
- Ngữ pháp.
- Ví dụ.
- Đáp án bài tập.

**Bước 3 – Kiểm tra tính sư phạm**
- Nội dung có dễ hiểu không?
- Có trình tự hợp lý không?
- Có trùng lặp không?
- Có giúp học viên vận dụng được không?
- Bài tập có phù hợp trình độ không?

**Bước 4 – Kiểm tra kỹ thuật**
- Nội dung hiển thị đầy đủ.
- Audio hoạt động đúng.
- Bài tập có đáp án chính xác.
- Các nút và liên kết hoạt động.
- Không mất dữ liệu cũ.
- Hiển thị tốt trên máy tính và điện thoại.

**Bước 5 – Duyệt nội dung**
- Chờ duyệt.
- Đã duyệt.
- Từ chối hoặc cần chỉnh sửa.

Chỉ nội dung đã được duyệt mới được xem là nội dung chính thức.

---

### IX. QUY ĐỊNH KHI MỞ RỘNG VÀ CẬP NHẬT NỘI DUNG

1. Không nhân rộng nội dung khi bài mẫu chưa được duyệt.
2. Khi cập nhật một bài, phải giữ nguyên những phần không cần thay đổi.
3. Không tự ý xóa dữ liệu, bài tập, ví dụ hoặc nội dung đã được duyệt.
4. Không thay đổi cấu trúc bài học khi chưa có sự đồng ý.
5. Mọi thay đổi lớn về nội dung phải có báo cáo.
6. Các bài trong cùng một giáo trình phải thống nhất cấu trúc, nhãn nội dung và tiêu chuẩn chất lượng.
7. Không ép mọi bài có cùng số lượng nội dung nếu giáo trình không yêu cầu.

---

### X. NGUYÊN TẮC ƯU TIÊN CAO NHẤT

Khi có xung đột giữa các yêu cầu, áp dụng thứ tự ưu tiên:

1. Độ chính xác của kiến thức.
2. Tính trung thực với giáo trình và phạm vi đã duyệt.
3. Tính sư phạm và khả năng giúp học viên hiểu bài.
4. Không trùng lặp, không dư thừa.
5. Tính thống nhất của hệ thống.
6. Tính thẩm mỹ của giao diện.

**Không được hy sinh độ chính xác của kiến thức để đổi lấy giao diện đẹp hoặc nội dung phong phú.**

Bộ nguyên tắc này là quy chuẩn nội dung chính thức của Tiệm Chữ Nhỏ. Mọi hoạt động biên soạn, chỉnh sửa, bổ sung và mở rộng bài học phải tuân thủ.

---

### XI. QUY ƯỚC NGÂN HÀNG CÂU HỎI 5 KỸ NĂNG & THAO TÁC KỸ THUẬT

1. **Chuẩn 8 trường bắt buộc:** Mọi câu hỏi trong ngân hàng phải có đủ `skill` (`listening`, `speaking`, `reading`, `writing`, `translation`), `difficulty` (`easy`, `medium`, `hard`), `scope` (`core`, `sbt`, `practice`, `supplement`), `sourceLesson`, `questionType`, `hintLevel` (`full`, `partial`, `none`), `answer`, `rubric`.
2. **Phân hóa Tự luyện & Gia sư giao bài:** Dùng chung một ngân hàng nhưng tách bộ lọc mặc định — **Tự luyện** ưu tiên mức Dễ/Trung bình và có gợi ý; **Gia sư giao bài** mặc định ưu tiên Trung bình/Khó, ẩn gợi ý và thiên về vận dụng (Nghe–Viết, Đọc hiểu hội thoại, Tự phản xạ nói, Dịch Việt–Trung).
3. **Quy ước Sách bài tập (SBT) & Dữ liệu gốc:**
   - Không mặc định SBT là mức `hard`; phân loại độ khó dựa trên yêu cầu thực tế của từng câu.
   - Giữ nhãn `scope: 'sbt'` riêng với `core` và `practice`. Câu gốc thiếu đáp án, sai chính tả hoặc vượt phạm vi bài phải gom thành danh sách báo gia sư duyệt, tuyệt đối không tự bịa hoặc sửa âm thầm.
4. **Khóa phạm vi chữ Hán & Chống chấm oan:**
   - Câu thuộc `sourceLesson: N` chỉ được dùng chữ Hán/ngữ pháp từ **Bài 1 đến Bài N** ở cả đề bài (`q`), audio (`speak`) lẫn toàn bộ phương án nhiễu (`opts`).
   - Câu tự gõ chữ (`expectedText`) phải khai báo sẵn các biến thể hợp lệ trong `acceptedTexts`; câu Nói và Dịch dài phải có `rubric` rõ ràng.
   - Mọi câu biên soạn mới hoặc chỉnh sửa đáp án đều giữ `reviewStatus: 'draft'` cho đến khi gia sư duyệt mới chuyển thành `'approved'`.
5. **Quy ước thao tác & kiểm chứng kỹ thuật:**
   - Khi chạy lệnh trên Windows PowerShell của máy, dùng dấu `;` để nối lệnh (không dùng `&&`).
   - Luôn kiểm tra tên thuộc tính dữ liệu thực tế trong file (ví dụ từ vựng bài học dùng `zh`, `py`, `vn`), không tự suy đoán.
   - Sau mỗi lần sửa dữ liệu câu hỏi, bắt buộc chạy `node --check` kiểm tra cú pháp và chạy script kiểm chứng tự động (đủ 8 trường, hợp lệ đáp án, không lọt chữ Hán ngoài phạm vi bài) trước khi báo cáo kết quả.
   - **Kiểm tra đa thiết bị & thao tác cơ bản:** Khi có thay đổi liên quan đến giao diện, nút bấm hoặc luồng làm bài, bắt buộc kiểm tra thao tác và hiển thị trên cả **máy tính, điện thoại và iPad (tablet/cảm ứng)** — kiểm tra các lỗi kỹ thuật và thao tác cơ bản (không tràn/cắt chữ, không che mất nút, bấm chạm/gõ phím/bảng viết hoạt động trơn tru, audio chạy đúng, không lỗi console) trước khi bàn giao để tránh sửa lặt vặt.

---

### XII. QUY CHUẨN HIỂN THỊ, THẨM MỸ & CHỐNG LỖI GIAO DIỆN ĐỒNG BỘ

1. **Chống tràn ngang & lệch khung (Bắt buộc):**
   - Mọi trang phải đảm bảo không bị tràn ngang (`scrollWidth <= clientWidth`) trên cả **máy tính (1280px), iPad (768px) và điện thoại (390px)** — tuyệt đối không để lộ dải nền thừa hoặc thanh cuộn ngang ở mép phải; giữ `overflow-x: clip; max-width: 100%;` trên `html, body` và thu gọn nhãn nút header ở màn hình dưới `780px` để không đẩy nút menu lệch mép phải.
   - Không đặt `min-width` cứng gây vỡ khung trên màn hình nhỏ; các cột flex/grid phải có `min-width: 0; max-width: 100%;`; bảng dữ liệu rộng phải bọc trong khung cuộn riêng (`overflow-x: auto`).
   - Dropdown / popover xổ xuống phải tự giới hạn chiều rộng trong màn hình (`width: min(..., calc(100vw - 24px))`).
2. **Cách trình bày đồng bộ để mọi trang đều đẹp (tránh "trang đẹp, trang xấu"):**
   - **Dùng chung hệ thống giao diện sẵn có:** Mọi trang và tính năng mới bắt buộc dùng đúng bộ màu (`--ivory`, `--ivory-light`, `--navy`, `--sand`, `--terracotta`, `--sage`), bo góc (`--radius-sm/md/lg`), font chữ (`--font-zh`, `--font-serif`) và các class chuẩn (`.card`, `.btn`, `.filter-bar`, `.tag`) trong [css/styles.css](file:///d:/PROJECT/WEB%20TI%E1%BB%86M%20CH%E1%BB%AE%20NH%E1%BB%8E/css/styles.css); không tự chế style rời rạc khác tông.
   - **Bố cục chuẩn thống nhất:** Đầu trang (`.page-header`) → Nội dung chính (`.page-section > .container`) → Khối điều khiển (`.filter-bar` / `.card`) gọn tối đa 1–2 hàng trên máy tính, tự xuống dòng cân đối trên iPad/điện thoại.
   - **Dùng component dùng chung:** Bộ chọn phạm vi bài (`mountLessonPicker`), trình làm bài (`quizEngine`), nút audio (`audio`) phải dùng chung một chuẩn giữa các tab thay vì mỗi trang tự vẽ một kiểu.
3. **Kiểm tra hiển thị & chuyển tab bắt buộc trước khi bàn giao:**
   - Sau khi sửa giao diện hoặc JS tạo giao diện, phải kiểm tra thực tế trên cả 3 kích thước (**Desktop, iPad, Mobile**): không tràn ngang, header/nút menu không bị đẩy lệch, chữ và nút không bị cắt/chồng nhau, không lỗi console JS.
   - Khi sửa các view theo route (`games.js`, `tests.js`, `tutor.js`...), kiểm tra đủ tham số hàm `(mount, params, query)` và bấm chuyển qua lại giữa các tab chính để chắc chắn không bị lỗi JS làm lặp lại màn hình của tab trước.
