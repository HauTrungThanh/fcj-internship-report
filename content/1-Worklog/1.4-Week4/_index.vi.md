---
title: "Nhật ký tuần 4"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

**Khoảng thời gian:** 12/10/2026–18/10/2026

**Chuyên đề:** Khung React, đăng nhập và phân quyền

### Mục tiêu trong tuần

Dành hai buổi cho khung giao diện và ba buổi cho phiên đăng nhập, phân quyền và rà lỗi. Giữ luồng xem công khai độc lập với luồng ứng tuyển.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Tổ chức frontend theo feature, shared component và styles; cấu hình môi trường local, routing và lệnh build. | 12/10/2026 | 12/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Thứ 3 | Dựng layout khách, ứng viên và HR; làm trang đăng nhập/đăng ký, thông báo lỗi và điều hướng trở lại JD đã chọn. | 13/10/2026 | 13/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 4 | Xử lý băm mật khẩu, phiên và cookie HttpOnly; kiểm tra remember me, đăng xuất và thông báo quên mật khẩu theo khả năng backend. | 14/10/2026 | 14/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 5 | Áp dụng ma trận quyền ở API; kiểm tra role, quyền sở hữu dữ liệu và phạm vi công ty, kể cả khi người dùng gọi API trực tiếp. | 15/10/2026 | 15/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 6 | Rà luồng khách, ứng viên và HR, phiên hết hạn và đường dẫn riêng tư; sửa lỗi điều hướng và kiểm tra responsive của form. | 16/10/2026 | 16/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Khung giao diện React và luồng truy cập theo vai trò.
- Bảng kiểm tra đăng nhập, phiên hết hạn, quyền API và điều hướng; frontend không thay thế kiểm tra quyền phía server.

**Đối chiếu ngày 30/11/2026:** Source backend có logic phiên và phân quyền. Log R55 ngày 30/11 ghi kết quả regression của phiên bản hiện tại.

[Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Tài liệu tham khảo

- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
