---
title: "Tạo stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Tạo stack artifact bằng CloudFormation Console

Nếu đã đến **Specify stack details** từ [5.4.1]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}), chuyển xuống đoạn **Stack name** bên dưới. Nếu chưa mở form, vào **CloudFormation → Stacks**, bấm **Create stack → With new resources (standard)**.

![Nút Create stack ở góc trên bên phải trang Stacks](../../../../images/jd-match-cv/workshop/annotated/5-4-1-open-create-stack.png)

Chọn **Choose an existing template (1) → Upload a template file (2)**.

![(1) Chọn template có sẵn; (2) chọn tải tệp template](../../../../images/jd-match-cv/workshop/annotated/5-4-1-choose-stack-template.png)

Bấm **Choose file**, mở **Match-JD-CV** trong cửa sổ chọn tệp và dán đường dẫn vào ô **File name**:

```text
infra\artifacts.yaml
```

Bấm **Open → Next**. Tại **Specify stack details → Stack name**, nhập tên stack artifact đã chọn ở 5.4.1, ví dụ:

```text
jd-match-cv-artifacts
```

Bấm **Next**, giữ mặc định ở **Configure stack options** và bấm **Next**. Đến **Review and create**, kiểm tra tên stack và tệp template rồi bấm **Submit**.

### 2. Lấy tên bucket do stack tạo

Mở stack vừa tạo, chờ **CREATE_COMPLETE** trong **Events** hoặc **Stack info**. Chọn tab **Outputs**. Sao chép cột **Value** của dòng **ArtifactBucketName**. Đây là tên bucket nhận tệp ZIP ở bước sau.

![Tab Outputs và khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Tiếp theo: [5.4.4 — Tải gói và tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
