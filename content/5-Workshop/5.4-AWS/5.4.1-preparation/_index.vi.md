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
node --version
npm.cmd --version
aws --version
sam --version
```

![Vị trí đọc phiên bản trong PowerShell](../../../../images/jd-match-cv/workshop/annotated/5-4-1-a-tool-versions-2026-12-02.png)

Ảnh minh họa vị trí đọc kết quả. Khi làm theo bài, chọn **Node.js 22 LTS**, từ **22.13.0**.

### 2. Chọn thông tin đăng nhập AWS

Nếu tổ chức dùng IAM Identity Center, chạy **aws configure sso --profile jdmatch-lab**, nhập URL/region SSO do quản trị viên cấp và chọn account/role lab; sau đó chạy **aws sso login --profile jdmatch-lab**. Nếu đã có profile triển khai được cấp sẵn, dùng tên profile đó thay cho **jdmatch-lab**. Dùng phiên PowerShell sạch, không nạp khóa từ một tài khoản khác.

```powershell
$env:AWS_PROFILE = 'jdmatch-lab'
$env:AWS_REGION = 'ap-southeast-1'
$env:AWS_DEFAULT_REGION = $env:AWS_REGION
aws sts get-caller-identity --no-cli-pager
```

Đối chiếu **Account** và **Arn** với tài khoản lab được cấp. Trong **AWS Management Console**, chọn cùng tài khoản và region **Asia Pacific (Singapore)**.

### 3. Đặt tên hai stack

```powershell
$ArtifactStack = 'jd-match-cv-artifacts'
$AppStack = 'jd-match-cv-demo'
$AdminEmail = 'hr.admin@jdmatch.example'
```

Trên Console, mở **CloudFormation → Stacks**. Nếu đã có stack cùng tên, thêm hậu tố riêng vào **cả hai tên** ở trên (ví dụ **-thuchanh01**). Trong **DynamoDB → Tables**, tên **$AppStack** cũng phải còn trống. Nếu sau này mở cửa sổ PowerShell mới, đặt lại đúng profile, region và tên đã dùng.

Tiếp theo: [5.4.2 — Build và đóng gói]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}).
