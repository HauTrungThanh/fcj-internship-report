---
title: "Nhật ký tuần 5"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
---

**Chuyên đề:** Tin tuyển dụng, công ty và bộ lọc

### Mục tiêu trong tuần

Xây luồng đăng tin và tra cứu trên cùng data contract. Tách thẻ tóm tắt với trang chi tiết, đồng thời dành một buổi riêng cho bộ lọc và một buổi cho kiểm tra dữ liệu công khai.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Biểu mẫu đăng tin**<br>• Làm form HR nhập vị trí, mô tả, yêu cầu, quyền lợi, địa điểm và giờ làm việc.<br>• Bổ sung publishedAt và applicationDeadline.<br>• Tách ngày đăng khỏi hạn ứng tuyển để hai mốc không thay đổi lẫn nhau. | 19/10/2026 | 19/10/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 3 | **Dữ liệu tin và công ty**<br>• Chuẩn bị dữ liệu demo nhiều công ty, nhiều vị trí và nhóm không yêu cầu kinh nghiệm.<br>• Tách danh sách công ty khỏi trang giới thiệu chi tiết. | 20/10/2026 | 20/10/2026 | [Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV)<br>[Hướng dẫn triển khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Thứ 4 | **Thẻ việc làm và chi tiết**<br>• Dựng Job Card gọn và trang chi tiết.<br>• Giữ danh sách hai cột desktop, năm hàng mỗi trang và liên kết tới trang cuối.<br>• Đối chiếu khả năng tìm trang cuối và khả năng đọc trên màn hình hẹp. | 21/10/2026 | 21/10/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 5 | **Tìm kiếm và phân trang**<br>• Kết hợp tìm kiếm, bộ lọc vị trí/kinh nghiệm và phân trang.<br>• Xử lý không có kết quả, nội dung dài và múi giờ Asia/Ho_Chi_Minh. | 22/10/2026 | 22/10/2026 | [Đặc tả API tuyển dụng công khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thứ 6 | **Phạm vi dữ liệu công khai**<br>• Rà public serializer của danh sách và chi tiết.<br>• Không trả rubric, ownerId hoặc dữ liệu ứng viên.<br>• Kiểm tra ngày đăng không đổi khi sửa JD. | 23/10/2026 | 23/10/2026 | [API ứng dụng](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |

### Thành tựu đạt được

- Em đã hoàn thiện luồng HR đăng tin và khách xem danh sách, chi tiết việc làm, thông tin công ty và bộ lọc.
- Em đã xác định cách giữ ổn định ngày đăng khi sửa tin và tách hạn ứng tuyển thành trường riêng.
- Em hiểu API công khai chỉ nên trả trường cần dùng. Rubric, mã chủ sở hữu và hồ sơ ứng viên không thuộc dữ liệu dành cho khách.
