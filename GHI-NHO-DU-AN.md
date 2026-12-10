# Ghi nhớ dự án: Viet content

Quy trình và mọi quy ước trình bày nằm trong skill `viet-content` (bản sao ở `skill-viet-content/`). File này chỉ ghi danh sách bài, link và việc còn dở.

## Cách làm từ 10/12/2026 (tiết kiệm token)
- Bài mới viết thành file nguồn `<duong-dan>.md` theo `skill-viet-content/tham-khao/khung-bai.md`, rồi chạy `skill-viet-content/cong-cu/lam-bai.js` để ra bản Google Docs (.html) và bản web (JSON trong kho Badminton).
- Văn phong bài SEO nằm trong `skill-viet-content/tham-khao/viet-bai.md` (skill quy-tac-viet-moc-an đã gỡ 10/12/2026).
- Từ 10/12/2026 làm bài theo quy trình 5 bước Claude + ChatGPT + Gemini (bản miễn phí), có phiếu đặt hình: `skill-viet-content/tham-khao/quy-trinh-5-buoc.md`. Người dùng sẽ thử lần đầu ngày 11/12/2026.
- Ở máy khác chưa có skill: chép thư mục `skill-viet-content` vào `C:\Users\<tên>\.claude\skills\viet-content`. Sửa skill thì sửa cả hai bản.

## Bài đã viết
- `cach-tinh-diem-trong-cau-long.md` (09/12/2026, làm lại theo skill 10/12/2026). Công khai: tanphucbadminton.com/tin-tuc/cach-tinh-diem-trong-cau-long/. Google Docs: https://docs.google.com/document/d/1DK4qWsiyGH8z4wWrlVk1R_L0s6co2220BGmLWttXzoU/edit (bản cũ đã đổi tên "BẢN CŨ"). Có 2 video `cach-tinh-diem-cau-long-don.mp4` (mục 4) và `cach-tinh-diem-cau-long-doi.mp4` (cuối mục 5), sơ đồ sân `so-do-san-cau-long.png` (mục 1). Đã bỏ ảnh trận đánh đôi ở mục 5.
- `cang-vot-cau-long-bao-nhieu-kg.md` (08/12/2026, làm lại theo skill 10/12/2026: mỗi mục tối đa 2 nguồn, tách mục 4 "Thời tiết và loại cầu" theo khí hậu Việt Nam, các mục sau lùi 1 số). Google Docs: https://docs.google.com/document/d/143o9e6EBbHF7XgZDVQLCFlSjyXBSeNN9bNPPVa-DPQ4/edit. Công khai 10/12/2026: tanphucbadminton.com/tin-tuc/cang-vot-cau-long-bao-nhieu-kg/. 5 hình tự vẽ (`muc-cang-vot-theo-trinh-do.png`, `cang-vot-cao-va-thap.png`, `muc-cang-toi-da-tren-vot.png`, `cang-vot-2-nut-4-nut.png`, `cuoc-mat-cang-theo-thoi-gian.png`), file gốc trong `hinh-cang-vot/`. Ảnh bìa và ảnh mục 7 là ảnh thật người dùng gửi (cước Gosen), ảnh mục 5 và 8 vẫn là Wikimedia.
- `luat-thi-dau-cau-long.html`.
- `chon-quan-can-cau-long.md` (10/12/2026). Công khai 10/12/2026: tanphucbadminton.com/tin-tuc/chon-quan-can-cau-long/. Google Docs: https://docs.google.com/document/d/1k2ecg5ToA-8JNtzEQDvSg0rHh2VEorwX2i2AVRVpYVU/edit (5 bản cũ đã đổi tên "BẢN CŨ", có thể xóa). Đã bổ sung thông tin cho người Việt: vợt VN phần lớn G5, khí hậu nóng ẩm nên thay quấn mỏng 1 đến 2 tuần. 4 ảnh thật Wikimedia/Flickr (bìa, quấn gốc, các loại quấn mỏng, vợt vừa quấn). Ảnh ChatGPT `ba-loai-quan-can-cau-long.jpg` ở mục 1 (gốc `hinh-quan-can/goc-3-loai-chatgpt.webp`, ghép chữ bằng `q3.html`). Người dùng sẽ làm tiếp ảnh bìa và ảnh mục 5 bằng ChatGPT. Đã sửa theo góp ý của ChatGPT (thêm mục 4 cách thử cán vừa tay, mỗi mục 2 nguồn, giải thích 3.2, ghi rõ nguồn số đo, bớt "Mẹo nhớ" còn 2). Góp ý marketing chờ thông tin thật về sân. 2 hình tự vẽ (`quan-can-cau-long-3-loai.png`, `cach-quan-can-cau-long.png`), file gốc trong `hinh-quan-can/`. Ảnh bìa tạm là ảnh Wikimedia, thay khi có ảnh thật của sân. Chờ thông tin sân có bán hoặc quấn cán hộ không.
- Cả 3 bài trên web đều đã có file `.md`: sửa file `.md` rồi chạy `lam-bai.js`. Riêng `luat-thi-dau-cau-long.html` chưa có `.md` và chưa đăng web.

## Việc còn dở
- Bài căng vợt: ảnh bìa đã bỏ ghi công, chưa ghi "Ảnh: Tấn Phúc Badminton". Mục 6 (dấu hiệu căng sai) chờ câu chuyện trải nghiệm thật của người dùng.

## Khác
- Đồng bộ 2 máy qua kho GitHub riêng tư `Chanhung123/Viet-content`.
