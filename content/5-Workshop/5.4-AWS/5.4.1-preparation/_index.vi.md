---
title: "Chuẩn bị AWS Management Console"
date: 2026-12-02T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Đăng nhập và chọn khu vực

Mở [AWS Management Console](https://console.aws.amazon.com/), đăng nhập vào tài khoản lab được cấp. Kiểm tra tên tài khoản ở góc phải trên cùng. Mở menu Region ngay cạnh đó và chọn **Asia Pacific (Singapore)**, mã **ap-southeast-1**. Console và CloudShell ở các bước sau phải dùng cùng tài khoản và region.

![Menu khu vực trên thanh công cụ AWS Console đang chọn Asia Pacific (Singapore)](../../../../images/jd-match-cv/workshop/annotated/5-4-1-console-singapore-region.png)

### 2. Mở màn tạo stack và chọn template

Tìm **CloudFormation** bằng ô tìm kiếm trên thanh công cụ AWS.

![Chọn dịch vụ CloudFormation](../../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

Trong **CloudFormation**, chọn **Stacks** ở menu trái. Bấm **Create stack** ở góc trên bên phải rồi chọn **With new resources (standard)**.

![Nút Create stack ở góc trên bên phải trang Stacks](../../../../images/jd-match-cv/workshop/annotated/5-4-1-open-create-stack.png)

Ở màn **Create stack**, tại **Prepare template** chọn **Choose an existing template (1)**. Kéo xuống **Template source**, chọn **Upload a template file (2)**.

![(1) Chọn template có sẵn; (2) chọn tải tệp template](../../../../images/jd-match-cv/workshop/annotated/5-4-1-choose-stack-template.png)

Bấm **Choose file (3)**. Trong cửa sổ chọn tệp của Windows, vào nơi bạn đã lưu mã nguồn, mở lần lượt **Match-JD-CV → infra**, chọn **artifacts.yaml** rồi bấm **Open**. Nếu cửa sổ đang mở đúng thư mục **Match-JD-CV**, bạn có thể dán đường dẫn tương đối sau vào ô **File name**:

```text
infra\artifacts.yaml
```

![(3) Bấm Choose file để mở cửa sổ chọn tệp](../../../../images/jd-match-cv/workshop/annotated/5-4-1-upload-artifacts-template.png)

Khi CloudFormation hiển thị tên tệp **artifacts.yaml**, bấm **Next (4)** ở góc dưới bên phải.

![CloudFormation đã nhận artifacts.yaml; bấm Next (4) để sang màn nhập tên stack](../../../../images/jd-match-cv/workshop/annotated/5-4-1-artifacts-template-selected.png)

Ở màn **Specify stack details**, dán tên dưới đây vào ô **Stack name** của **stack artifact**:

```text
jd-match-cv-artifacts
```

Ghi lại tên mẫu dành cho **stack ứng dụng**. Tên này dùng cho cả **Stack name** và **TableName** ở [5.4.4]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}):

```text
jd-match-cv-demo
```

Nếu một trong hai tên stack đã tồn tại hoặc tên bảng đã có trong **DynamoDB → Tables**, thêm hậu tố riêng cho cả hai tên, ví dụ **-thuchanh01**, rồi dùng cùng bộ tên ở các mục sau.

Sau khi nhập **Stack name** ở **Specify stack details**, bấm **Next**. Tại **Configure stack options**, giữ nguyên các tùy chọn mặc định cho stack artifact.

![Mục Configure stack options đang mở trong thanh bên trái](../../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options.png)

Kéo xuống cuối trang **Configure stack options** rồi bấm **Next** ở góc dưới bên phải để sang **Review and create**.

![Nút Next ở góc dưới bên phải của Configure stack options](../../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options-next.png)

Bạn có thể giữ tab CloudFormation ở màn **Review and create**, làm [5.4.2 — Build và đóng gói trên máy]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}), rồi quay lại [5.4.3 — Tạo stack artifact]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) để bấm **Submit**.
