---
title: "Nhật ký tuần 10"
date: 2026-11-30T00:00:00+07:00
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
---

**Chuyên đề:** Xử lý bất đồng bộ, giám sát và hiệu năng tài nguyên

### Mục tiêu trong tuần

Dành ba buổi cho worker, dữ liệu trùng và xử lý lỗi; hai buổi còn lại cho vận hành và asset. Kiểm tra rõ luồng DynamoDB Streams, Lambda worker và SQS nhận lỗi.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Kích hoạt xử lý CV**<br>• Thiết kế trạng thái xử lý đơn và event DynamoDB Streams kích hoạt Lambda worker.<br>• Xác định snapshot rubric/CV cần dùng khi chấm.<br>• Tách phản hồi nộp hồ sơ khỏi thời gian chạy tác vụ trích xuất và chấm. | 23/11/2026 | 23/11/2026 | [Luồng xử lý CV](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md) |
| Thứ 3 | **An toàn khi xử lý lại**<br>• Rà worker với role riêng, retry và event trùng.<br>• Kiểm tra điều kiện cập nhật kết quả để không ghi đè trạng thái mới hơn. | 24/11/2026 | 24/11/2026 | [Lambda, DynamoDB và xử lý serverless — CloudJourney](https://000078.awsfcaj.com/vi/) |
| Thứ 4 | **Luồng lỗi và cảnh báo**<br>• Thiết kế xử lý bản ghi lỗi, SQS failure destination và ba CloudWatch alarm.<br>• Phân biệt hàng đợi nhận lỗi với queue xử lý chính.<br>• SQS tiếp nhận bản ghi lỗi sau khi xử lý thất bại; CloudWatch theo dõi lỗi, độ trễ và hàng đợi. | 25/11/2026 | 25/11/2026 | [SQS/SNS — CloudJourney](https://000077.awsfcaj.com/vi/) |
| Thứ 5 | **Nhật ký và lưu giữ**<br>• Lập runbook xem log/metric, giữ log 7 ngày và artifact 30 ngày.<br>• Đối chiếu cấu hình với stack, chuẩn bị kiểm tra nhỏ có giới hạn. | 26/11/2026 | 26/11/2026 | [CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/)<br>[Hướng dẫn triển khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Thứ 6 | **Hiệu năng tài nguyên tĩnh**<br>• Rà ảnh WebP nhiều kích thước, cache asset theo hash và Brotli/gzip.<br>• Xác định chỉ số cần đo trước/sau, không suy kết quả từ tốc độ chạy local.<br>• Tách dung lượng ảnh, nén truyền tải và số lần trình duyệt quay lại yêu cầu tài nguyên. | 27/11/2026 | 27/11/2026 | [Hiệu năng tài nguyên tĩnh và giới hạn](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md)<br>[Mã nguồn JD Match CV](https://github.com/HauTrungThanh/Match-JD-CV) |

### Thành tựu đạt được

- Em đã mô tả được đường đi từ DynamoDB Streams đến Lambda xử lý CV và đến SQS khi sự kiện thất bại.
- Em đã rà điều kiện xử lý lặp và cách theo dõi lỗi, bản ghi tồn đọng, nhật ký của worker.
- Em hiểu cách dùng WebP, Brotli và bộ đệm theo tên tệp có mã băm; mức cải thiện cần được đo riêng trên bản triển khai.
