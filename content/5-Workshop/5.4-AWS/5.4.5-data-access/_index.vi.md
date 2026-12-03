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

Ở cùng cửa sổ PowerShell, chạy:

```powershell
function Get-LabOutput($Key) {
    $value = aws cloudformation describe-stacks --stack-name $AppStack --query "Stacks[0].Outputs[?OutputKey=='$Key'].OutputValue | [0]" --output text --no-cli-pager
    if ($LASTEXITCODE -ne 0 -or -not $value -or $value -eq 'None') { throw "Missing stack output: $Key" }
    $value
}
$Table = Get-LabOutput 'TableName'
$CvBucket = Get-LabOutput 'CvBucketName'
$Website = Get-LabOutput 'FunctionUrl'
```

Giữ lại ba biến cho [5.4.6 — Nạp dữ liệu và mở website]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}).
