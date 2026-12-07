# Gửi Ly, chiếc thiệp anh nợ em

Website chúc mừng sinh nhật anh viết riêng cho Ly, phong cách thiệp giấy hồng và mực đỏ rượu.

## Chạy trang

Mở `index.html` trực tiếp bằng trình duyệt. Không cần cài thư viện hay biên dịch.
Hoặc dùng `python -m http.server 4173` trong thư mục này rồi mở http://localhost:4173.

## Cá nhân hóa

Sửa `config.js`: tên người nhận (`name`), người gửi (`sender`), ngày sinh nhật (`birthday`) và lời nhắn trong thư (`message`). Các nội dung được gắn bằng `textContent`, không diễn giải thành HTML.
Để viết lại thư dài, sửa nội dung `#letter-body` trong `index.html`.

## Tính năng

- Thư tình dạng hộp thoại, hỗ trợ bàn phím và Escape.
- Ước nguyện, thổi nến, thắp nến lại và pháo giấy.
- Nhạc hộp nhạc tự tạo với Web Audio, chỉ bật sau khi bấm nút.
- Giao diện điện thoại, máy tính bảng và máy tính; tôn trọng cài đặt giảm chuyển động.
- Ảnh của Ly được lấy từ ảnh đại diện công khai mà người tặng cung cấp; tranh bánh kem, cành hoa và trái tim được vẽ riêng bằng SVG.
- Font Cormorant Garamond và Be Vietnam Pro từ Google Fonts, có font hệ thống dự phòng khi mất mạng.

## GitHub Pages

Trên GitHub vào **Settings → Pages → Build and deployment**, chọn **Deploy from a branch**, nhánh **main**, thư mục **/(root)** rồi Save.
Không cần GitHub Actions, khóa API hay dịch vụ trả phí.

Website chỉ gồm tệp tĩnh. Không thu thập dữ liệu, không dùng microphone.
