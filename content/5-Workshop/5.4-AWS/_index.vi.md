---
title: "Hướng dẫn triển khai AWS"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

### Mục tiêu

Mục này mô tả cách rà và cập nhật website AWS hiện có bằng mã nguồn từ repo dự án riêng [Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV), revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. Quy trình dùng stack và website đã có; không tạo host thứ hai, không tạo stack lab thay thế và không chạy seed lên dữ liệu hiện tại.

Chỉ người được chủ tài khoản AWS ủy quyền mới thực hiện thao tác làm thay đổi tài nguyên. Trước khi tiếp tục, kiểm tra đúng account, `ap-southeast-1`, stack và change set. Ảnh cần ghi lại đúng màn hình và kết quả của lần thao tác được mô tả.

### Trình tự thực hiện

| Mục | Nội dung | Đầu ra cần kiểm tra |
| --- | --- | --- |
| 5.4.1 | [Chuẩn bị mã nguồn, công cụ và phiên AWS]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | Repo/revision mới, version công cụ, account và region đúng |
| 5.4.2 | [Kiểm tra và đóng gói ứng dụng]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | Kiểm tra local, package mới, SAM template hợp lệ |
| 5.4.3 | [Xác minh bucket artifact hiện có]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | Đúng artifact bucket, quyền và retention đã kiểm tra |
| 5.4.4 | [Rà và cập nhật stack bằng change set]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | Thay đổi đúng phạm vi, không có replacement ngoài kế hoạch |
| 5.4.5 | [Xác minh DynamoDB, S3 và IAM]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Tài nguyên hiện có, quyền và dữ liệu được đối chiếu |
| 5.4.6 | [Mở website và xác minh API]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | Website hiện có và Function URL cùng một hệ thống |
| 5.4.7 | [Xác minh worker bất đồng bộ]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Mapping, retry, failure destination và logs |
| 5.4.8 | [Đối chiếu luồng end-to-end]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Kết quả được phân biệt rõ theo revision và ngày kiểm tra |
| 5.4.9 | [Giám sát và xử lý sự cố]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Logs, alarms, giới hạn và đường dừng an toàn |

### Phạm vi hệ thống

Website hiện chạy tại Singapore, `ap-southeast-1`, trên stack `jd-match-cv-demo`; stack artifact là `jd-match-cv-artifacts`. Tên này nhận diện hệ thống đã có, không phải đề xuất tạo thêm. Mỗi lần cập nhật phải dùng thay đổi đã rà trên stack mục tiêu, giữ nguyên resource và dữ liệu ngoài phạm vi. Không bấm **Create stack**, không chạy seed, không đổi IAM hoặc cấu hình runtime nếu change set không giải thích được.

| Thành phần | Vai trò cần xác minh |
| --- | --- |
| API Lambda / Function URL | Phục vụ frontend/API; backend vẫn kiểm tra phiên và quyền ứng dụng |
| DynamoDB | Metadata công ty, tin tuyển dụng, hồ sơ và đơn theo access pattern của ứng dụng |
| S3 CV/logo | Lưu trữ riêng tư; kiểm tra Block Public Access, mã hóa và policy |
| Review worker | Xử lý bất đồng bộ nếu được bật trên stack |
| SQS / CloudWatch | Failure destination, logs và alarm theo cấu hình đã triển khai |

Không suy ra giá trị tham số từ tên stack. Đối chiếu template trong repo tại revision được đóng gói với trạng thái stack hiện tại trước khi lập change set. Hạ tầng đang chạy có thể có giá trị được giữ từ lần triển khai trước.

### Chụp và thêm ảnh minh họa

Khi chụp, đưa đúng khu vực đang hướng dẫn vào khung hình và giữ lại đủ tiêu đề, menu hoặc tên stack để người xem biết mình đang ở đâu. Chọn khung dọc hay ngang theo nội dung; ưu tiên chữ và kết quả đọc rõ, không lấy cả màn hình nếu phần cần xem quá nhỏ. Với màn hình có nhiều bước, đánh số thứ tự bằng vòng tròn viền rỗng. Dùng khung chữ nhật viền rỗng để khoanh đúng nút hoặc kết quả cần chú ý. Sau đó chèn ảnh ngay dưới bước tương ứng. Không phóng ảnh nhỏ đến mức vỡ nét, không ghép nhiều màn hình khiến chữ khó đọc.

Ảnh hiện trạng stack có sẵn là ảnh ngày **29/11/2026**. Ảnh commit/version terminal và ảnh change set mới còn thiếu; chúng phải được chụp từ kết quả thật. Che account ID, ARN, email đăng nhập, username, token và dữ liệu cá nhân. Không chụp Environment variables, mật khẩu, mã MFA, credential cache hoặc CV thật.

### Tài liệu tham khảo

- [Repo Match-JD-CV tại revision được hướng dẫn](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
