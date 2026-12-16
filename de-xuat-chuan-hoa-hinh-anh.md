# Đề xuất chuẩn hóa hình ảnh các bài blog (15/12/2026)

Claude đã xem trực tiếp 33 ảnh của 4 bài đang trên web và phiếu hình của bài "Chia trình độ" (chưa đăng).
Ký hiệu: ✅ giữ nguyên · 🔧 giữ nhưng sửa (cắt, nén, sửa chữ) · ❌ thay ảnh khác · ➕ thêm ảnh mới.

---

## PHẦN A. QUY CHUẨN CHUNG (áp cho mọi bài từ nay)

### A1. Loại ảnh và ai làm

| Loại ảnh | Dùng khi | Ai làm |
|---|---|---|
| Ảnh thật của sân | Ảnh bìa, cảnh sân, người chơi, sản phẩm ở shop | Bạn chụp hoặc lấy trong kho `Downloads\Hình ảnh sân cầu lông`. Gemini chỉnh sáng, cắt khung |
| Ảnh AI cảnh có người | Động tác, không khí chơi, ảnh bìa khi chưa có ảnh thật | ChatGPT |
| Ảnh AI cận cảnh đồ vật | Cán vợt, cuộn quấn, cước, quả cầu | Gemini |
| Hình giải thích (số liệu, sơ đồ, các bước) | Mọi chỗ có số, nhãn, thứ tự | Claude tự vẽ, không giao AI vì hay bịa số, sai chữ |
| Ảnh Wikimedia | Chỉ dùng tạm khi chưa có 3 loại trên | Claude tìm |

**Thứ tự ưu tiên:** ảnh thật của sân → ảnh AI → Wikimedia. Ảnh thật làm khách nhận ra sân Tấn Phúc, tốt cho thương hiệu và Google cũng đánh giá cao ảnh gốc.

### A2. Kích thước

| Vị trí | Khung | Kích thước | Dung lượng |
|---|---|---|---|
| Ảnh bìa | Ngang 1,91:1 | 1200 x 630 px | dưới 150 KB |
| Ảnh minh họa trong bài | Ngang 4:3 (hoặc 16:9) | 1200 x 900 (1200 x 675) | dưới 150 KB |
| Hình giải thích Claude vẽ | Dọc, rộng 900 px | Cao tối đa 1300 px (để khỏi phải cuộn mãi trên điện thoại) | dưới 120 KB |
| Ảnh dọc chụp điện thoại | 3:4 | 900 x 1200, hiển thị rộng 480 px | dưới 150 KB |

Không dùng ảnh nhỏ hơn 800 px chiều ngang, không dùng ảnh vuông nhỏ.

### A3. Nội dung ảnh phải

- **Nhìn là biết bài nói gì.** Bài quấn cán thì ảnh bìa phải thấy cán vợt, không phải mặt vợt.
- **Đúng bối cảnh Việt Nam, giống sân thật**: thảm xanh lá vạch trắng, tường xanh dương, chân tường xanh lá, mái tôn khung thép, đèn LED dài. Ảnh AI cũng tả đúng như vậy để đứng cạnh ảnh thật không bị lệch tông.
- **Không dùng**: ảnh có logo, nhãn hiệu chiếm khung (pro's pro, ERHARD...), ảnh Olympic hay giải quốc tế (vòng tròn Olympic là nhãn hiệu bảo hộ), ảnh vận động viên nổi tiếng nhận ra mặt, ảnh mờ, ảnh có bộ lọc Instagram, ảnh đồ tennis, ảnh chụp nhóm đứng không liên quan.
- **Mỗi mục lớn (H2) có ít nhất 1 hình**, khoảng 300 chữ một hình. Không đặt 2 hình nói cùng một ý sát nhau.

### A4. Chữ đi kèm ảnh

- **Alt** (chữ cho Google đọc): tả cái có trong ảnh, có từ khóa tự nhiên.
- **Chú thích** (chữ dưới ảnh): nói ý người đọc cần nhớ. **Alt và chú thích không được giống hệt nhau** (bài tính điểm và căng vợt đang trùng).
- **Ghi công thống nhất đúng 3 kiểu**:
  - Ảnh thật của sân: `Ảnh: Sân cầu lông Tấn Phúc`
  - Ảnh AI và hình Claude vẽ: `Ảnh minh họa: Tấn Phúc Badminton`
  - Ảnh ngoài: `Ảnh: <tác giả>, <giấy phép>, Wikimedia Commons`
  (Hiện đang lẫn 5 kiểu: "Hình:", "Hình minh họa:", "Ảnh minh họa:", "Sơ đồ:", "Bản vẽ:", và có hình không ghi.)
- Tên file: viết thường, không dấu, có từ khóa bài.

### A5. Cách phối hợp ChatGPT và Gemini (bản miễn phí)

1. Claude viết câu lệnh (ở phần C dưới đây).
2. **Ảnh có người** dán vào ChatGPT, **ảnh cận cảnh đồ vật** dán vào Gemini. Bên nào hết lượt thì dùng bên kia.
3. **Soát chéo:** ảnh ChatGPT làm thì đưa Gemini soát, ảnh Gemini làm thì đưa ChatGPT soát, bằng câu lệnh soát chung (C0.2). Ảnh lỗi thì bảo sửa đúng chỗ đó, khỏi làm lại từ đầu.
4. Ảnh thật của sân mà tối, lệch, có vật thừa: đưa Gemini với câu lệnh sửa ảnh (C0.3).
5. Bỏ hết ảnh vào thư mục `Viet content`, báo Claude. Claude cắt dấu mờ Gemini, ghép chữ tiếng Việt nếu cần, nén, đổi tên, gắn alt, đăng.

---

## PHẦN B. ĐÁNH GIÁ TỪNG BÀI VÀ ĐỀ XUẤT

### B1. Chọn quấn cán cầu lông (ưu tiên số 1: ảnh lộn xộn nhất)

Vấn đề chung: 4 trên 7 ảnh là ảnh mạng không hợp; mục 2, 3, 4, 5 không có ảnh nào (khoảng 1.200 chữ liền chỉ toàn chữ và bảng); mục 1 có 2 hình liền nhau cùng nói "3 loại quấn".

| Vị trí | Ảnh hiện tại | Đánh giá | Đề xuất |
|---|---|---|---|
| Ảnh bìa | Mấy mặt vợt Li-Ning, Victor chồng lên nhau (Wikimedia, 1920 px, 348 KB) | ❌ Không thấy cán, không thấy quấn. Logo hãng rõ. Nặng gấp đôi chuẩn | **Tốt nhất:** bạn chụp tay đang quấn cán ở shop sân. Không có thì ChatGPT: câu lệnh **QC-1** |
| Mục 1 | Ảnh ChatGPT 3 loại quấn có dải chữ | ✅ Đúng ý, rõ, đẹp. Chỉ cắt lại khung 4:3 (đang 900 x 696) | Giữ |
| Mục 1 | Hình vẽ 3 loại quấn (mặt cắt cán) | 🔧 Hay nhưng đứng sát ảnh trên, lặp ý. Phần "chu vi to thêm" hợp mục 3 hơn | **Dời xuống mục 3** (chọn độ dày theo cỡ tay). Claude xem lại thang "thấm mồ hôi": quấn gốc và quấn mỏng đều 2/5 dễ gây hiểu là như nhau |
| Mục 1.1 | Cán quấn gốc màu đen (Wikimedia) | ❌ Mờ, tối, khung dẹt 960 x 429 | Gemini: câu lệnh **QC-2** |
| Mục 1.2 | 8 cuộn quấn pro's pro trên giấy kẻ ô | ❌ Hàng tennis, logo hãng to, nền giấy kẻ ô | **Tốt nhất:** chụp kệ quấn mỏng ở shop sân. Không có thì Gemini **QC-3** |
| Mục 2 (theo mồ hôi) | Không có | ➕ | ChatGPT **QC-4**: tay ra mồ hôi, cán quấn ướt sẫm màu |
| Mục 3 (theo cỡ tay) | Không có | ➕ | Đặt hình vẽ 3 loại (dời từ mục 1) |
| Mục 4 (thử cán vừa tay) | Không có | ➕ Chỗ cần hình nhất: người đọc phải nhìn tay mới hiểu | **Tự chụp** (AI hay vẽ sai ngón tay). Claude ghép mũi tên và nhãn. Gợi ý chụp ở phần C |
| Mục 5 (bao lâu thay) | Không có | ➕ Phần này bạn định làm | Gemini **QC-5**: quấn mới cạnh quấn cũ mòn, Claude ghép nhãn "Mới" và "Đến lúc thay" |
| Mục 6 | Hình vẽ các bước quấn | ✅ Đúng (quấn từ đáy lên, chồng mép 2 đến 3 mm) | Giữ |
| Mục 6 | Cán vợt quấn tím, vỉ quấn tiếng Pháp (Flickr, 500 x 500) | ❌ Nhỏ, có bộ lọc Instagram, nhãn KARAKAL | Chụp chính cán vợt vừa quấn xong ở bước QC-1 là có luôn ảnh này. Không có thì ChatGPT **QC-6** |

Sau khi sửa: 9 ảnh (5 ảnh mới hoặc thay), mỗi mục đều có hình.

### B2. Căng vợt cầu lông bao nhiêu kg

Bài này đã khá chuẩn: ảnh bìa và ảnh mục 7 là ảnh thật của sân, 5 hình giải thích cùng một kiểu.

| Vị trí | Ảnh hiện tại | Đánh giá | Đề xuất |
|---|---|---|---|
| Ảnh bìa | Máy căng + bao cước Gosen 69 (ảnh thật) | 🔧 Đúng ý, nhưng khung 4:3, chưa ghi công | Claude cắt 1200 x 630, ghi "Ảnh: Sân cầu lông Tấn Phúc" (việc còn dở từ trước) |
| Mục 1, 2, 3.4, 7, 8 | 5 hình Claude vẽ | 🔧 Đúng, đồng bộ. Hình "căng cao và thấp" cao 1670 px, quá dài trên điện thoại | Claude vẽ gọn lại còn khoảng 1200 px |
| Mục 5.4 | Lee Chong Wei ở Olympic London 2012 | ❌ Vận động viên nổi tiếng, nhãn Olympic, chụp lén góc nghiêng | Lấy ảnh giải đấu tại sân trong kho ảnh (người chơi khá đang đập). Không có thì ChatGPT **CV-1** |
| Mục 6 (dấu hiệu căng sai) | Không có | ➕ (vẫn chờ câu chuyện thật của bạn) | Gemini **CV-2**: cận cảnh cước chùng, lệch ô |
| Mục 7 | Ảnh thật máy căng + Gosen 62 | ✅ | Giữ |
| Mục 8 | Ảnh chụp nhóm trước Đại sứ quán Indonesia | ❌ Không ai cầm vợt, không liên quan căng lại vợt | Gemini **CV-3**: sợi cước đứt trên ghế cạnh sân. Hoặc ảnh thật người chơi phong trào ở sân |

Alt và chú thích của các hình vẽ đang trùng nhau: Claude viết lại chú thích.

### B3. Cách tính điểm trong cầu lông

| Vị trí | Ảnh hiện tại | Đánh giá | Đề xuất |
|---|---|---|---|
| Ảnh bìa | Trận đôi nữ Olympic London 2012 | ❌ Logo Olympic, chữ "London 2012" khắp ảnh, nền hồng không giống sân Việt Nam | **Tốt nhất:** ảnh giải đấu tại sân có bảng lật điểm. Không có thì ChatGPT **TD-1** |
| Mục 1 | Sơ đồ sân trắng đen, cao 1970 px | 🔧 Đúng số liệu nhưng kiểu cũ, khác hẳn các hình sau này, rất dài | Claude vẽ lại theo kiểu mới (màu xanh như bài kích thước sân), chỉ vẽ nửa sân có 2 ô giao cầu cho gọn |
| Mục 4, 5 | 2 video (ảnh đại diện) | ✅ | Giữ |
| Mục 6.1 (lỗi) | Không có | ➕ | Claude vẽ: "cầu chạm vạch là trong", "cầu chạm người là lỗi" |
| Mục 7 | Trọng tài ở Đức, băng rôn ERHARD, evivo | ❌ Ảnh cũ, quảng cáo nước ngoài | Ảnh giải tại sân có người ghi điểm. Không có thì ChatGPT **TD-2** |
| Mục 9 (đánh phong trào) | Không có | ➕ | Ảnh thật người chơi phong trào ở sân (kho ảnh có sẵn) |

Alt và chú thích đang trùng nhau: Claude viết lại.

### B4. Kích thước sân cầu lông (bài chuẩn nhất, làm mẫu cho các bài khác)

| Vị trí | Đánh giá | Đề xuất |
|---|---|---|
| Ảnh bìa (sân trống) | 🔧 Chỉ 960 x 505, 48 KB nên hơi mờ | Tìm bản gốc lớn hơn trong kho ảnh, cắt lại 1200 x 630 |
| Mục 6 | 🔧 Có 4 hình gần như liền nhau (trần cao, diện tích, sơ đồ 15 sân, mặt bằng) | Dời "sơ đồ 15 sân" và "mặt bằng" xuống cuối mục 6 thành một cụm "Ví dụ thực tế: Sân Tấn Phúc", có đoạn chữ xen giữa |
| Mục 7 (AI 2 người đo sân) | 🔧 Đội nón bảo hộ trông như công trường, trong khi mục này nói tự kẻ sân | Chấp nhận được. Nếu còn lượt, ChatGPT **KT-1** làm lại cảnh 2 người thường, quần áo thể thao |
| Còn lại | ✅ | Chỉ thống nhất ghi công ("Sơ đồ:", "Bản vẽ:" đổi thành "Ảnh: Sân cầu lông Tấn Phúc") |

### B5. Chia trình độ cầu lông (chưa đăng)

Đã có phiếu hình. Hình 2, 4, 5 Claude đã vẽ. Còn hình 1 (bìa), 3, 6: giữ câu lệnh trong phiếu, chỉ **thêm đoạn mô tả sân chung (C0.1)** vào cuối mỗi câu lệnh để ảnh giống sân thật. Hình 1 nên ưu tiên ảnh thật giao lưu ở sân, vì kho ảnh có sẵn ảnh người chơi đánh đôi.

### B6. Thứ tự làm đề xuất

1. **Quấn cán** (bạn đã phàn nàn, cần 5 ảnh).
2. **Tính điểm** (ảnh bìa Olympic dễ bị coi là dùng nhãn hiệu).
3. **Căng vợt** (2 ảnh sai).
4. **Kích thước sân** và **Chia trình độ**.

Tổng cộng khoảng 12 ảnh AI. Mỗi ngày ChatGPT và Gemini miễn phí làm được vài ảnh, nên mất khoảng 3 đến 4 ngày. Lấy được ảnh thật từ kho của sân thì giảm còn khoảng 7 ảnh AI.

Phần Claude làm được ngay, không cần chờ ai: dời hình, vẽ lại 2 hình, cắt và nén ảnh bìa, sửa ghi công, viết lại alt và chú thích, chọn ảnh từ kho ảnh thật.

---

## PHẦN C. CÂU LỆNH DÁN VÀO CHATGPT / GEMINI

### C0.1. Đoạn mô tả sân chung (dán vào CUỐI mọi câu lệnh có cảnh sân)

> Bối cảnh: sân cầu lông trong nhà ở TP.HCM, mái tôn khung thép, đèn LED dài treo trần, tường sơn xanh dương nhạt, chân tường sơn xanh lá, thảm sân màu xanh lá có vạch trắng. Ảnh chụp chân thực như máy ảnh điện thoại đời mới, màu tự nhiên, không quá rực. Vợt là vợt cầu lông (đầu vợt hình bầu dục nhỏ, thân vợt mảnh, không phải vợt tennis), quả cầu lông lông vũ trắng. Không có chữ, số, logo, nhãn hiệu, hình mờ.

### C0.2. Câu lệnh soát ảnh (dán kèm ảnh vào AI còn lại)

> Đây là ảnh minh họa cho bài viết về <chủ đề> trên web một sân cầu lông ở Việt Nam. Hãy soi kỹ và chỉ liệt kê lỗi: vợt có đúng là vợt cầu lông không, quả cầu có đúng hình không, tay người có đủ 5 ngón và cầm vợt tự nhiên không, có chữ, số hay logo lạ không, có chi tiết nào phi thực tế hoặc không giống sân cầu lông Việt Nam không. Không có lỗi thì ghi "Đạt".

### C0.3. Câu lệnh sửa ảnh thật (Gemini)

> Chỉnh ảnh này cho sáng và rõ hơn, màu tự nhiên, thẳng đường chân trời. Giữ nguyên người, vợt, vạch sân và mọi chi tiết thật, không thêm vật gì mới. Xóa <vật thừa, ví dụ: túi rác ở góc trái>. Cắt khung ngang tỉ lệ 1,91:1.

### Bài quấn cán

**QC-1. Ảnh bìa (ChatGPT, ngang 1,91:1)**
> Ảnh chụp cận cảnh hai bàn tay người Việt đang quấn lớp quấn cán mỏng màu xanh dương lên cán một cây vợt cầu lông, quấn được khoảng nửa cán, phần đã quấn thấy rõ các vòng chồng mép đều nhau. Vợt đặt nghiêng trên mặt bàn gỗ ở quầy bán dụng cụ cạnh sân, bên cạnh có 2 cuộn quấn mỏng màu trắng và vàng chanh còn trong vỉ trơn không chữ, một cây kéo nhỏ. Nền phía sau mờ là sân cầu lông. Tay đủ 5 ngón, móng tay gọn. Góc chụp chéo từ trên xuống khoảng 45 độ. + C0.1

**QC-2. Quấn gốc (Gemini, ngang 4:3)**
> Ảnh chụp sản phẩm cận cảnh cán vợt cầu lông được quấn lớp quấn gốc màu đen bằng mút PU, các vòng quấn chồng mép đều, mặt quấn hơi sần, phía đáy cán có nắp nhựa đen. Bên cạnh là một cuộn quấn gốc màu đen đang bóc một đoạn, thấy mặt sau có lớp keo và giấy bóc màu trắng. Đặt trên nền bàn gỗ sáng, ánh sáng mềm từ cửa sổ bên trái, độ nét cao. Không có chữ, logo, nhãn hiệu, hình mờ.

**QC-3. Các loại quấn mỏng (Gemini, ngang 4:3)**
> Ảnh chụp từ trên xuống 6 cuộn quấn cán mỏng cầu lông xếp thành 2 hàng trên bàn gỗ sáng: màu trắng, xanh dương, đen, vàng chanh, hồng, xanh lá. Cuộn bên trái mặt trơn bóng, cuộn giữa mặt có vân sọc nổi, cuộn bên phải có lỗ thoáng nhỏ. Một cuộn được tháo ra một đoạn cho thấy độ mỏng khoảng 0,6 mm. Không có bao bì, không có chữ, logo, nhãn hiệu, hình mờ. Ánh sáng đều, bóng đổ nhẹ.

**QC-4. Tay ra mồ hôi (ChatGPT, ngang 4:3)**
> Ảnh chụp cận cảnh bàn tay phải của một người chơi cầu lông nam khoảng 30 tuổi đang cầm cán vợt cầu lông, lòng bàn tay và cổ tay lấm tấm mồ hôi, lớp quấn mỏng màu xám nhạt trên cán bị ướt sẫm màu ở chỗ tay cầm. Bên cạnh có chiếc khăn bông nhỏ vắt trên vai. Ngồi trên ghế băng cạnh sân sau trận, nền mờ. Tay đủ 5 ngón, cầm vợt kiểu thuận tay tự nhiên. + C0.1

**Mục 4. Ảnh tự chụp (không dùng AI)**
Cầm vợt như khi đánh, chụp từ phía lòng bàn tay, thấy rõ khe giữa đầu ngón giữa và gò bàn tay. Chụp 2 ảnh: một cán vừa (đầu ngón chạm nhẹ gò tay), một cán quá nhỏ (ngón ép sâu vào lòng tay). Nền trơn, đủ sáng. Claude sẽ ghép 2 ảnh cạnh nhau, thêm nhãn "Vừa tay" và "Cán quá nhỏ".

**QC-5. Quấn mới và quấn cũ (Gemini, ngang 4:3)**
> Ảnh chụp sản phẩm hai cây vợt cầu lông đặt song song trên bàn gỗ, chỉ thấy phần cán. Cán bên trái quấn lớp quấn mỏng màu trắng mới tinh, các vòng đều, bề mặt sạch. Cán bên phải cũng quấn trắng nhưng đã cũ: ngả màu xám vàng, có vết đen bẩn ở chỗ ngón tay cầm, mặt quấn mòn bóng, mép một vòng bị bong và rách nhẹ. Ánh sáng đều từ trên xuống, độ nét cao. Không có chữ, logo, nhãn hiệu, hình mờ.

**QC-6. Cán vợt vừa quấn xong (ChatGPT, dọc 3:4)**
> Ảnh chụp cận cảnh một tay cầm cây vợt cầu lông dựng đứng, cán vừa quấn xong lớp quấn mỏng màu tím, các vòng chồng mép đều, đầu cuộn được dán băng keo đen gọn ở cổ cán. Bên cạnh trên ghế băng là vỉ quấn còn 1 cuộn mới, không chữ. Nền mờ là sân cầu lông. + C0.1

### Bài căng vợt

**CV-1. Người chơi đập cầu (ChatGPT, dọc 3:4)**
> Ảnh chụp chân thực một người chơi cầu lông nam Việt Nam khoảng 28 tuổi, áo thun thể thao xanh đậm trơn, đang bật nhảy đập cầu, vợt giơ cao sau đầu, quả cầu ở phía trên trước mặt. Ảnh chụp từ ngang hông, hơi thấp, bắt khoảnh khắc đang ở trên không. Phía sau mờ có lưới và người chơi sân bên cạnh. + C0.1

**CV-2. Cước bị chùng (Gemini, ngang 4:3)**
> Ảnh chụp cận cảnh mặt cước một cây vợt cầu lông đã dùng lâu: các ô cước không còn vuông đều, vài sợi dọc bị xô lệch sang bên, cước màu trắng ngả vàng, có một ngón tay đang ấn vào giữa mặt cước làm lún sâu. Nền thảm sân màu xanh lá, mờ. Không có chữ, logo, nhãn hiệu, hình mờ.

**CV-3. Cước đứt (Gemini, ngang 4:3)**
> Ảnh chụp cận cảnh cây vợt cầu lông đặt trên ghế băng gỗ cạnh sân, mặt cước bị đứt 1 sợi ở gần giữa, hai đầu sợi đứt cong lên. Bên cạnh là ống cầu lông và chai nước. Nền mờ là thảm sân xanh lá có vạch trắng. Không có chữ, logo, nhãn hiệu, hình mờ.

### Bài tính điểm

**TD-1. Ảnh bìa (ChatGPT, ngang 1,91:1)**
> Ảnh chụp chân thực một trận đánh đôi nam nữ phong trào trong một giải nhỏ ở sân cầu lông trong nhà tại Việt Nam, chụp từ phía sau cuối sân, thấy 4 người chơi và lưới. Cạnh cột lưới có một bảng lật điểm cầu lông loại để bàn, người ghi điểm mặc áo đồng phục ngồi cạnh bảng. Các tấm số trên bảng để trống hoặc bị che khuất, không thấy số. Khán giả ngồi ghế băng phía sau. + C0.1

**TD-2. Trọng tài (ChatGPT, ngang 4:3)**
> Ảnh chụp chân thực một trọng tài cầu lông người Việt khoảng 40 tuổi, áo sơ mi trắng có cổ, ngồi trên ghế trọng tài cao bằng kim loại đặt ngang cột lưới, tay cầm bìa kẹp hồ sơ, đang nhìn ra sân. Góc chụp chéo từ phía sân. Phía sau mờ là người chơi và khán giả. Không có băng rôn quảng cáo. + C0.1

### Bài kích thước sân

**KT-1. Tự kẻ sân (ChatGPT, ngang 16:9)** (chỉ làm nếu còn lượt)
> Ảnh chụp chân thực hai người Việt mặc áo thun và quần thể thao, một người quỳ giữ đầu thước dây ở góc sân, người kia kéo thước dây chéo qua sân. Mặt sân là nền xi măng sơn xanh lá mới, có vài cuộn băng keo dán vạch màu trắng, phấn và giấy ghi số đo đặt trên sàn. Sân chưa có lưới. + C0.1
