---
title: "Tạo stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Tạo bucket triển khai

Đứng trong **Match-JD-CV**, dùng template **infra → artifacts.yaml**. Lệnh này tạo và thực thi change set của stack artifact. Chỉ chạy với tên lab còn trống đã chọn ở 5.4.1.

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name $ArtifactStack --region $env:AWS_REGION
if ($LASTEXITCODE -ne 0) { throw 'Artifact stack deployment failed.' }
$ArtifactBucket = aws cloudformation describe-stacks --stack-name $ArtifactStack --query "Stacks[0].Outputs[?OutputKey=='ArtifactBucketName'].OutputValue | [0]" --output text --no-cli-pager
if ($LASTEXITCODE -ne 0 -or -not $ArtifactBucket -or $ArtifactBucket -eq 'None') { throw 'ArtifactBucketName is missing.' }
$ArtifactBucket
```

### 2. Tìm tên bucket trên Console

Mở **CloudFormation → Stacks**, chọn stack artifact vừa tạo. Đợi **CREATE_COMPLETE**. Vào **Outputs**, dòng **ArtifactBucketName** phải khớp giá trị **$ArtifactBucket**. CloudFormation đặt tên bucket và cấu hình quyền riêng tư, mã hóa cùng vòng đời gói. Bạn sẽ dùng bucket này ngay ở [5.4.4 — Tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
