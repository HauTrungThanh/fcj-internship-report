---
title: "S3 private: lưu CV an toàn mà vẫn tải được"
date: 2026-11-30T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 3.1. </b> "
---

**Trạng thái:** Draft. **Ngày đăng:** [NEED USER INPUT]. **URL bài đã đăng:** [NEED USER INPUT]. **Ảnh bài đăng:** chưa có.

> Bản thảo, chưa đăng. Đây là phân tích thiết kế, chưa phải tường thuật một sự cố đã trải qua.

## Vấn đề

Một ứng dụng cần HR tải CV nhưng không thể công khai bucket. Nếu sửa AccessDenied bằng cách mở public hoặc cấp **s3:***, quyền sẽ rộng hơn nhu cầu và có thể làm lộ hồ sơ.

## Hướng giải quyết

Mình giữ Block Public Access và đặt quyền đọc object vào role của backend. API xác minh phiên đăng nhập, công ty và đơn ứng tuyển trước khi trả nội dung. Quyền IAM của Lambda giới hạn thao tác và tài nguyên; quyền của HR vẫn phải được kiểm tra trong ứng dụng.

Nếu chọn presigned URL, backend chỉ cấp sau kiểm tra quyền, thời hạn ngắn và không ghi URL vào log công khai. URL đã cấp có thể được người giữ URL dùng tới khi hết hạn hoặc quyền nền bị thu hồi; cần cân nhắc tính riêng tư của CV.

## Cách đánh giá

Dùng CV giả để đối chiếu: HR đúng công ty tải được, HR công ty khác bị chặn, khách chưa đăng nhập bị chặn và bucket vẫn private. Kết quả chỉ được ghi sau khi chạy thật trên môi trường được duyệt.

Mình muốn trao đổi thêm với anh chị và các bạn về cách thu hồi quyền tải tài liệu và cân bằng giữa proxy qua backend với presigned URL.

## Tài liệu tham khảo

- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [IAM roles cho Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
- [S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

#FirstCloudJourney #FirstCloudAIJourney #AWS #AmazonS3 #IAM #CloudSecurity
