---
title: "Nhật ký tuần 10"
date: 2026-11-30T00:00:00+07:00
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
---

{{% notice warning %}}
Mốc tuần là khung lịch tham chiếu. Các dòng Unverified không phải hoạt động đã hoàn thành; không hồi tố ngày từ nguồn hiện có.
{{% /notice %}}


**Khoảng thời gian:** 23/11/2026–29/11/2026

### Mục tiêu trong tuần

Tổng hợp gói dự án, triển khai bản serverless và lưu bằng chứng đúng ngày có dữ liệu kiểm chứng. Đây là mục tiêu biên tập, không tự xác nhận đã đạt.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | **Unverified:** Rà luồng ứng tuyển end-to-end và dữ liệu giả cho demo; ghi rõ bản local khác dữ liệu trên AWS. | Chưa xác minh | [NEED USER INPUT] | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Thứ 3 | **Unverified:** Đọc thiết kế DynamoDB Streams kích hoạt Lambda worker; xem snapshot rubric, retry và xử lý event trùng. | Chưa xác minh | [NEED USER INPUT] | [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html) |
| Thứ 4 | **Unverified:** Đối chiếu SQS failure destination với hàng đợi xử lý chính; rà role riêng và CloudWatch alarms. | Chưa xác minh | [NEED USER INPUT] | [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html) |
| Thứ 5 | **Unverified:** Chuẩn bị ảnh WebP nhiều kích thước, cache theo asset hash và nén Brotli/gzip; mô tả cách đo trước/sau. | Chưa xác minh | [NEED USER INPUT] | [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md) |
| Thứ 6 | **Unverified:** Rà publishedAt/applicationDeadline, quy tắc ngày Việt Nam và bảo vệ API công khai; tổng hợp việc cần kiểm chứng trên AWS. | Chưa xác minh | [NEED USER INPUT] | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 7–CN | **Verified (metadata):** Git ghi nhận các commit 28–29/11; không xác nhận hoàn thành 5 nhiệm vụ trên. Ngày bắt đầu xây dự án thực tế chưa được xác minh. | 28/11/2026 (metadata ghi nhận) | [NEED USER INPUT] | [Git history](https://github.com/HauTrungThanh/JD-Match-Cv/commits/2390f6897a3f830c53497370ea0a9df41a280e0e/) |

### Kết quả trong tuần

Xác minh được metadata mã nguồn cuối tuần. Chưa đủ bằng chứng để khẳng định toàn bộ mục tiêu hoặc việc học trong tuần.

### Minh chứng cần bổ sung

Commit, source và bản chụp kết quả hiện hành; commit chứng minh trạng thái mã nguồn tại thời điểm ghi nhận, không tự chứng minh toàn bộ thời gian lao động hoặc mức độ tự học. Ghi ngày thực hiện, ngày thu thập và nguồn riêng. Không tạo ảnh hoặc log để thay hoạt động chưa diễn ra.

### Tài liệu tham khảo

- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md)
- [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md)

Danh mục tham khảo được tổng hợp ngày 30/11/2026; chưa xác minh đã dùng các tài liệu này trong đúng tuần lịch.
