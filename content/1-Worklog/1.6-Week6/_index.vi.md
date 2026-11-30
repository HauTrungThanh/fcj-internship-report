---
title: "Nhật ký tuần 6"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

**Khoảng thời gian:** 26/10/2026–01/11/2026

**Chuyên đề:** Nộp CV, lưu trữ riêng tư và hồ sơ ứng viên

### Mục tiêu trong tuần

Ưu tiên luồng CV an toàn trước khi tính điểm: đăng nhập, kiểm tra tệp, lưu riêng tư và gắn đúng đơn. Hai buổi giữa tuần dành cho upload và quyền truy cập.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Nối nút ứng tuyển với phiên đăng nhập và JD đang xem; cho ứng viên xem danh sách đơn và mở lại JD để đối chiếu. | 26/10/2026 | 26/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 3 | Xử lý upload PDF tối đa 3 MB: kiểm tra kiểu tệp, dung lượng và nội dung không hợp lệ; chuẩn bị PDF giả cho các ca lỗi. | 27/10/2026 | 27/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 4 | Tách file CV trong S3 private khỏi metadata DynamoDB; kiểm tra chủ sở hữu, phạm vi công ty và quyền đọc file theo đơn ứng tuyển. | 28/10/2026 | 28/10/2026 | [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) |
| Thứ 5 | Gắn snapshot JD/CV vào đơn, xử lý nộp lặp và lỗi giữa các bước; kiểm tra người dùng không đọc được CV của tài khoản khác. | 29/10/2026 | 29/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 6 | Tổ chức hồ sơ ở chế độ xem, nút chỉnh sửa riêng và thư viện CV ở ngoài form; giữ tùy chọn gợi ý công việc mặc định tắt. | 30/10/2026 | 30/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Luồng nộp PDF, metadata ứng tuyển và quyền đọc CV theo đơn.
- Trang hồ sơ, thư viện CV và bảng ca lỗi upload; dữ liệu demo không chứa CV cá nhân.

**Đối chiếu ngày 30/11/2026:** API và bản local hiện tại có luồng hồ sơ/CV; R55 là kết quả kiểm tra local ngày 30/11. Kiểm thử cloud có đăng nhập và worker xuyên suốt chưa được xác nhận trong bằng chứng hiện có.

[Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Tài liệu tham khảo

- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
