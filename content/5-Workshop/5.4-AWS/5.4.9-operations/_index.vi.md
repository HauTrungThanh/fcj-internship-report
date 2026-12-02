---
title: "Giám sát và xử lý sự cố"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 5.4.9. </b> "
---

### 1. Mở log của lần kiểm tra

Trong **Lambda → Functions**, mở hàm worker. Chọn **Monitor → View CloudWatch logs**. Trong **Log streams**, chọn dòng có **Last event time** khớp thời gian thử. Ảnh khoanh dòng **04:32:21 UTC** và thời gian lưu **1 week**.

![Retention và thời điểm sự kiện cuối của log stream](../../../../images/jd-match-cv/workshop/annotated/5-4-9-log-streams.png)

Trong **Log events**, đọc **START** và **END** quanh thời điểm nộp CV giả. Ảnh cho thấy **04:32:20.856Z** và **04:32:21.951Z**. Mở **REPORT** trên Console để đọc Duration, Billed Duration và Max Memory Used; ghi Init Duration nếu có.

![START và END trong CloudWatch Log events](../../../../images/jd-match-cv/workshop/annotated/5-4-9-log-events.png)

Đối chiếu `reviewedAt=04:32:21.891Z` và `reviewState=completed` ở mục 5.4.8. Log thành công không chứa application ID; dùng các mốc thời gian để đối chiếu.

### 2. Kiểm tra ba alarm

Trong **CloudWatch → Alarms → All alarms**, lọc theo tên stack. Mở lần lượt **review-errors**, **review-backlog** và **review-dead-letters**. Ảnh đánh dấu trạng thái **OK** tại lúc chụp.

![Danh sách alarm bên trái và trạng thái OK](../../../../images/jd-match-cv/workshop/annotated/5-4-9-alarms.png)

Chọn **review-errors → Details**. Đọc **Threshold: Errors > 0** trong 5 phút và **Actions: No actions**. Trạng thái đổi sẽ không gửi thông báo từ alarm khi chưa có action.

![Ngưỡng Errors và Actions: No actions](../../../../images/jd-match-cv/workshop/annotated/5-4-9-alarm-details.png)

Đối chiếu tiếp các ngưỡng trong tab **Details** của từng alarm:

| Alarm | Ngưỡng template |
| --- | --- |
| `review-errors` | Lambda Errors Sum > 0 trong 300 giây, 1 kỳ |
| `review-backlog` | IteratorAge Maximum > 120.000 ms trong 3 kỳ, mỗi kỳ 60 giây |
| `review-dead-letters` | SQS ApproximateNumberOfMessagesVisible Maximum > 0 trong 60 giây |

Vì `TreatMissingData=notBreaching`, trạng thái **OK** có thể xuất hiện khi không có dữ liệu. Xem thêm backlog, queue và trạng thái đơn khi điều tra worker.

### 3. Xử lý lỗi theo lớp

| Biểu hiện | Kiểm tra trước | Hướng xử lý |
| --- | --- | --- |
| CLI hết hạn / AccessDenied khi deploy | Profile, account, region, phiên, quyền của danh tính deploy | Đăng nhập lại hoặc xin đúng quyền; không cấp wildcard toàn account |
| Stack rollback | Events của tài nguyên lỗi đầu tiên, xung đột tên, quota | Sửa nguyên nhân và review change set tiếp theo |
| API không đọc được dữ liệu sau tạo lab | Seed đúng bảng, AdminEmail và role API | Không seed đè dữ liệu dùng chung hoặc công khai mật khẩu |
| API lỗi transaction | Quyền item/ConditionCheckItem trên đúng bảng, điều kiện đồng thời | Đối chiếu policy và log; không bỏ kiểm tra cạnh tranh dữ liệu |
| CV ở pending | Async flag, mapping/filter, stream, worker logs, S3 GetObject | Sửa nguyên nhân, kiểm tra record còn hạn trước phục hồi |
| CV ở manual | PDF đọc được văn bản không; định dạng tài liệu | HR xem thủ công; không coi là lỗi hạ tầng mặc định |
| Failure queue có message | Loại lỗi, tuổi record và item nguồn | Giữ message phục vụ điều tra; không coi metadata là toàn bộ CV để replay |

### 4. Chi phí, rollback và phạm vi dọn lab

Mở **Billing and Cost Management → Budgets / Cost Explorer** để theo dõi sau khi dữ liệu cập nhật. Budget 5 USD của tài khoản hiện có là cảnh báo, không phải mức chặn phí. Ghi rõ phạm vi account/region và độ trễ khi dùng số liệu chi phí. Báo cáo này không tạo budget hay tài nguyên.

Nếu cập nhật code làm canary thất bại, quay về gói/template đã lưu theo change set rollback được duyệt, giữ bảng và CV. Rollback code không khôi phục dữ liệu đã sửa. Artifact lifecycle 30 ngày có thể làm mất gói cũ nên cần kiểm tra trước khi hứa có thể quay lại.

Mục [Dọn dẹp tài nguyên lab]({{< relref "5-Workshop/5.6-Cleanup" >}}) hướng dẫn mở hộp thoại xác nhận **Delete** của đúng stack lab đã xác minh rồi dừng. Nội dung không áp dụng cho stack website, không xác nhận xóa và không tuyên bố tài nguyên nào đã bị xóa. Bucket, object, log và alarm được giữ lại vẫn có thể phát sinh phí.

**Kết quả cần kiểm tra:** đủ log/metric gắn với lần thử, biết tín hiệu lỗi và giới hạn phục hồi, ghi rõ tài nguyên giữ lại. Số liệu chi phí và kết quả trước đây nằm tại [Kiểm thử, giám sát và chi phí]({{< relref "5-Workshop/5.5-Verification" >}}).

### Tài liệu tham khảo

- [Xem Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
- [CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/)
- [CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [AWS Budgets — CloudJourney](https://000007.awsfcaj.com/vi/)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Xóa CloudFormation stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
