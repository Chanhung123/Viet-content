# Hiểu skill `viet-content` từ A đến Z (bản cho người mới)

Viết ngày 18/12/2026, dựa trên bản skill hiện tại (hai bản ở `~/.claude/skills/viet-content/` và `skill-viet-content/` đang giống hệt nhau).

---

## 0. Tóm tắt trong 1 phút

- Skill là một **cuốn sổ tay nghiệp vụ** để Claude đọc trước khi làm việc. Nó không phải phần mềm, phần lớn chỉ là chữ hướng dẫn.
- Skill của bạn ghép từ hai nguồn:
  - **Phần "nghĩ"** lấy từ 3 skill SEO của Cường Thịnh: lên bản đồ chủ đề, làm brief, viết có lập luận.
  - **Phần "làm"** là của bạn: khung bài, phiếu hình, công cụ `lam-bai.js`, đăng web, Google Docs, video.
- Một bài đi qua 6 chặng: **Bản đồ cụm → Brief → Viết → Hình → Rà và gắn link → Đăng**.
- Claude chỉ dừng hỏi bạn ở 4 chỗ: chốt bản đồ, chọn tiêu đề sau brief, khi có hình, và trước khi đẩy lên web.
- **Nút thắt lớn nhất hiện nay không nằm ở skill.** Nhiều bài đang treo vì chờ "thông tin thật của sân" và chờ hình. Mục 8 và 9 nói cách gỡ.

---

## 1. Skill là gì? Ví dụ dễ hiểu

Hãy hình dung bạn thuê một nhân viên viết bài rất giỏi, nhưng **mỗi sáng người đó quên sạch** mọi thứ hôm qua. Bạn sẽ làm gì? Bạn đưa cho họ một cuốn sổ tay: "Web mình là sân cầu lông Tấn Phúc. Viết theo khung này. Câu không quá 20 chữ. Đăng lên web thì làm các bước này."

Claude cũng vậy. Mỗi cuộc trò chuyện mới, Claude không nhớ gì về web của bạn. Skill chính là cuốn sổ tay đó.

Điểm hay: Claude **không đọc hết sổ tay mỗi lần**. Nó chỉ đọc trang mục lục (`SKILL.md`), rồi mở đúng chương của việc đang làm. Giống đầu bếp chỉ lật đúng trang công thức món khách gọi. Cách này tiết kiệm "token", tức là lượng chữ Claude phải đọc, cũng là lượt dùng của bạn.

### Skill được "đánh thức" thế nào?

Ở đầu `SKILL.md` có một đoạn mô tả (`description`). Claude đọc đoạn này ở mọi cuộc trò chuyện. Khi câu bạn nói khớp với mô tả, ví dụ "viết bài A3", "đăng bài", "bài tiếp theo nên viết gì", Claude tự mở skill.

Vì vậy bạn **không cần gọi tên skill**. Nói tự nhiên là đủ.

---

## 2. Bên trong skill có gì? (bản đồ thư mục)

Ví như một **bếp nhà hàng**:

| File | Ví như | Làm gì |
|---|---|---|
| `SKILL.md` | Bảng phân công của bếp trưởng | Mục lục: việc nào thì đọc file nào, quy trình 6 chặng, quy tắc chung |
| `tham-khao/ban-do-chu-de.md` | Thực đơn cả nhà hàng | Lên danh sách mọi bài nên có của một cụm (vd cụm Vợt & Phụ kiện) |
| `tham-khao/brief.md` | Phiếu gọi món | Thiết kế một bài trước khi viết: viết cho ai, trả lời câu nào, hơn đối thủ ở đâu |
| `tham-khao/viet-bai.md` | Công thức nấu | Cách viết: văn phong, câu ngắn, nguồn, ảnh, danh sách rà cuối, link nội bộ |
| `tham-khao/khung-bai.md` | Cái khuôn bánh | Mẫu file bài `.md` có sẵn các ô cần điền |
| `tham-khao/quy-trinh-5-buoc.md` | Phân công giữa các bếp | Ai làm gì: Claude, Antigravity, Gemini. Cách viết phiếu đặt hình |
| `tham-khao/dang-web.md` | Quy trình ra món | Các bước đưa bài lên tanphucbadminton.com |
| `tham-khao/google-docs.md` | Bản in cho khách xem | Đưa bài lên Google Docs |
| `tham-khao/video.md` + `cong-cu-video/` | Món đặc biệt | Làm video minh họa (thay GIF) |
| `cong-cu/lam-bai.js` | Cái máy đóng gói | Biến 1 file `.md` thành bản Docs và bản web |
| `cong-cu/them-muc-luc.js` | Máy phụ | Thêm mục lục cho bài web cũ |

Ngoài skill, trong thư mục `Viet content` còn có **"trí nhớ" của dự án**:

| File | Vai trò |
|---|---|
| `GHI-NHO-DU-AN.md` | Danh sách bài đã viết, link, việc còn dở |
| `ho-so-chu-de/<cụm>.md` | Bản đồ của từng cụm (hiện mới có `dung-cu.md`) |
| `ho-so-chu-de/so-lieu-chuan.md` | Số liệu, từ ngữ, thông tin sân dùng chung cho mọi bài |
| `QUY-CHUAN-ANH.md`, `.agent/` | Quy tắc cho Antigravity làm ảnh |
| `kho-anh-nen/` | Ảnh thật của sân để ảnh AI trông như chụp tại Tấn Phúc |

**Ý quan trọng:** skill là "cách làm" (dùng cho mọi bài). Các file trong thư mục dự án là "dữ liệu" (riêng từng bài, từng cụm). Tách hai thứ này ra thì skill gọn, còn dữ liệu cứ lớn dần mà không làm Claude đọc nặng hơn.

---

## 3. Bạn nói gì → Claude mở file nào

| Bạn nói | Claude đọc | Claude làm |
|---|---|---|
| "Lên bản đồ chủ đề cụm Sức khỏe" | `ban-do-chu-de.md` | Lượt 1: vẽ danh sách bài nên có, rồi dừng chờ bạn chốt |
| "Chốt, so với bài cũ" | `ban-do-chu-de.md` | Lượt 2: so bản đồ với bài đang có trên web |
| "Bài tiếp theo nên viết gì?" | `ban-do-chu-de.md` + hồ sơ cụm | Chỉ bài kế tiếp theo "Thứ tự viết" |
| "Viết bài A3" / "viết bài từ khóa X với tiêu chí cũ" | `brief.md`, `viet-bai.md`, `khung-bai.md`, `quy-trinh-5-buoc.md` | Brief → dừng hỏi → viết → phiếu hình |
| "Đã có hình bài giày" | `quy-trinh-5-buoc.md` | Soát ảnh, ghép chữ, nén, chèn vào bài |
| "Đăng bài lên web" | `dang-web.md` | Dựng thử, hỏi "Đồng ý đưa lên?", rồi đẩy lên |
| "Đưa lên Google Docs" | `google-docs.md` | Tạo file Docs, ghi link vào GHI-NHO |
| "Sửa câu này trong bài căng vợt" | Không đọc thêm | Sửa đúng đoạn trong `.md`, chạy lại `lam-bai.js` |
| "Kiểm tra bài X sau đăng" + dán số liệu Search Console | `ban-do-chu-de.md` mục Lượt 2 bước 5 | Xem bài đang lên với câu hỏi nào, đề xuất bổ sung |

---

## 4. Đi một vòng quy trình với ví dụ thật: bài A9 "Chọn quả cầu lông"

### Chặng 1. Bản đồ cụm (làm 1 lần cho cả cụm)

**Ví dụ:** bạn mở một siêu thị. Trước khi nhập hàng, bạn vẽ sơ đồ: kệ nào bán gì, kệ nào cạnh kệ nào. Không ai nhập từng món lẻ rồi mới nghĩ chỗ đặt.

Cụm "Vợt & Phụ kiện" đã được vẽ ngày 16/12: 11 bài, mã A1 đến A11. Bài chọn quả cầu là A9. Nhờ bản đồ, Claude biết:
- A9 phải trả lời câu nào (chọn cầu lông vũ hay nhựa, tốc độ cầu…).
- Câu nào **không** thuộc A9 mà thuộc bài khác (vd căng vợt là bài khác làm chủ).
- A9 nên link sang bài nào.

Bản đồ làm **hai lượt** có chủ đích:
- **Lượt 1** cố tình **không nhìn bài cũ**, để khỏi bị bài cũ dắt mũi.
- **Lượt 2** mới đem bài cũ ra so, xếp vào 5 mức: Tạo mới / Giữ nguyên / Sửa, bổ sung / Viết lại / Gộp.

### Chặng 2. Brief (phiếu đặt hàng bài)

Claude điền phần **dàn ý** ở đầu file `chon-qua-cau-long.md` (trước dòng `# `). Brief trả lời:
- Ai tìm, tìm để làm gì. Chốt bằng một câu: *"Người tìm muốn nhận được … để …"*.
- Loại bài (ở đây là "Hướng dẫn chọn", nên phải có tiêu chí, bảng so sánh, cách tự thử).
- Câu hỏi con xếp 4 mức (xem mục 5.3).
- Giá trị riêng: điều bài mình có mà top 10 Google chưa có.
- 1 đến 2 câu để "Tấn Phúc đứng tên".
- 3 đến 5 bộ tiêu đề và meta.

Rồi Claude **dừng hỏi bạn một lần**: chọn bộ tiêu đề nào, có thông tin sân không (giá ống cầu shop bán?), có đổi hướng không. Nếu bạn nói "viết luôn", Claude bỏ qua bước hỏi, chỗ thiếu để `[[Cần bổ sung: …]]` (hiện tô vàng).

### Chặng 3. Viết + phiếu hình

Claude viết thân bài theo `viet-bai.md`, đồng thời tạo `chon-qua-cau-long-phieu-hinh.md`: mỗi hình ghi ai làm, khung, câu lệnh, ảnh nền, tên file, alt.

### Chặng 4. Hình

- Hình có số liệu, bảng, thang: **Claude tự vẽ** (AI vẽ hay bịa số, sai chữ).
- Hình cảnh thật, đồ vật, động tác: **Antigravity**. Bạn gõ `/lam-hinh chon-qua-cau-long`.
- Bạn báo "đã có hình bài quả cầu", Claude soát lỗi (vd túi vợt trông như túi vợt tennis, hình 6 của A9 đang phải làm lại vì lỗi này), ghép chữ tiếng Việt, nén, chèn.

### Chặng 5. Rà cuối và link nội bộ

Claude rà theo danh sách 12 mục (câu dài, từ sáo, số khớp nhau…), gắn 2 đến 4 link sang bài đã đăng. Còn **sửa ngược bài cũ**: bài căng vợt mục 4.2 đã được thêm link sang A9.

### Chặng 6. Đăng

`lam-bai.js` ra bản web, Claude dựng thử trên máy, **hỏi bạn "Đồng ý đưa lên?"**, rồi mới đẩy lên GitHub. Cloudflare tự dựng web sau 30 đến 60 giây. Cuối cùng cập nhật `GHI-NHO-DU-AN.md` và hồ sơ cụm.

---

## 5. Bóc tách kiến thức SEO nằm bên trong skill

Phần này giải thích **vì sao** skill bắt làm như vậy. Hiểu lý do, bạn sẽ biết lúc nào nên linh hoạt.

### 5.1. Bản đồ chủ đề (topical map) và "độ phủ chủ đề"

**Ý chính:** Google tin một web hơn khi web đó trả lời **trọn vẹn một mảng**, các bài nối với nhau hợp lý. 10 bài rời rạc về 10 thứ khác nhau yếu hơn 10 bài xoay quanh "đồ cầu lông" và link qua lại.

**Ví dụ:** Một tiệm chỉ bán vài món đủ loại, khách ít tin. Một tiệm chuyên đồ cầu lông, có đủ vợt, cước, quấn cán, giày, khách tin là "dân chuyên".

Skill ghi rõ hai nguyên tắc dễ bị làm ngược:
- **Không coi mỗi từ khóa là một bài.** "Vợt 3U là gì", "vợt 4U là gì", "vợt nặng hay nhẹ" có thể chỉ là **một** bài chọn trọng lượng vợt.
- **Lượng tìm kiếm không quyết định có bài hay không.** Nó chỉ giúp xếp thứ tự viết.

### 5.2. Ba câu hỏi để tách hay gộp bài

Trước khi tách một ý thành bài riêng, skill bắt hỏi:

1. **Người đọc cân nhắc cùng lúc hay ở thời điểm khác?**
   Trọng lượng, độ cứng thân, điểm cân bằng: cân cùng lúc khi mua vợt → **gộp** vào một bài chọn vợt. Căng cước: nghĩ tới sau khi mua → **tách** bài riêng.
2. **Của riêng một món hay quy luật chung?**
   "Khí hậu nóng ẩm làm đồ xuống cấp nhanh" đúng cho cước, quấn cán, giày → nên là **bài nền**, các bài khác link về.
3. **Bỏ phần định nghĩa chung, ý đó còn đứng vững không?**
   Còn đủ nguyên lý, tiêu chí, tình huống → bài riêng. Chỉ còn vài câu → làm một mục H2 trong bài lớn.

**Vì sao quan trọng:** tách quá nhỏ ra bài mỏng (Google đánh giá thấp). Gộp quá mức thì người tìm chủ đề con không đến đúng trang. Hai bài cùng trả lời một câu thì **tự tranh nhau** trên Google (gọi là "ăn thịt từ khóa").

### 5.3. Câu hỏi con (query fan-out) và 4 mức Core / Supporting / Follow-up / Exclude

Một người gõ "chọn quả cầu lông" thật ra mang trong đầu nhiều câu hỏi nhỏ. Google, và AI như ChatGPT, cũng tự tách câu gốc thành nhiều câu con để tìm. Skill bắt liệt kê các câu đó, gắn nhãn:
- **(tìm)**: thấy thật trên Google ("Mọi người cũng hỏi", gợi ý tìm kiếm).
- **(suy)**: Claude suy ra từ hành trình người chơi.

Rồi xếp 4 mức:

| Mức | Nghĩa | Ví dụ với bài chọn quả cầu |
|---|---|---|
| Core | Lời hứa chính, trả lời sâu | Nên chọn cầu lông vũ hay cầu nhựa? |
| Supporting | Hỗ trợ, một đoạn | Số tốc độ in trên ống cầu nghĩa là gì? |
| Follow-up | Bước tiếp, nhắc ngắn rồi link | Căng vợt bao nhiêu kg cho hợp loại cầu? → bài căng vợt |
| Exclude | Không thuộc bài này | Cách đánh cầu bổng → bài kỹ thuật |

Bảng này chính là cách **chống viết lan man** và **chống hai bài trùng nhau**.

### 5.4. Ý định tìm kiếm (search intent)

Cùng từ khóa ngắn, người ta có thể muốn những thứ rất khác. "Vợt cầu lông Yonex" có thể là muốn xem giá, danh sách mẫu, hay so sánh, chứ không phải định nghĩa.

Skill bắt tách 3 loại căn cứ để Claude không đoán bừa:
- **Thị trường:** cách người chơi hỏi, kinh nghiệm của sân, điều bạn kể.
- **Quan sát:** Google, Search Console, nguồn đã đọc.
- **Suy luận của Claude:** ghi rõ chỗ chưa chắc.

### 5.5. Giá trị riêng (information gain)

Google ngày càng ưu tiên bài **có thông tin mà bài khác chưa có**. Bài chỉ "xào lại" top 10 thì khó lên.

Với web của bạn, giá trị riêng rõ nhất là:
- Khí hậu nóng ẩm TP.HCM (vd quấn cán mỏng nên thay 1 đến 2 tuần).
- Đồ bán ở Việt Nam (vd vợt ở Việt Nam phần lớn cán G5).
- **Kinh nghiệm thật của sân Tấn Phúc**: 15 sân, trần 8 đến 10,5 m, thảm ALITE, HLV lớp đào tạo.

Đây là lý do skill cứ hỏi "thông tin thật của sân". Đó là thứ đối thủ **không thể chép**.

### 5.6. E-E-A-T và thứ bậc nguồn

E-E-A-T là 4 chữ Google dùng để đánh giá độ tin: **Kinh nghiệm, Chuyên môn, Uy tín, Đáng tin**.

Skill áp dụng bằng:
- **Thứ bậc nguồn:** (1) Luật BWF, văn bản nhà nước, nghiên cứu y khoa → (2) tài liệu hãng Yonex, Victor… → (3) kinh nghiệm của bạn. Bài của shop khác chỉ để biết người ta gọi tên thế nào.
- **Tấn Phúc đứng tên** 1 đến 2 nhận định mỗi bài: "Theo kinh nghiệm của Tấn Phúc Badminton…". Chỉ 1 đến 2 câu, vì tự khen nhiều thì mất tin.
- **Bài sức khỏe, chấn thương (YMYL)**: Google xét rất khắt khe vì ảnh hưởng sức khỏe người đọc. Phải đi theo trình tự dấu hiệu → nguyên nhân → tự xử lý → **khi nào phải đi khám**, và chỉ dùng nguồn y khoa.
- **Không bịa**: thiếu số thì để `[[Cần bổ sung]]`, không đoán.

### 5.7. Trả lời trước, viết để AI trích được

Ngày nay nhiều người đọc câu trả lời trong khung AI của Google hoặc ChatGPT. AI thích trích đoạn **đọc riêng vẫn hiểu**. Skill bắt:
- Khoảng 300 chữ đầu đã có câu trả lời.
- Mở bài trả lời thẳng trong 2 đến 3 câu, có số.
- Bảng đặt sớm.
- Mỗi phần một vai: mở bài trả lời, bảng để tra, thân bài giải thích vì sao, FAQ chốt cho người lướt, kết luận chỉ bước tiếp.

**Ví dụ:** mở bài căng vợt viết thẳng "Người mới chơi nên căng khoảng 8,5 đến 10 kg", thay vì mở bằng "Căng vợt là một vấn đề được nhiều người quan tâm".

### 5.8. Văn phong: câu ngắn và lập luận

**Quy tắc đo được:** câu thường tối đa 20 chữ, câu "vì… nên…" tối đa 25 chữ, đoạn tối đa 4 câu. Không emoji, không dấu chấm than, không từ sáo như "tuyệt vời", "đẳng cấp".

**Quy tắc khó hơn, quan trọng hơn: lập luận, không kê dữ kiện.**

Câu kê (yếu):
> Vợt 4U nặng 80 đến 84 g. Vợt 3U nặng 85 đến 89 g. Vợt nhẹ dễ vung.

Câu lập luận (đạt, lấy từ skill):
> Vợt 4U nhẹ hơn vợt 3U khoảng 5 g, nhưng cổ tay nhận ra sau một giờ đánh đôi. Người mới thường cầm vợt quá chặt, nên sức nặng khi vung vợt dồn thẳng lên cổ tay và khuỷu tay.

Khác biệt: câu sau có **dữ kiện → vì sao → nghĩa là gì với người chơi**, và có tình huống thật trên sân.

Một quy tắc tinh tế khác: **thuật ngữ không đổi từ đồng nghĩa**. Đã gọi "cước" thì gọi "cước" suốt bài. Người mới thấy "dây vợt" ở đoạn sau sẽ tưởng là thứ khác.

### 5.9. Link nội bộ

- 2 đến 4 link mỗi bài, đặt **đúng đoạn có liên quan**, không gom cuối bài.
- Chữ gắn link nói rõ bài đích, không dùng "tại đây", "xem thêm".
- Đoạn văn vẫn đủ ý khi bỏ link.
- Bài mới đăng thì **sửa ngược** bài cũ để link về.

Link nội bộ giúp Google hiểu các bài thuộc cùng một mảng (nối lại với mục 5.1), và giữ người đọc ở lại web lâu hơn.

### 5.10. Số liệu chuẩn: một sự thật, một chỗ

`so-lieu-chuan.md` giữ các con số dùng ở nhiều bài (mức căng theo trình độ, kích thước sân…). Nếu bài A nói "người mới căng 8,5 đến 10 kg" mà bài B nói "9 đến 11 kg", người đọc và Google đều mất tin. Mọi bài phải đọc số từ một chỗ.

### 5.11. Tiêu đề theo "nấc hành trình"

Skill đề xuất 3 đến 5 bộ tiêu đề **khác nhau thật**, mỗi bộ đánh vào một nấc: Định hướng / Chọn / Chứng minh / Đánh giá / Hành động. Ví dụ với bài quả cầu:
- Nấc Chọn: "Cách chọn quả cầu lông: cầu vũ hay cầu nhựa?"
- Nấc Định hướng: "Quả cầu lông có mấy loại, khác nhau ở đâu?"

Tiêu đề dưới 60 ký tự để Google không cắt. Meta 150 đến 160 ký tự.

---

## 6. Phần "máy": `lam-bai.js` làm gì, vì sao tiết kiệm

Bạn chỉ có **một file nguồn** cho mỗi bài, ví dụ `chon-qua-cau-long.md`. Công cụ biến nó thành 2 bản:

```
chon-qua-cau-long.md  ──►  lam-bai.js  ──►  chon-qua-cau-long.html  (bản Google Docs: có dàn ý + H1)
                                       └──►  Badminton/noi-dung/tin-tuc/<ngày>-chon-qua-cau-long.json  (bản web)
```

Công cụ tự làm: bảng có màu đã duyệt, ảnh, video, khung nguồn, mục lục, FAQ bấm mở/đóng, đếm ký tự tiêu đề và meta, báo link mục lục hỏng. Bài mới luôn ở dạng **nháp** (`"an": true`), bạn duyệt rồi mới công khai.

**Vì sao tiết kiệm:** sửa một câu chỉ cần sửa 1 dòng trong `.md` rồi chạy lại. Claude không phải đọc hay viết lại cả nghìn dòng HTML.

---

## 7. Ai làm gì

| Việc | Bạn | Claude | Antigravity | Gemini / ChatGPT |
|---|---|---|---|---|
| Chốt bản đồ cụm | Chốt | Vẽ, so bài cũ | | |
| Brief | Chọn tiêu đề, cho thông tin sân | Làm brief | | Xem top 10 (tùy chọn) |
| Viết | Góp ý | Viết, rà, link | | Soát số liệu (tùy chọn) |
| Hình | Gõ `/lam-hinh`, chụp ảnh thật | Vẽ hình số liệu, soát, ghép chữ | Ảnh cảnh thật, đồ vật | Dự phòng khi Antigravity hết lượt |
| Đăng | Đồng ý đưa lên, công khai bài | Dựng, đẩy lên, kiểm tra | | |
| Sau đăng | Yêu cầu lập chỉ mục, dán số liệu Search Console | Phân tích, đề xuất sửa | | |

---

## 8. Nhận xét: skill đang mạnh ở đâu, vướng ở đâu

### Mạnh
- Quy trình SEO đầy đủ và hiện đại: bản đồ chủ đề, brief, viết cho AI trích, E-E-A-T, link nội bộ. Nhiều web chuyên nghiệp còn chưa làm bài bản bằng.
- Tiết kiệm lượt dùng: đọc file theo bước, một file nguồn, công cụ tự đóng gói.
- Có điểm dừng an toàn: không tự đăng web khi bạn chưa đồng ý.
- Bám đúng lợi thế riêng của bạn: sân thật, khí hậu Việt Nam, ảnh thật.

### Vướng (quan sát từ `GHI-NHO-DU-AN.md`)

1. **Nhiều bài dở dang cùng lúc.** Tính đến 18/12/2026:
   - Bài giày: nháp trên web từ 15/12, chưa công khai, còn chờ 3 hình.
   - Bài chia trình độ: chưa đăng, chờ 3 hình.
   - Bài A3 thông số vợt: chưa hình, chưa đăng.
   - Bài A9 quả cầu: đã đăng bản gọn, còn 4 chỗ bỏ tạm chờ thông tin sân, chờ hình 6.
   - Bài quấn cán, căng vợt: còn chờ ảnh và câu chuyện thật.
2. **Câu "chờ thông tin sân" lặp ở gần như mọi bài**: shop có bán giày không, giá ống cầu, HLV khuyên gì, sân có giao lưu không, có quấn cán hộ không. Đây là nút thắt chung.
3. **Hai bản skill phải chép tay cho khớp.** Hiện đang khớp, nhưng quên chép một lần là hai máy làm khác nhau.
4. **Hướng dẫn ảnh hơi chồng chéo.** `viet-bai.md` mục 5 vẫn tả cách làm ảnh bằng ChatGPT (cũ), còn `quy-trinh-5-buoc.md` dùng Antigravity (mới). Claude vẫn hiểu được, nhưng người đọc dễ rối.
5. **Skill lẫn "lịch sử" vào "quy tắc"**: nhiều câu kiểu "người dùng chọn 10/12/2026", "người dùng chê GIF". Có ích để biết lý do, nhưng làm file dài dần mỗi tuần.
6. **Chưa có thói quen đo kết quả.** Skill có bước "kiểm tra sau đăng bằng Search Console" nhưng chưa bài nào đi qua bước này.
7. **Phần kỹ thuật web SEO còn chờ**: đánh dấu FAQ cho Google, tên tác giả, ngày cập nhật, chuyển hướng 301 (đã ghi trong GHI-NHO ngày 16/12).

---

## 9. Đề xuất tối ưu (xếp theo hiệu quả, việc dễ trước)

### 9.1. Một buổi "phỏng vấn sân" 30 phút (gỡ nút thắt lớn nhất)

Thay vì mỗi bài hỏi lẻ một câu, bạn nói với Claude: **"Phỏng vấn mình về thông tin sân"**. Claude gom mọi câu đang chờ từ các bài và `so-lieu-chuan.md` mục "Còn chờ" thành một danh sách, bạn trả lời một lần (hoặc hỏi quản lý sân, HLV rồi trả lời). Claude ghi vào `so-lieu-chuan.md` rồi điền lại vào các bài.

Kết quả: một lần trả lời gỡ được 4 đến 5 bài cùng lúc, và các bài sau tự có sẵn thông tin.

### 9.2. Giới hạn tối đa 2 bài dở dang

Quy tắc đơn giản: **chưa đăng xong 1 bài thì chưa mở bài thứ 3.** Bài đang chờ hình mà Antigravity hết lượt thì đăng bản chưa đủ hình trước (như đã làm với A9), bổ sung hình sau. Một bài đã đăng mới bắt đầu được Google xếp hạng. Bài nằm nháp thì không đem lại gì.

### 9.3. Nhịp làm việc mẫu cho 1 bài mỗi tuần

| Ngày | Việc | Bạn nói với Claude |
|---|---|---|
| Thứ Hai | Brief | "Bài tiếp theo nên viết gì?" rồi "viết bài A2" |
| Thứ Ba | Viết + phiếu hình | Chọn tiêu đề, trả lời câu hỏi brief |
| Thứ Tư | Hình | Gõ `/lam-hinh <tên bài>` trong Antigravity, rồi "đã có hình bài …" |
| Thứ Năm | Rà, link, đăng | "Đăng bài lên web" → đồng ý → tự xem rồi công khai |
| Thứ Sáu | Lập chỉ mục + việc tồn | Search Console → "Kiểm tra URL" → "Yêu cầu lập chỉ mục" |

Mỗi tháng một lần: dán số liệu Search Console của các bài đăng 4 đến 6 tuần trước, nói "kiểm tra bài … sau đăng".

### 9.4. Dùng "viết luôn" khi đã có thông tin

Sau buổi phỏng vấn sân ở 9.1, phần lớn câu hỏi ở điểm dừng brief đã có đáp án. Khi đó nói **"viết bài A2, viết luôn"** để Claude đi thẳng, bạn đỡ một lượt qua lại. Vẫn nên dừng ở brief với bài sức khỏe và bài luật, vì cần cẩn thận hơn.

### 9.5. Chỉ giữ một bản skill (bỏ việc chép tay)

Cho thư mục `~/.claude/skills/viet-content` **trỏ thẳng** vào `Desktop\Viet content\skill-viet-content` (gọi là "junction", như một lối tắt mà Claude coi là thư mục thật). Khi đó chỉ còn một bản, sửa ở đâu cũng là sửa chỗ đó, và GitHub tự đồng bộ sang máy kia. Claude làm được việc này trên từng máy, mất khoảng 1 phút.

### 9.6. Công cụ tự soát văn phong

Hiện Claude tự rà danh sách 12 mục bằng mắt, dễ sót và tốn lượt. Có thể thêm vào `lam-bai.js` phần tự báo:
- Câu quá 20 chữ.
- Từ sáo bị cấm ("tuyệt vời", "đẳng cấp", "Hãy…", "không chỉ… mà còn…").
- Emoji, dấu chấm than, dấu gạch dài.
- Khối nguồn quá 2 link.
- Số `8.5` viết sai thành dấu chấm.

Chạy công cụ là thấy ngay chỗ cần sửa.

### 9.7. Dọn lại skill cho gọn

- Gom mọi hướng dẫn ảnh về một chỗ (`quy-trinh-5-buoc.md`), bỏ phần ChatGPT cũ trong `viet-bai.md` mục 5 hoặc ghi rõ "dự phòng".
- Chuyển các câu lịch sử ("người dùng chọn ngày…", "người dùng chê…") sang một file `lich-su-quyet-dinh.md`. Skill chỉ giữ quy tắc hiện hành.

### 9.8. Xem lại bước Google Docs

Nhiều bài ghi "chưa lên Google Docs" mà vẫn đăng web bình thường. Nếu Google Docs chỉ để bạn đọc duyệt, có thể **bỏ hẳn bước này** và duyệt trên bản nháp web. Nếu bạn cần Docs để gửi người khác duyệt (vd quản lý sân), thì giữ.

### 9.9. Làm nốt phần kỹ thuật SEO của web (một lần, dùng mãi)

Theo thứ tự đáng làm: đánh dấu FAQ cho Google → ngày cập nhật bài → tên tác giả hoặc HLV đứng bài → chuyển hướng 301. Đây là việc sửa kho Badminton, làm một lần là mọi bài đều hưởng.

---

## 10. Bảng thuật ngữ

| Từ | Nghĩa dễ hiểu |
|---|---|
| Skill | Sổ tay nghiệp vụ Claude đọc trước khi làm |
| Token | Lượng chữ Claude đọc, viết. Càng nhiều càng tốn lượt |
| SEO | Làm bài để lên cao trên Google |
| Topical map (bản đồ chủ đề) | Danh sách mọi bài nên có của một mảng, và cách chúng nối nhau |
| Cụm (cluster) | Một mảng chủ đề, vd Vợt & Phụ kiện |
| Brief | Phiếu đặt hàng một bài: viết cho ai, trả lời gì, hơn đối thủ ở đâu |
| Search intent | Điều người gõ tìm thật sự muốn |
| Query fan-out | Các câu hỏi nhỏ nằm trong một câu tìm kiếm |
| SERP / top 10 | Trang kết quả Google, 10 bài đứng đầu |
| E-E-A-T | 4 tiêu chí độ tin của Google: Kinh nghiệm, Chuyên môn, Uy tín, Đáng tin |
| YMYL | Chủ đề ảnh hưởng sức khỏe, tiền bạc. Google xét khắt khe |
| AIO / AI Overview | Khung câu trả lời AI ở đầu trang Google |
| Information gain | Thông tin riêng bài mình có mà bài khác chưa có |
| Link nội bộ | Link từ bài này sang bài khác trên cùng web |
| Anchor | Chữ được gắn link |
| Meta description | Đoạn mô tả ngắn hiện dưới tiêu đề trên Google |
| H1, H2, H3 | Tiêu đề cấp 1 (tên bài), cấp 2 (mục), cấp 3 (mục con) |
| CTA | Lời mời hành động, vd đặt sân, đăng ký lớp |
| Nháp (`"an": true`) | Bài đã lên kho web nhưng chưa ai xem được |
| Chuyển hướng 301 | Báo Google "bài cũ đã dời sang địa chỉ mới" |
| Search Console | Công cụ miễn phí của Google cho biết bài lên với từ khóa nào |

---

## 11. Câu nói mẫu để dùng hằng ngày

- "Bài tiếp theo nên viết gì?"
- "Lên bản đồ chủ đề cụm Sức khỏe." → xem xong: "Chốt, so với bài cũ."
- "Viết bài A2 (chọn vợt)." / "Viết bài A2, viết luôn."
- "Viết bài với từ khóa *cách cầm vợt cầu lông*, tiêu chí cũ."
- "Đã có hình bài giày."
- "Đăng bài chia trình độ lên web." → "Đồng ý." → "Công khai bài đó."
- "Sửa câu đầu mục 3 bài căng vợt thành …"
- "Kiểm tra bài căng vợt sau đăng" + dán số liệu Search Console.
- "Phỏng vấn mình về thông tin sân." (đề xuất 9.1)
