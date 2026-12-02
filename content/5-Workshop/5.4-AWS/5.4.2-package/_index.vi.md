---
title: "Kiểm tra và đóng gói ứng dụng"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Chạy kiểm tra local

Tại gốc checkout ứng dụng, chạy lần lượt; dừng nếu một lệnh lỗi:

```powershell
npm.cmd ci
npm.cmd run check
npm.cmd run check:security
```

`check` gồm ESLint, TypeScript, test Node.js và build Vite. `check:security` tìm một số mẫu rủi ro trong mã nguồn, không thay thế kiểm thử bảo mật toàn diện. Ảnh bên dưới ghi nhận lần chạy ngày 02/12/2026 trên `feat/auth-profile-docs`, revision `f606681`.

![Ảnh 5.4.2-A — 77 bài kiểm thử đạt](../../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

**Ảnh 5.4.2-A — Kết quả `npm.cmd run check`.** Lần chạy trên `feat/auth-profile-docs`, revision `f606681`, có 77/77 bài kiểm thử đạt. Đây là kiểm tra local, không phải xác nhận đã deploy AWS.

Lần lượt chạy bước kiểm tra mẫu bảo mật rồi đọc output ngay bên dưới:

![Ảnh 5.4.2-B — security check trên PowerShell](../../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

**Ảnh 5.4.2-B — Kết quả `npm.cmd run check:security`.** Bộ quét đã kiểm tra 173 tệp, không có finding. Output cũng nêu rõ phạm vi giới hạn: tìm mẫu có độ tin cậy cao, không in giá trị bí mật và không khẳng định đây là rà soát bảo mật toàn diện.

### 2. Tạo gói Lambda

```powershell
npm.cmd run package:aws
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

Script `scripts/package-aws.mjs` tạo `.aws-build` từ danh sách module runtime, thư mục `dist` và dependency cần chạy. Đây là cách đóng gói hiện có; không tự chuyển sang quy trình `sam build` khác khi chưa đối chiếu cấu trúc.

| Thành phần trong gói | Mục đích |
| --- | --- |
| `dist/index.html`, `dist/assets` | Frontend React đã build |
| `backend/lambda.mjs` | Entry point của API Lambda |
| `backend/review-worker.mjs` | Entry point của worker |
| Backend/shared runtime modules | API, quyền, lưu trữ, parser và business logic |
| Runtime dependencies | Thư viện AWS SDK và xử lý tài liệu |

Đối chiếu `CodeUri: ../.aws-build/` trong template. Kiểm tra gói không có `.local`, SQLite, CV thật, credential hoặc file truy cập demo. Không mở các file chứa bí mật để chụp ảnh.

![Ảnh 5.4.2-C — các mục trong gói Lambda và kết quả SAM validation](../../../../images/jd-match-cv/workshop/5-4-2-b-package-sam-2026-12-01.svg)

**Ảnh 5.4.2-C — Gói Lambda và kiểm tra template.** Gói local được tạo từ revision `f606681`; file `infra/template.yaml` cùng Git blob với `main` tại `d350ca3`. SAM validation đạt. Danh sách gói và kết quả validation không chứng minh stack đã được deploy.

### 3. Ghi nhận trước upload

Lưu revision, thời gian build và manifest/hash của gói nếu có trong quy trình triển khai. Hai Lambda dùng chung CodeUri nhưng handler khác nhau. Chỉ đối chiếu hash với AWS sau khi được phép deploy; lần cập nhật report này không thay đổi AWS. Gói trong ảnh thuộc feature revision `f606681`, không xem là gói của `main`.

**Kết quả cần kiểm tra:** các lệnh đạt, frontend tồn tại, entry point đúng và template hợp lệ. Kiểm tra local chưa chứng minh quyền IAM, trigger hoặc luồng CV trên AWS hoạt động.

### Tài liệu tham khảo

- [Script đóng gói của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/scripts/package-aws.mjs)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [SAM validate](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-validate.html)
