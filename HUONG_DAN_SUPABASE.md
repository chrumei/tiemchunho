# Hướng dẫn kích hoạt Tài khoản & Máy chủ miễn phí (Supabase) cho Tiệm Chữ Nhỏ

Website **Tiệm Chữ Nhỏ** đã tích hợp sẵn hệ thống **Tài khoản Học sinh / Gia sư**, **Đồng bộ tiến độ đa thiết bị**, **Khóa cứng Góc gia sư** và **Bảng theo dõi tiến độ từng học sinh** với bảo mật chuẩn **Row Level Security (RLS)** của Supabase (miễn phí, không cần thuê VPS).

---

## Bước 1: Tạo dự án Supabase miễn phí (2 phút)
1. Truy cập https://supabase.com → đăng nhập bằng GitHub hoặc Google.
2. Bấm **New project**, đặt tên dự án (ví dụ: `tiem-chu-nho`), đặt mật khẩu database, chọn khu vực **Singapore (Southeast Asia)** cho tốc độ nhanh nhất ở Việt Nam → bấm **Create new project**.

---

## Bước 2: Chạy mã tạo bảng & phân quyền bảo mật (1 phút)
1. Trong menu bên trái Supabase, chọn **SQL Editor** → bấm **New query**.
2. Mở tệp `supabase/schema.sql` trong thư mục dự án, copy toàn bộ dán vào SQL Editor → bấm **Run**.
3. Khi thấy thông báo `Success. No rows returned` là đã tạo xong 3 bảng (`profiles`, `user_progress`, `test_results`) kèm khóa bảo mật RLS:
   - Học sinh **chỉ xem & lưu được dữ liệu của chính mình**, tuyệt đối không xem được tiến độ của bạn khác.
   - Tài khoản đăng ký mới mặc định luôn là `student`, không thể tự đổi lên `tutor`.

*(Gợi ý tiện lợi cho học sinh nhỏ tuổi)*: Vào **Authentication → Providers → Email**, có thể **tắt** mục *Confirm email* để học sinh đăng ký xong vào học được ngay mà không cần mở hòm thư xác nhận.

---

## Bước 3: Dán 2 khóa kết nối vào website (1 phút)
1. Trong Supabase, vào **Project Settings (biểu tượng bánh răng) → API** (hoặc **Connect**).
2. Copy **Project URL** và **anon public key**.
3. Mở tệp `js/supabase-config.js` trong dự án và dán vào:
   ```js
   window.TCN.config = {
     SUPABASE_URL: 'https://ten-du-an-cua-ban.supabase.co',
     SUPABASE_ANON_KEY: 'eyJhbGciOi...'
   };
   ```
4. Lưu tệp lại và tải lại trang web (`Ctrl + F5`).

---

## Bước 4: Cấp quyền Gia sư cho chính tài khoản của bạn (30 giây)
1. Mở website **Tiệm Chữ Nhỏ**, bấm nút **👤 Đăng nhập → Tạo tài khoản** và đăng ký bằng email của bạn (tạm thời sẽ mang quyền `student`).
2. Quay lại **Supabase → SQL Editor**, chạy đúng 1 dòng lệnh sau (thay bằng email của bạn):
   ```sql
   update public.profiles
   set role = 'tutor'
   where email = 'email_cua_ban@gmail.com';
   ```
3. Tải lại trang web (hoặc đăng xuất rồi đăng nhập lại):
   - Tài khoản của bạn sẽ hiển thị huy hiệu **`🎓 TÀI KHOẢN GIA SƯ`**.
   - **Góc gia sư (`#tutor`)** sẽ mở khóa riêng cho bạn và hiện thêm tab **`📊 Theo dõi học sinh`** hiển thị tiến độ 15 bài, sổ từ hay sai và điểm kiểm tra mới nhất của từng học sinh!
   - Mọi học sinh khác khi bấm vào **Góc gia sư** sẽ thấy màn hình khóa 🔒 không thể truy cập.

---

## Bước 5: Đưa website lên mạng miễn phí để gửi link cho học sinh
Vì dự án là web tĩnh thuần (`HTML/CSS/JS`), website được xuất bản tự động qua **GitHub Pages**:
- Đẩy mã nguồn lên nhánh `main` của kho GitHub `chrumei/tiemchunho` (thư mục `docs/` chứa PDF nặng đã được loại trừ sẵn qua `.gitignore`).
- Trên GitHub vào **Settings → Pages → Build and deployment / Source**, chọn **`GitHub Actions`**.
- Workflow `.github/workflows/deploy.yml` sẽ tự động đóng gói các file web sạch (`index.html`, `assets/`, `css/`, `js/`) và xuất bản ra địa chỉ **`https://chrumei.github.io/tiemchunho/`**.
