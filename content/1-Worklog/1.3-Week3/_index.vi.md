---
title: "Nhật ký tuần 3"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

**Chuyên đề:** Chọn đề tài JD Match CV và thiết kế nghiệp vụ

### Mục tiêu trong tuần

Chuyển bài toán lọc CV thành phạm vi có thể triển khai trong kỳ thực tập. Chốt tác nhân, luồng nghiệp vụ, dữ liệu và tiêu chí nghiệm thu trước khi code.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Vấn đề tuyển dụng**<br>• Phân tích khó khăn khi HR đọc CV thủ công.<br>• So sánh các hướng đề tài theo dữ liệu, độ khó, khả năng demo và thời gian thực hiện.<br>• Dùng khả năng chuẩn bị dữ liệu và trình diễn luồng hoàn chỉnh làm tiêu chí chọn đề tài. | 05/10/2026 | 05/10/2026 | [Yêu cầu báo cáo FCAJ](https://hcm-rules.awsfcaj.com/project/content) |
| Thứ 3 | **Phạm vi phiên bản đầu**<br>• Xác định phạm vi JD Match CV: khách xem việc, ứng viên đăng nhập để nộp PDF, HR đăng JD và xử lý đơn.<br>• Tách NLP khỏi phiên bản hiện tại. | 06/10/2026 | 06/10/2026 | [Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV) |
| Thứ 4 | **Luồng và quyền truy cập**<br>• Vẽ luồng ứng tuyển và ma trận quyền.<br>• Xác định dữ liệu công khai, dữ liệu cá nhân và tiêu chí chấm chỉ HR được xem. | 07/10/2026 | 07/10/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 5 | **Mô hình dữ liệu**<br>• Thiết kế account, company, job, application và CV metadata.<br>• Liệt kê truy vấn chính và mối liên hệ giữa đơn, phiên bản JD và CV đã nộp.<br>• Ghi mối liên hệ giữa phiên bản CV nộp, phiên bản JD và đơn ứng tuyển để giữ đúng dữ liệu tại thời điểm nộp. | 08/10/2026 | 08/10/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 6 | **Bản đề xuất**<br>• Soạn proposal, luồng kiến trúc S3–DynamoDB–Lambda, phạm vi Must-have và rủi ro.<br>• Xác định dữ liệu giả dùng cho demo và kiểm thử.<br>• Chọn dữ liệu giả cho các ca trình diễn và ghi rõ cách chấm theo tiêu chí của phiên bản đầu. | 09/10/2026 | 09/10/2026 | [Mẫu AWS SAM](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |

### Thành tựu đạt được

- Em đã chọn và giới hạn đề tài JD Match CV theo ba vai trò: khách, ứng viên và HR.
- Em đã xây dựng bản đề xuất, luồng ứng tuyển, ma trận quyền và mô hình dữ liệu ban đầu. Việc giữ phiên bản JD và CV trong đơn giúp em hiểu vì sao dữ liệu đã nộp phải có thể đối chiếu lại.
- Em đã xác định bản đầu dùng tiêu chí và từ khóa; NLP được ghi là hướng nghiên cứu.
