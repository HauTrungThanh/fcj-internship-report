---
title: "Khởi tạo lab và mở website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Mở website hiện có

Không chạy seed, tạo account HR, hoặc ghi dữ liệu lên website hiện có để lấy ảnh. Người phụ trách account mở URL đã xác nhận trong CloudFormation Outputs; mục này chỉ kiểm tra màn hình công khai và cấu hình đọc được.

**Ảnh 5.4.6-A — catalogue website hiện có, chụp 30/11/2026.** Ảnh lịch sử cho thấy dữ liệu giả đã có; không chạy lại seed.

1. Trong CloudFormation, mở **Stacks → `jd-match-cv-demo` → Outputs**; chọn giá trị `FunctionUrl`. Nếu URL không khớp website được duyệt, dừng.
2. Mở URL trong trình duyệt. Trang chủ giới thiệu luồng việc làm và ứng tuyển.

![Trang chủ JD Match CV trên production](../../../../images/jd-match-cv/e2e-2026-11-30/01-public-home.jpg)

3. Chọn **Việc làm** trên thanh điều hướng. Chờ danh sách tải xong; ảnh lịch sử ghi nhận **54 vị trí** ngày 30/11/2026.
4. Nhập từ khóa hoặc dùng bộ lọc **Vị trí tuyển dụng**, **Địa điểm**, **Kinh nghiệm yêu cầu**; mở một tin để xem chi tiết. Không gửi form hoặc tải CV ở mục chỉ đọc này.

![Bộ lọc và danh sách việc làm đã tải trên production](../../../../images/jd-match-cv/e2e-2026-11-30/02-public-jobs.jpg)

### 2. Xác minh API Lambda và Function URL

1. Mở **CloudFormation → Stacks → `jd-match-cv-demo` → Resources**. Chọn physical ID của `ApiFunction` để mở Lambda.
2. Kiểm tra runtime Node.js 22, architecture x86_64, memory 512 MB, timeout 30 giây và update status thành công.
3. Trong **Configuration → Function URL**, đối chiếu URL với output `FunctionUrl`.
4. Kiểm tra handler là `backend/lambda.handler`. Frontend build và API cùng nằm trong gói của function này.
5. Mở URL bằng trình duyệt; vào trang việc làm, công ty và một JD.

**Ảnh 5.4.6-B — cấu hình API và Function URL thực tế.**

1. Trong Lambda `jd-match-cv-demo-api`, chọn **Code → Runtime settings**: Node.js **22.x**, handler `backend/lambda.handler`, **x86_64**.
2. Chọn **Configuration → General configuration**: **512 MB**, timeout **30 giây**.
3. Chọn **Function URL**: URL trùng website đã mở ở bước 1, Auth type **NONE**. Quyền nghiệp vụ vẫn do backend kiểm tra. Không mở Environment variables.

![API runtime và handler / API runtime and handler](../../../../images/jd-match-cv/e2e-2026-11-30/32-api-runtime.jpg)

![API memory và timeout / API memory and timeout](../../../../images/jd-match-cv/e2e-2026-11-30/33-api-general-configuration.jpg)

![Function URL cùng origin / Same-origin Function URL](../../../../images/jd-match-cv/e2e-2026-11-30/34-api-function-url.jpg)

### 3. Kiểm tra truy cập công khai

Khách được xem việc làm và công ty. Các endpoint GET `/api/jobs` và `/api/companies` trả dữ liệu công khai; API hồ sơ, CV, đơn và HR cần phiên phù hợp. Dùng cửa sổ riêng tư truy cập `/api/profile` hoặc `/api/admin/jobs` khi chưa đăng nhập: kết quả cần kiểm tra là HTTP 401, không có dữ liệu riêng tư.

`AuthType: NONE` công khai Function URL ở lớp AWS; backend vẫn chịu trách nhiệm kiểm tra phiên và quyền. Không đổi sang public bucket hoặc tắt auth backend để demo. Nút đăng nhập nhanh local không phải cơ chế đăng nhập trên AWS. Email quên mật khẩu chưa hoạt động nếu chưa cấu hình nhà cung cấp email.

**Kết quả quan sát 30/11/2026:** trang chủ, catalogue và chi tiết JD hoạt động trên production; khách bấm ứng tuyển được chuyển tới đăng nhập. [Ca ứng viên có ảnh từng bước]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) đã nộp một PDF giả thành công. Cấu hình Lambda/Console đã thu ở trên; đối chiếu storage/worker và giới hạn HR được ghi riêng ở 5.4.8.

### Tài liệu tham khảo

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Entry point Lambda của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/lambda.mjs)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
