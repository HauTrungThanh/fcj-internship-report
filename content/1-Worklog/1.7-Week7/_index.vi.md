---
title: "Nhật ký tuần 7"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
---

**Khoảng thời gian:** 02/11/2026–08/11/2026

**Chuyên đề:** Trích xuất PDF, rubric và đối chiếu CV

### Mục tiêu trong tuần

Dành hai buổi cho nội dung PDF và hai buổi cho rubric, snapshot và dữ liệu cạnh tranh. Giữ điểm số ở vai trò hỗ trợ HR, không coi từ khóa là bằng chứng CV trung thực.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Đọc luồng trích xuất văn bản; tạo PDF giả có chữ, PDF scan, PDF lỗi và nội dung ít thông tin để phân loại đầu vào. | 02/11/2026 | 02/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Thứ 3 | Chuẩn hóa văn bản và đối chiếu đoạn trích với tiêu chí JD; ghi các trường hợp từ khóa thiếu ngữ cảnh và tệp cần HR xem thủ công. | 03/11/2026 | 03/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Thứ 4 | Xây form rubric có trọng số, kiểm tra tổng trọng số và cảnh báo khi lưu mà chưa có tiêu chí; tách rubric khỏi API công khai. | 04/11/2026 | 04/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Thứ 5 | Kiểm tra khóa phiên bản tiêu chí sau hồ sơ đầu tiên; giữ snapshot cho từng đơn và xử lý sửa rubric đồng thời với lần nộp đầu. | 05/11/2026 | 05/11/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 6 | Rà điểm và bằng chứng hiển thị cho HR bằng bộ PDF giả; ghi giới hạn keyword/rule-based matching và phần NLP/OCR chưa triển khai. | 06/11/2026 | 06/11/2026 | [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Luồng trích xuất và đối chiếu CV theo rubric, kèm ma trận tệp đầu vào.
- Quy tắc phiên bản tiêu chí, snapshot và cảnh báo; không công bố độ chính xác ML hoặc khả năng xác minh CV khi chưa đo.

**Đối chiếu ngày 30/11/2026:** Mô-đun score và API ở phiên bản đối chiếu dùng từ khóa/quy tắc. Bộ kiểm tra R55 có nguồn lưu trong Git; NLP và OCR không được ghi thành chức năng đã hoàn thành.

[Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) · [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Tài liệu tham khảo

- [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs)
- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
