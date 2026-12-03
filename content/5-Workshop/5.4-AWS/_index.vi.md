---
title: "Triển khai website lên AWS"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

Dùng **AWS Management Console** để tạo hai stack, tải gói lên S3 và mở website. Các lệnh trên máy chỉ dùng để lấy mã nguồn, chạy local và chuẩn bị gói. Khi cần nạp tin và tài khoản mẫu, mở **AWS CloudShell** ngay trong Console.

| Mục | Thao tác | Kết quả |
| --- | --- | --- |
| 5.4.1 | [Chuẩn bị Console]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | Đúng tài khoản, region và tên lab |
| 5.4.2 | [Build và đóng gói trên máy]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | Có ZIP chứa mã Lambda |
| 5.4.3 | [Tạo bucket chứa gói]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | Stack artifact đạt CREATE_COMPLETE |
| 5.4.4 | [Tải ZIP và tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | Stack ứng dụng đạt CREATE_COMPLETE |
| 5.4.5 | [Lấy thông tin trong Outputs]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Tên bảng, bucket CV và URL của lab |
| 5.4.6 | [Nạp dữ liệu và mở web]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | Website của bạn hiển thị tin mẫu |
| 5.4.7 | [Luồng review CV]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Worker nối với DynamoDB Streams |
| 5.4.8 | [Chạy ca kiểm thử]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Ứng viên nộp PDF, HR đổi trạng thái |
| 5.4.9 | [Xử lý lỗi]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Xem Events và log đúng tài nguyên |

Ảnh hệ thống nhóm minh họa vị trí các mục trên Console. Khi điền tên tài nguyên, lấy giá trị từ stack của bạn.
