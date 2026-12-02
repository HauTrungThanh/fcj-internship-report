---
title: "Xác minh DynamoDB, S3 và IAM"
date: 2026-12-01T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Kiểm tra DynamoDB

Từ **CloudFormation → Stacks → jd-match-cv-demo → Resources**, tìm `JobTable` và mở bảng qua cột **Physical ID**.

Trong **DynamoDB → Tables → jd-match-cv-demo**, chọn **Settings**. Ở **General information**, đối chiếu partition key **key (String)** và capacity mode **On-demand**. Ảnh cũng khoanh **PITR: Off** để bạn biết vị trí kiểm tra khôi phục theo thời điểm.

![DynamoDB Settings: partition key, capacity mode và PITR](../../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-settings.png)

Vẫn trong **Settings**, cuộn tới **Time to Live (TTL)** và đối chiếu thuộc tính `expires`. TTL có thể mất một lúc để đổi trạng thái sau khi bật.

Chọn **Indexes** rồi cuộn xuống **Global secondary indexes (2)**. Mở hai dòng `scope` và `secondary` để kiểm tra trạng thái **Active**, khóa String cùng tên và projection **ALL**. Ảnh khoanh tiêu đề mục cần cuộn tới.

![Tab Indexes và vị trí mục Global secondary indexes](../../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-indexes.png)

Chọn **Exports and streams**. Cuộn đến **DynamoDB stream details**, kiểm tra **Stream status: On** và **View type: Key attributes only** (`KEYS_ONLY`) khi xử lý bất đồng bộ được bật.

![DynamoDB stream đang On và dùng Key attributes only](../../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-stream.png)

Để kiểm tra trigger, mở **Lambda → jd-match-cv-demo-review → Configuration → Triggers**. Chọn **Triggers** ở menu bên trái rồi tìm dòng DynamoDB. Trạng thái cần thấy là **Enabled**.

![Menu Triggers và trạng thái Enabled của trigger DynamoDB](../../../../images/jd-match-cv/workshop/annotated/5-4-5-lambda-trigger.png)

Nếu cấu hình khác template, ghi lại khác biệt để rà change set. Chỉ kiểm tra cấu hình bảng ở mục này.

### 2. Kiểm tra bucket CV và logo

Trong **CloudFormation → jd-match-cv-demo → Outputs**, lấy giá trị `CvBucketName`. Qua **Amazon S3 → Buckets**, tìm bucket theo đúng giá trị đó rồi chọn **Permissions**. Tại **Block public access (bucket settings)**, kiểm tra **Block all public access: On**.

![Tab Permissions của S3 và Block all public access đang On](../../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-public-access.png)

Cũng trong **Permissions**, mở **Individual Block Public Access settings** để xem bốn thiết lập. Cuộn tới **Object Ownership** và **Bucket policy** để đối chiếu **Bucket owner enforced** và quy tắc từ chối yêu cầu không dùng TLS. Trong **Properties** của bucket, đối chiếu mã hóa mặc định **SSE-S3 (AES256)**.

Chọn **Objects → cv/**, mở một PDF thử, rồi cuộn tới **Server-side encryption settings**. Đối chiếu loại mã hóa **SSE-S3** và xem **Checksum function: CRC32** trong ảnh mẫu.

![Object PDF thử: mã hóa SSE-S3 và hàm checksum CRC32](../../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-object-encryption.png)

Hai prefix `cv/` và `logos/` xuất hiện khi ứng dụng ghi object. Với bucket trống, quay lại bước này sau khi tải lên CV giả. Giữ bucket ở chế độ riêng tư; ứng dụng kiểm tra quyền trước khi cho tải CV.

### 3. Kiểm tra execution role

Trong **Lambda**, mở hàm API rồi chọn **Configuration → Permissions → Execution role**. Theo liên kết sang **IAM → Roles → Permissions**, mở policy **ApiDataAccess** và tìm `dynamodb:ConditionCheckItem` trong danh sách **Action**.

![Policy ApiDataAccess của API với quyền ConditionCheckItem](../../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-api-policy.png)

Quay lại **Lambda**, mở hàm worker và theo cùng đường dẫn **Configuration → Permissions → Execution role**. Trong **IAM → Roles → Permissions**, mở **ReviewOnly**. Kiểm tra `dynamodb:GetItem` và `dynamodb:UpdateItem`.

![Menu Roles và quyền GetItem, UpdateItem trong policy ReviewOnly](../../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-worker-policy.png)

Trong cùng policy **ReviewOnly**, cuộn xuống phần đọc stream để tìm `dynamodb:DescribeStream`, `dynamodb:GetRecords` và `dynamodb:GetShardIterator`.

![Quyền đọc DynamoDB Streams trong policy ReviewOnly](../../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-worker-stream.png)

Đối chiếu các phần còn lại trong policy với template:

| Role | Phạm vi cần đối chiếu |
| --- | --- |
| API | Get/Put/Update/Delete/ConditionCheckItem trên bảng ứng dụng; Query trên hai GSI; Get/Put/Delete object dưới `cv/*` và `logos/*`; ghi log của API |
| Worker | Get/Update trên bảng ứng dụng; đọc stream; Get object dưới `cv/*`; SendMessage tới failure queue; ghi log của worker |

Trong template, `dynamodb:ListStreams` của worker dùng resource `*` với điều kiện `aws:RequestedRegion=ap-southeast-1`. Các ảnh IAM chỉ hiện phần policy cần xem ở từng bước. Qua [mục 5.4.8](../5.4.8-end-to-end/) để kiểm tra luồng truy cập của ứng dụng.

### Tài liệu tham khảo

- [DynamoDB global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)
- [DynamoDB Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
- [S3 encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html)
- [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
- [DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [IAM — CloudJourney](https://000002.awsfcaj.com/vi/)
