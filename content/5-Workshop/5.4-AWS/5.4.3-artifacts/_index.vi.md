---
title: "Tạo stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Tạo bucket triển khai

Ở thư mục **Match-JD-CV**, dùng cửa sổ PowerShell đã chuẩn bị ở [5.4.1]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}). Bấm sao chép **từng khung**, dán vào PowerShell, nhấn **Enter** và đợi dấu nhắc trở lại trước khi sang khung kế tiếp. Nếu đang thấy dấu **`>>`**, nhấn **Ctrl+C** để hủy dòng nhập dở.

**Kiểm tra profile, region và tên stack trước:**

```powershell
Get-Item Env:AWS_PROFILE, Env:AWS_REGION, Variable:ArtifactStack
```

Kết quả cần có profile lab, region **ap-southeast-1** và đúng tên **ArtifactStack** bạn đã chọn. Nếu thiếu biến hoặc thấy **expected one argument** sau **--region** hay **--stack-name**, quay lại 5.4.1 để đặt lại biến trong chính cửa sổ này. Chỉ chạy lệnh tạo với tên stack lab còn trống.

**Tạo stack artifact từ template `infra/artifacts.yaml`:**

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name $ArtifactStack --region $env:AWS_REGION
```

Đợi lệnh báo tạo stack thành công. Nếu báo lỗi, xử lý lỗi trước khi lấy kết quả.

**Lấy tên bucket từ Outputs:**

```powershell
$ArtifactBucket = aws cloudformation describe-stacks --stack-name $ArtifactStack --region $env:AWS_REGION --query "Stacks[0].Outputs[?OutputKey=='ArtifactBucketName'].OutputValue | [0]" --output text --no-cli-pager
```

**In tên bucket vừa lưu:**

```powershell
$ArtifactBucket
```

Nếu không thấy tên hoặc thấy **None**, kiểm tra **Outputs → ArtifactBucketName** ở bước 2. Giữ cửa sổ PowerShell này để SAM ở 5.4.4 dùng lại **$ArtifactBucket**.

### 2. Tìm tên bucket trên Console

Trong AWS Console, mở **CloudFormation → Stacks**. Tìm đúng tên **$ArtifactStack** và đợi dòng này hiện **CREATE_COMPLETE**, rồi bấm vào tên stack.

![Ví dụ dòng stack artifact và trạng thái CREATE_COMPLETE trong CloudFormation](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-stack-row.png)

Trong trang chi tiết stack, mở **Outputs**. Ở dòng **ArtifactBucketName**, đọc cột **Value** và đối chiếu với **$ArtifactBucket** trong PowerShell. Nếu cột bị khuất, kéo thanh cuộn ngang sang phải.

![Tab Outputs và khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Giữ lại giá trị bucket cho [5.4.4 — Tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
