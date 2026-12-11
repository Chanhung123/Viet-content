# Công cụ làm video minh họa cách tính điểm

Dùng để làm lại 2 video trong bài "Cách tính điểm trong cầu lông" (đánh đơn, đánh đôi).
Nội dung từng bước (chữ, tỷ số, vị trí) nằm trong `lam-video.html`, phần `STORIES`.

Cách chạy (Claude tự làm):
1. Trong thư mục này: `npm install` rồi `node server.mjs` (mở cổng 8090, font lấy từ `Desktop/Badminton/site/fonts`).
2. Mở http://localhost:8090 trong trình duyệt Chrome, chạy `BR=300000; await exportVideo('don')` và `exportVideo('doi')` trong console.
3. Video và ảnh đại diện lưu vào `out/`. Chép sang `Badminton/site/img/tin-tuc/`, tăng `?v=` trong bài.
Xem thử một khung: `show('don', 7.5)` (số giây).
