---
name: viet-content
description: Quy trình viết bài SEO tiếng Việt theo "tiêu chí cũ" (khung bài chuẩn có phần THÔNG TIN DÀN Ý), đưa bài lên Google Docs, đăng lên website tanphucbadminton.com (kho GitHub Badminton) và làm hình, video minh họa. Dùng skill này khi người dùng nhờ viết bài với một từ khóa ("viết bài với từ khóa...", "với những tiêu chí cũ"), làm bài chuẩn SEO, đưa bài lên Google Docs, đăng bài lên web Tấn Phúc, sửa bài đã đăng, làm ảnh hoặc video minh họa cho bài, kể cả khi người dùng chỉ nói "viết bài", "đăng bài", "đưa lên web".
---

# Viet content: viết bài SEO và đăng lên web Tấn Phúc

Người dùng không rành kỹ thuật. Claude tự làm hết phần kỹ thuật, giải thích ngắn gọn bằng tiếng Việt.

## Chỉ đọc file cho đúng việc đang làm

Các file nằm trong thư mục `tham-khao/` cạnh file này. Đừng đọc hết, chỉ đọc file của bước đang làm:

| Việc | Đọc file |
|---|---|
| Viết bài mới, viết lại bài | `viet-bai.md`, `khung-bai.md` và `quy-trinh-5-buoc.md` (phiếu đặt hình) |
| Người dùng nói "đã có hình", gửi hình từ Antigravity, ChatGPT, Gemini, hoặc kết quả soát của Gemini | `quy-trinh-5-buoc.md` |
| Đăng hoặc sửa bài trên web | `dang-web.md` |
| Đưa bài lên Google Docs | `google-docs.md` |
| Làm video minh họa | `video.md` |
| Sửa vài câu chữ trong bài đã có | Không cần đọc thêm, sửa file `.md` của bài rồi chạy lại công cụ |

Không đọc các bài HTML cũ để làm mẫu: `khung-bai.md` đã đủ.

## Cách làm chung (tiết kiệm token)

- Mỗi bài có một file nguồn duy nhất `Desktop\Viet content\<duong-dan>.md`, viết theo `khung-bai.md`. Không tự gõ HTML dài.
- Công cụ `cong-cu/lam-bai.js` đổi file nguồn thành bản Google Docs (`<duong-dan>.html`) và bản web (JSON trong kho Badminton), tự gắn style bảng, ảnh, video, nguồn, mục lục, FAQ:
  `node "<thư mục skill>/cong-cu/lam-bai.js" "<file .md>"` (thêm `--chi-docs` nếu chưa đăng web).
- Mỗi bài web phải có **chủ đề** (dòng `chu_de:` ở khối thông tin đầu bài, nhiều mã cách nhau dấu phẩy, mã đầu là chủ đề chính): `luat-choi` (Luật & Cách chơi), `ky-thuat` (Kỹ thuật & Tập luyện), `dung-cu` (Vợt & Phụ kiện), `suc-khoe` (Sức khỏe & Chấn thương), `nguoi-moi` (Dành cho người mới, gắn thêm khi bài hợp người mới), `hoat-dong` (Hoạt động sân). Không ghi thì `lam-bai.js` giữ chủ đề đã chọn trên Pages CMS. Danh sách chủ đề nằm ở đầu `tools/dung-web.js` và trong `.pages.yml` của kho Badminton.
- Sửa bài: sửa đúng đoạn trong file `.md` bằng Edit rồi chạy lại công cụ. Không viết lại cả bài, không đọc lại cả file JSON.
- Mọi bài đang trên web đều đã có file `.md` (2 bài cũ chuyển ngày 10/12/2026). Bài nào chưa có `.md` thì sửa thẳng JSON bằng Node theo `dang-web.md`.
- Xem thử trang thì ưu tiên `read_page` hoặc `get_page_text`. Chỉ chụp màn hình khi cần xem hình hoặc bố cục.

## Ghi nhớ

- `Desktop\Viet content\GHI-NHO-DU-AN.md` ghi danh sách bài, link và việc còn dở. Quyết định mới của người dùng thì ghi vào file `tham-khao/` đúng chủ đề (sửa cả hai bản skill, xem dưới), chỉ ghi một dòng ngắn vào GHI-NHO.
- Skill có 2 bản giống nhau: `~/.claude/skills/viet-content/` và `Desktop\Viet content\skill-viet-content\` (để đồng bộ sang máy khác). Sửa một bản thì chép sang bản kia.
