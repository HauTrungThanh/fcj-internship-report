---
title: "Chuẩn bị công cụ và phiên AWS"
date: 2026-12-02T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Kiểm tra công cụ trong PowerShell

```powershell
git --version
```

```powershell
node --version
```

```powershell
npm.cmd --version
```

```powershell
aws --version
```

```powershell
sam --version
```

![Vị trí đọc phiên bản trong PowerShell](../../../../images/jd-match-cv/workshop/annotated/5-4-1-a-tool-versions-2026-12-02.png)

Ảnh minh họa vị trí đọc kết quả. Khi làm theo bài, chọn **Node.js 22 LTS**, từ **22.13.0**.

### 2. Chọn thông tin đăng nhập AWS

Nếu tổ chức dùng IAM Identity Center và chưa có profile lab, cấu hình **jdmatch-lab** rồi nhập URL và region SSO do quản trị viên cấp. Chọn account và role của lab khi được hỏi.

```powershell
aws configure sso --profile jdmatch-lab
```

Đăng nhập với profile SSO vừa cấu hình. Nếu đã có profile SSO, dùng tên profile của bạn trong lệnh sau.

```powershell
aws sso login --profile jdmatch-lab
```

Nếu đã được cấp profile dùng phương thức khác, chuyển thẳng tới bước đặt biến. Thay **jdmatch-lab** bằng đúng tên profile bạn dùng. Sao chép từng khung vào **cùng cửa sổ PowerShell**; mở cửa sổ mới sẽ phải đặt lại các biến.

```powershell
$env:AWS_PROFILE = 'jdmatch-lab'
```

```powershell
$env:AWS_REGION = 'ap-southeast-1'
```

```powershell
$env:AWS_DEFAULT_REGION = $env:AWS_REGION
```

```powershell
aws sts get-caller-identity --no-cli-pager
```

Đối chiếu **Account** và **Arn** với tài khoản lab được cấp. Trong **AWS Management Console**, chọn cùng tài khoản và region **Asia Pacific (Singapore)**.

### 3. Đặt tên hai stack

```powershell
$ArtifactStack = 'jd-match-cv-artifacts'
```

```powershell
$AppStack = 'jd-match-cv-demo'
```

```powershell
$AdminEmail = 'hr.admin@jdmatch.example'
```

Trên Console, mở **CloudFormation → Stacks**. Nếu đã có stack cùng tên, thêm hậu tố riêng vào **cả hai tên** ở trên (ví dụ **-thuchanh01**). Trong **DynamoDB → Tables**, tên **$AppStack** cũng phải còn trống. Nếu sau này mở cửa sổ PowerShell mới, đặt lại đúng profile, region và tên đã dùng.

Tiếp theo: [5.4.2 — Build và đóng gói]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}).
