---
title: "Nhật ký tuần 9"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

{{% notice warning %}}
Mốc tuần là khung lịch tham chiếu. Các dòng Unverified không phải hoạt động đã hoàn thành; không hồi tố ngày từ nguồn hiện có.
{{% /notice %}}


**Khoảng thời gian:** 16/11/2026–22/11/2026

### Mục tiêu trong tuần

Đối chiếu source với SAM, lập quyền và kế hoạch triển khai có kiểm soát chi phí. Đây là mục tiêu biên tập, không tự xác nhận đã đạt.

### Công việc hằng ngày

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | **Unverified:** Đọc infra/template.yaml; liệt kê Lambda API, DynamoDB/GSI, S3 và log group; giải thích Function URL. | Chưa xác minh | [NEED USER INPUT] | [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml) |
| Thứ 3 | **Unverified:** Rà IAM execution role theo tài nguyên/prefix; kiểm tra S3 private, SSE-S3, Block Public Access và TLS. | Chưa xác minh | [NEED USER INPUT] | [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) |
| Thứ 4 | **Unverified:** Chuẩn bị profile đăng nhập bằng phiên tạm thời, region Singapore và công cụ đóng gói; tránh đưa secret vào Git. | Chưa xác minh | [NEED USER INPUT] | [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) |
| Thứ 5 | **Unverified:** Build React và đóng gói backend/shared; kiểm tra gói chứa đúng asset hash và mô-đun runtime. | Chưa xác minh | [NEED USER INPUT] | [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html) |
| Thứ 6 | **Unverified:** Lập change set, giả định chi phí, điều kiện rollback và cách clean-up; xin duyệt trước tài nguyên mới có phí. | Chưa xác minh | [NEED USER INPUT] | [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md) |

### Kết quả trong tuần

Chưa có kết quả hoàn thành được xác nhận. Đầu ra cần đối chiếu sau khi thực hiện hoặc bổ sung nguồn thật: Danh mục tài nguyên, ma trận IAM và gói triển khai; đây là kế hoạch tuần, chưa chứng minh đã làm trong 16–20/11.

### Minh chứng cần bổ sung

Template được version control, output build, change set và cấu hình được chọn lọc, không export toàn bộ environment Lambda. Ghi ngày thực hiện, ngày thu thập và nguồn riêng. Không tạo ảnh hoặc log để thay hoạt động chưa diễn ra.

### Tài liệu tham khảo

- [AWS SAM template](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/infra/template.yaml)
- [AWS SAM deployment](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html)
- [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
- [Deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [FCAJ Workshop standards](https://hcm-rules.awsfcaj.com/project/standard)
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)

Danh mục tham khảo được tổng hợp ngày 30/11/2026; chưa xác minh đã dùng các tài liệu này trong đúng tuần lịch.
