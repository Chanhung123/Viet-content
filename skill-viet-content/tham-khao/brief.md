# Brief một bài (trước khi viết)

Brief nằm trong **phần dàn ý** của file `.md` (trước dòng `# `), theo `khung-bai.md`. Không xuất brief thành file riêng.

## Đầu vào phải đọc
- Hồ sơ cụm `Desktop\Viet content\ho-so-chu-de/<ma-cum>.md` nếu có: đúng mã bài (nhiệm vụ, câu hỏi chính, nhánh biên, ranh giới, câu hỏi con, quan hệ, mức xử lý, nguồn đã đọc). Chưa có hồ sơ thì làm brief từ từ khóa người dùng giao, và gợi ý người dùng lên bản đồ cụm sau.
- `ho-so-chu-de/so-lieu-chuan.md`: từ chuẩn, số liệu dùng chung, thông tin thật về sân.
- Bài viết lại: đọc file `.md` cũ, ghi phần giữ, phần bỏ hoặc chuyển bài khác.

Không làm lại bản đồ cụm, không tự mở bài mới ngoài hồ sơ. Câu hỏi ngoài phạm vi ghi là "bài khác làm chủ".

## Thứ tự ưu tiên khi các yêu cầu giằng nhau
Đúng ý người tìm → đúng sự thật và điều kiện → đủ câu hỏi chính, có giá trị riêng → mạch hiểu của người đọc → dễ được AI trích → tự do viết.

## Các bước

### 1. Ý định tìm kiếm
Tách ba loại căn cứ: **thị trường** (cách người chơi hỏi, kinh nghiệm của sân, điều người dùng nói), **quan sát** (Google, Search Console, nguồn đã đọc), **suy luận của Claude** (ghi chỗ chưa chắc). Chốt một câu, ghi ở dòng "Muốn nhận được" của mục "Người đọc và ý định": "… để …". Không mặc định từ khóa ngắn là cần định nghĩa: có thể họ muốn xem danh sách lựa chọn, giá, so sánh, luật, cách xử lý.

### 2. Loại bài và cách triển khai
Chọn một trục chính theo nhiệm vụ bài:
- **Giải thích** (cách tính điểm, căng vợt là gì): định nghĩa sớm, đủ nguyên nhân – hệ quả, ngoại lệ. Công thức có đơn vị và điều kiện.
- **Hướng dẫn chọn / So sánh** (giày, vợt, cước): tiêu chí làm đổi quyết định, so cùng tiêu chí và đơn vị, kết luận theo hoàn cảnh (có thể dùng cả hai, hoặc phương án thứ ba). Có cách người đọc tự thử. Không bịa phép tính chi phí.
- **Top / Danh sách** (vợt cho người mới, hãng vợt): đưa danh sách lên sớm, nói rõ cơ sở chọn. "Tiêu biểu" không phải "bán chạy nhất". Phần hướng dẫn chọn hỗ trợ danh sách, không đẩy danh sách xuống cuối.
- **Về hãng khác** (top hãng vợt): viết theo danh tiếng (nước nào, nổi tiếng về gì, mạnh ở đâu, hợp ai). Không chê, không so độ bền khi không có nguồn, không giọng điều tra nguồn gốc, không link sang trang bán của shop khác.
- **Luật:** ghi rõ điều luật, năm hiệu lực, áp dụng cho trận nào (BWF hay giao lưu). Kết luận có điều kiện, căn cứ đặt sát kết luận. Không lấy bài của web khác làm nguồn luật.
- **Sức khỏe, chấn thương:** chủ đề Google xét khắt khe (YMYL). Đi từ dấu hiệu → nguyên nhân có thể → tự xử lý ban đầu → **khi nào phải đi khám**. Không chẩn đoán chắc. Nguồn phải là y khoa hoặc nghiên cứu (PubMed, bệnh viện, hiệp hội y khoa), không dùng bài của shop.
- **Xử lý sự cố đồ dùng** (đứt cước, cán trơn): theo thứ tự thao tác, cảnh báo đúng bước.
- **Hoạt động sân** (giải giao lưu, lớp học): chỉ kể việc thật người dùng cung cấp. Không tự dựng số người, lời khách, kết quả.
- **Trang dịch vụ** (`/lich-san/`, `/dao-tao/`): làm gì, cho ai, khi nào phù hợp, quy trình, cách liên hệ. Không hứa điều chưa có.

### 3. Câu hỏi con của bài
Lấy từ hồ sơ cụm (giữ lời hỏi và nhãn (tìm)/(suy)); mở rộng khi có câu hỏi thực tế, cách gọi dễ nhầm, điều kiện làm đổi câu trả lời. Xếp mức:
- **Core:** lời hứa chính, phải trả lời sâu ở thân bài.
- **Supporting:** hỗ trợ, một đoạn.
- **Follow-up:** bước tiếp, nhắc ngắn rồi dẫn sang bài làm chủ (ghi mã).
- **Exclude:** ngoài nhiệm vụ, ghi bài làm chủ.

### 4. Giá trị riêng và nguồn
- **Giá trị riêng:** chỉ ra điều cụ thể bài mang lại mà top 10 chưa có (phân biệt ít ai giải thích, cách tự thử, tình huống trên sân, khí hậu TP.HCM, đồ bán ở Việt Nam, kinh nghiệm sân). Kinh nghiệm thật của người dùng và của sân là nguồn giá trị riêng chính.
- **Tấn Phúc đứng tên:** chỉ định **1 đến 2 nhận định** chuyên môn hoặc khuyến nghị (có căn cứ hoặc từ kinh nghiệm sân đã xác nhận) để bài viết "Theo kinh nghiệm của Tấn Phúc Badminton…", "HLV lớp đào tạo của Sân cầu lông Tấn Phúc thường…". Phần còn lại giữ giọng khách quan. Không tự khen, không bịa số năm, số học viên. Câu khuyên người đọc thì mở bằng "**Lời khuyên:** …", không viết "Tấn Phúc Badminton khuyên…" (người dùng yêu cầu 22/12/2026).
- **Thứ bậc nguồn:** (1) Luật BWF, văn bản chính thức, nghiên cứu y khoa; (2) tài liệu hãng (Yonex, Victor, Li-Ning…), trang chuyên môn uy tín; (3) kinh nghiệm người dùng (thắng khi trái nguồn bán hàng). Bài tiếng Việt của shop chỉ để biết cách gọi. Cơ học phổ thông và điều người dùng đã nói thì viết thẳng.
- **Khẳng định cần nguồn mạnh:** an toàn, sức khỏe, luật, số liệu thị trường mà chưa có nguồn đủ mạnh thì tự tìm; vẫn không có thì bỏ số, giữ câu giải thích, hoặc để `[[Cần bổ sung: ...]]`. Không bịa.

### 5. Kiến trúc trả lời
- **Trả lời trước:** khoảng 300 chữ đầu có câu trả lời hoặc kết luận có điều kiện cho câu hỏi ở tiêu đề.
- **Bảng sớm** khi cần nhìn nhiều lựa chọn, thông số.
- Đoạn trả lời trọng tâm đọc riêng vẫn đúng: có chủ thể, kết luận, điều kiện.
- **Phân công không chồng:** mở bài trả lời quyết định; bảng để tra; thân bài giải thích vì sao và điều kiện; FAQ chốt cho người đọc lướt; kết luận chốt bước tiếp. Một ý chỉ nhắc lại khi đổi chức năng.
- **Số liệu nhất quán** giữa mở bài, bảng, thân bài, FAQ và với bài khác (theo `so-lieu-chuan.md`). Bài khác đang ghi lệch thì ghi vào dàn ý để sửa.

### 6. Mạch ý
6 đến 10 dòng theo thứ tự người đọc cần hiểu. Mỗi dòng: ý hoặc câu hỏi; ý chính của câu trả lời (không viết thành câu để chép); mức sâu (đào sâu / một đoạn rồi dẫn đi / chỉ nhắc); với ý đào sâu, phải giải thích gì (vì sao, điều kiện, hệ quả, cách áp dụng). Claude tự đặt heading khi viết thân bài.

### 7. Điểm nối (link nội bộ)
Đánh dấu chỗ nội dung sâu hơn nằm ở bài khác: mục nào, quan hệ gì (theo bộ từ quan hệ ở `ban-do-chu-de.md`), bài đích (mã hoặc đường dẫn nếu đã đăng). Đoạn phải đủ ý khi bỏ link. Link hành động (`/lich-san/`, `/dao-tao/`) ghi riêng.

### 8. Tiêu đề và Meta
Đề xuất **3 đến 5 bộ** Tiêu đề SEO + H1 + Meta, cùng ý định và cùng bài, khác nhau thật (góc lợi ích, câu hỏi giải quyết, mức hỗ trợ quyết định), không chỉ đảo chữ. Mỗi bộ ghi nấc chính trong hành trình: Định hướng / Chọn / Chứng minh / Đánh giá / Hành động. Bộ khuyến nghị đặt đầu.
- Tiêu đề SEO dưới 60 ký tự, rõ, gọn theo truy vấn.
- Bộ người dùng chọn: chép tiêu đề vào `tieu_de`, meta vào `tom_tat` ở khối `---` đầu file, ghi "(đã chọn)" cạnh bộ đó. Không chép thêm dòng Tiêu đề SEO, Meta, URL vào dàn ý.
- Meta 150 đến 160 ký tự: một câu móc vào băn khoăn của người tìm, một câu nói giá trị họ nhận. Đa dạng cách móc, không để mọi bộ mở bằng câu hỏi, không mở bằng "Bài viết…", không hứa quá nội dung.

## Điểm dừng hỏi người dùng (một lần)
Sau khi có brief, hỏi gọn trong một tin:
1. Chọn bộ tiêu đề nào (bộ khuyến nghị đặt đầu).
2. Thông tin thật của sân bài cần (shop có bán không, HLV khuyên gì, giá…), nếu chưa có trong `so-lieu-chuan.md`.
3. Có muốn đổi hướng bài không.

Người dùng nói "viết luôn", "không cần hỏi" thì dùng bộ khuyến nghị, chỗ thiếu thông tin sân để `[[Cần bổ sung: ...]]`, viết tiếp không dừng.

## Rà brief trước khi viết
- Ý định có căn cứ, đúng phạm vi bài?
- Câu Core nào chưa có chỗ trả lời? Có giá trị riêng cụ thể hay chỉ thay tên món đồ trong khuôn?
- Có hồ sơ: đủ câu hỏi chính và nhánh biên của đúng mã; câu bài khác làm chủ đã thành điểm nối; từ khớp bảng từ chuẩn?
- Bài sức khỏe, luật: nguồn đủ mạnh chưa?
- Các bộ tiêu đề khác nhau thật và không hứa điều bài không có?
