---
title: "Build và đóng gói ứng dụng"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Build từ repo vừa clone

Trong **Match-JD-CV**, chạy từng dòng. Nếu chưa cài dependency ở [5.3]({{< relref "5-Workshop/5.3-Local" >}}), chạy **npm.cmd ci --ignore-scripts** trước.

```powershell
npm.cmd run build
```

```powershell
npm.cmd run package:aws
```

```powershell
sam validate --lint --template-file infra/template.yaml --region $env:AWS_REGION
```

Bước build tạo **dist**. **package:aws** đóng gói giao diện, backend và dependency chạy thật vào **.aws-build**. Thấy **AWS artifact ready** và kết quả xác thực SAM thành công thì sang bước tiếp theo. Chạy lại build và package nếu đổi source.

### 2. Kiểm tra thêm khi muốn sửa mã

Chạy `npm.cmd run check` để kiểm tra lint, TypeScript, test và build.

```powershell
npm.cmd run check
```

![Đọc số bài kiểm thử đạt và thất bại](../../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

Chạy `npm.cmd run check:security` để rà các mẫu rủi ro trong source. Xem **findings**; kết quả ảnh thuộc lần chạy của nhóm.

```powershell
npm.cmd run check:security
```

![Vị trí xem findings](../../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

Tiếp theo: [5.4.3 — Tạo stack artifact]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}).
