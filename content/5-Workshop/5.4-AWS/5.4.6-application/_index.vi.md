---
title: "Nạp dữ liệu mẫu và mở website AWS"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Khởi tạo tài khoản và tin mẫu

Ở PowerShell trong **Match-JD-CV**, dùng **$Table** và **$CvBucket** vừa lấy từ stack mới. Chạy bước này trước khi mở website vì API cần tài khoản HR khởi tạo.

```powershell
node scripts/seed-aws.mjs --table $Table --bucket $CvBucket --admin-email $AdminEmail --seed-demo
```

Khi thấy **seeded: true** và số **jobs** lớn hơn 0, mở tệp **.local → aws-deploy → private → app-access.json** tại máy bạn. Dùng thông tin trong **candidate** để đăng nhập ứng viên, **recruiter** để đăng nhập HR. Script tự tạo mật khẩu riêng; tài khoản local ở 5.3 có mật khẩu khác. Nếu làm thêm một lab từ cùng repo, dùng một bản clone riêng để tệp này thuộc đúng lab.

### 2. Mở URL của lab

Trong PowerShell, mở URL đã lưu:

```powershell
Start-Process $Website
```

Hoặc mở **CloudFormation → stack ứng dụng → Outputs** rồi bấm **FunctionUrl**. Trang chủ mở trên HTTPS.

![Vị trí mục Việc làm trên trang chủ](../../../../images/jd-match-cv/workshop/annotated/5-4-6-home.png)

Bấm **Việc làm** và tìm **Frontend Developer Intern** của **Mạch số Studio**. Nếu danh sách rỗng hoặc API lỗi, kiểm tra kết quả nạp mẫu và tài nguyên ở [5.4.9]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}).

![Vị trí ô tìm kiếm và danh sách tin tuyển dụng](../../../../images/jd-match-cv/workshop/annotated/5-4-6-jobs.png)

Tiếp theo: [5.4.7 — Luồng review]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) và [5.4.8 — Thử nộp CV]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}).
