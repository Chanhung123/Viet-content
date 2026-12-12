# Quy trình 5 bước: Claude, ChatGPT, Gemini (người dùng chọn 10/12/2026)

Người dùng có Claude Pro, ChatGPT và Gemini dùng bản miễn phí (tạo hình bị giới hạn vài lượt mỗi ngày). Claude làm phần chữ và kỹ thuật. Người dùng tự chép câu lệnh sang ChatGPT, Gemini rồi gửi hình về.

| Bước | Ai làm | Việc |
|---|---|---|
| 1. Nghiên cứu | Gemini (người dùng), Claude | Gemini xem top 10, soát số liệu bằng Google. Claude vẫn tự tìm hiểu theo `viet-bai.md` mục 1. |
| 2. Viết bài | Claude | Viết file `.md`, kèm **phiếu đặt hình** (dưới đây). |
| 3. Tạo hình | Người dùng | Dùng ChatGPT, Gemini theo phiếu. Gemini cũng dùng để sửa ảnh tự chụp. |
| 4. Xử lý, rà | Claude (ChatGPT góp ý nếu người dùng muốn) | Kiểm tra hình, ghép chữ tiếng Việt, đổi tên, nén, gắn alt, chèn vào bài. |
| 5. Đăng | Claude | Google Docs, web, sau đó nhắc người dùng yêu cầu lập chỉ mục trong Google Search Console. |

## Bước 1: câu lệnh mẫu đưa người dùng dán vào Gemini
- Trước khi viết: "Tìm 10 bài đứng đầu Google cho từ khóa '<từ khóa>' ở Việt Nam. Liệt kê các ý họ đều có, ý họ còn thiếu, và số liệu họ dùng kèm nguồn."
- Sau khi viết: "Kiểm tra các số liệu và thông tin kỹ thuật trong bài này. Chỉ ra chỗ sai hoặc đã cũ, kèm nguồn."
Người dùng gửi kết quả cho Claude. Claude đối chiếu với nguồn rồi mới sửa, không chép nguyên.

## Bước 2: phiếu đặt hình
Đánh dấu chỗ đặt hình trong bài. Lưu phiếu thành `Desktop\Viet content\<duong-dan>-phieu-hinh.md` và tóm tắt cho người dùng. Mỗi hình một mục:

```
### HÌNH 3: <nội dung>, đặt ở mục <số>
- Ai làm: Claude vẽ | ChatGPT | Gemini | Ảnh tự chụp
- Khung: ngang 16:9 (ảnh bìa 1200 x 628) | vuông 1:1 | dọc 4:5
- Câu lệnh: <tiếng Việt, rõ chủ thể, góc chụp, ánh sáng, bối cảnh sân cầu lông Việt Nam,
  "không có chữ, số, logo, hình mờ">
- Tên file: <tu-khoa-mo-ta>.webp
- Alt: <câu mô tả có từ khóa tự nhiên>
- Chú thích: <câu dưới ảnh>
- Chữ ghép thêm: <nhãn tiếng Việt Claude sẽ ghép, nếu có>
```

**Chia việc để tiết kiệm lượt miễn phí:**
- Hình có số liệu, bảng, sơ đồ, các bước có nhãn: **Claude tự vẽ** (cách vẽ ở `viet-bai.md` mục 5). Không giao cho AI vẽ hình vì dễ bịa số, sai chữ.
- Hình minh họa cảnh thật, động tác, ảnh bìa: chia đều cho ChatGPT và Gemini. Bên này hết lượt thì dùng bên kia.
- Sửa ảnh có sẵn (đổi nền, chỉnh sáng, giữ nguyên vợt): Gemini.
- Sản phẩm thật của sân: đề nghị người dùng chụp bằng điện thoại, rồi nhờ Gemini chỉnh.
- Mỗi bài khoảng 4 đến 8 hình, rải đều, khoảng 300 chữ một hình. Câu lệnh viết thật cụ thể để khỏi vẽ lại tốn lượt.

## Bước 4: xử lý hình người dùng gửi
- Người dùng bỏ hình vào thư mục bài (hoặc gửi trong chat). Kiểm tra chi tiết: vợt cầu lông không phải vợt tennis, quả cầu lông đúng hình, tay đủ ngón, không có chữ lạ.
- Ảnh Gemini có dấu ngôi sao 4 cánh mờ ở góc dưới phải: cắt bỏ phần đáy ảnh (người dùng gửi lần đầu 11/12/2026). Ảnh .webp thì cho Chrome chạy ẩn chụp lại thành PNG rồi chỉnh bằng `hinh-kich-thuoc-san/chinh-anh.ps1` (sáng, tương phản, màu, cắt khung, nén JPEG).
- Ghép chữ tiếng Việt theo `viet-bai.md` mục 5. Đổi tên theo phiếu.
- Nén: rộng khoảng 1200 px (ảnh dọc 800 px), dưới khoảng 150 KB. Ghi công "Ảnh minh họa: Tấn Phúc Badminton".
- Chèn dòng `!anh` với alt và chú thích theo phiếu, đặt ngay cạnh đoạn liên quan.
- Người dùng muốn ChatGPT góp ý bài thì làm theo `viet-bai.md` mục 4b: chỉ sửa ý đúng, báo lại ý nào không theo và vì sao.
