---
title: "Nhật ký tuần 2"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 1.2. </b> "
---

**Chuyên đề:** Dịch vụ AWS nền tảng và công cụ phát triển

### Mục tiêu trong tuần

Hiểu vai trò của IAM, S3, Lambda, DynamoDB và CloudWatch; chuẩn bị công cụ trước khi bắt đầu xây ứng dụng. Phân biệt quyền người triển khai với quyền workload.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Quyền truy cập IAM**<br>• Đọc IAM identity, policy và role.<br>• Phân tích ví dụ Allow/Deny và nguyên tắc least privilege cho người dùng và Lambda.<br>• Đối chiếu chính sách gắn với danh tính và vai trò mà Lambda đảm nhận khi chạy. | 28/09/2026 | 28/09/2026 | [IAM — CloudJourney](https://000002.awsfcaj.com/vi/) |
| Thứ 3 | **Lưu trữ S3**<br>• Đọc S3 bucket/object, Block Public Access và mã hóa.<br>• Mô tả vòng đời một tệp CV riêng tư từ lúc tải lên tới lúc được cấp quyền đọc.<br>• Xác định chỗ áp dụng chặn truy cập công khai và chỗ ứng dụng cần xác minh quyền đọc CV. | 29/09/2026 | 29/09/2026 | [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/) |
| Thứ 4 | **Cấu hình Lambda**<br>• Đọc Lambda runtime, memory, timeout và Function URL.<br>• Phân biệt request đồng bộ, cold start và xử lý nền ở mức kiến trúc.<br>• Đối chiếu ảnh hưởng của bộ nhớ và thời gian chờ với cách Function URL nhận yêu cầu. | 30/09/2026 | 30/09/2026 | [AWS Lambda — CloudJourney](https://000022.awsfcaj.com/vi/) |
| Thứ 5 | **Thiết kế khóa DynamoDB**<br>• Đọc DynamoDB item, partition/sort key, GSI và on-demand.<br>• Lập ví dụ truy vấn theo tài khoản, công ty và tin tuyển dụng.<br>• Lấy truy vấn theo một công ty làm ví dụ để chọn khóa và chỉ mục phụ phù hợp. | 01/10/2026 | 01/10/2026 | [Amazon DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/) |
| Thứ 6 | **Công cụ và giám sát**<br>• Chuẩn bị Git, Node.js và CLI/SAM.<br>• Tìm hiểu phiên đăng nhập tạm thời, log/metric CloudWatch và cách kiểm tra cấu hình bằng lệnh chỉ đọc.<br>• Ghi nhóm lệnh kiểm tra phiên bản, cách dùng phiên tạm thời và nơi đọc nhật ký thực thi. | 02/10/2026 | 02/10/2026 | [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)<br>[AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)<br>[CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/) |

### Thành tựu đạt được

- Em đã xác định vai trò của IAM, S3, Lambda, DynamoDB và CloudWatch trong một ứng dụng có dữ liệu riêng tư.
- Em đã phác họa luồng lưu CV và các truy vấn theo tài khoản, công ty, tin tuyển dụng. Qua ví dụ này, em hiểu nên chọn khóa theo cách ứng dụng truy vấn dữ liệu.
- Em đã chuẩn bị danh sách công cụ và phân biệt phiên đăng nhập của người triển khai với vai trò thực thi của Lambda.
