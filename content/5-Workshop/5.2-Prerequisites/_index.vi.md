---
title: "Điều kiện tiên quyết"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
---

### 1. Cài công cụ trên Windows

| Công cụ | Dùng để làm gì |
| --- | --- |
| [Git](https://git-scm.com/downloads/win) | Clone mã nguồn |
| [Node.js 22 LTS](https://nodejs.org/en/download), từ 22.13.0, kèm npm | Build và chạy ứng dụng; cùng dòng runtime với Lambda |
| [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) | Dùng profile AWS và thao tác CloudFormation |
| [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html) | Xác thực template, tải gói và tạo change set |

Mở **PowerShell** mới sau khi cài. Local chỉ cần Git và Node.js/npm. Quy trình này không cần Docker.

### 2. Chuẩn bị tài khoản và CV mẫu

Dùng tài khoản AWS được phép tạo tài nguyên lab. Profile cần quyền triển khai CloudFormation, S3, Lambda, DynamoDB, IAM, SQS và CloudWatch; bước nạp mẫu cần quyền đọc và ghi bảng lab. Function URL mở từ Internet; các chức năng riêng vẫn cần đăng nhập ứng dụng.

Tạo CV giả một trang với các kỹ năng như HTML, CSS, JavaScript, React. Xuất **cv-mau.pdf** có chữ chọn được để thử worker. Dùng dữ liệu giả và [dọn lab]({{< relref "5-Workshop/5.6-Cleanup" >}}) sau khi thực hành.

Tiếp theo: [5.3 — Chạy local]({{< relref "5-Workshop/5.3-Local" >}}).
