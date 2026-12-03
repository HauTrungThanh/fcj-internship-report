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

Vào **S3 → Buckets**, chọn đúng bucket đó rồi bấm **Empty**. Nếu cần giữ tệp, lưu bản sao trước. Nhập cụm xác nhận AWS hiển thị rồi chọn **Empty**.

### 2. Xóa stack ứng dụng

Mở **CloudFormation → Stacks**, chọn stack ứng dụng. Trên thanh thao tác phía trên, chọn **Delete** hoặc **Delete stack**.

![Vị trí nút xóa ở đầu trang stack](../../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

Trong hộp thoại, kiểm tra lại tên, nhập tên stack nếu AWS yêu cầu rồi chọn **Delete stack** ở góc dưới bên phải. Theo dõi **Events** đến **DELETE_COMPLETE** hoặc xác nhận stack đã biến mất khỏi danh sách Active.

![Vị trí nhập tên xác nhận và nút Delete stack](../../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

### 3. Xóa stack artifact và bucket được giữ lại

Trước khi xóa stack artifact, sao chép **Outputs → ArtifactBucketName**. Quay lại **Stacks → stack artifact của lab → Delete** rồi xác nhận. Template đặt **DeletionPolicy: Retain**, nên bucket vẫn tồn tại sau khi stack biến mất. Trong **S3 → Buckets**, chọn đúng bucket đó, bấm **Empty**, xác nhận, rồi quay lại danh sách và chọn **Delete** để xóa bucket nếu không cần giữ gói.

Kiểm tra cả hai stack không còn trong danh sách Active và hai bucket lab đã được dọn. Tệp local trong **.local** không bị cloud cleanup tác động.
