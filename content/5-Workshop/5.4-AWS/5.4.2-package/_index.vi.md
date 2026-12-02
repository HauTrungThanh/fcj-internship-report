---
title: "Kiểm tra và đóng gói ứng dụng"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Chạy kiểm tra local

Mở **PowerShell** ở thư mục gốc **Match-JD-CV**, rồi chạy `npm.cmd ci` để cài dependency theo lockfile. Nếu lệnh lỗi, xử lý lỗi trước khi tiếp tục.

Chạy `npm.cmd run check` để kiểm tra ESLint, TypeScript, test Node.js và build Vite. Trong ảnh chụp ngày 02/12/2026, phần test hiện **77 pass, 0 fail**.

![PowerShell: 77 bài kiểm thử đạt và 0 bài thất bại](../../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

Chạy `npm.cmd run check:security`. Tìm hai trường **checked** và **findings**. Trong ảnh, bộ quét kiểm tra **173 tệp** và **findings: []**.

![PowerShell: 173 tệp đã kiểm tra, không có finding](../../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

Bộ quét tìm mẫu rủi ro trong mã nguồn. Các ảnh ghi nhận kiểm tra local trên `feat/auth-profile-docs`, revision `f606681`.

### 2. Tạo gói Lambda

Mở **PowerShell** ở thư mục gốc **Match-JD-CV**. Chạy lệnh đóng gói và đợi dòng **AWS artifact ready: .aws-build**.

```powershell
npm.cmd run package:aws
```

Xem danh sách ở cấp đầu của gói. Tìm **dist**, **backend**, **shared**, **node_modules**, **package.json** và **package-lock.json**.

```powershell
Get-ChildItem -Name -LiteralPath .aws-build
```

Trong **dist**, kiểm tra **index.html** và **assets**. Trong **backend**, kiểm tra **lambda.mjs** và **review-worker.mjs**. Đối chiếu `CodeUri: ../.aws-build/` trong **infra → template.yaml**; gói không nên chứa dữ liệu CV thật, SQLite hoặc tệp xác thực.

Vẫn tại thư mục gốc, kiểm tra SAM template. Kết quả cần thấy là **infra/template.yaml is a valid SAM Template**.

```powershell
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

### 3. Ghi nhận trước upload

Lưu revision, thời gian build và manifest/hash của gói nếu có trong quy trình triển khai. Hai Lambda dùng chung CodeUri nhưng handler khác nhau. Chỉ đối chiếu hash với AWS sau khi được phép deploy; lần cập nhật report này không thay đổi AWS.

**Kết quả cần kiểm tra:** các lệnh đạt, frontend tồn tại, entry point đúng và template hợp lệ. Kiểm tra local chưa chứng minh quyền IAM, trigger hoặc luồng CV trên AWS hoạt động.

### Tài liệu tham khảo

- [Script đóng gói của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/scripts/package-aws.mjs)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [SAM validate](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-validate.html)
