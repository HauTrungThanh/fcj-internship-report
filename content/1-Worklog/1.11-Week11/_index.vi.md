---
title: "Nhật ký tuần 11"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Khoảng thời gian:** 30/11/2026–06/12/2026

### Mục tiêu trong tuần

Kiểm thử luồng ứng tuyển, đối chiếu trạng thái triển khai và tổng hợp chi phí AWS.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 |  Rà persistence và phân quyền; hoàn thiện hồ sơ chỉ xem/sửa riêng, CV library và theme; log R55 ghi lint/types/77 tests/build đạt. Biên bản W62 ghi cập nhật hai Lambda và canary công khai 16/16; chưa có cloud E2E đăng nhập. | 30/11/2026 | 30/11/2026 | [R55](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt); [W62](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md) |
| Thứ 3 | **Kế hoạch:** Thu cấu hình stack/Lambda/DynamoDB/S3 chọn lọc và ảnh Console; phân biệt cấu hình thực tế với template. | — | — | [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) |
| Thứ 4 | **Kế hoạch:** Chạy kịch bản nhỏ được duyệt với CV giả và lưu log/metric/alert; chưa tự chạy 500 hoặc 10.000 người đồng thời. | — | — | [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md) |
| Thứ 5 | **Kế hoạch:** Lập AWS Pricing Calculator theo lượng dùng giả định; tách dự toán với dữ liệu đo và Billing; ghi khoản chưa bao gồm. | — | — | [AWS Pricing Calculator](https://calculator.aws/) |
| Thứ 6 | **Kế hoạch:** Rà bản workshop song ngữ, ảnh từng bước và kiến trúc tự hiệu chỉnh; kiểm tra hạn nộp với chương trình. | — | — | [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content) |

### Kết quả trong tuần

Ngày 30/11 đã ghi nhận kiểm thử local 77 tests, CI thành công, stack AWS cập nhật hoàn tất và 16/16 kiểm tra công khai đạt. Đối chiếu Cost Explorer theo dịch vụ và usage type tại Singapore; lưu phản hồi để kiểm tra lại kỳ dữ liệu và phân bổ chi phí.

### Tài liệu tham khảo

- [FCAJ Workshop standards](https://hcm-rules.awsfcaj.com/project/standard)
- [Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)
- [AWS Pricing Calculator](https://calculator.aws/)
- [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Recorded local regression checks](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content)
