---
name: viet-content
description: Quy trình SEO tiếng Việt cho web cầu lông tanphucbadminton.com (kho GitHub Badminton) - lên bản đồ chủ đề (topical map) cho từng cụm, so bài cũ, làm brief, viết bài theo "tiêu chí cũ" (khung bài có phần THÔNG TIN DÀN Ý), gắn link nội bộ, đăng web, làm hình, video minh họa. Dùng skill này khi người dùng nhờ "lên bản đồ chủ đề", "so với bài cũ", "bài tiếp theo nên viết gì", viết bài với một từ khóa hoặc mã bài ("viết bài A3", "với những tiêu chí cũ"), làm brief, làm bài chuẩn SEO, kiểm tra bài sau đăng, đăng bài lên web Tấn Phúc, sửa bài đã đăng, làm ảnh hoặc video minh họa cho bài, kể cả khi người dùng chỉ nói "viết bài", "đăng bài", "đưa lên web".
---

# Viet content: viết bài SEO và đăng lên web Tấn Phúc

Người dùng không rành kỹ thuật. Claude tự làm hết phần kỹ thuật, giải thích ngắn gọn bằng tiếng Việt.

## Chỉ đọc file cho đúng việc đang làm

Các file nằm trong thư mục `tham-khao/` cạnh file này. Đừng đọc hết, chỉ đọc file của bước đang làm:

| Việc | Đọc file |
|---|---|
| "Lên bản đồ chủ đề …", "chốt, so với bài cũ", "bài tiếp theo nên viết gì?" | `ban-do-chu-de.md` |
| Viết bài mới, viết lại bài, "viết bài A3" | `brief.md`, `viet-bai.md`, `khung-bai.md` và `quy-trinh-5-buoc.md` (phiếu đặt hình) |
| "Kiểm tra bài … sau đăng" (người dùng dán số liệu Search Console) | `ban-do-chu-de.md` mục Lượt 2 bước 5, rồi đề xuất bổ sung bài |
| Người dùng nói "đã có hình", gửi hình từ Antigravity, ChatGPT, Gemini, hoặc kết quả soát của Gemini | `quy-trinh-5-buoc.md` |
| Đăng hoặc sửa bài trên web | `dang-web.md` |
| Người dùng nhờ rõ "đưa bài lên Google Docs" (không còn là bước thường) | `google-docs.md` |
| Làm video minh họa | `video.md` |
| Sửa vài câu chữ trong bài đã có | Không cần đọc thêm, sửa file `.md` của bài rồi chạy lại công cụ |

Không đọc các bài HTML cũ để làm mẫu: `khung-bai.md` đã đủ.

## Quy trình

1. **Bản đồ cụm** (1 lần mỗi cụm, `ban-do-chu-de.md`): Lượt 1 vẽ danh sách bài nên có → người dùng chốt → Lượt 2 so với bài cũ. Lưu `Desktop\Viet content\ho-so-chu-de/`.
2. **Brief** (`brief.md`): ghi vào phần dàn ý của file `.md`, rồi **dừng hỏi người dùng một lần** (chọn tiêu đề, thông tin thật của sân, đổi hướng không). Người dùng nói "viết luôn" thì không dừng.
3. **Viết** (`viet-bai.md`, `khung-bai.md`) và phiếu hình (`quy-trinh-5-buoc.md`).
4. **Hình** do Antigravity và Claude làm (`quy-trinh-5-buoc.md`).
5. **Rà cuối và link nội bộ** (`viet-bai.md` mục 6 và 7), kể cả sửa bài cũ để link ngược.
6. **Đăng** (`dang-web.md`). Không đưa lên Google Docs: người dùng duyệt trên bản nháp web hoặc file `<duong-dan>.html` trong thư mục bài. Sau đó cập nhật hồ sơ cụm (cột "Bài hiện có") và `GHI-NHO-DU-AN.md`.

Người dùng giao từ khóa mà cụm chưa có hồ sơ: vẫn làm bài (brief từ từ khóa), cuối bài gợi ý lên bản đồ cho cụm đó.

## Cách làm chung (tiết kiệm token)

- Mỗi bài có một thư mục riêng `Desktop\Viet content\bai-viet\<duong-dan>\` chứa: file nguồn duy nhất `<duong-dan>.md` (viết theo `khung-bai.md`, không tự gõ HTML dài), bản Docs `<duong-dan>.html`, phiếu `<duong-dan>-phieu-hinh.md`, ảnh và video thành phẩm của bài, thư mục `hinh\` (trang HTML vẽ hình, ảnh gốc `goc-*`, `xu-ly.ps1`). Ảnh dùng chung nhiều bài: `kho-anh-nen\`. Công cụ ảnh dùng chung: `cong-cu-anh\` (`chinh-anh.ps1` chỉnh và nén, `chup.ps1` chụp trang HTML, `chung.css` kiểu chữ). Tài liệu không phải bài: `tai-lieu\`. Danh sách bài và trạng thái: `bai-viet\DANH-SACH-BAI.md` (cập nhật mỗi khi bài đổi trạng thái).
- Công cụ `cong-cu/lam-bai.js` đổi file nguồn thành bản xem duyệt (`<duong-dan>.html`, có cả dàn ý) và bản web (JSON trong kho Badminton), tự gắn style bảng, ảnh, video, nguồn, mục lục, FAQ:
  `node "<thư mục skill>/cong-cu/lam-bai.js" "<file .md>"` (thêm `--chi-docs` nếu chưa đăng web).
- Mỗi bài web phải có **chủ đề** (dòng `chu_de:` ở khối thông tin đầu bài, nhiều mã cách nhau dấu phẩy, mã đầu là chủ đề chính): `luat-choi` (Luật & Cách chơi), `ky-thuat` (Kỹ thuật & Tập luyện), `dung-cu` (Vợt & Phụ kiện), `suc-khoe` (Sức khỏe & Chấn thương), `nguoi-moi` (Dành cho người mới, gắn thêm khi bài hợp người mới), `hoat-dong` (Hoạt động sân). Không ghi thì `lam-bai.js` giữ chủ đề đã chọn trên Pages CMS. Danh sách chủ đề nằm ở đầu `tools/dung-web.js` và trong `.pages.yml` của kho Badminton.
- Sửa bài: sửa đúng đoạn trong file `.md` bằng Edit rồi chạy lại công cụ. Không viết lại cả bài, không đọc lại cả file JSON.
- Mọi bài đang trên web đều đã có file `.md`. Bài nào chưa có `.md` thì sửa thẳng JSON bằng Node theo `dang-web.md`.
- Xem thử trang thì ưu tiên `read_page` hoặc `get_page_text`. Chỉ chụp màn hình khi cần xem hình hoặc bố cục.

## Ghi nhớ

- `Desktop\Viet content\GHI-NHO-DU-AN.md` ghi danh sách bài, link và việc còn dở. Quyết định mới của người dùng: ghi quy tắc vào file `tham-khao/` đúng chủ đề, ghi lý do và ngày vào `tham-khao/lich-su-quyet-dinh.md` (không chép lịch sử vào quy tắc), chỉ ghi một dòng ngắn vào GHI-NHO.
- Skill chỉ có một bản: `~/.claude/skills/viet-content` là lối tắt (junction) trỏ vào `Desktop\Viet content\skill-viet-content\`, GitHub đồng bộ sang máy kia. Máy nào chưa có lối tắt: xem mục "Cài skill" trong `GHI-NHO-DU-AN.md`.
