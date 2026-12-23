# Đăng bài lên tanphucbadminton.com

Web là trang tĩnh trong kho GitHub riêng tư `Chanhung123/Badminton` (thư mục `Desktop\Badminton`), không phải WordPress. Cloudflare Pages tự dựng lại mỗi khi đẩy lên nhánh main. Người dùng có thể sửa bài trong Pages CMS (app.pagescms.org) bất cứ lúc nào.

## File bài
- Một bài = `noi-dung/tin-tuc/<yyyy-mm-dd>-<duong-dan>.json`, đường dẫn bài là tên file bỏ ngày: `{ tieu_de, ngay, an, chu_de, tom_tat, anh_bia, noi_dung }`.
- Tạo hoặc cập nhật bằng `lam-bai.js` (xem SKILL.md). Công cụ bỏ dàn ý, bỏ H1, giữ nguyên `an` của bài đã có, bài mới là nháp `"an": true`.
- Lần đầu đăng dạng nháp. Người dùng tự xem rồi tự công khai, hoặc nhờ Claude đổi `"an": false`.
- Bài nháp không được dựng trên web thật: link bài báo "Không tìm thấy trang" (404) cho tới khi công khai.
- Ảnh, video để trong `site/img/tin-tuc/`. Thay file cùng tên thì tăng `?v=` trong đường dẫn.
- Bài cũ không có file `.md`: sửa JSON bằng một đoạn Node đọc, sửa, ghi lại (không sửa tay chuỗi JSON dài, không in cả `noi_dung` ra màn hình).

## Web tự làm, không cần làm tay
- Căn đều chữ thân bài, tiêu đề chạy sát hết dòng (`text-wrap: wrap`, người dùng đã chọn).
- Chữ "x" giữa hai số trong tiêu đề (3x21) giữ chữ thường.
- CSS cho `.news-toc`, `.news-sources`, `.faq-*`, `.cover-credit` đã có trong `site/style.css`.
- Kích thước ảnh trong bài (`width`, `height`): `tools/dung-web.js` tự ghi, không viết tay.
- Bài có video thì `tools/dung-web.js` tự gắn `site/video-tu-chay.js`.

## Quy trình mỗi lần đăng hoặc sửa
1. `git pull --rebase --autostash` trong `Desktop\Badminton`.
2. Chạy `lam-bai.js` (hoặc sửa JSON bài cũ bằng Node).
3. Dựng thử: `HIEN_BAI_AN=1 node tools/dung-web.js`, xem `http://localhost:8081/tin-tuc/<duong-dan>/` bằng cấu hình "web-tanphuc-dist" trong `.claude/launch.json` của thư mục Viet content. Xem khổ máy tính và điện thoại. Đọc bằng `read_page`, chỉ chụp màn hình khi cần xem bố cục.
4. Nếu sửa `site/style.css` thì tăng `style.css?v=N` trong 5 file: `site/index.html`, `site/bang-gia/index.html`, `site/dao-tao/index.html`, `site/lich-san/index.html`, `site/thong-tin-san/index.html`.
5. **Hỏi "Đồng ý đưa lên?" và chờ người dùng đồng ý** cho từng lần đăng. Không tự đẩy lên.
6. Commit, push. Chờ Cloudflare dựng (30 đến 60 giây) bằng MỘT lệnh lặp, không gọi curl nhiều lần:
   `for i in $(seq 1 12); do curl -s "https://tanphucbadminton.com/tin-tuc/<duong-dan>/?q=$RANDOM" | grep -q "<đoạn chữ mới>" && echo XONG && break; sleep 10; done`
   Dò theo nội dung, không dò theo mã 200, vì bản cũ của trang cũng trả 200. Bài nháp thì chỉ dò được ảnh (link ảnh trả về 200).
7. Báo link bài, nhắc bấm Ctrl+F5 nếu còn thấy bản cũ.
