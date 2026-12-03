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

Trong hộp thoại, kiểm tra lại tên, nhập tên stack nếu AWS yêu cầu rồi chọn **Delete stack** ở góc dưới bên phải. Theo dõi **Events** đến **DELETE_COMPLETE** hoặc xác nhận stack đã biến mất khỏi danh sách Active.

![Vị trí nhập tên xác nhận và nút Delete stack](../../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

### 3. Xóa stack artifact và bucket được giữ lại

Trong **CloudFormation → Stacks**, chọn stack **jd-match-cv-artifacts** của bạn (1) rồi mở tab **Outputs** (2). Sao chép tên bucket ở cột **Value** của dòng **ArtifactBucketName**.

![Mở Outputs của stack artifact và tìm giá trị ArtifactBucketName](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-stack-outputs.png)

Trên thanh công cụ của stack, bấm **Delete stack** rồi xác nhận. Template đặt **DeletionPolicy: Retain**, nên bucket vẫn tồn tại sau khi xóa stack.

Nếu không cần giữ gói triển khai, vào **S3 → Buckets**, mở bucket khớp **ArtifactBucketName**. Tab **Objects** hiển thị gói **jd-match-cv-lambda.zip** đã tải lên ở mục 5.4.3.

![Bucket artifact chứa gói jd-match-cv-lambda.zip](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-zip.png)

Quay lại **Buckets**, chọn đúng bucket artifact (1), rồi bấm **Empty** trên thanh công cụ (2).

![Chọn bucket artifact rồi bấm Empty](../../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-select-empty.png)

Trên trang **Empty bucket**, kiểm tra lại tên bucket, nhập `permanently delete`, rồi bấm **Empty** ở góc dưới bên phải để xóa toàn bộ tệp. Khi bucket đã trống, quay lại **Buckets**, chọn lại bucket artifact, bấm **Delete** trên thanh công cụ và xác nhận tên bucket để xóa.

Kiểm tra cả hai stack không còn trong danh sách Active và hai bucket lab đã được dọn. Tệp local trong **.local** không bị cloud cleanup tác động.
