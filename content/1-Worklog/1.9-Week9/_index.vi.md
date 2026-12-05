---
title: "Nhật ký tuần 9"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

**Chuyên đề:** Thiết kế hạ tầng và chuẩn bị triển khai AWS

### Mục tiêu trong tuần

Chuyển từ cấu hình local sang hạ tầng SAM có quyền, lưu trữ và cách rollback rõ ràng. Dành hai buổi đầu cho data access và tài nguyên, hai buổi sau cho bảo mật và đóng gói.

### Công việc hằng ngày

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
|---|---|---|---|---|
| Thứ 2 | **Truy vấn và chỉ mục**<br>• Lập access pattern DynamoDB và hai GSI scope/secondary.<br>• Rà khóa, projection và on-demand theo luồng job/account/company. | 16/11/2026 | 16/11/2026 | [Mẫu AWS SAM](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Thứ 3 | **Tài nguyên trong SAM**<br>• Đọc SAM cho Lambda API Node.js 22, Function URL, S3 private và log group.<br>• Phân biệt tài nguyên có trong template với hạ tầng dự kiến.<br>• Vẽ quan hệ giữa Function URL, Lambda, bảng DynamoDB, bucket và nhóm nhật ký. | 17/11/2026 | 17/11/2026 | [Mẫu AWS SAM](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Thứ 4 | **Quyền Lambda và S3**<br>• Rà execution role theo action/resource, Block Public Access và SSE-S3.<br>• Kiểm tra phân quyền ứng dụng khi Function URL dùng AuthType NONE.<br>• Tách việc URL nhận truy cập công khai khỏi việc API kiểm tra quyền thao tác. | 18/11/2026 | 18/11/2026 | [IAM — CloudJourney](https://000002.awsfcaj.com/vi/) |
| Thứ 5 | **Chuẩn bị gói triển khai**<br>• Chuẩn bị profile phiên tạm thời và gói build.<br>• Kiểm tra backend/shared, asset hash, biến cấu hình cần thiết và cách giữ secret ngoài Git.<br>• Rà bố cục gói khi mở ZIP và ghi thông tin cấu hình cần cung cấp khi triển khai. | 19/11/2026 | 19/11/2026 | [Hướng dẫn triển khai](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Thứ 6 | **Rà thay đổi và khôi phục**<br>• Rà change set, giả định chi phí, điều kiện dừng và rollback.<br>• Ghi thủ tục xin duyệt trước khi tạo hoặc cập nhật tài nguyên có phí.<br>• Đọc danh sách thay đổi, kiểm tra tài nguyên bị tác động và xác định phiên bản có thể khôi phục. | 20/11/2026 | 20/11/2026 | [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/) |

### Thành tựu đạt được

- Em đã đối chiếu mẫu SAM với kiến trúc Lambda, DynamoDB và S3, đồng thời lập trình tự chuẩn bị gói triển khai.
- Em đã rà quyền theo hành động và tài nguyên cho Lambda; em hiểu URL công khai không làm dữ liệu của ứng dụng tự động công khai.
- Em đã chuẩn bị các bước xem danh sách thay đổi và khôi phục trước khi cập nhật hạ tầng.
