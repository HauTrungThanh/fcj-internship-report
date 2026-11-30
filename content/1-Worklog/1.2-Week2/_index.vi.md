---
title: "Nhật ký tuần 2"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 1.2. </b> "
---

**Khoảng thời gian:** 28/09/2026–04/10/2026

**Chuyên đề:** Dịch vụ AWS nền tảng và công cụ phát triển

### Mục tiêu trong tuần

Hiểu vai trò của IAM, S3, Lambda, DynamoDB và CloudWatch; chuẩn bị công cụ trước khi bắt đầu xây ứng dụng. Phân biệt quyền người triển khai với quyền workload.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Đọc IAM identity, policy và role; phân tích ví dụ Allow/Deny và nguyên tắc least privilege cho người dùng và Lambda. | 28/09/2026 | 28/09/2026 | [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) |
| Thứ 3 | Đọc S3 bucket/object, Block Public Access và mã hóa; mô tả vòng đời một tệp CV riêng tư từ lúc tải lên tới lúc được cấp quyền đọc. | 29/09/2026 | 29/09/2026 | [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) |
| Thứ 4 | Đọc Lambda runtime, memory, timeout và Function URL; phân biệt request đồng bộ, cold start và xử lý nền ở mức kiến trúc. | 30/09/2026 | 30/09/2026 | [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) |
| Thứ 5 | Đọc DynamoDB item, partition/sort key, GSI và on-demand; lập ví dụ truy vấn theo tài khoản, công ty và tin tuyển dụng. | 01/10/2026 | 01/10/2026 | [Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Thứ 6 | Chuẩn bị Git, Node.js và CLI/SAM; tìm hiểu phiên đăng nhập tạm thời, log/metric CloudWatch và cách kiểm tra cấu hình bằng lệnh chỉ đọc. | 02/10/2026 | 02/10/2026 | [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Bảng vai trò của năm dịch vụ và luồng truy cập dữ liệu mẫu.
- Danh sách công cụ, lệnh kiểm tra phiên bản và cách đăng nhập bằng phiên tạm thời.

### Tài liệu tham khảo

- [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
- [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)
- [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
