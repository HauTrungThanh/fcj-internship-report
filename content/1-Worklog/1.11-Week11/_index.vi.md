---
title: "Nhật ký tuần 11"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

{{% notice warning %}}
Mốc tuần là khung lịch tham chiếu. Các dòng Unverified không phải hoạt động đã hoàn thành; không hồi tố ngày từ nguồn hiện có.
{{% /notice %}}


**Khoảng thời gian:** 30/11/2026–06/12/2026

### Mục tiêu trong tuần

Bù phần thực hành chưa xác nhận bằng hoạt động mới có ngày thật; hoàn thiện bộ dẫn chứng và dự toán trước mốc nộp dự kiến. Đây là mục tiêu biên tập, không tự xác nhận đã đạt.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | **Verified (hồ sơ nguồn):** Rà persistence và phân quyền; hoàn thiện hồ sơ chỉ xem/sửa riêng, CV library và theme; log R55 ghi lint/types/77 tests/build đạt. Biên bản W62 ghi cập nhật hai Lambda và canary công khai 16/16; chưa có cloud E2E đăng nhập. | 30/11/2026 | 30/11/2026 (phạm vi nêu ở đây) | [R55](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt); [W62](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md) |
| Thứ 3 | **Planned:** Thu cấu hình stack/Lambda/DynamoDB/S3 chọn lọc và ảnh Console; phân biệt cấu hình thực tế với template. | 01/12/2026 (dự kiến) | — | [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) |
| Thứ 4 | **Planned:** Chạy kịch bản nhỏ được duyệt với CV giả và lưu log/metric/alert; chưa tự chạy 500 hoặc 10.000 người đồng thời. | 02/12/2026 (dự kiến) | — | [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md) |
| Thứ 5 | **Planned:** Lập AWS Pricing Calculator theo lượng dùng giả định; tách dự toán với dữ liệu đo và Billing; ghi khoản chưa bao gồm. | 03/12/2026 (dự kiến) | — | [AWS Pricing Calculator](https://calculator.aws/) |
| Thứ 6 | **Planned:** Rà bản workshop song ngữ, ảnh từng bước và kiến trúc tự hiệu chỉnh; kiểm tra hạn nộp với chương trình. | 04/12/2026 (dự kiến) | — | [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content) |

### Kết quả trong tuần

Ngày 30/11 có nguồn R55, CI và W62 như trên. Đây là kết quả của hệ thống và các kiểm tra được lưu, không chứng nhận mức thành thạo cá nhân. Ngày 01–06/12 chưa diễn ra tại thời điểm cập nhật.

### Minh chứng cần bổ sung

Output raw đã loại secret, request ID có thể đối chiếu, ảnh Console hợp lệ, link Calculator; không gọi phép tính là hóa đơn thực tế. Ghi ngày thực hiện, ngày thu thập và nguồn riêng. Không tạo ảnh hoặc log để thay hoạt động chưa diễn ra.

### Tài liệu tham khảo

- [FCAJ Workshop standards](https://hcm-rules.awsfcaj.com/project/standard)
- [Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)
- [AWS Pricing Calculator](https://calculator.aws/)
- [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Recorded local regression checks](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content)

Danh mục tham khảo được tổng hợp ngày 30/11/2026; chưa xác minh đã dùng các tài liệu này trong đúng tuần lịch.
