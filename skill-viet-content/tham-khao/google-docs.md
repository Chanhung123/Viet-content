# Đưa bài lên Google Docs

Từ 22/12/2026 không còn là bước thường của quy trình. Chỉ làm khi người dùng nhờ rõ (vd cần gửi bài cho người khác duyệt).

- Chạy `lam-bai.js` để có `Desktop\Viet content\bai-viet\<duong-dan>\<duong-dan>.html` (bản có THÔNG TIN DÀN Ý và H1, video hiện bằng ảnh đại diện kèm tên file).
- Tải file HTML đó lên Google Drive với chuyển đổi sang Google Docs (Drive `create_file`, kiểu đích `application/vnd.google-apps.document`). Bảng và định dạng giữ nguyên.
- Ảnh trong Docs (cách nhanh): đăng web nháp trước (link ảnh nháp vẫn công khai), chép file HTML ra thư mục tạm, đổi `src="<ten-anh>.png"` thành `https://tanphucbadminton.com/img/tin-tuc/<ten-anh>.png` rồi mới tải lên. Drive tự nhúng ảnh, không cần chia sẻ gì.
- Nếu chưa đăng web: ảnh trong Docs cần đường dẫn công khai: tải ảnh lên Drive, rồi **hỏi người dùng trước** khi bật chia sẻ "ai có link cũng xem được", sau đó chèn bằng Docs `insertInlineImage`.
- Ghi link Docs vào `GHI-NHO-DU-AN.md`.
