---
title: "Tạo stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Tạo stack artifact bằng CloudFormation Console

Trong **AWS Console → CloudFormation → Stacks**, ở góc phải phía trên, chọn **Create stack → With new resources (standard)**.

![Nút Create stack trên thanh thao tác phía trên](../../../../images/jd-match-cv/workshop/annotated/5-4-3-create-stack-menu.png)

Ở **Specify template**, chọn **Choose an existing template → Upload a template file → Choose file**. Chọn **Match-JD-CV → infra → artifacts.yaml** rồi bấm **Next**.

Ở **Specify stack details**, nhập tên stack artifact đã chọn ở 5.4.1. Giữ mặc định trên **Configure stack options** và chọn **Next**. Tới **Review and create**, kiểm tra tên stack rồi bấm **Submit**.

### 2. Lấy tên bucket do stack tạo

Mở stack vừa tạo, chờ **CREATE_COMPLETE** trong **Events** hoặc **Stack info**. Chọn tab **Outputs**. Sao chép cột **Value** của dòng **ArtifactBucketName**. Đây là tên bucket nhận tệp ZIP ở bước sau.

![Tab Outputs và khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Tiếp theo: [5.4.4 — Tải gói và tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
