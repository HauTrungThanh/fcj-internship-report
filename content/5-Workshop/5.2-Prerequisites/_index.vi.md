---
title: "Điều kiện tiên quyết"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
---

### Điều kiện tiên quyết

Workshop được chia thành hai phạm vi. Phần chạy local dùng Git, Node.js 22.13 trở lên (bản ghi dự án: 22.23.5), npm và PowerShell trên Windows. Hugo extended 0.134.3 chỉ phục vụ việc dựng báo cáo, không phải dependency của ứng dụng. Demo local không cần AWS credentials; chỉ dùng dữ liệu công ty, tin tuyển dụng và CV giả.

Phần AWS chỉ dành cho người được chủ tài khoản hoặc người hướng dẫn cho phép thao tác. Trước khi mở CloudFormation hoặc chạy lệnh tạo/cập nhật stack, cần xác nhận account, region **Asia Pacific (Singapore), `ap-southeast-1`**, danh tính triển khai được cấp quyền, phạm vi stack, kế hoạch rollback và dự toán chi phí. AWS CLI v2, AWS SAM CLI, quyền CloudFormation/IAM/Lambda/DynamoDB/S3/CloudWatch/SQS và ngân sách đã được rà là điều kiện bắt buộc. Quyền triển khai khác quyền mà Lambda dùng lúc chạy. Không dùng root access key, không chia sẻ mật khẩu/MFA, và không lưu credentials trong Git.

### Phạm vi mã nguồn và phiên bản

Bản hướng dẫn hiện pin mã nguồn tại commit `2390f68`; AWS W62 ghi nhận Lambda chạy application code `5f3bf15`. Đây là hai mốc khác nhau. Triển khai revision mới không tái tạo byte-for-byte bản W62. Trước khi làm theo 5.4, ghi lại commit và phiên bản công cụ thực tế; dừng nếu revision hoặc stack mục tiêu không khớp kế hoạch đã duyệt.

Đọc `package.json`, `backend/lambda.mjs`, `backend/review-worker.mjs`, `backend/storage/aws-store.mjs` và `infra/template.yaml` để hiểu cấu hình ứng dụng, quyền và tài nguyên dự kiến. Mục 5.4 ghi từng đường dẫn Console và bước cần thực hiện; trạng thái dự kiến không được coi là kết quả đã triển khai.

### Lưu ý bảo mật

Function URL hiện mở ở lớp truyền tải (`AuthType NONE`); quyền ứng dụng phải được kiểm tra ở backend theo phiên, vai trò, công ty và tài liệu. URL công khai không đồng nghĩa người dùng được xem dữ liệu. Bucket CV cần giữ private, bật Block Public Access và mã hóa SSE-S3. Không đưa CV thật, email cá nhân, cookie, mật khẩu, token, access key, mã MFA, account ID hoặc nội dung Environment variables vào ảnh báo cáo.

### Tài liệu tham khảo

Khóa học CloudJourney là nguồn chính cho các dịch vụ có trong chương trình. Tài liệu AWS chính thức chỉ bổ sung phần thao tác CLI/SAM và xác thực chưa có nội dung tương ứng trong khóa học.

- [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)
- [IAM — CloudJourney](https://000002.awsfcaj.com/vi/)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [Cài AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Cài AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Đăng nhập AWS CLI bằng phiên tạm thời](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
