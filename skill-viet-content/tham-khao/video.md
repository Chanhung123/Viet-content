# Video minh họa (thay cho GIF)

Người dùng chê GIF không nét, không chuyên nghiệp. Minh họa động làm thành video MP4 ngắn, tự chạy lặp, không tiếng.

- Công cụ: thư mục `cong-cu-video/` của skill (bản sao ở `Desktop\Viet content\cong-cu-video`). Đọc `HUONG-DAN.md` trong đó.
- Vẽ bằng canvas trong trình duyệt (font Inter và Barlow Condensed của web, nền xanh navy), xuất H.264 bằng WebCodecs + `mp4-muxer`, 960x1380, 30 khung/giây, bitrate khoảng 300 kbps (2 đến 3 MB cho 1 phút).
- Nhịp người dùng chọn: mỗi tình huống dừng khoảng 4,6 giây, khung tóm tắt "Nhớ nhanh" dừng 10 giây.
- Xuất kèm ảnh đại diện `.jpg` cùng tên với video.
- Gắn vào bài: dòng `!video /img/tin-tuc/x.mp4?v=1 | mô tả | chú thích` trong file `.md` (công cụ tự tạo thẻ video, không có thanh điều khiển vì che chữ).
- Khung trình duyệt của Claude chạy nền nên video có thể tự dừng khi xem thử. Nhờ người dùng kiểm tra video tự chạy trên web thật.
