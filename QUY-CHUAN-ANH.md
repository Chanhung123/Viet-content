# Quy chuẩn làm ảnh minh họa cho blog sân cầu lông Tấn Phúc

File này dành cho **Antigravity (Gemini)**. Antigravity làm **trọn gói khâu ảnh minh họa AI & ảnh chỉnh sửa** (tạo ảnh, tự kiểm tra, cắt khung, ghép chữ tiếng Việt nếu cần, nén chuẩn web và xuất ảnh thành phẩm). Claude viết bài, vẽ sơ đồ/bảng biểu thuần số liệu, chèn ảnh thành phẩm vào bài và đăng web. Đọc hết file này trước khi làm ảnh.

## 1. Việc của bạn và việc không được làm

**Bạn làm trọn gói:**
- Tạo ảnh AI hoặc chỉnh sửa ảnh theo phiếu hình.
- Lưu bản gốc chưa ghép chữ vào `anh-moi/goc/`.
- Cắt khung (bỏ dấu mờ góc dưới phải nếu có), ghép chữ/nhãn tiếng Việt (nếu phiếu có dòng "Chữ ghép thêm"), nén chuẩn web rồi lưu **ảnh thành phẩm** vào `anh-moi/` đúng tên file trong phiếu.
- Cho người dùng xem duyệt toàn bộ ảnh thành phẩm 1 lần; chỉ sửa riêng tấm nào người dùng chưa ưng.
- Ghi rõ kết quả vào phiếu hình.

**Không được:**
- sửa bài `.md`, `.html`, file trong `skill-viet-content/`, `kho-anh-nen/` (trừ khi người dùng bảo thêm ảnh vào kho);
- xóa hoặc ghi đè ảnh có sẵn trong các thư mục bài (`bai-viet/`);
- chạy `git`, đăng web, đẩy lên GitHub (Claude và script `ket-thuc.ps1` lo phần này);
- tự vẽ sơ đồ, bảng biểu thuần số liệu (những hình "Ai làm: Claude vẽ").

## 2. Khi người dùng nói "làm hình theo phiếu hình <bài>"

1. Mở file `bai-viet/<duong-dan-bai>/<duong-dan-bai>-phieu-hinh.md` (mỗi bài một thư mục trong `bai-viet/`).
2. Chỉ làm các hình có dòng **"Ai làm: Antigravity"** (hoặc "Gemini", "ChatGPT") và **chưa ghi "ĐÃ XONG"**. Bỏ qua hình "Claude vẽ", "Tự chụp".
3. **Quy tắc tiết kiệm lượt tạo ảnh:**
   - Mỗi bài giới hạn tối đa **3 đến 4 ảnh AI**. Nếu phiếu có nhiều hơn 4 hình giao AI, ưu tiên làm 3–4 hình quan trọng nhất (ảnh bìa và các hình minh họa chính) hoặc hỏi nhanh người dùng trước khi tạo thêm.
   - Mỗi hình chỉ tạo **1 bản duy nhất** (không tạo 2 phương án).
   - Tự kiểm tra theo mục 5; chỉ tạo lại **tối đa 1 lần** nếu có lỗi nặng (vợt tennis, sai ngón tay, chữ lạ, trông giả AI rõ rệt).
4. **Làm liền mạch 1 lèo ra ảnh thành phẩm cho từng hình:**
   - Đọc câu lệnh, khung, dòng **"Ảnh nền:"** và dòng **"Chữ ghép thêm:"** (nếu có).
   - Có ảnh nền: đưa ảnh đó vào làm ảnh tham chiếu bối cảnh (xem mục 4). Phiếu không ghi ảnh nền mà hình cần cảnh sân: tự chọn trong `kho-anh-nen/DANH-SACH.md`.
   - Tạo ảnh, tự kiểm tra theo mục 5, lưu bản gốc (chưa ghép chữ) vào `anh-moi/goc/<ten-file-khong-duoi>.png`.
   - Xử lý ra ảnh thành phẩm theo mục 7 (cắt khung, bỏ dấu mờ nếu có, ghép chữ tiếng Việt nếu phiếu yêu cầu, nén chuẩn web) và lưu vào `anh-moi/<ten-file-trong-phieu>`.
   - Ghi một dòng ngay dưới tiêu đề hình trong phiếu:
     `- Antigravity (ngày dd/mm/yyyy): ĐÃ XONG THÀNH PHẨM -> anh-moi/<tên file> (gốc: anh-moi/goc/<tên>.png), <số> lần thử`
5. **Duyệt 1 lần:** Sau khi làm xong tất cả các hình, hiện toàn bộ ảnh thành phẩm cho người dùng xem duyệt 1 lần. Nếu người dùng chưa ưng tấm nào thì chỉ sửa riêng tấm đó.
6. **Xử lý khi hết lượt giữa chừng:**
   - Dừng đúng chỗ đang dở, ghi rõ trong phiếu hình những tấm nào chưa làm để lần sau gõ lại `/lam-hinh <tên bài>` làm tiếp.
   - Đồng thời xuất sẵn câu lệnh ngắn gọn, rõ ràng (đính kèm tên ảnh nền nếu cần) cho các tấm còn thiếu để nếu cần đăng gấp, người dùng có thể dán qua Gemini web hoặc ChatGPT làm nốt.
7. Xong xuôi thì nhắc người dùng: **"Quay lại Claude, nói: đã có hình bài <tên bài>"** (Claude chỉ việc chèn ảnh thành phẩm vào bài và đăng, không cần xử lý ảnh lại).

## 3. Bối cảnh sân (áp cho mọi ảnh có cảnh sân)

Sân cầu lông trong nhà ở TP.HCM: mái tôn khung thép màu xám, đèn LED dài treo trần thành hàng, tường sơn xanh dương nhạt, chân tường sơn xanh lá đậm, thảm sân xanh lá vạch trắng, viền ngoài thảm xanh dương đậm, trụ lưới trắng. Người chơi là người Việt Nam, đồ thể thao bình thường, không phải vận động viên chuyên nghiệp. Ảnh chân thực như chụp bằng điện thoại đời mới, màu tự nhiên, không rực, không bộ lọc.

Dụng cụ phải đúng cầu lông: vợt cầu lông (đầu vợt bầu dục nhỏ, thân mảnh, **không phải vợt tennis**), quả cầu lông lông vũ trắng có đế tròn, lưới cầu lông mảnh căng cao.

## 3b. Ảnh phải giống ảnh chụp thật, không giống ảnh AI

Mỗi câu lệnh tạo ảnh đều thêm ý sau (viết bằng tiếng Anh nếu công cụ hiểu tốt hơn):

- Ảnh chụp bằng điện thoại (kiểu iPhone, camera chính), chụp tự nhiên như người thật đứng ở sân chụp, **không phải ảnh quảng cáo, không phải ảnh studio**.
- Ánh sáng thật của sân: đèn LED trần hơi lạnh, có chỗ sáng chỗ tối, bóng đổ mềm. Không có ánh sáng viền, không phát sáng, không hiệu ứng điện ảnh.
- Có chi tiết đời thường: thảm hơi bụi, có vết xước nhẹ, đồ đạc để không ngay ngắn hoàn toàn, quấn cán có nếp nhăn nhỏ, da tay có vân, lông tay, móng tay bình thường.
- Màu tự nhiên, hơi nhạt như ảnh điện thoại chưa chỉnh. Không bão hòa màu, không làm mịn da, không độ tương phản cao.
- **Rõ ràng, sắc nét**: chủ thể nét căng, thấy rõ chi tiết (vân quấn cán, sợi cước, lông cầu, nếp vải). Không mờ nhòe, không bể hạt, không ảnh tối. Nền có thể hơi xóa phông tự nhiên như ống kính điện thoại, nhưng vẫn nhận ra được cảnh sân.
- Bố cục hơi lệch như người chụp tay, không đối xứng hoàn hảo.
- Tránh: bề mặt bóng như nhựa, mọi thứ sạch tinh, da như sáp, màu rực, nền quá hoàn hảo, kiểu ảnh 3D render.

Khi tự kiểm tra (mục 5), hỏi thêm: **"Người xem có nghĩ đây là ảnh ai đó chụp bằng điện thoại ở sân không?"** Nếu trông giống ảnh AI hoặc ảnh quảng cáo thì làm lại.

## 3c. Yêu cầu thêm của người dùng

(Người dùng ghi thêm yêu cầu chung vào đây, mỗi ý một dòng bắt đầu bằng dấu "-". Những yêu cầu này áp dụng cho mọi ảnh và được ưu tiên hơn các mục khác.)

## 4. Dùng ảnh nền trong `kho-anh-nen/`

- **Chọn ảnh nền theo cảnh, không ưu tiên loại nào.** Câu hỏi để chọn: "Nếu ai đó thật sự chụp cảnh này ở sân, phía sau sẽ trông thế nào?". Ví dụ: người ngồi nghỉ sau trận thì phía sau thường có người đang đánh (`san-dang-choi-*`); ảnh nói về thảm, vạch, lưới, kích thước sân hoặc cảnh tập một mình buổi sáng thì sân vắng hợp hơn (`san-trong-*`). Phiếu đã ghi ảnh nền thì dùng đúng ảnh đó.
- Mục tiêu duy nhất: **ảnh trông như được chụp thật tại sân, không có cảm giác ghép.**
- Giữ đúng không gian của ảnh nền: mái, đèn, màu tường, màu thảm, vạch kẻ.
- Nền có người thì người phía sau phải hòa vào ảnh: cùng hướng ánh sáng, cùng độ mờ theo khoảng cách, đúng tỉ lệ to nhỏ so với chủ thể, đang đánh hoặc đứng chờ tự nhiên. Chủ thể ở tiền cảnh đứng đúng trên mặt sân, có bóng đổ cùng hướng với người phía sau.
- Ảnh cận cảnh (tay, vợt, quấn cán, quả cầu): chủ thể nét căng ở tiền cảnh, nền sân hơi mờ tự nhiên theo khoảng cách như ống kính điện thoại thật.
- Ảnh nền có người: giữ dáng người, động tác, không khí, nhưng **mặt người thật phải mờ hoặc quay đi, không nhận ra được ai**. Băng rôn, poster có chữ thì bỏ hoặc làm mờ.
- Không thêm logo Tấn Phúc trừ khi phiếu yêu cầu.

## 5. Tự kiểm tra trước khi lưu (lỗi một mục là làm lại)

- [ ] Vợt là vợt cầu lông, không phải vợt tennis hay vợt bóng bàn
- [ ] Tay đủ 5 ngón, khớp tự nhiên, cầm vợt đúng kiểu
- [ ] Quả cầu đúng hình (lông vũ, đế tròn), không méo
- [ ] **Không có chữ, số, logo, nhãn hiệu, hình mờ (watermark)** ở bất cứ đâu, kể cả trên áo, vợt, bao bì
- [ ] Không có vật phi thực tế (vợt 2 đầu, lưới đứt, bóng đổ sai, người dính vào nhau)
- [ ] Đúng khung phiếu yêu cầu (ngang 4:3, ngang 16:9, ảnh bìa ngang 1,91:1, dọc 3:4)
- [ ] Nhìn là biết ảnh nói về chủ đề của mục đó
- [ ] Bối cảnh giống sân ở mục 3, không giống sân thi đấu quốc tế
- [ ] Trông như ảnh chụp điện thoại thật (mục 3b), không bóng bẩy kiểu ảnh AI hay ảnh quảng cáo
- [ ] Đúng các yêu cầu thêm của người dùng ở mục 3c

## 6. Không dùng

Logo hãng chiếm khung, vòng tròn Olympic, giải đấu quốc tế, người nổi tiếng nhận ra mặt, đồ tennis, ảnh tối mờ, bộ lọc màu kiểu Instagram, người chụp nhóm đứng không liên quan.

## 7. Xử lý ra ảnh thành phẩm (cắt, ghép chữ, nén)

Trước khi bàn giao vào `anh-moi/`, Antigravity xử lý xong toàn bộ để Claude chỉ việc chèn vào bài:
- **Cắt khung & bỏ dấu mờ:** Cắt đúng tỉ lệ khung phiếu yêu cầu (ảnh bìa `1200 x 628`, ảnh ngang `16:9` hoặc `4:3`, ảnh dọc `3:4` hoặc `4:5`). Soi góc dưới phải, nếu có dấu ngôi sao 4 cánh mờ thì cắt bỏ phần đáy ảnh.
- **Ghép chữ / nhãn tiếng Việt (nếu phiếu có dòng "Chữ ghép thêm"):** Ghép bằng trang HTML + chụp màn hình Chrome chạy ẩn (tham khảo mẫu `bai-viet/lua-chon-giay-cau-long/hinh/a*.html` hoặc `bai-viet/chon-quan-can-cau-long/hinh/q3.html`), dùng font Inter và Barlow Condensed, chữ rõ dễ đọc trên màn hình điện thoại, không che mất chủ thể chính. Bản gốc chưa ghép chữ luôn giữ lại ở `anh-moi/goc/`.
- **Kích thước & nén chuẩn web:**
  - Ảnh ngang: rộng khoảng `1200 px`. Ảnh dọc: rộng khoảng `800 px`.
  - Nén dung lượng dưới khoảng `150 KB`, giữ độ nét rõ ràng.
  - Lưu vào `anh-moi/` đúng **tên file và đuôi file** trong phiếu (`.jpg` hoặc `.webp`).
