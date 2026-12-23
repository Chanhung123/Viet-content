# Quy trình 5 bước: Claude, Antigravity, Gemini

Người dùng có Claude Pro và Gemini Pro (Google AI Pro). Claude làm phần chữ và kỹ thuật. **Ảnh AI do Antigravity làm** (phần mềm của Google, cài trên máy, mở cùng thư mục `Desktop\Viet content`). Antigravity đọc phiếu hình, quy chuẩn `QUY-CHUAN-ANH.md` (quy tắc tự nạp ở `.agent/rules/lam-hinh.md`), ảnh nền trong `kho-anh-nen/`, rồi lưu ảnh vào `anh-moi/`. Người dùng chỉ gõ `/lam-hinh <tên bài>` trong Antigravity, không phải chép câu lệnh hay ảnh qua lại. Antigravity hết lượt hoặc lỗi thì dự phòng: người dùng dán câu lệnh vào Gemini hoặc ChatGPT như cũ.

| Bước | Ai làm | Việc |
|---|---|---|
| 1. Nghiên cứu | Gemini (người dùng), Claude | Gemini xem top 10, soát số liệu bằng Google. Claude vẫn tự tìm hiểu theo `viet-bai.md` mục 1. |
| 2. Viết bài | Claude | Viết file `.md`, kèm **phiếu đặt hình** (dưới đây). |
| 3. Tạo hình | Antigravity (người dùng gõ `/lam-hinh <tên bài>`) | Làm các hình "Ai làm: Antigravity" theo phiếu: tạo, tự kiểm, cắt khung, nén thành `.jpg`, lưu vào `anh-moi/` (gốc ở `anh-moi/goc/`), ghi kết quả vào phiếu. Không ghép chữ. Cũng dùng để sửa ảnh tự chụp. |
| 4. Ghép chữ, rà, chèn | Claude (ChatGPT góp ý nếu người dùng muốn) | Kiểm tra hình, ghép chữ tiếng Việt nếu phiếu có "Chữ ghép thêm", gắn alt, chèn vào bài. Ảnh Antigravity đã cắt, nén sẵn; Claude tự cắt, nén ảnh từ nguồn khác. |
| 5. Đăng | Claude | Đăng web (không qua Google Docs), sau đó nhắc người dùng yêu cầu lập chỉ mục trong Google Search Console. |

## Bước 1: câu lệnh mẫu đưa người dùng dán vào Gemini
- Trước khi viết: "Tìm 10 bài đứng đầu Google cho từ khóa '<từ khóa>' ở Việt Nam. Liệt kê các ý họ đều có, ý họ còn thiếu, và số liệu họ dùng kèm nguồn."
- Sau khi viết: "Kiểm tra các số liệu và thông tin kỹ thuật trong bài này. Chỉ ra chỗ sai hoặc đã cũ, kèm nguồn."
Người dùng gửi kết quả cho Claude. Claude đối chiếu với nguồn rồi mới sửa, không chép nguyên.

## Bước 2: phiếu đặt hình
**Ít ảnh AI:** chỉ đặt ảnh AI khi thật cần, tức ảnh có chú thích so sánh hoặc chỉ ra điều ảnh chụp thật không làm được. Còn lại ưu tiên ảnh thật trong `Desktop\Viet content\Hinh-anh-san-cau-long-tan-phuc\` (sân, shop, lớp học); không có ảnh hợp thì không đặt hình. Không dùng chung một góc sân làm nền cho nhiều ảnh, nhất là ảnh bìa.

Đánh dấu chỗ đặt hình trong bài. Lưu phiếu thành `Desktop\Viet content\bai-viet\<duong-dan>\<duong-dan>-phieu-hinh.md` và tóm tắt cho người dùng. Phiếu không cần chép lại quy chuẩn chung (bối cảnh sân, không chữ, câu lệnh soát): Antigravity đã đọc trong `QUY-CHUAN-ANH.md`. Cuối tóm tắt nhắc người dùng: mở Antigravity, gõ `/lam-hinh <tên bài>`. Mỗi hình một mục:

```
### HÌNH 3: <nội dung>, đặt ở mục <số>
- Ai làm: Claude vẽ | Antigravity | Ảnh tự chụp
- Khung: ảnh bìa 1200 x 628 | ngang 16:9 hoặc 4:3 | dọc 3:4 hoặc 4:5
- Câu lệnh: <tiếng Việt, rõ chủ thể, góc chụp, ánh sáng, bối cảnh sân cầu lông Việt Nam,
  "không có chữ, số, logo, hình mờ">
- Ảnh nền: kho-anh-nen/<file>.jpg (chọn theo kho-anh-nen/DANH-SACH.md, chọn ảnh hợp cảnh nhất để ảnh trông như chụp thật tại sân, có người hay sân trống đều được; ghi "không" nếu là ảnh sản phẩm trên bàn)
- Tên file: <tu-khoa-mo-ta>.jpg
- Alt: <câu mô tả có từ khóa tự nhiên>
- Chú thích: <câu dưới ảnh>
- Chữ ghép thêm: <nhãn tiếng Việt Claude sẽ ghép, nếu có>
```

**Chia việc để tiết kiệm lượt miễn phí:**
- Hình có số liệu, bảng, sơ đồ, các bước có nhãn: **Claude tự vẽ** (cách vẽ ở `viet-bai.md` mục 5). Không giao cho AI vẽ hình vì dễ bịa số, sai chữ.
- Ảnh bìa, cảnh sân, shop, lớp học: ảnh thật của sân. Động tác, so sánh, cận cảnh đồ vật mà ảnh thật không chỉ ra được: Antigravity, tối đa 3 đến 4 ảnh AI mỗi bài. Cảnh có sân thì luôn ghi "Ảnh nền" để ảnh giống sân Tấn Phúc thật.
- Sửa ảnh có sẵn (đổi nền, chỉnh sáng, giữ nguyên vợt): Antigravity, ảnh cần sửa bỏ vào `anh-moi/` và ghi tên trong phiếu.
- Sản phẩm thật của sân, hình tay cầm vợt cần chính xác: đề nghị người dùng chụp bằng điện thoại (AI hay vẽ sai ngón tay).
- Cả bài khoảng 4 đến 8 hình tính chung mọi loại (ảnh thật, hình Claude vẽ, ảnh AI). Thiếu ảnh hợp thì ít hơn cũng được. Câu lệnh viết thật cụ thể để khỏi vẽ lại tốn lượt.

## Bước 4: xử lý hình người dùng gửi
- Người dùng nói "đã có hình bài <tên>": đọc các dòng "Antigravity (...)" trong phiếu, xem ảnh trong `anh-moi/` (ảnh người dùng tự bỏ vào thư mục bài hoặc gửi trong chat cũng xử lý như vậy). Ảnh lỗi thì ghi rõ chỗ sửa vào phiếu dưới hình đó ("- Claude: làm lại, <lỗi>"), nhắn người dùng gõ lại `/lam-hinh`. Ảnh đạt thì xử lý như dưới, chuyển ảnh gốc từ `anh-moi/` sang thư mục hình của bài `bai-viet/<duong-dan>/hinh/goc-<tên>.png`, ảnh thành phẩm sang `bai-viet/<duong-dan>/` và ghi "ĐÃ XONG" vào tiêu đề hình trong phiếu. Kiểm tra chi tiết: vợt cầu lông không phải vợt tennis, quả cầu lông đúng hình, tay đủ ngón, không có chữ lạ.
- Ảnh Antigravity đã cắt, nén sẵn: Claude chỉ soát lại (cỡ, dung lượng, góc dưới phải còn dấu ngôi sao 4 cánh mờ không). Ảnh Gemini, ChatGPT, ảnh tự chụp: Claude tự cắt (bỏ dấu mờ ở đáy), nén bằng `cong-cu-anh/chinh-anh.ps1`; ảnh .webp thì cho Chrome chạy ẩn chụp lại thành PNG trước.
- Hình có "Chữ ghép thêm": Claude ghép từ bản gốc trong `anh-moi/goc/` theo `viet-bai.md` mục 5, rồi nén lại. Đổi tên theo phiếu.
- Chuẩn thành phẩm: `.jpg`, rộng khoảng 1200 px (ảnh dọc 800 px), dưới khoảng 150 KB. Ghi công "Ảnh minh họa: Tấn Phúc Badminton".
- Chèn dòng `!anh` với alt và chú thích theo phiếu, đặt ngay cạnh đoạn liên quan.
- Người dùng muốn ChatGPT góp ý bài thì làm theo `viet-bai.md` mục 4b: chỉ sửa ý đúng, báo lại ý nào không theo và vì sao.
