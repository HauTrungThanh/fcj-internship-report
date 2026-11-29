---
title: "Chia sẻ, đóng góp ý kiến"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 7. </b> "
---

### Đánh giá chung

JD Match CV kết nối kiến thức Công nghệ thông tin với một bài toán tuyển dụng cụ thể: quản lý tin, hồ sơ, quyền truy cập và trạng thái ứng tuyển. Phần frontend dùng React/TypeScript; backend Node.js làm việc với S3, DynamoDB và Lambda. Việc phân biệt môi trường local với AWS giúp xác định phần nào đã có kết quả kiểm tra và phần nào cần kiểm chứng tiếp.

### Những vấn đề rút ra từ dự án

Một trang web hiển thị đúng chưa đủ để kết luận hệ thống hoạt động đúng. Quyền xem hồ sơ phải được kiểm tra ở backend; CV cần giữ riêng tư; đơn ứng tuyển phải giữ phiên bản JD và CV để HR có thể đối chiếu về sau. Trạng thái tuyển dụng một chiều giúp hạn chế việc thay đổi làm mất dấu quá trình xử lý.

Về AWS, IAM execution role và quyền của tài khoản HR giải quyết hai phạm vi khác nhau. Role giới hạn Lambda được truy cập tài nguyên nào; logic ứng dụng quyết định HR được xem hồ sơ của công ty nào. Tương tự, stack UPDATE_COMPLETE chỉ xác nhận quá trình cập nhật hạ tầng, còn luồng nộp CV và worker cần được kiểm thử riêng.

Việc đối soát chi phí cũng cần xem cả lượng sử dụng và kỳ dữ liệu. Cost Explorer có độ trễ; số 0,00 USD tại thời điểm tra cứu không có nghĩa website sẽ không phát sinh phí khi số request, dung lượng CV và log tăng lên.

### Đề xuất và định hướng

Tôi muốn tiếp tục củng cố kiến thức IAM, xử lý bất đồng bộ và giám sát AWS; ưu tiên kiểm thử luồng ứng tuyển trên cloud trước khi bổ sung mô hình NLP. Những buổi trao đổi dựa trên source, sơ đồ và lỗi cụ thể sẽ giúp tôi giải thích được quyết định kỹ thuật và hiểu rõ hơn cách vận hành hệ thống.
