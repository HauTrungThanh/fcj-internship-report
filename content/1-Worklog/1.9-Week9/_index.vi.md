---
title: "Nhật ký tuần 9"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

**Khoảng thời gian:** 16/11/2026–22/11/2026

**Chuyên đề:** Thiết kế hạ tầng và chuẩn bị triển khai AWS

### Mục tiêu trong tuần

Chuyển từ cấu hình local sang hạ tầng SAM có quyền, lưu trữ và cách rollback rõ ràng. Dành hai buổi đầu cho data access và tài nguyên, hai buổi sau cho bảo mật và đóng gói.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Lập access pattern DynamoDB và hai GSI scope/secondary; rà khóa, projection và on-demand theo luồng job/account/company. | 16/11/2026 | 16/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) |
| Thứ 3 | Đọc SAM cho Lambda API Node.js 22, Function URL, S3 private và log group; phân biệt tài nguyên có trong template với hạ tầng dự kiến. | 17/11/2026 | 17/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) |
| Thứ 4 | Rà execution role theo action/resource, Block Public Access và SSE-S3; kiểm tra phân quyền ứng dụng khi Function URL dùng AuthType NONE. | 18/11/2026 | 18/11/2026 | [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) |
| Thứ 5 | Chuẩn bị profile phiên tạm thời và gói build; kiểm tra backend/shared, asset hash, biến cấu hình cần thiết và cách giữ secret ngoài Git. | 19/11/2026 | 19/11/2026 | [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) |
| Thứ 6 | Rà change set, giả định chi phí, điều kiện dừng và rollback; ghi thủ tục xin duyệt trước khi tạo hoặc cập nhật tài nguyên có phí. | 20/11/2026 | 20/11/2026 | [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Sơ đồ tài nguyên, access pattern DynamoDB, SAM và ma trận IAM.
- Runbook đóng gói, triển khai, rollback và dọn tài nguyên.

**Đối chiếu ngày 30/11/2026:** SAM và hướng dẫn triển khai được lưu trong source. Metadata stack đã đọc ngày 30/11 ghi UPDATE_COMPLETE; W62 ghi cấu hình và phạm vi kiểm tra sau triển khai.

[AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) · [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) · [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)

### Tài liệu tham khảo

- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
- [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
- [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html)
- [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
