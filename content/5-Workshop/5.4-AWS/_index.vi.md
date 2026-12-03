---
title: "Triển khai website lên AWS"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

Bạn sẽ tạo hai stack ở **Asia Pacific (Singapore)**, nạp tin và tài khoản mẫu, rồi mở URL mới. Dùng cùng PowerShell tại thư mục **Match-JD-CV** từ [5.3]({{< relref "5-Workshop/5.3-Local" >}}) để giữ các biến giữa các bước.

| Mục | Thao tác | Kết quả |
| --- | --- | --- |
| 5.4.1 | [Chuẩn bị AWS]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | Đúng tài khoản, region và tên lab |
| 5.4.2 | [Build và đóng gói]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | Có gói backend, frontend và template hợp lệ |
| 5.4.3 | [Tạo stack artifact]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | Có bucket để SAM tải gói lên |
| 5.4.4 | [Tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | CloudFormation hoàn tất tạo hạ tầng |
| 5.4.5 | [Lấy đầu ra stack]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Có tên bảng, bucket CV và URL của bạn |
| 5.4.6 | [Nạp dữ liệu và mở web]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | Website AWS hiển thị tin mẫu |
| 5.4.7 | [Tạo và hiểu luồng review]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Worker nối với Streams ngay khi dựng stack |
| 5.4.8 | [Chạy ca kiểm thử]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Ứng viên nộp PDF, HR đổi trạng thái |
| 5.4.9 | [Xử lý lỗi nếu cần]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Tìm lỗi theo lớp và kiểm tra log |

Các ảnh từ hệ thống nhóm minh họa vị trí thao tác. Khi thực hành, dùng giá trị trong **Outputs** của stack bạn vừa tạo.
