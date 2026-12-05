---
title: "Nhật ký tuần 6"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

**Chuyên đề:** Nộp CV, lưu trữ riêng tư và hồ sơ ứng viên

### Mục tiêu trong tuần

Ưu tiên luồng CV an toàn trước khi tính điểm: đăng nhập, kiểm tra tệp, lưu riêng tư và gắn đúng đơn. Hai buổi giữa tuần dành cho upload và quyền truy cập.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Điều hướng ứng tuyển**<br>• Nối nút ứng tuyển với phiên đăng nhập và JD đang xem.<br>• Cho ứng viên xem danh sách đơn và mở lại JD để đối chiếu. | 26/10/2026 | 26/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 3 | **Kiểm tra PDF tải lên**<br>• Xử lý upload PDF tối đa 3 MB: kiểm tra kiểu tệp, dung lượng và nội dung không hợp lệ.<br>• Chuẩn bị PDF giả cho các ca lỗi. | 27/10/2026 | 27/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Chiến lược kiểm thử dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Thứ 4 | **Phân tách tệp và dữ liệu**<br>• Tách file CV trong S3 private khỏi metadata DynamoDB.<br>• Kiểm tra chủ sở hữu, phạm vi công ty và quyền đọc file theo đơn ứng tuyển.<br>• S3 lưu nội dung tệp; DynamoDB lưu mã tham chiếu và thông tin gắn với đơn. | 28/10/2026 | 28/10/2026 | [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/) |
| Thứ 5 | **Cố định phiên bản đã nộp**<br>• Gắn snapshot JD/CV vào đơn, xử lý nộp lặp và lỗi giữa các bước.<br>• Kiểm tra người dùng không đọc được CV của tài khoản khác.<br>• Tách việc nộp lại yêu cầu khỏi việc tạo thêm đơn; kiểm tra quyền đọc theo chủ hồ sơ. | 29/10/2026 | 29/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 6 | **Hồ sơ và thư viện CV**<br>• Tổ chức hồ sơ ở chế độ xem, nút chỉnh sửa riêng và thư viện CV ở ngoài form.<br>• Giữ tùy chọn gợi ý công việc mặc định tắt. | 30/10/2026 | 30/10/2026 | [Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV) |

### Thành tựu đạt được

- Em đã triển khai luồng nộp PDF và ghi nhận đúng phiên bản CV/JD gắn với đơn.
- Em đã tách nội dung tệp trong S3 riêng tư khỏi siêu dữ liệu DynamoDB và kiểm soát quyền đọc theo đơn.
- Em hiểu sự khác nhau giữa cập nhật CV trong thư viện và thay đổi CV đã nộp. Việc chỉnh hồ sơ không được sửa dữ liệu của đơn cũ.
