---
title: "Lấy tên tài nguyên và URL của lab"
date: 2026-12-01T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Mở Outputs của stack ứng dụng

Trong **CloudFormation → Stacks**, chọn **stack ứng dụng** vừa tạo, rồi mở **Outputs**. Lấy **TableName**, **CvBucketName** và **FunctionUrl**. DynamoDB, S3 và IAM đã được tạo và nối bằng template, nên bạn có thể dùng ngay các giá trị này.

![Vị trí tab Outputs và các khóa đầu ra](../../../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

### 2. Lưu các đầu ra vào PowerShell

Đứng trong cùng cửa sổ PowerShell, đọc **Outputs** của stack ứng dụng. Nếu AWS báo lỗi, kiểm tra lại tên stack, profile và region trước khi chạy tiếp.

```powershell
$LabOutputs = (aws cloudformation describe-stacks --stack-name $AppStack --region $env:AWS_REGION --query 'Stacks[0].Outputs' --output json --no-cli-pager | Out-String) | ConvertFrom-Json
```

Gán từng đầu ra vào một biến riêng:

```powershell
$Table = ($LabOutputs | Where-Object OutputKey -eq 'TableName').OutputValue
```

```powershell
$CvBucket = ($LabOutputs | Where-Object OutputKey -eq 'CvBucketName').OutputValue
```

```powershell
$Website = ($LabOutputs | Where-Object OutputKey -eq 'FunctionUrl').OutputValue
```

Kiểm tra cả ba biến đều có giá trị trước khi sang 5.4.6:

```powershell
Get-Variable -Name Table,CvBucket,Website | Format-Table Name,Value -AutoSize
```

Giữ lại ba biến cho [5.4.6 — Nạp dữ liệu và mở website]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}).
