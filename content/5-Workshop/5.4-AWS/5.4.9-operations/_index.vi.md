---
title: "Giám sát và xử lý sự cố"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 5.4.9. </b> "
---

### 1. Thu log và metrics đúng khoảng kiểm tra

Mở **Lambda → Functions → API/worker → Monitor → View CloudWatch logs**. Chọn khoảng thời gian của lần thử và đúng log stream. Ghi request ID, lỗi an toàn, Duration, Billed Duration, Memory Size, Max Memory Used; ghi Init Duration khi REPORT có trường này. Không suy tất cả request không có Init Duration đều warm.

Hai log group theo template là `/aws/lambda/<stack>-api` và `/aws/lambda/<stack>-review`, retention 7 ngày. Dùng log đã che dữ liệu để đối chiếu; không bật log toàn bộ CV, cookie hoặc body request chỉ để có minh chứng.

> **Ảnh 5.4.9-A — bổ sung sau:** REPORT của API và worker trong cửa sổ kiểm tra, retention và thời gian quan sát; che account ID và nội dung nhạy cảm.

### 2. Kiểm tra ba alarm

Vào **CloudWatch → Alarms → All alarms**, lọc theo tên stack:

| Hậu tố tên alarm | Metric và ngưỡng template |
| --- | --- |
| `review-errors` | Lambda Errors Sum > 0 trong 300 giây, 1 kỳ |
| `review-backlog` | IteratorAge Maximum > 120.000 ms trong 3 kỳ, mỗi kỳ 60 giây |
| `review-dead-letters` | SQS ApproximateNumberOfMessagesVisible Maximum > 0 trong 60 giây |

`TreatMissingData=notBreaching` không chứng minh đã có traffic thành công. Worker dùng partial batch failures nên vẫn cần đọc backlog, queue và trạng thái đơn; không chỉ nhìn metric Errors. Ba alarm hiện không có AlarmActions, vì vậy trạng thái đổi không tự gửi email. Cảnh báo AWS Budget là cấu hình độc lập.

> **Ảnh 5.4.9-B — bổ sung sau:** Ba alarm, threshold, trạng thái và Actions thực tế. Không đổi thành OK trong tài liệu nếu Console hiển thị trạng thái khác.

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

### 4. Chi phí, rollback và dọn lab

Mở **Billing and Cost Management → Budgets / Cost Explorer** để theo dõi sau khi dữ liệu cập nhật. Budget 5 USD của tài khoản hiện có là cảnh báo, không phải mức chặn phí; template này không tự tạo budget cho lab mới. Ghi rõ phạm vi account/region và độ trễ khi dùng số liệu chi phí.

Nếu cập nhật code làm canary thất bại, quay về gói/template đã lưu theo change set rollback được duyệt, giữ bảng và CV. Rollback code không khôi phục dữ liệu đã sửa. Artifact lifecycle 30 ngày có thể làm mất gói cũ nên cần kiểm tra trước khi hứa có thể quay lại.

Sau khi hoàn tất, thực hiện [Dọn tài nguyên]({{< relref "5-Workshop/5.6-Cleanup" >}}) trên đúng lab được phép xóa. Bucket Retain, object, log và alarm còn tồn tại có thể tiếp tục phát sinh phí dù máy local đã tắt. Không xóa stack đang phục vụ người dùng để kết thúc workshop.

**Kết quả cần kiểm tra:** đủ log/metric gắn với lần thử, biết tín hiệu lỗi và giới hạn phục hồi, ghi rõ tài nguyên giữ lại. Số liệu chi phí và kết quả trước đây nằm tại [Kiểm thử, giám sát và chi phí]({{< relref "5-Workshop/5.5-Verification" >}}).

### Tài liệu tham khảo

- [Xem Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
- [CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Xóa CloudFormation stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
