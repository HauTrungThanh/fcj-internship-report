---
title: "Kiểm tra stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Phân biệt hai stack trong CloudFormation

Mở **CloudFormation → Stacks** tại **Asia Pacific (Singapore)**. Danh sách có hai stack riêng: `jd-match-cv-demo` chạy ứng dụng và `jd-match-cv-artifacts` giữ gói triển khai. Chọn đúng stack theo nội dung cần kiểm tra.

![Ảnh 5.4.3-1 — hai stack ứng dụng và artifact trong cùng khu vực](../../../../images/jd-match-cv/workshop/annotated/5-4-3-1-cloudformation-stacks.png)

**Ảnh 5.4.3-1:** số (1) chỉ mục **Stacks** trên menu CloudFormation; (2) là stack ứng dụng; (3) là stack artifact. Thanh bên trái giúp xác định vị trí trong Console, còn Region **Asia Pacific (Singapore)** nằm ở góc trên bên phải.

### 2. Xem Resources và Outputs của stack ứng dụng

Ảnh dưới đây chụp stack **`jd-match-cv-demo`**, tức stack ứng dụng. Chúng giúp nhận ra hai tab **Resources** và **Outputs**; các trường `ApiFunction`, `FunctionUrl`, `ReviewWorkerName` và `TableName` thuộc stack ứng dụng, không phải stack artifact. Ảnh 5.4.3-1 cho biết vị trí **CloudFormation → Stacks**; ở hai ảnh chi tiết này, menu bên trái đang thu gọn.

1. Trong `jd-match-cv-demo`, chọn **Resources**. Đọc logical ID, physical ID, loại resource và trạng thái của `ApiFunction`.

![Ảnh 5.4.3-A — tab Resources và resource ApiFunction của stack ứng dụng](../../../../images/jd-match-cv/workshop/annotated/5-4-3-a-app-stack-resources.png)

2. Chọn **Outputs**. Các output trong ảnh gồm URL của Lambda, tên worker và tên bảng DynamoDB; chúng mô tả stack ứng dụng.

![Ảnh 5.4.3-B — Outputs của stack ứng dụng](../../../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

### 3. Kiểm tra stack artifact và bucket triển khai

Quay lại **Stacks** và mở đúng **`jd-match-cv-artifacts`**. Chọn **Resources**, tìm logical ID `ArtifactBucket`; sau đó mở **Outputs** và đọc `ArtifactBucketName`. Không lấy `CvBucketName` hoặc `FunctionUrl` từ `jd-match-cv-demo` để thay cho tên bucket artifact.

Bucket trong các ảnh dưới đây có tên vật lý bắt đầu bằng `jd-match-cv-artifacts-artifactbucket`; đây là bucket artifact, khác bucket CV/logo của ứng dụng.

1. Mở bucket artifact và chọn **Permissions**. Xác nhận **Block all public access** đang **On**.

![Ảnh 5.4.3-C — Block all public access đang On](../../../../images/jd-match-cv/workshop/annotated/5-4-3-c-artifact-public-access.png)

2. Chọn **Properties → Default encryption**. Đối chiếu mã hóa mặc định với template `infra/artifacts.yaml`.

![Ảnh 5.4.3-D — mã hóa mặc định SSE-S3](../../../../images/jd-match-cv/workshop/annotated/5-4-3-d-artifact-encryption.png)

3. Chọn **Management → Lifecycle rules** rồi mở rule đang bật. Kiểm tra **Enabled** (số 3), sau đó đọc mốc **Day 30 — Objects expire** (số 4). Rule cũng hủy multipart upload chưa hoàn tất sau 1 ngày theo template.

![Ảnh 5.4.3-E — trạng thái bật và mốc hết hạn của lifecycle rule](../../../../images/jd-match-cv/workshop/annotated/5-4-3-e-artifact-lifecycle.png)

### 4. Đối chiếu trước khi dùng bucket

Template artifact đặt **Block Public Access**, mã hóa SSE-S3 và lifecycle như bảng dưới. Không sửa bucket hoặc lifecycle khi chỉ làm theo hướng dẫn. `DeletionPolicy: Retain` có thể giữ bucket và phát sinh phí lưu trữ sau khi stack bị xóa; lifecycle có thể xóa gói cũ cần cho rollback.

| Thuộc tính | Cấu hình trong `infra/artifacts.yaml` |
| --- | --- |
| Block Public Access | Bật cả bốn thiết lập |
| Object Ownership | Bucket owner enforced |
| Default encryption | SSE-S3, AES256 |
| Bucket policy | Từ chối request không dùng TLS |
| Lifecycle | Hết hạn object sau 30 ngày; hủy multipart upload chưa hoàn tất sau 1 ngày |
| CloudFormation policy | `DeletionPolicy: Retain`, `UpdateReplacePolicy: Retain` |

### Tài liệu tham khảo

- [Template artifact của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/artifacts.yaml)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
