---
title: "Nhật ký tuần 3"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

**Khoảng thời gian:** 05/10/2026–11/10/2026

**Chuyên đề:** Chọn đề tài JD Match CV và thiết kế nghiệp vụ

### Mục tiêu trong tuần

Chuyển bài toán lọc CV thành phạm vi có thể triển khai trong kỳ thực tập. Chốt tác nhân, luồng nghiệp vụ, dữ liệu và tiêu chí nghiệm thu trước khi code.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Phân tích khó khăn khi HR đọc CV thủ công; so sánh các hướng đề tài theo dữ liệu, độ khó, khả năng demo và thời gian thực hiện. | 05/10/2026 | 05/10/2026 | [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content) |
| Thứ 3 | Xác định phạm vi JD Match CV: khách xem việc, ứng viên đăng nhập để nộp PDF, HR đăng JD và xử lý đơn; tách NLP khỏi phiên bản hiện tại. | 06/10/2026 | 06/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Thứ 4 | Vẽ luồng ứng tuyển và ma trận quyền; xác định dữ liệu công khai, dữ liệu cá nhân và tiêu chí chấm chỉ HR được xem. | 07/10/2026 | 07/10/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 5 | Thiết kế account, company, job, application và CV metadata; liệt kê truy vấn chính và mối liên hệ giữa đơn, phiên bản JD và CV đã nộp. | 08/10/2026 | 08/10/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 6 | Soạn proposal, luồng kiến trúc S3–DynamoDB–Lambda, phạm vi Must-have và rủi ro; xác định dữ liệu giả dùng cho demo và kiểm thử. | 09/10/2026 | 09/10/2026 | [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Proposal, danh sách use case, ma trận quyền và bản mô hình dữ liệu.
- Phạm vi triển khai tập trung vào nghiệp vụ tuyển dụng và đối chiếu theo rubric; NLP là hướng phát triển.

**Đối chiếu ngày 30/11/2026:** README, hợp đồng API và SAM ở phiên bản đối chiếu ngày 30/11/2026 mô tả các nhóm tác nhân, nghiệp vụ và dịch vụ trên.

[JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) · [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) · [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)

### Tài liệu tham khảo

- [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md)
- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
