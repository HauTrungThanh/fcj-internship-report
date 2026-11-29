---
title: "Dọn tài nguyên"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

### Phạm vi dọn tài nguyên

Thực hiện khi không còn sử dụng môi trường workshop. Xác định đúng account, region, stack và bucket; sao lưu dữ liệu cần giữ trước khi xóa. Giữ nguyên tài nguyên dùng chung hoặc website đang phục vụ người dùng.

1. Lưu evidence đã che nhạy cảm, metrics và manifest tài nguyên lab. Export dữ liệu cần giữ, đọc DeletionPolicy; rollback code không khôi phục database/CV.
2. Dừng traffic/producer lab, disable event source mapping đã duyệt trước dọn. Kiểm tra record lỗi; không purge queue chung hoặc coi metadata có thể replay payload stream đã hết hạn.
3. Rà object S3, version/delete marker và multipart upload nếu có, chỉ trong lab riêng. Backup hoặc xin phép rõ trước xóa CV; không dùng lệnh empty bucket toàn account.
4. Chỉ delete stack ứng dụng lab đã duyệt tại CloudFormation. Theo dõi DELETE_COMPLETE/DELETE_FAILED. Bucket không rỗng hoặc tài nguyên Retain có thể khiến dọn chưa hết; rà từng tài nguyên còn lại.
5. Artifact stack/bucket có lifecycle riêng và Retain. Xóa stack artifact có thể vẫn giữ bucket. Chỉ xóa artifact/bucket lab đã review sau duyệt; lifecycle không xóa tức thì toàn bộ object.
6. Rà DynamoDB tables/indexes/backups, S3 objects/buckets, CloudWatch logs/alarms, SQS queues, IAM roles và budget alerts còn lại. Giữ tài nguyên chung, ghi retained thay vì tuyên bố hóa đơn bằng 0.
7. Xem Billing/Cost Explorer sau khi cập nhật dữ liệu. Tắt máy chỉ dừng process local, không dừng traffic AWS hay phí storage/alarm.

### Tài nguyên vẫn có thể tính phí

S3 CV/logo/artifact storage và requests; DynamoDB table/index/backup nếu có; CloudWatch log còn giữ và ba alarm; invocations/queue operations/transfer do producer hoặc khách còn truy cập. Budget 5 USD là cảnh báo, không phải trần. Không mặc định có CloudFront/VPC/NAT trong lần triển khai này.

### Tài liệu tham khảo

- [Xóa stack CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
- [Lưu ý empty S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html)
- [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [Hướng dẫn dọn dự án](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
