---
title: "Tạo stack website từ SAM template"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
aliases: ["/vi/5-workshop/5.4-aws/5.4.4-deploy/"]
pre: " <b> 5.4.3. </b> "
---

### 1. Tải ZIP lên bucket artifact

Trong AWS Console, mở **S3 → Buckets**. Chọn bucket **ArtifactBucketName** lấy ở [5.4.2]({{< relref "5-Workshop/5.4-AWS/5.4.2-artifacts" >}}).

![Tên bucket nằm trong Value của khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Mở tab **Objects**, bấm **Upload → Add files**, chọn **jd-match-cv-lambda.zip**. Giữ cấu hình mặc định, bấm **Upload** ở cuối trang. Sau khi báo tải lên thành công, quay lại **Objects**, mở tệp ZIP vừa tải và xem **S3 URI** trong **Object overview**. Nếu bạn tải ở gốc bucket, URI kết thúc bằng **/jd-match-cv-lambda.zip**.

### 2. Nối template với ZIP vừa tải

Trong File Explorer, mở **Match-JD-CV → infra**. Mở **template.yaml** bằng Notepad hoặc VS Code rồi **Save As** thành **template.console.yaml** trong cùng thư mục. Nếu dùng Notepad, chọn **Save as type: All files** để không thêm đuôi **.txt**.

Trong bản sao, tìm **CodeUri: ../.aws-build/**. Có **hai dòng**, của **ApiFunction** và **ReviewWorker**. Giữ nguyên khoảng trắng đầu dòng, đổi cả hai thành URI vừa xem. Ví dụ:

```yaml
CodeUri: s3://YOUR_ARTIFACT_BUCKET/jd-match-cv-lambda.zip
```

Thay **YOUR_ARTIFACT_BUCKET** bằng tên bucket thật; nếu ZIP nằm trong thư mục con, dùng đúng S3 URI do Console hiển thị. Lưu **template.console.yaml**.

### 3. Tạo stack website

Mở **CloudFormation → Stacks → Create stack → With new resources (standard)**.

![Nút Create stack trên thanh thao tác phía trên](../../../../images/jd-match-cv/workshop/annotated/5-4-3-create-stack-menu.png)

1. Trong **Specify template**, chọn **Choose an existing template → Upload a template file → Choose file**. Chọn **infra → template.console.yaml** rồi bấm **Next**.
2. Tại **Specify stack details**, nhập **jd-match-cv-demo** vào ô **Stack name** của stack ứng dụng:

   ```text
   jd-match-cv-demo
   ```

   Nếu tên stack hoặc tên bảng đã được dùng, chọn tên riêng, ví dụ **jd-match-cv-demo-thuchanh01**, và nhập cùng tên đó vào **TableName**. Điền các tham số dưới đây rồi bấm **Next**.

| Tham số | Giá trị cần nhập |
| --- | --- |
| **TableName** | Cùng tên stack ứng dụng, ví dụ **jd-match-cv-demo**. |
| **AdminEmail** | **hr.admin@jdmatch.example**, hoặc email HR mẫu bạn chọn. Ghi lại để dùng ở [5.4.5]({{< relref "5-Workshop/5.4-AWS/5.4.5-application" >}}). |
| **EnableAsyncReview** | Chọn **true** để tạo worker, stream, hàng đợi lỗi và alarm. |
| **CvBucketName** | Để trống để CloudFormation tự đặt tên bucket CV. |
| Tham số khác | Giữ mặc định. |

3. Trên **Configure stack options**, giữ cấu hình mặc định và bấm **Next**. Đánh dấu ô **I acknowledge that AWS CloudFormation might create IAM resources** khi Console hiển thị ở phần **Capabilities**.
4. Ở **Review and create**, kiểm tra tên stack, template và tham số. Bấm **Submit** để tạo tài nguyên.
5. Mở tab **Events** của stack mới. Đợi **CREATE_COMPLETE** trên sự kiện của **stack ứng dụng**. Nếu thấy **CREATE_FAILED**, mở dòng tài nguyên lỗi đầu tiên và xem **Status reason**; xem thêm [5.4.8 — Xử lý sự cố]({{< relref "5-Workshop/5.4-AWS/5.4.8-operations" >}}).

Tiếp theo: [5.4.4 — Lấy thông tin trong Outputs]({{< relref "5-Workshop/5.4-AWS/5.4.4-data-access" >}}).
