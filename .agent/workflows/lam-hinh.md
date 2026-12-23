---
description: Làm hình ảnh (tạo, cắt, nén) cho một bài theo phiếu hình (gõ /lam-hinh rồi ghi tên bài)
---

1. Đọc `QUY-CHUAN-ANH.md` và `kho-anh-nen/DANH-SACH.md`.
2. Tìm file `bai-viet/*/*-phieu-hinh.md` (mỗi bài một thư mục trong `bai-viet/`) khớp với tên bài người dùng nói. Không chắc là file nào thì liệt kê các phiếu hình đang có và hỏi lại.
3. Làm liền mạch 1 lèo theo mục 2 và mục 7 của `QUY-CHUAN-ANH.md`:
   - Chỉ làm hình giao cho Antigravity (hoặc Gemini/ChatGPT) mà chưa ghi "ĐÃ XONG", tối đa 3–4 ảnh AI/bài, mỗi ảnh 1 bản duy nhất, sửa tối đa 1 lần nếu lỗi nặng.
   - Lưu bản gốc chưa ghép chữ vào `anh-moi/goc/`.
   - Tự kiểm tra, cắt khung, nén chuẩn web (rộng ~1200 px / ảnh dọc ~800 px, dưới ~150 KB, đuôi .jpg) và lưu ảnh thành phẩm vào `anh-moi/` đúng tên file trong phiếu. Không ghép chữ (Claude ghép).
   - Ghi trạng thái `ĐÃ XONG THÀNH PHẨM` vào phiếu hình.
4. Nếu hết lượt giữa chừng: dừng đúng chỗ đang dở, ghi rõ hình còn thiếu vào phiếu, và xuất sẵn câu lệnh ngắn gọn để người dùng dán sang Gemini/ChatGPT nếu cần gấp.
5. Hiện toàn bộ ảnh thành phẩm cho người dùng xem duyệt 1 lần (tấm nào chưa ưng thì sửa riêng tấm đó), rồi nhắc người dùng quay lại Claude và nói: "đã có hình bài <tên bài>".
