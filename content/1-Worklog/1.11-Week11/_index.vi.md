---
title: "Nhật ký tuần 11"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Chuyên đề:** Kiểm chứng hệ thống và cập nhật hướng dẫn kiểm thử xuyên suốt

### Mục tiêu trong tuần

Tổng hợp mã nguồn, nhật ký kiểm thử và dữ liệu AWS để hoàn thiện bản báo cáo. Đối chiếu phạm vi kiểm tra trên máy và trên AWS, rà chất lượng tài liệu và chuẩn bị hồ sơ bàn giao.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Tổng hợp nghiệm thu**<br>• Tổng hợp R55: kiểm tra chuẩn mã, kiểu dữ liệu, 77 bài kiểm thử và kết quả đóng gói.<br>• Tổng hợp W62: cập nhật hai hàm Lambda, đạt 16/16 phép kiểm tra công khai.<br>• Đối soát Cost Explorer, hoàn thiện báo cáo tiếng Anh và tiếng Việt và xuất bản GitHub Pages.<br>• Tách kết quả chạy trên máy khỏi 16 kiểm tra đọc trên AWS để người xem không suy rộng kết quả. | 30/11/2026 | 30/11/2026 | [Chiến lược kiểm thử dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Thứ 3 | **Rà nguồn ảnh**<br>• Đối chiếu ảnh minh chứng với phiên bản chạy trên máy và trên AWS.<br>• Chụp bổ sung các màn hình còn thiếu bằng dữ liệu giả và che thông tin nhạy cảm. | 01/12/2026 | 01/12/2026 | [Hướng dẫn triển khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)<br>[Luồng xử lý CV](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md) |
| Thứ 4 | **Đồng bộ kiểm thử xuyên suốt**<br>• Đồng bộ ảnh hướng dẫn thư viện CV, đổi tên, chọn CV và xem đơn đã nộp theo giao diện đang chạy.<br>• Đối chiếu cách chấm CV hiện tại với cơ chế của dự án tham khảo để chuẩn bị thử nghiệm riêng. | 02/12/2026 | 02/12/2026 | [Hướng dẫn E2E]({{< relref "5-Workshop/5.4-AWS/5.4.7-end-to-end" >}})<br>[Cơ chế chấm điểm tham khảo](https://github.com/thaikhang113/cv_jd_mapping/blob/main/backend/app/services/matching.py#L140) |
| Thứ 5 | **Đối chiếu chi phí**<br>• Rà bản lưu Cost Explorer để xác định kỳ dữ liệu, vùng và phạm vi tài khoản.<br>• Đối chiếu với khối lượng sử dụng giả định và đơn giá trong AWS Pricing Calculator. | 03/12/2026 | 03/12/2026 | [Bản lưu số liệu Cost Explorer](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)<br>[Dự toán trên AWS Pricing Calculator](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) |
| Thứ 6 | **Rà hai bản báo cáo**<br>• Rà liên kết, ảnh, sơ đồ, ba bài viết nhóm và chức năng chuyển ngôn ngữ.<br>• Sửa sai lệch nội dung và lưu lại danh sách kiểm tra bàn giao.<br>• Rà liên kết giữa các mục và danh sách nội dung phải có trong hồ sơ nộp. | 04/12/2026 | 04/12/2026 | [Mã nguồn báo cáo FCAJ](https://github.com/HauTrungThanh/fcj-internship-report) |
| Thứ 7 | **Nghiệm thu và ước tính chi phí theo tải**<br>• Dùng ảnh chụp thật của PowerShell, Billing và Calculator để minh họa kết quả.<br>• Tách số tiền đã ghi nhận, chi phí duy trì và chi phí theo ba kịch bản tải. Đối chiếu nhu cầu xử lý với hạn mức AWS công bố. | 05/12/2026 | 05/12/2026 | [Nghiệm thu và dự toán chi phí]({{< relref "5-Workshop/5.5-Verification" >}}) |

### Thành tựu đạt được

- Em đã tổng hợp minh chứng kiểm tra ứng dụng và đồng bộ ảnh hướng dẫn ứng viên, HR ở hai bản báo cáo. Em ghi riêng giới hạn từng ca kiểm thử; các ảnh không xác nhận toàn bộ quyền truy cập chéo công ty hay mức tải.
- Em đã phân biệt chi phí hiển thị trong Billing, chi phí duy trì dự kiến và chi phí tăng theo tải. Qua các mốc 500, 1.000 và 5.000 lượt, em hiểu cùng số lượt truy cập mỗi ngày có thể tạo áp lực rất khác khi truy cập dồn cùng lúc.
- Em đã đối chiếu cách chấm theo kỹ năng, kinh nghiệm, địa điểm và độ tương đồng TF-IDF/cosine với bộ tiêu chí hiện tại để định hướng thử nghiệm tìm bằng chứng theo từng tiêu chí. Chưa tích hợp hoặc triển khai mô hình.
