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

Trong AWS Console, mở **CloudFormation → Stacks**. Tìm đúng tên **$ArtifactStack** và đợi dòng này hiện **CREATE_COMPLETE**, rồi bấm vào tên stack.

![Ví dụ dòng stack artifact và trạng thái CREATE_COMPLETE trong CloudFormation](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-stack-row.png)

Trong trang chi tiết stack, mở **Outputs**. Ở dòng **ArtifactBucketName**, đọc cột **Value** và đối chiếu với **$ArtifactBucket** trong PowerShell. Nếu cột bị khuất, kéo thanh cuộn ngang sang phải.

![Tab Outputs và khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Giữ lại giá trị bucket cho [5.4.4 — Tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
