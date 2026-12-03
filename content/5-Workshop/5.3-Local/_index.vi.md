---
title: "Clone, build và chạy local"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.3. </b> "
---

### 1. Tạo thư mục và clone

Mở **PowerShell**. Chạy từng dòng. Có thể đổi **$HOME\workshops** thành thư mục có quyền ghi, như **D:\FCJ**. Mốc commit bên dưới là bản công khai dùng xuyên suốt workshop.

```powershell
New-Item -ItemType Directory -Path "$HOME\workshops" -Force
```

```powershell
Set-Location "$HOME\workshops"
```

```powershell
git clone https://github.com/HauTrungThanh/Match-JD-CV.git
```

```powershell
Set-Location Match-JD-CV
```

```powershell
git switch --detach 0dd11ef787d884475cca59b8dee3d38e0ce78331
```

```powershell
git rev-parse HEAD
```

### 2. Cài thư viện và chạy demo

Đứng trong **Match-JD-CV**, cạnh **package.json**:

```powershell
npm.cmd ci --ignore-scripts
```

```powershell
npm.cmd run demo
```

Mở [http://127.0.0.1:4175/](http://127.0.0.1:4175/), chọn **Việc làm** rồi mở một tin mẫu. Nếu muốn đăng nhập, xem tệp **candidate-access.txt** hoặc **admin-access.txt** trong **.local → demo-ui**.

### 3. Chuyển sang AWS

Ấn **Ctrl+C** để dừng demo. Giữ nguyên thư mục **Match-JD-CV** và sang [5.4.1 — Chuẩn bị AWS]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}). Bạn sẽ build lại từ cùng source và tạo dữ liệu mẫu riêng trên AWS.
