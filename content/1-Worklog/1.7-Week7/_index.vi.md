---
title: "Nhật ký tuần 7"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
---

**Chuyên đề:** Trích xuất PDF, bộ tiêu chí và đối chiếu CV

### Mục tiêu trong tuần

Dành hai buổi cho nội dung PDF và hai buổi cho rubric, snapshot và dữ liệu cạnh tranh. Giữ điểm số ở vai trò hỗ trợ HR, không coi từ khóa là bằng chứng CV trung thực.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Bộ đầu vào PDF**<br>• Đọc luồng trích xuất văn bản.<br>• Tạo PDF giả có chữ, PDF scan, PDF lỗi và nội dung ít thông tin để phân loại đầu vào. | 02/11/2026 | 02/11/2026 | [Chấm điểm theo từ khóa và tiêu chí](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Thứ 3 | **Bằng chứng theo tiêu chí**<br>• Chuẩn hóa văn bản và đối chiếu đoạn trích với tiêu chí JD.<br>• Ghi các trường hợp từ khóa thiếu ngữ cảnh và tệp cần HR xem thủ công.<br>• Ghi rõ tiêu chí không có bằng chứng để HR biết khi nào cần xem thủ công. | 03/11/2026 | 03/11/2026 | [Chấm điểm theo từ khóa và tiêu chí](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Thứ 4 | **Trọng số chấm điểm**<br>• Xây form rubric có trọng số, kiểm tra tổng trọng số và cảnh báo khi lưu mà chưa có tiêu chí.<br>• Tách rubric khỏi API công khai. | 04/11/2026 | 04/11/2026 | [Chấm điểm theo từ khóa và tiêu chí](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Thứ 5 | **Phiên bản bộ tiêu chí**<br>• Kiểm tra khóa phiên bản tiêu chí sau hồ sơ đầu tiên.<br>• Giữ snapshot cho từng đơn và xử lý sửa rubric đồng thời với lần nộp đầu. | 05/11/2026 | 05/11/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 6 | **Rà kết quả chấm**<br>• Rà điểm và bằng chứng hiển thị cho HR bằng bộ PDF giả.<br>• Ghi giới hạn keyword/rule-based matching và phần NLP/OCR chưa triển khai.<br>• Đối chiếu điểm với đoạn CV được trích và ghi riêng những trường hợp từ khóa dễ gây hiểu sai. | 06/11/2026 | 06/11/2026 | [Chiến lược kiểm thử dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |

### Thành tựu đạt được

- Em đã xây dựng luồng trích văn bản và đối chiếu CV theo tiêu chí có trọng số, kèm bộ PDF giả để kiểm tra đầu vào.
- Em đã gắn phiên bản bộ tiêu chí với đơn để HR có thể giải thích và đối chiếu kết quả.
- Em nhận ra CV thiếu bằng chứng không đồng nghĩa ứng viên thiếu kỹ năng. PDF quét hoặc thiếu ngữ cảnh vẫn cần HR xem; bản này chưa dùng OCR hay NLP.
