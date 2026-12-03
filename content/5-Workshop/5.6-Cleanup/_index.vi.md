---
title: "Dọn tài nguyên do bạn tạo"
date: 2026-12-02T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

⚠️ **Xác nhận đúng tài khoản, region và tên hai stack do chính bạn tạo ở 5.4.** Đối chiếu **Outputs** trước khi xóa. Nếu đang dùng tài khoản chia sẻ, không chọn tài nguyên do người khác tạo.

### 1. Làm trống bucket CV của lab

Trong **CloudFormation → stack ứng dụng → Outputs**, ghi lại **CvBucketName**.

![Lấy đúng tên bucket CV từ tab Outputs của stack ứng dụng](../../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

Vào **S3 → Buckets**, mở bucket khớp **CvBucketName** và xem tab **Objects**. Nếu chưa tải CV lên lab, bucket có thể đã trống. Nếu đã bấm **Empty** và thấy **No objects found in bucket**, chọn **Cancel** rồi chuyển sang mục 2.

Nếu bucket CV còn tệp, sao lưu tệp cần giữ rồi quay lại **Buckets**. Chọn đúng bucket CV, bấm **Empty**, nhập `permanently delete` và bấm **Empty** để xác nhận.

### 2. Xóa stack ứng dụng

Mở **CloudFormation → Stacks**, chọn stack ứng dụng. Trên thanh thao tác phía trên, chọn **Delete** hoặc **Delete stack**.

![Vị trí nút xóa ở đầu trang stack](../../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

Trong hộp thoại, kiểm tra lại tên, nhập tên stack nếu AWS yêu cầu rồi chọn **Delete stack** ở góc dưới bên phải. Theo dõi **Events** đến **DELETE_COMPLETE**. Nếu thấy **DELETE_FAILED**, đọc lý do trong **Events**, xử lý tài nguyên bị chặn rồi thử lại. Không chọn giữ lại tài nguyên nếu mục tiêu là xóa hết lab.

![Vị trí nhập tên xác nhận và nút Delete stack](../../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

Khi xóa thành công, CloudFormation dọn bucket CV đã làm trống và các tài nguyên do stack quản lý, gồm Lambda, bảng DynamoDB và các tài nguyên của luồng xử lý CV đã bật.

### 3. Xóa stack artifact và bucket được giữ lại

Trong **CloudFormation → Stacks**, chọn stack **jd-match-cv-artifacts** của bạn (1) rồi mở tab **Outputs** (2). Sao chép tên bucket ở cột **Value** của dòng **ArtifactBucketName**.

![Mở Outputs của stack artifact và tìm giá trị ArtifactBucketName](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-stack-outputs.png)

Trên thanh công cụ của stack, bấm **Delete stack** rồi xác nhận và chờ **DELETE_COMPLETE**. Template đặt **DeletionPolicy: Retain**, nên bucket vẫn tồn tại sau khi xóa stack.

Để dọn hết lab, vào **S3 → Buckets**, mở bucket khớp **ArtifactBucketName**. Tab **Objects** hiển thị gói **jd-match-cv-lambda.zip** đã tải lên ở mục 5.4.3. Tải bản sao về trước nếu còn cần gói này.

![Bucket artifact chứa gói jd-match-cv-lambda.zip](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-zip.png)

Quay lại **Buckets**, chọn đúng bucket artifact (1), rồi bấm **Empty** trên thanh công cụ (2).

![Chọn bucket artifact rồi bấm Empty](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-select-empty.png)

Trên trang **Empty bucket**, kiểm tra lại tên bucket, nhập `permanently delete`, rồi bấm **Empty** ở góc dưới bên phải để xóa toàn bộ tệp. Khi bucket đã trống, quay lại **Buckets**, chọn lại bucket artifact, bấm **Delete** trên thanh công cụ và xác nhận tên bucket để xóa.

### 4. Dọn tệp template đã tải lên CloudFormation

Mở **S3 → Buckets → bucket `cf-templates-*` → Objects**. Dùng tên bucket và khóa đối tượng từ **Template URL** đã ghi ở bước triển khai để tìm đúng bản sao của **artifacts.yaml** và **template.console.yaml**. Nếu đã tải lên nhiều lần, kiểm tra từng bản thuộc lab. Không xóa dựa vào tên tệp hoặc ngày tải lên nếu chưa xác định được tệp thuộc lab của bạn.

Đánh dấu đúng các tệp, chọn **Delete** trên thanh công cụ, kiểm tra lại danh sách rồi nhập cụm từ xác nhận mà AWS hiển thị và bấm **Delete objects**. Nếu bucket bật **Versioning**, bật **Show versions** để kiểm tra và xóa các phiên bản cùng dấu đánh dấu xóa của đúng các khóa thuộc lab. Giữ nguyên bucket `cf-templates-*` và các tệp của stack khác.

### 5. Dọn CloudShell và tệp trên máy

Nếu đã dùng CloudShell ở mục 5.4.5, mở **CloudShell** ở đúng region. Chạy từng lệnh riêng. Thoát khỏi thư mục lab về thư mục home và kiểm tra đúng đường dẫn trước khi xóa:

```bash
cd "$HOME"
```

```bash
ls -ld -- "$HOME/Match-JD-CV-lab"
```

Nếu đây là bản clone riêng cho lab và đã sao lưu phần cần giữ, xóa thư mục này cùng cấu hình tạm trong **.local** và `app-access.json` do lab tạo. Chỉ trả lời `y` khi lời nhắc nêu đúng thư mục lab:

```bash
rm -rI -- "$HOME/Match-JD-CV-lab"
```

Chạy lại `ls -ld -- "$HOME/Match-JD-CV-lab"`. Nếu thấy **No such file or directory**, thư mục đã được dọn. Giữ nguyên môi trường CloudShell và các thư mục khác.

Trên Windows, mở **File Explorer → Downloads (Tải xuống)** và xóa đúng bản `app-access.json` vừa tải. Nếu tệp vào **Thùng rác**, chỉ xóa vĩnh viễn đúng tệp đó. Nếu muốn dọn cả bản clone trên máy, chỉ xóa thư mục riêng dùng cho lab sau khi đã lưu phần cần giữ. Nếu dùng chung bản clone, giữ mã nguồn và chỉ dọn các tệp tạo riêng cho lab như **jd-match-cv-lambda.zip**, **.aws-build** và bản sao **infra → template.console.yaml**.

### 6. Kiểm tra sau khi dọn

Trong **CloudFormation → Stacks → Filter status**, chọn **Deleted** và đối chiếu tên hai stack với sự kiện **DELETE_COMPLETE**. Trong **S3 → Buckets**, tìm lại theo tên **CvBucketName** và **ArtifactBucketName** để xác nhận cả hai bucket đã biến mất. Kiểm tra các tệp template khớp khóa đã ghi không còn trong bucket `cf-templates-*`.

Nếu từng tạo tài nguyên thủ công ngoài hai stack, chẳng hạn nhóm log hoặc bản sao lưu, kiểm tra và chỉ dọn mục xác định được thuộc lab. Giữ nguyên tài nguyên production và tài nguyên dùng chung.
