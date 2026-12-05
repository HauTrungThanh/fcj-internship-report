---
title: "Nhật ký tuần 8"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 1.8. </b> "
---

**Chuyên đề:** Quy trình HR, nhiều thành viên và giao tiếp ứng tuyển

### Mục tiêu trong tuần

Hoàn thiện quy trình xử lý đơn sau khi có CV và kết quả đối chiếu. Dành hai buổi cho trạng thái một chiều và đồng bộ, hai buổi cho quyền theo công ty.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Cập nhật trạng thái đơn**<br>• Thiết kế thanh trạng thái có các mốc thẳng hàng.<br>• Hỗ trợ chuyển bước bằng một lần bấm và chặn chuyển lùi ở backend.<br>• Rà cả cách hiển thị các mốc và quy tắc chuyển trạng thái trong API. | 09/11/2026 | 09/11/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 3 | **Đồng bộ giữa hai vai trò**<br>• Đồng bộ trạng thái giữa HR và ứng viên.<br>• Kiểm tra cạnh tranh cập nhật và khả năng mở JD, hồ sơ chỉ xem, CV đúng đơn. | 10/11/2026 | 10/11/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Chiến lược kiểm thử dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Thứ 4 | **Thành viên công ty**<br>• Tách thông tin cá nhân HR với hồ sơ công ty.<br>• Xử lý nhiều HR trong cùng công ty, lời mời và quyền truy cập dữ liệu.<br>• Giữ thông tin cá nhân riêng với hồ sơ công ty; phạm vi thao tác dựa vào tư cách thành viên. | 11/11/2026 | 11/11/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thứ 5 | **Giới hạn của HR**<br>• Rà quyền HR theo công ty và theo đơn.<br>• Thêm bộ lọc vị trí cho tài khoản demo nhưng giữ truy vấn tài khoản thật đúng phạm vi.<br>• Đối chiếu bộ lọc vị trí với truy vấn chỉ trả về đơn thuộc công ty phù hợp. | 12/11/2026 | 12/11/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 6 | **Thông báo và giao diện**<br>• Sắp xếp đoạn chat theo bên gửi và khoảng cách.<br>• Đưa thông báo tuyển dụng lên trên, rà thư viện CV và chế độ sáng/tối. | 13/11/2026 | 13/11/2026 | [Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV)<br>[Hướng dẫn triển khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |

### Thành tựu đạt được

- Em đã bổ sung luồng cập nhật trạng thái và thông báo để ứng viên theo dõi tiến độ sau khi HR thao tác.
- Em đã tách thông tin HR khỏi hồ sơ công ty và đối chiếu phạm vi xem hồ sơ theo tư cách thành viên.
- Em hiểu bộ lọc vị trí chỉ hỗ trợ tìm kiếm; API vẫn phải kiểm tra công ty và đơn mà tài khoản được phép mở.
