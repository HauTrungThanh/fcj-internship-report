---
title: "Xác minh DynamoDB, S3 và IAM"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Kiểm tra DynamoDB

Từ **CloudFormation → Resources → JobTable**, mở bảng ứng dụng. Trong **DynamoDB → Tables → bảng của stack**, đối chiếu:

| Vị trí | Giá trị cần kiểm tra |
| --- | --- |
| Overview / General information | Table status `Active`, partition key `key` kiểu String |
| Capacity | On-demand (`PAY_PER_REQUEST`) |
| Indexes | Hai GSI `scope` và `secondary`, khóa String cùng tên, projection `ALL`, trạng thái Active |
| Additional settings / TTL | Thuộc tính `expires`; TTL có thể cần thời gian để chuyển trạng thái |
| Exports and streams | DynamoDB Streams bật `KEYS_ONLY` khi async được bật |

Không chỉnh tên khóa/index trực tiếp trong Console. Nếu khác template, ghi nhận khác biệt và rà change set thay vì tạo index mới để ảnh trông giống tài liệu.

> **Ảnh 5.4.5-A — bổ sung sau:** Overview, hai GSI và cấu hình Streams của đúng bảng. Không chụp item chứa thông tin cá nhân.

### 2. Kiểm tra bucket CV/logo

Mở bucket theo output `CvBucketName`. Trong **Permissions**, xác nhận bốn Block Public Access bật, Object Ownership là Bucket owner enforced và policy từ chối request không TLS. Trong **Properties**, xác nhận SSE-S3/AES256.

Prefix `cv/` và `logos/` được ứng dụng tạo khi ghi object, không nhất thiết xuất hiện trong bucket trống. CV được API kiểm tra quyền rồi đọc từ S3; không đổi bucket thành public để HR tải được file. Chưa có object trước khi seed/upload không phải lỗi triển khai.

> **Ảnh 5.4.5-B — bổ sung sau:** Permissions và mã hóa của bucket CV, phân biệt rõ với bucket artifact.

### 3. Kiểm tra execution role

Mở **Lambda → API function → Configuration → Permissions → Execution role**, sau đó mở policy trong IAM. Làm tương tự cho worker.

| Role | Phạm vi cần đối chiếu |
| --- | --- |
| API | Get/Put/Update/Delete/ConditionCheckItem trên đúng bảng; Query đúng hai GSI; Get/Put/Delete object dưới `cv/*`, `logos/*`; ghi log của API |
| Worker | Get/Update trên bảng; đọc stream; Get object dưới `cv/*`; SendMessage tới đúng failure queue; ghi log của worker |

`dynamodb:ListStreams` ở worker dùng Resource `*` với điều kiện region trong template; không vì dòng này mà cấp thêm wildcard cho mọi hành động. Role runtime không phải quyền đăng nhập HR. Quyền công ty, đơn và CV còn phải được backend kiểm tra.

> **Ảnh 5.4.5-C — bổ sung sau:** Hai execution role và statement giới hạn tài nguyên; che account ID trong ARN, không chụp environment secrets.

**Kết quả cần kiểm tra:** bảng/index/stream đúng, S3 private và API/worker có role riêng theo template. Kiểm tra Console chỉ xác minh cấu hình; kiểm tra truy cập thật nằm ở mục E2E.

### Tài liệu tham khảo

- [DynamoDB global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)
- [DynamoDB Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
- [S3 encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html)
- [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
