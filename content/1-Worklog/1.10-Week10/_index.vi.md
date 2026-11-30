---
title: "Nhật ký tuần 10"
date: 2026-11-30T00:00:00+07:00
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
---

**Khoảng thời gian:** 23/11/2026–29/11/2026

**Chuyên đề:** Xử lý bất đồng bộ, giám sát và hiệu năng tài nguyên

### Mục tiêu trong tuần

Dành ba buổi cho worker, dữ liệu trùng và xử lý lỗi; hai buổi còn lại cho vận hành và asset. Kiểm tra rõ luồng DynamoDB Streams, Lambda worker và SQS nhận lỗi.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Thiết kế trạng thái xử lý đơn và event DynamoDB Streams kích hoạt Lambda worker; xác định snapshot rubric/CV cần dùng khi chấm. | 23/11/2026 | 23/11/2026 | [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md) |
| Thứ 3 | Rà worker với role riêng, retry và event trùng; kiểm tra điều kiện cập nhật kết quả để không ghi đè trạng thái mới hơn. | 24/11/2026 | 24/11/2026 | [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html) |
| Thứ 4 | Thiết kế xử lý bản ghi lỗi, SQS failure destination và ba CloudWatch alarm; phân biệt hàng đợi nhận lỗi với queue xử lý chính. | 25/11/2026 | 25/11/2026 | [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html) |
| Thứ 5 | Lập runbook xem log/metric, giữ log 7 ngày và artifact 30 ngày; đối chiếu cấu hình với stack, chuẩn bị kiểm tra nhỏ có giới hạn. | 26/11/2026 | 26/11/2026 | [Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html) |
| Thứ 6 | Rà ảnh WebP nhiều kích thước, cache asset theo hash và Brotli/gzip; xác định chỉ số cần đo trước/sau, không suy kết quả từ tốc độ chạy local. | 27/11/2026 | 27/11/2026 | [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Luồng xử lý nền, quy tắc retry/idempotency và sơ đồ đường đi khi lỗi.
- Checklist log, alarm, retention và asset; kịch bản kiểm tra có giới hạn request, thời gian và điều kiện dừng.

**Đối chiếu ngày 30/11/2026:** Git có metadata ngày 28–29/11. W62 ghi stack và worker ở đợt cập nhật ngày 30/11; kiểm tra worker xuyên suốt và thử tải lớn chưa có kết quả được xác nhận.

[JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) · [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md) · [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)

### Tài liệu tham khảo

- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Lambda and DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [DynamoDB stream failure handling](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)
- [Asset performance and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/PERFORMANCE-500.md)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
