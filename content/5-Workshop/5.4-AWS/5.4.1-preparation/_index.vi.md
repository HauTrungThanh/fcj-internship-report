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

### 2. Chọn tên cho hai stack

Tìm **CloudFormation** từ ô tìm kiếm trên cùng.

![Chọn dịch vụ CloudFormation](../../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

Vào **Stacks** ở menu trái. Ghi lại hai tên bạn sẽ dùng:

| Tài nguyên | Tên mẫu |
| --- | --- |
| Stack artifact | **jd-match-cv-artifacts** |
| Stack ứng dụng và bảng DynamoDB | **jd-match-cv-demo** |

Nếu một trong hai stack đã tồn tại hoặc bảng **jd-match-cv-demo** đã có trong **DynamoDB → Tables**, chọn hậu tố cho cả hai tên, ví dụ **-thuchanh01**. Dùng đúng hai tên đó trong các bước tiếp theo.

Tiếp theo: [5.4.2 — Build và đóng gói trên máy]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}).
