---
title: "Tạo stack và bucket artifact"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Tạo stack artifact bằng CloudFormation Console

Nếu đã đến **Review and create** từ [5.4.1]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}), chuyển xuống bước **Review and create** bên dưới. Nếu chưa mở form, vào **CloudFormation → Stacks**, bấm **Create stack → With new resources (standard)**.

![Nút Create stack ở góc trên bên phải trang Stacks](../../../../images/jd-match-cv/workshop/annotated/5-4-1-open-create-stack.png)

Chọn **Choose an existing template (1) → Upload a template file (2)**.

![(1) Chọn template có sẵn; (2) chọn tải tệp template](../../../../images/jd-match-cv/workshop/annotated/5-4-1-choose-stack-template.png)

Bấm **Choose file (3)**. Trong cửa sổ chọn tệp của Windows, vào nơi bạn đã lưu mã nguồn, mở lần lượt **Match-JD-CV → infra**, chọn **artifacts.yaml** rồi bấm **Open**. Nếu cửa sổ đang mở đúng thư mục **Match-JD-CV**, bạn có thể dán đường dẫn tương đối sau vào ô **File name**:

```text
infra\artifacts.yaml
```

![(3) Bấm Choose file để mở cửa sổ chọn tệp](../../../../images/jd-match-cv/workshop/annotated/5-4-1-upload-artifacts-template.png)

Khi CloudFormation hiển thị tên tệp **artifacts.yaml**, bấm **Next (4)** ở góc dưới bên phải.

![CloudFormation đã nhận artifacts.yaml; bấm Next (4) để sang màn nhập tên stack](../../../../images/jd-match-cv/workshop/annotated/5-4-1-artifacts-template-selected.png)

Tại **Specify stack details**, ở phần **Provide a stack name**, nhập **jd-match-cv-artifacts** vào ô **Stack name**:

```text
jd-match-cv-artifacts
```

Nếu tên **jd-match-cv-artifacts** đã được dùng, thêm hậu tố riêng, ví dụ **jd-match-cv-artifacts-thuchanh01**, rồi dùng tên đó ở các bước sau.

Ở phần **Parameters**, không cần nhập thêm vì tệp **artifacts.yaml** không có tham số. Bấm **Next** ở góc dưới bên phải.

![Ô Stack name và nút Next trên màn Specify stack details](../../../../images/jd-match-cv/workshop/annotated/5-4-1-specify-stack-name.png)

Tại **Configure stack options**, giữ nguyên các tùy chọn mặc định cho stack artifact.

![Mục Configure stack options đang mở trong thanh bên trái](../../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options.png)

Kéo xuống cuối trang **Configure stack options** rồi bấm **Next** ở góc dưới bên phải để sang **Review and create**.

![Nút Next ở góc dưới bên phải của Configure stack options](../../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options-next.png)

Đến **Review and create**, kiểm tra tên stack và tệp template rồi bấm **Submit**.

### 2. Lấy tên bucket do stack tạo

Mở stack vừa tạo, chờ **CREATE_COMPLETE** trong **Events** hoặc **Stack info**. Chọn tab **Outputs**. Sao chép cột **Value** của dòng **ArtifactBucketName**. Đây là tên bucket nhận tệp ZIP ở bước sau.

![Tab Outputs và khóa ArtifactBucketName](../../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Tiếp theo: [5.4.4 — Tải gói và tạo stack website]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
