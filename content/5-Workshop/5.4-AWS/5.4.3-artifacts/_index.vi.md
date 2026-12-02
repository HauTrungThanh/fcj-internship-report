---
title: "Chuẩn bị bucket artifact"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Xác định bucket artifact hiện có

Bucket artifact chứa gói triển khai và template do SAM upload. Bucket CV/logo chứa dữ liệu ứng dụng. Hai bucket có quyền và vòng đời khác nhau; không dùng bucket CV để chứa gói triển khai.

Hệ thống đang dùng stack artifact `jd-match-cv-artifacts` tại `ap-southeast-1`. Mục này chỉ kiểm tra và tái sử dụng stack/bucket đã được phê duyệt; không tạo stack artifact khác.

### 2. Theo dõi CloudFormation

1. Mở CloudFormation, chọn region **Asia Pacific (Singapore)**, rồi chọn **Stacks**.
2. Tìm đúng `jd-match-cv-artifacts` và mở **Stack info**. Nếu tên hoặc region khác, dừng.
3. Chọn **Resources**, tìm logical ID `ArtifactBucket`; ghi nhận physical ID để lần theo bucket.
4. Chọn **Outputs**, đọc `ArtifactBucketName`. Dùng đúng giá trị này ở bước đóng gói/deploy; không đoán bucket từ tên stack.

**Ảnh 5.4.3-A — danh sách stack đã có, chụp 29/11/2026.**

1. Ảnh đánh dấu (1) region và (2) tên/trạng thái stack artifact.
2. Ảnh này xác nhận stack xuất hiện trong danh sách tại thời điểm chụp, không thay thế ảnh **Resources** hoặc **Outputs**.

![Ảnh ngang region và stack artifact hiện có](../../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**Ảnh 5.4.3-A2 — `MISSING EVIDENCE`:** Chụp riêng trang CloudFormation **Resources** và **Outputs**, căn khung để đọc rõ các trường cần xem. Khoanh `ArtifactBucket`, `ArtifactBucketName` bằng khung viền rỗng; che ID nhạy cảm.

### 3. Kiểm tra thuộc tính S3

Mở **S3 → bucket artifact → Permissions / Properties / Management** và đối chiếu:

| Thuộc tính | Giá trị trong `infra/artifacts.yaml` |
| --- | --- |
| Block Public Access | Bốn thiết lập bật |
| Object Ownership | Bucket owner enforced |
| Default encryption | SSE-S3, AES256 |
| Bucket policy | Từ chối request không dùng TLS |
| Lifecycle | Expire object sau 30 ngày; abort multipart upload chưa hoàn tất sau 1 ngày |
| CloudFormation policy | `DeletionPolicy: Retain`, `UpdateReplacePolicy: Retain` |

**Ảnh 5.4.3-B — thuộc tính bucket artifact thực tế.** Chụp lại ảnh nào khó đọc; căn gần phần cài đặt cần xem và giữ tên trang hoặc bucket để người đọc biết mình đang ở đâu.

1. Mở bucket từ Output, chọn **Permissions**; **Block all public access** đang **On**.
2. Chọn **Properties → Default encryption**; ghi nhận **SSE-S3**.
3. Chọn **Management → Lifecycle rules**, mở rule đang bật. Object hết hạn sau **30 ngày**; multipart chưa hoàn tất được dọn sau **1 ngày**. Không sửa rule khi thu ảnh.

![Artifact: chặn public / Artifact public access block](../../../../images/jd-match-cv/e2e-2026-11-30/41-artifact-public-access.jpg)

![Artifact: mã hóa / Artifact encryption](../../../../images/jd-match-cv/e2e-2026-11-30/42-artifact-encryption.jpg)

![Artifact: lifecycle 30 ngày / Artifact lifecycle](../../../../images/jd-match-cv/e2e-2026-11-30/40-artifact-lifecycle.jpg)

**Kết quả cần kiểm tra:** bucket đúng account/region, không public, có lifecycle và output để SAM sử dụng. Retain nghĩa là xóa stack artifact có thể vẫn giữ bucket và dữ liệu tính phí. Lifecycle cũng có thể xóa gói rollback cũ; ghi rõ thời gian cần giữ trước khi cập nhật hệ thống.

### Tài liệu tham khảo

- [Template artifact của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/artifacts.yaml)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
