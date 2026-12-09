/**
 * CẤU HÌNH MÁY CHỦ SUPABASE — TIỆM CHỮ NHỎ
 *
 * Sau khi tạo dự án Supabase miễn phí (xem tệp HUONG_DAN_SUPABASE.md):
 * 1. Dán Project URL vào SUPABASE_URL (ví dụ: 'https://abcdefg.supabase.co')
 * 2. Dán anon public key vào SUPABASE_ANON_KEY
 * 3. Lưu tệp này và tải lại trang (Ctrl + F5).
 *
 * Lưu ý: anon key là khóa công khai thiết kế cho trình duyệt; bảo mật dữ liệu
 * được bảo vệ tuyệt đối bằng Row Level Security (RLS) trong supabase/schema.sql.
 */
window.TCN = window.TCN || {};
window.TCN.config = {
  // Đặt REQUIRE_LOGIN: false để tạm mở web cho học sinh tự ôn bài (không cần đăng nhập Supabase).
  // Khi máy chủ Supabase hoạt động lại, đổi lại thành true để bật đăng nhập & đồng bộ đám mây.
  REQUIRE_LOGIN: false,
  // Mã PIN dùng để Gia sư mở khóa Góc gia sư trên iPad/điện thoại khi web đang ở chế độ không đăng nhập (có thể đổi số khác tùy ý).
  TUTOR_PIN: '2008',
  SUPABASE_URL: 'https://fpricolbzpiapzcczmxv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_zGWnleBp3jRs5_L9YqQMlw_ntr5rroD'
};
