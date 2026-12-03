---
title: "Tự đánh giá"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 6. </b> "
---

Trong kỳ thực tập tại **Amazon Web Services Viet Nam Company Limited**, thuộc chương trình **Workforce Bootcamp - First Cloud AI Journey** từ **21/09/2026** đến **21/12/2026**, em tham gia phát triển **JD Match CV**, hệ thống hỗ trợ đăng tin tuyển dụng, quản lý hồ sơ ứng viên và đối chiếu CV với yêu cầu công việc. Đây là dịp để em vận dụng kiến thức ngành **Công nghệ Thông tin** tại **Đại học Quản lý và Công nghệ TP.HCM - UMT** vào một ứng dụng chạy trên AWS. Phần tự đánh giá ghi nhận công việc đến **03/12/2026**.

Điều khiến em hào hứng nhất là theo dõi một hồ sơ từ lúc ứng viên chọn CV và nộp đơn đến lúc HR cập nhật trạng thái và ứng viên nhìn thấy kết quả. Trong lần cập nhật minh chứng ngày 02/12, việc nhìn lại luồng này trên giao diện đang triển khai giúp em thấy ý nghĩa của từng quyết định kỹ thuật: CV được lưu riêng trong Amazon S3, còn dữ liệu đơn nằm trong Amazon DynamoDB. Khi làm phần phân quyền, em hiểu vì sao việc ẩn bộ lọc công ty trên giao diện chỉ giúp thao tác gọn hơn. Quyền xem hồ sơ của HR phải được kiểm tra ở máy chủ theo công ty phụ trách.

Em hài lòng với phần hướng dẫn triển khai vì tài liệu đi từ mã nguồn đến website hoạt động trên AWS, rồi chỉ cách dọn tài nguyên của lab. Khi rà từng bước, em gặp một chi tiết dễ bỏ sót: hai stack có thể cùng báo `DELETE_COMPLETE` nhưng bucket artifact vẫn còn do chính sách giữ lại. Chi tiết đó nhắc em rằng trách nhiệm với hệ thống còn kéo dài sau lúc đưa nó lên chạy. Bảng dưới đây ghi lại cách em tự đánh giá, gồm cả những điểm em cần tiếp tục rèn luyện.

| STT | Tiêu chí | Mô tả | Tốt | Khá | Trung bình |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------ | --- | --- | ---------- |
| 1 | **Kiến thức và kỹ năng chuyên môn** | Hiểu biết về ngành, áp dụng kiến thức vào thực tế, kỹ năng sử dụng công cụ, chất lượng công việc | ✅ | ☐ | ☐ |
| 2 | **Khả năng học hỏi** | Tiếp thu kiến thức mới, học hỏi nhanh | ☐ | ✅ | ☐ |
| 3 | **Chủ động** | Tự tìm hiểu, nhận nhiệm vụ mà không chờ chỉ dẫn | ☐ | ✅ | ☐ |
| 4 | **Tinh thần trách nhiệm** | Hoàn thành công việc đúng hạn, đảm bảo chất lượng | ✅ | ☐ | ☐ |
| 5 | **Kỷ luật** | Tuân thủ giờ giấc, nội quy, quy trình làm việc | ✅ | ☐ | ☐ |
| 6 | **Tính cầu tiến** | Sẵn sàng nhận feedback và cải thiện bản thân | ✅ | ☐ | ☐ |
| 7 | **Giao tiếp** | Trình bày ý tưởng, báo cáo công việc rõ ràng | ☐ | ✅ | ☐ |
| 8 | **Hợp tác nhóm** | Làm việc hiệu quả với đồng nghiệp, tham gia nhóm | ✅ | ☐ | ☐ |
| 9 | **Ứng xử chuyên nghiệp** | Tôn trọng đồng nghiệp, đối tác, môi trường làm việc | ✅ | ☐ | ☐ |
| 10 | **Tư duy giải quyết vấn đề** | Nhận diện vấn đề, đề xuất giải pháp, sáng tạo | ☐ | ✅ | ☐ |
| 11 | **Đóng góp vào dự án/tổ chức** | Hiệu quả công việc, sáng kiến cải tiến, ghi nhận từ team | ✅ | ☐ | ☐ |
| 12 | **Tổng thể** | Đánh giá chung về toàn bộ quá trình thực tập | ✅ | ☐ | ☐ |

### Cần cải thiện

- Em cần kiểm chứng kỹ hơn phạm vi quyền của từng tài khoản HR. Ảnh giao diện cho thấy luồng thao tác; kết quả kiểm tra phía máy chủ mới cho biết yêu cầu ngoài phạm vi công ty có bị từ chối hay không.
- Khi gặp lỗi, em sẽ ghi lại bước tái hiện, kết quả mong đợi và log liên quan trước khi hỏi anh chị hoặc trao đổi với nhóm. Cách này cũng giúp em chủ động đề xuất bước kiểm tra tiếp theo.
- Khi viết tài liệu, em muốn nhờ một người chưa làm lab đọc thử. Những chỗ họ phải đoán đang ở màn hình nào, nhập gì hoặc xem kết quả ở đâu sẽ là phần em sửa trước.
