---
title: "Tạo stack website từ SAM template"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

### 1. Tải gói và tạo change set

Tại **Match-JD-CV** trong cùng PowerShell, dùng **infra → template.yaml** cùng gói **.aws-build**. SAM tải mã lên bucket vừa tạo, rồi gửi change set cho CloudFormation.

```powershell
sam deploy --template-file infra/template.yaml --stack-name $AppStack --s3-bucket $ArtifactBucket --s3-prefix "$AppStack/releases" --region $env:AWS_REGION --capabilities CAPABILITY_IAM --parameter-overrides "TableName=$AppStack" "AdminEmail=$AdminEmail" "EnableAsyncReview=true" --no-execute-changeset
```

| Giá trị | Tác dụng |
| --- | --- |
| **TableName=$AppStack** | Bảng mới mang tên stack lab |
| **AdminEmail=$AdminEmail** | Email của HR khởi tạo, được dùng lại ở 5.4.6 |
| **EnableAsyncReview=true** | Tạo worker, Stream, SQS và alarm |
| **CAPABILITY_IAM** | Xác nhận template tạo execution role |

Để **CvBucketName** trống theo mặc định để AWS đặt tên bucket riêng. Kết quả PowerShell có tên hoặc ARN change set. Stack mới có thể hiện **REVIEW_IN_PROGRESS** trước khi thực thi.

### 2. Mở đúng change set rồi tạo tài nguyên

Trong Console, tìm **CloudFormation** bằng ô tìm kiếm trên cùng.

![Chọn dịch vụ CloudFormation](../../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

Mở **Stacks → stack ứng dụng của bạn → Change sets**.

![Vị trí tab Change sets trên stack minh họa](../../../../images/jd-match-cv/workshop/annotated/5-4-4-change-sets-tab-2026-12-02.png)

Chọn change set khớp tên/ARN SAM vừa in. Trong phần **Changes**, lần dựng mới phải có thao tác **Add** cho tài nguyên ứng dụng. Nếu có **Modify** hay **Remove** ngoài dự kiến, kiểm tra lại account và tên stack.

Khi change set báo **CREATE_COMPLETE** và có thể thực thi, chọn **Execute change set** trên trang chi tiết rồi xác nhận. Mở tab **Events**, đợi **stack ứng dụng** đạt **CREATE_COMPLETE**. Nếu tạo bị lỗi, xem lý do ở sự kiện tài nguyên thất bại đầu tiên; sang [5.4.9 — Xử lý sự cố]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) nếu cần.

Tiếp theo: [5.4.5 — Lấy tên tài nguyên và URL]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}).
