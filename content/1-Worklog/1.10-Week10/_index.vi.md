---
title: "Nhật ký tuần 10"
date: 2026-11-30T00:00:00+07:00
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
---

**Khoảng thời gian:** 23/11/2026–29/11/2026

### Mục tiêu trong tuần

Tổng hợp gói dự án, triển khai bản serverless và lưu bằng chứng đúng ngày có dữ liệu kiểm chứng.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | **Kế hoạch:** Rà luồng ứng tuyển end-to-end và dữ liệu giả cho demo; ghi rõ bản local khác dữ liệu trên AWS. | — | — | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Thứ 3 | **Kế hoạch:** Đọc thiết kế DynamoDB Streams kích hoạt Lambda worker; xem snapshot rubric, retry và xử lý event trùng. | — | — | [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html) |
| Thứ 4 | **Kế hoạch:** Đối chiếu SQS failure destination với hàng đợi xử lý chính; rà role riêng và CloudWatch alarms. | — | — | [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html) |
| Thứ 5 | **Kế hoạch:** Chuẩn bị ảnh WebP nhiều kích thước, cache theo asset hash và nén Brotli/gzip; mô tả cách đo trước/sau. | — | — | [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md) |
| Thứ 6 | **Kế hoạch:** Rà publishedAt/applicationDeadline, quy tắc ngày Việt Nam và bảo vệ API công khai; tổng hợp việc cần kiểm chứng trên AWS. | — | — | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |

### Kết quả trong tuần

Mã nguồn dự án được lưu trên GitHub với lịch sử commit ngày 28–29/11/2026.

### Tài liệu tham khảo

- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md)
- [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md)
