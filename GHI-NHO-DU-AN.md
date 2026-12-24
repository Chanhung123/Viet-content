# Ghi nhớ dự án: Viet content

Blog của sân cầu lông Tấn Phúc (tanphucbadminton.com). Quy trình và quy ước nằm trong skill `viet-content` (thư mục `skill-viet-content/`). File này chỉ ghi: bài nào ở đâu, việc còn mở, cách cài. Chi tiết cũ từng bài: `tai-lieu/lich-su-du-an.md`. Lý do các quy tắc: `skill-viet-content/tham-khao/lich-su-quyet-dinh.md`.

## Cài skill (mỗi máy làm 1 lần)
Skill chỉ có một bản là `skill-viet-content/`. Máy nào chưa có lối tắt thì chạy trong PowerShell (máy nhà DESKTOP-QG58J78 đã làm 22/12/2026; bản cũ cất ở `~/.claude/backups/`):
`Move-Item "$env:USERPROFILE\.claude\skills\viet-content" "$env:USERPROFILE\.claude\backups\viet-content-ban-cu" -ErrorAction SilentlyContinue; New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\viet-content" -Target "$env:USERPROFILE\Desktop\Viet content\skill-viet-content"`

## Bài viết
Mỗi bài là thư mục `bai-viet/<duong-dan>/`, trạng thái từng bài ở `bai-viet/DANH-SACH-BAI.md`. Link web: `tanphucbadminton.com/tin-tuc/<duong-dan>/`.

| Bài | Mã | Web | Còn mở |
|---|---|---|---|
| `cach-tinh-diem-trong-cau-long` | | Công khai | |
| `cang-vot-cau-long-bao-nhieu-kg` | A6 | Công khai (tiêu đề rút còn 59 ký tự 22/12) | Mục 6 chờ câu chuyện thật về căng vợt sai; ảnh bìa chưa ghi "Ảnh: Tấn Phúc Badminton"; để sau (22/12): thêm giá cước của shop vào câu hỏi "Căng vợt bao nhiêu tiền?", hỏi người dùng trước khi sửa web |
| `chon-quan-can-cau-long` | A8 | Công khai | Hình 5 (tự chụp thử cán vừa tay) |
| `kich-thuoc-san-cau-long` | | Công khai | |
| `chon-qua-cau-long` | A9 | Công khai | Hình 6 cất ống cầu (Antigravity làm lại) |
| `chia-trinh-do-cau-long` | | Công khai | |
| `lua-chon-giay-cau-long` | A10 | Công khai | Hình 5b, 6a, 6b (Antigravity); xác nhận hãng "kumhoo" có phải Kumpoo |
| `thong-so-vot-cau-long` | A3 | Chưa đăng | Chưa có hình (phiếu đã có). Đủ chữ, có hình thì đăng |
| `vot-cau-long-cho-nguoi-moi` | A4 | Công khai (22/12) | Đã có 4 ảnh thật, đủ hình (22/12). Chỉ ghi tầm giá (người dùng yêu cầu 22/12), không ghi giá chính xác; chờ gắn link A3, A2 (mục 4), A5 (mục 1) khi các bài đó công khai |
| `luat-thi-dau-cau-long` | | Chưa đăng | Chỉ có `.html` cũ. Viết lại theo khung mới khi lên bản đồ cụm Luật & Cách chơi, hoặc bỏ nếu trùng bài tính điểm |

## Việc còn mở
- **Bài vợt cho người mới, bản mới (24/12/2026):** `bai-viet/vot-cau-long-cho-nguoi-moi/ban-moi-2026-12-24/`. Chưa đăng, chờ thầy Hiệp đọc duyệt và tên mẫu vợt shop hay gợi ý. Khi đăng: giữ đường dẫn cũ, bỏ chỗ tô vàng, chỉ ghi tên thầy khi thầy đã đọc. Web vẫn đang chạy bản trước 22/12. Bản xem thử: nhánh `xem-thu-bai-vot` của kho Badminton, https://xem-thu-bai-vot.tanphuc-web.pages.dev/tin-tuc/vot-cau-long-cho-nguoi-moi/ .
- **Chất lượng bài (24/12/2026):** người dùng thấy các bài gần đây viết hơi tệ. Trước khi viết, đọc `tai-lieu/kien-thuc-viet-bai-tu-sach-seo.md` (tóm tắt sách "Giáo trình SEO từ Google đến AI", có bảng chấm bài). Phần D là tiêu chuẩn và quy trình 6 bước người dùng tự chọn, ưu tiên áp dụng: lập dàn ý xong phải dừng chờ duyệt. Skill chưa sửa theo sách, chờ người dùng đồng ý.
- **Bài tiếp theo:** làm hình A3 (`/lam-hinh thong-so-vot-cau-long` trong Antigravity) rồi đăng; sau đó viết A2 "Chọn vợt". Thứ tự cụm Vợt & Phụ kiện ở `ho-so-chu-de/dung-cu.md` (A4, A5 giữ, người dùng chốt 18/12/2026).
- **Nguồn shop cần thay (quy tắc mới 22/12/2026):** 12 chỗ dẫn META, Chiaki làm căn cứ chuyên môn ở 5 bài: quấn cán (4), kích thước sân (2, thay bằng Luật BWF), giày (2), thông số vợt (4, sửa trước khi đăng). Thay dần khi sửa từng bài.
- **Google Docs:** bỏ bước này từ 22/12/2026. Link các bản Docs cũ (không cập nhật nữa) ở `tai-lieu/lich-su-du-an.md`.
- **Chờ người dùng gửi:** giá và mẫu vợt shop đang bán (A4), link nhóm Zalo và Facebook vãng lai, câu chuyện căng vợt sai. Chi tiết: `ho-so-chu-de/PHIEU-THONG-TIN-SAN.md`, `ho-so-chu-de/so-lieu-chuan.md` mục "Còn chờ".
- **Ảnh thật trước:** trước khi viết phiếu hình, xem hết `Hinh-anh-san-cau-long-tan-phuc/` (người dùng nhắc 22/12/2026). Có ảnh bảng giá cước trong `Shop-san-cau-long/891625343_...jpeg`, người dùng xác nhận còn đúng 22/12/2026, đã chép vào `ho-so-chu-de/so-lieu-chuan.md` (dùng cho A6, A7).
- **Mẫu vợt đọc được tên trong ảnh shop (22/12/2026):** Yonex Nanoflare 800 Play, Nanoflare 1000 Play, Arcsaber 11 Play (ảnh 481256474); Kumpoo Power Control K520 Pro, Li-Ning Axforce (729294459); Li-Ning 3D Calibar 300 Combat (895706944). Không có ảnh mẫu nào trong 7 mẫu của bài A4; đang chờ người dùng chọn: chụp thêm hay đổi sang mẫu shop đang bán.
- **Kỹ thuật web (kho Badminton):** tên tác giả hoặc HLV đứng bài, đánh dấu FAQ cho Google, ngày cập nhật, chuyển hướng 301 khi gộp bài. Ngày 22/12/2026 một phiên khác làm việc trên nhánh `ra-soat-2026-12-22` của kho Badminton (trang 404, sửa 3 bài), chưa gộp vào nhánh chính.
- **Search Console:** nhắc người dùng yêu cầu lập chỉ mục cho bài mới đăng.
- Antigravity mới cài ở máy nhà, máy công ty chưa có.

## Thông tin về sân (tóm tắt, đầy đủ ở `ho-so-chu-de/so-lieu-chuan.md`)
- 15 sân, 3 khu (1 đến 6, 7 đến 9, 10 đến 15), hai lối vào Huỳnh Thiện Lộc và Lũy Bán Bích, mỗi lối có bãi giữ xe; có shop, quầy nước, nhà gỗ bán nước. Trần cao 8 m đến 10,5 m tùy khu. Thảm ALITE. Không máy lạnh.
- Ảnh thật của sân: `Hinh-anh-san-cau-long-tan-phuc/` (đã thu về tối đa 1600 px ngày 22/12/2026). Clip TikTok trong đó không đồng bộ GitHub nữa: chỉ có ở máy nhà, lấy lại bản cũ bằng `git checkout 13b6cf1 -- "Hinh-anh-san-cau-long-tan-phuc/Clip tiktok"`. Ảnh nền cho Antigravity: `kho-anh-nen/` (22 ảnh).

## Chỗ để đồ
- Ảnh AI: Antigravity (`/lam-hinh <bài>`) tạo, cắt, nén vào `anh-moi/`; Claude ghép chữ và chèn bài. Quy chuẩn: `QUY-CHUAN-ANH.md`, `.agent/`.
- Công cụ ảnh chung: `cong-cu-anh/` (`chinh-anh.ps1`, `chup.ps1`, `chung.css`). Công cụ video: `skill-viet-content/cong-cu-video/`.
- Hồ sơ cụm chủ đề: `ho-so-chu-de/`. Tài liệu, đánh giá, báo cáo rà soát: `tai-lieu/` (rà soát 22/12/2026: `tai-lieu/ra-soat-du-an-22-12-2026.html`).
- Đồng bộ 2 máy qua kho GitHub riêng tư `Chanhung123/Viet-content`.
