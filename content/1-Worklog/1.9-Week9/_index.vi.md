---
title: "Nhật ký tuần 9"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

**Khoảng thời gian:** 16/11/2026–22/11/2026

### Mục tiêu trong tuần

Đối chiếu source với SAM, lập quyền và kế hoạch triển khai có kiểm soát chi phí.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | **Kế hoạch:** Đọc infra/template.yaml; liệt kê Lambda API, DynamoDB/GSI, S3 và log group; giải thích Function URL. | — | — | [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) |
| Thứ 3 | **Kế hoạch:** Rà IAM execution role theo tài nguyên/prefix; kiểm tra S3 private, SSE-S3, Block Public Access và TLS. | — | — | [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) |
| Thứ 4 | **Kế hoạch:** Chuẩn bị profile đăng nhập bằng phiên tạm thời, region Singapore và công cụ đóng gói; tránh đưa secret vào Git. | — | — | [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) |
| Thứ 5 | **Kế hoạch:** Build React và đóng gói backend/shared; kiểm tra gói chứa đúng asset hash và mô-đun runtime. | — | — | [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html) |
| Thứ 6 | **Kế hoạch:** Lập change set, giả định chi phí, điều kiện rollback và cách clean-up; xin duyệt trước tài nguyên mới có phí. | — | — | [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) |

### Kết quả trong tuần

—

### Tài liệu tham khảo

- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
- [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html)
- [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
- [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [FCAJ Workshop standards](https://hcm-rules.awsfcaj.com/project/standard)
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
