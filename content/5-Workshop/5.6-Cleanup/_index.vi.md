---
title: "Dọn tài nguyên production"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

### Ghi chú, chưa thực hiện

Đây là kế hoạch dọn **production JD Match CV**, không phải bước thực hành để kết thúc workshop. Hệ thống đang dùng stack `jd-match-cv-demo` và stack artifact `jd-match-cv-demo-artifacts` tại `ap-southeast-1`. Function URL API hiện có `AuthType=NONE`; dữ liệu CV và hồ sơ nằm trong các tài nguyên riêng của ứng dụng. **Mình chưa dừng dịch vụ, xóa stack, bucket, dữ liệu hay tài nguyên AWS nào.** Chỉ bắt đầu sau khi chủ dự án duyệt thời điểm ngừng dịch vụ và phạm vi lưu/xóa dữ liệu.

### Trình tự đề xuất khi chủ dự án duyệt dừng production

1. **Chốt phạm vi và thời điểm:** xác nhận AWS account, region `ap-southeast-1`, owner, người dùng còn phụ thuộc và thời gian ngừng dịch vụ. Đọc lại CloudFormation stacks, Resources, Outputs, Tags và DeletionPolicy để lập danh sách tài nguyên thực tế; không xác định tài nguyên chỉ bằng tên.
2. **Giữ bằng chứng và mã nguồn:** lưu commit/template đang chạy, Outputs, change set, log cần lưu và danh sách tài nguyên. Bucket artifact có lifecycle 30 ngày nên gói rollback có thể tự hết hạn; xác nhận đã lưu gói cần thiết trước đó.
3. **Bảo toàn dữ liệu cần giữ:** lập bản xuất DynamoDB và bản sao S3 cho CV/đối tượng cần giữ; nếu versioning bật thì ghi nhận phiên bản và delete marker. Kiểm tra số lượng, khả năng đọc và checksum bản sao trước khi xóa nguồn. Ảnh Console ngày 30/11 ghi PITR DynamoDB đang **Off**, nên không dựa vào PITR như bản sao lưu có sẵn.
4. **Ngừng nhận request có kiểm soát:** API dùng Lambda Function URL với `AuthType=NONE`; chỉ gỡ đường dẫn khỏi nơi công bố là chưa đủ để chặn request. Sau khi thông báo người dùng, chuẩn bị change set CloudFormation đã rà để vô hiệu hóa Function URL; xác minh endpoint không còn nhận request trước khi xóa compute. Không sửa trực tiếp hoặc bỏ xác thực ứng dụng để “tắt nhanh”.
5. **Xóa stack ứng dụng sau khi dữ liệu đã được chốt:** dùng CloudFormation với stack `jd-match-cv-demo`; đọc từng resource và DeletionPolicy trước khi xác nhận. Theo dõi đến `DELETE_COMPLETE` hoặc xử lý `DELETE_FAILED`. Stack có thể giữ lại bucket hoặc dữ liệu theo policy; không xem stack đã xóa là bằng chứng mọi tài nguyên đã biến mất.
6. **Xử lý artifact riêng:** stack `jd-match-cv-demo-artifacts` có bucket artifact `jd-match-cv-demo-artifacts-artifactbucket-sqs4pf02mhog`, lifecycle 30 ngày và Retain. Giữ đến hết thời hạn cần rollback. Chỉ khi đã duyệt xóa mới xử lý object/version/multipart upload trong đúng bucket, rồi kiểm tra bucket rỗng trước khi gỡ phần Retain.
7. **Rà tài nguyên còn lại:** đối chiếu CloudFormation, Lambda/Function URL, DynamoDB, S3, event source mapping, SQS, CloudWatch log groups/alarms, IAM roles và budget alerts. Giữ tài nguyên dùng chung; không purge queue hoặc dùng lệnh làm rỗng bucket trên phạm vi account.
8. **Xác nhận dừng và phí còn lại:** kiểm tra endpoint không nhận request, không còn tài nguyên ứng dụng chưa giải thích; ghi rõ resource retained. Xem Cost Explorer sau khi dữ liệu cập nhật. Log, bucket, alarm hoặc tài nguyên Retain còn tồn tại vẫn có thể phát sinh phí; Budget 5 USD là cảnh báo, không phải giới hạn chi tiêu.

### Tài liệu tham khảo

- [Xóa stack CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
- [Lưu ý khi làm rỗng bucket S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html)
- [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [Hướng dẫn triển khai AWS của dự án](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
