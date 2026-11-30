---
title: "Khởi tạo lab và mở website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Khởi tạo dữ liệu cho lab mới

`AdminEmail` trong template không tự tạo tài khoản với mật khẩu. Một lab trống cần seed trước khi nghiệm thu API. Chỉ chạy bước ghi dữ liệu này trên bảng/bucket lab riêng đã duyệt; môi trường đã seed không cần chạy lại.

Lấy đúng `TableName` và `CvBucketName` từ Outputs. Ví dụ dưới dùng tên bảng lab; thay `YOUR_APPROVED_CV_BUCKET` bằng output bucket thật trước khi chạy:

```powershell
$env:AWS_PROFILE = 'jdmatch-deploy'
$env:AWS_REGION = 'ap-southeast-1'
node scripts/seed-aws.mjs --table jd-match-cv-workshop --bucket YOUR_APPROVED_CV_BUCKET --admin-email hr.admin@jdmatch.example --seed-demo
```

Seed tạo dữ liệu giả và mật khẩu web ngẫu nhiên trong file local được bảo vệ. Không đưa file truy cập vào Git, chat hoặc ảnh báo cáo. Chạy lại seed không đặt lại mật khẩu account đã tồn tại; nếu mất file truy cập, dùng quy trình khôi phục riêng. Không nhập mật khẩu AWS vào form ứng dụng.

> **Ảnh 5.4.6-A — bổ sung sau:** Catalogue giả sau khởi tạo hoặc bản ghi tổng kết seed đã che thông tin truy cập. Không chụp file mật khẩu.

### 2. Xác minh API Lambda và Function URL

1. Từ **CloudFormation → Resources → ApiFunction**, mở Lambda.
2. Kiểm tra runtime Node.js 22, architecture x86_64, memory 512 MB, timeout 30 giây và update status thành công.
3. Trong **Configuration → Function URL**, đối chiếu URL với output `FunctionUrl`.
4. Kiểm tra handler là `backend/lambda.handler`. Frontend build và API cùng nằm trong gói của function này.
5. Mở URL bằng trình duyệt; vào trang việc làm, công ty và một JD.

> **Ảnh 5.4.6-B — bổ sung sau:** Cấu hình Lambda, Function URL và trang việc làm trên cùng origin. Không chụp toàn bộ Environment variables.

### 3. Kiểm tra truy cập công khai

Khách được xem việc làm và công ty. Các endpoint GET `/api/jobs` và `/api/companies` trả dữ liệu công khai; API hồ sơ, CV, đơn và HR cần phiên phù hợp. Dùng cửa sổ riêng tư truy cập `/api/profile` hoặc `/api/admin/jobs` khi chưa đăng nhập: kết quả cần kiểm tra là HTTP 401, không có dữ liệu riêng tư.

`AuthType: NONE` công khai Function URL ở lớp AWS; backend vẫn chịu trách nhiệm kiểm tra phiên và quyền. Không đổi sang public bucket hoặc tắt auth backend để demo. Nút đăng nhập nhanh local không phải cơ chế đăng nhập trên AWS. Email quên mật khẩu chưa hoạt động nếu chưa cấu hình nhà cung cấp email.

**Kết quả cần kiểm tra:** web/asset/API chạy trên URL của lab, catalogue đúng và khách bị chặn API riêng tư. Ghi nhận HTTP status và thời gian; chưa coi đây là thử tải hoặc kiểm thử worker.

### Tài liệu tham khảo

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Entry point Lambda của dự án](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/lambda.mjs)
- [Script seed của dự án](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/scripts/seed-aws.mjs)
