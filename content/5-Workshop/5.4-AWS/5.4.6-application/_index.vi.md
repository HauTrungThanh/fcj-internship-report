---
title: "Khởi tạo lab và mở website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Mở website hiện có

Trong **CloudFormation → Stacks → jd-match-cv-demo → Outputs**, chọn giá trị `FunctionUrl` để mở trang chủ. Trên thanh điều hướng, bấm **Việc làm**.

![Trang chủ và mục Việc làm](../../../../images/jd-match-cv/workshop/annotated/5-4-6-home.png)

Ở trang **Việc làm**, nhập từ khóa hoặc chọn bộ lọc **Vị trí tuyển dụng**, **Địa điểm** hay **Kinh nghiệm yêu cầu**. Chọn một tin trong danh sách để mở chi tiết.

![Ô tìm kiếm, bộ lọc và danh sách việc làm](../../../../images/jd-match-cv/workshop/annotated/5-4-6-jobs.png)

### 2. Kiểm tra cấu hình API Lambda

Trong **CloudFormation → Stacks → jd-match-cv-demo → Resources**, mở physical ID của **ApiFunction**. Trong Lambda, chọn **Configuration → General configuration** và xem **Memory: 512 MB**, **Timeout: 30 secs**.

![Menu General configuration, dung lượng bộ nhớ và timeout](../../../../images/jd-match-cv/workshop/annotated/5-4-6-api-configuration.png)

Trong menu bên trái, chọn **Function URL**. So sánh URL hiển thị với output `FunctionUrl` và kiểm tra **Auth type: NONE**. Backend vẫn kiểm tra phiên và quyền cho các chức năng cần đăng nhập.

![Menu Function URL và Auth type NONE](../../../../images/jd-match-cv/workshop/annotated/5-4-6-api-url.png)

Để đối chiếu cấu hình runtime, mở **Code → Runtime settings**. Giá trị mong đợi: **Node.js 22.x**, **x86_64** và handler `backend/lambda.handler`.

### 3. Kiểm tra truy cập công khai

Khách được xem việc làm và công ty. Các endpoint GET `/api/jobs` và `/api/companies` trả dữ liệu công khai; API hồ sơ, CV, đơn và HR cần phiên phù hợp. Dùng cửa sổ riêng tư truy cập `/api/profile` hoặc `/api/admin/jobs` khi chưa đăng nhập: kết quả cần kiểm tra là HTTP 401, không có dữ liệu riêng tư.

`AuthType: NONE` công khai Function URL ở lớp AWS; backend vẫn chịu trách nhiệm kiểm tra phiên và quyền. Không đổi sang public bucket hoặc tắt auth backend để demo. Nút đăng nhập nhanh local không phải cơ chế đăng nhập trên AWS. Email quên mật khẩu chưa hoạt động nếu chưa cấu hình nhà cung cấp email.

**Kết quả quan sát 30/11/2026:** trang chủ, catalogue và chi tiết JD hoạt động trên production; khách bấm ứng tuyển được chuyển tới đăng nhập. [Ca ứng viên có ảnh từng bước]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) đã nộp một PDF giả thành công. Cấu hình Lambda/Console đã thu ở trên; đối chiếu storage/worker và giới hạn HR được ghi riêng ở 5.4.8.

### Tài liệu tham khảo

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Entry point Lambda của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/lambda.mjs)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
