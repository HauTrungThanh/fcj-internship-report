---
title: "Tổng quan Workshop"
date: 2026-11-30T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
---

Bạn sẽ chạy cùng một mã nguồn ở hai nơi:

| Môi trường | Website | Dữ liệu |
| --- | --- | --- |
| Máy cá nhân | Node.js phục vụ giao diện và API | SQLite và tệp local |
| AWS | Lambda phục vụ giao diện và API qua Function URL | DynamoDB và S3 riêng tư |

Stack **jd-match-cv-artifacts** tạo bucket chứa gói triển khai. Stack **jd-match-cv-demo** tạo website, kho dữ liệu và luồng **DynamoDB Streams → Lambda review**, với SQS nhận bản ghi xử lý lỗi. Mỗi môi trường có dữ liệu mẫu riêng.

**Hoàn thành khi:** web local hiển thị tin mẫu; hai stack AWS mới đạt **CREATE_COMPLETE**; URL trong **Outputs** mở được web; ứng viên nộp PDF và thấy trạng thái sau khi HR cập nhật.

Bắt đầu ở [5.2 — Điều kiện tiên quyết]({{< relref "5-Workshop/5.2-Prerequisites" >}}).
