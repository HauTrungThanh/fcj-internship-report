---
title: "Nhật ký tuần 4"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

**Chuyên đề:** Khung React, đăng nhập và phân quyền

### Mục tiêu trong tuần

Dành hai buổi cho khung giao diện và ba buổi cho phiên đăng nhập, phân quyền và rà lỗi. Giữ luồng xem công khai độc lập với luồng ứng tuyển.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Tổ chức mã giao diện**<br>• Tổ chức frontend theo feature, shared component và styles.<br>• Cấu hình môi trường local, routing và lệnh build.<br>• Tách thành phần dùng chung khỏi các màn hình riêng của ứng viên và HR. | 12/10/2026 | 12/10/2026 | [Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV) |
| Thứ 3 | **Biểu mẫu tài khoản**<br>• Dựng layout khách, ứng viên và HR.<br>• Làm trang đăng nhập/đăng ký, thông báo lỗi và điều hướng trở lại JD đã chọn.<br>• Đối chiếu trường hợp khách chọn ứng tuyển rồi phải đăng nhập mới quay về đúng tin. | 13/10/2026 | 13/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 4 | **Quản lý phiên**<br>• Xử lý băm mật khẩu, phiên và cookie HttpOnly.<br>• Kiểm tra remember me, đăng xuất và thông báo quên mật khẩu theo chức năng máy chủ hỗ trợ. | 14/10/2026 | 14/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 5 | **Phân quyền phía máy chủ**<br>• Áp dụng ma trận quyền ở API.<br>• Kiểm tra role, quyền sở hữu dữ liệu và phạm vi công ty, kể cả khi người dùng gọi API trực tiếp.<br>• Phân biệt quyền theo vai trò, quyền sở hữu hồ sơ và tư cách thành viên công ty. | 15/10/2026 | 15/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 6 | **Rà luồng đăng nhập**<br>• Rà luồng khách, ứng viên và HR, phiên hết hạn và đường dẫn riêng tư.<br>• Sửa lỗi điều hướng và kiểm tra responsive của form.<br>• So sánh hành vi khi tài khoản đủ quyền, thiếu quyền và không còn phiên. | 16/10/2026 | 16/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Chiến lược kiểm thử dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |

### Thành tựu đạt được

- Em đã xây dựng khung React và luồng đăng nhập, đăng ký, quay lại tin đang xem.
- Em đã đưa kiểm tra phiên, quyền sở hữu và phạm vi công ty vào API. Em hiểu rằng ẩn nút trên giao diện không đủ để ngăn truy cập dữ liệu riêng tư.
- Em đã đối chiếu luồng hết phiên và thiếu quyền với các màn hình tương ứng.
