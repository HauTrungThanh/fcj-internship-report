---
title: "Kiểm tra worker bất đồng bộ"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 5.4.7. </b> "
---

### 1. Theo dõi đúng luồng xử lý

Khi `EnableAsyncReview=true`, API lưu CV PDF vào S3 và tạo item đơn ứng tuyển có `reviewState=pending`, snapshot JD và bộ tiêu chí. DynamoDB Streams phát sự kiện INSERT. Event source mapping lọc khóa `application:` và gọi worker. Worker đọc item và CV, đối chiếu theo snapshot, rồi cập nhật `reviewState` thành `completed` hoặc `manual` cùng `reviewedAt`.

Trạng thái review và mốc tuyển dụng là hai trường độc lập. Kết quả đối chiếu không tự tuyển hoặc loại ứng viên. Worker hiện xử lý PDF; DOCX đi theo hướng HR xem thủ công. Đây là đối chiếu từ khóa/rubric, chưa phải NLP hay OCR.

### 2. Kiểm tra Lambda và trigger

Trong **CloudFormation → Stacks → jd-match-cv-demo → Resources**, mở **ReviewWorker** qua cột **Physical ID**. Trong Lambda, chọn **Code** rồi cuộn tới **Runtime settings**. Kiểm tra **Node.js 22.x**, handler `backend/review-worker.handler` và **x86_64**.

![Runtime, handler và kiến trúc của worker](../../../../images/jd-match-cv/workshop/annotated/5-4-7-worker-runtime.png)

Chọn **Configuration → General configuration**. Đối chiếu **Memory: 512 MB** và **Timeout: 1 min**.

![Bộ nhớ và timeout của worker](../../../../images/jd-match-cv/workshop/annotated/5-4-7-worker-configuration.png)

Trong menu **Configuration**, chọn **Triggers**. Tìm trigger DynamoDB, kiểm tra **state: Enabled**, rồi bấm **Details**.

![Menu Triggers, trạng thái Enabled và nút Details](../../../../images/jd-match-cv/workshop/annotated/5-4-5-lambda-trigger.png)

Trong **Details**, đối chiếu **Batch size: 1**, **Last processing result: OK**, **Maximum age of record: 3600**, **Retry attempts: 3**, **Report batch item failures: Yes** và **Starting position: TRIM_HORIZON**.

![Batch, trạng thái xử lý, retry và tuổi bản ghi trong Details](../../../../images/jd-match-cv/workshop/annotated/5-4-7-trigger-details.png)

Cũng ở **Details**, đối chiếu bộ lọc INSERT trên khóa `application:` và **On-failure destination** với template. Đích thất bại phải là queue của stack.

### 3. Kiểm tra failure queue

Trong **Amazon SQS → Queues**, tìm queue từ output `ReviewFailureQueueUrl`. Đọc **Messages available** và **Messages in flight** trên dòng queue; ảnh ghi nhận cả hai là **0** tại lúc chụp.

![Dòng failure queue và số message](../../../../images/jd-match-cv/workshop/annotated/5-4-7-queue-list.png)

Mở queue rồi xem chi tiết cấu hình. Kiểm tra **Message retention period: 14 Days** và mã hóa **Amazon SQS key (SSE-SQS)**. Kiểm tra policy TLS-only ở mục **Access policy**.

![Mã hóa SSE-SQS và thời gian giữ message 14 ngày](../../../../images/jd-match-cv/workshop/annotated/5-4-7-queue-configuration.png)

Queue nhận metadata của sự kiện thất bại sau khi vượt giới hạn retry hoặc tuổi bản ghi. Đây không phải hàng đợi đầu vào của luồng CV; khi đối chiếu, giữ nguyên các message hiện có.

### 4. Chuẩn bị đối chiếu E2E

Trước khi nộp CV giả ở mục sau, ghi mốc thời gian và kiểm tra **Lambda → Monitor → View CloudWatch logs** của worker. Sau khi nộp, đối chiếu item đơn, `fileKey`, phiên bản tiêu chí và trạng thái cuối. API và worker có request ID riêng; không ghép chúng thành một request ID duy nhất.

**Kết quả cần kiểm tra:** mapping đúng và worker có thể xử lý đơn PDF của lần thử. Mapping Enabled hoặc queue rỗng khi chưa có đơn không chứng minh worker đã chạy. Lần thu 30/11 đã có item `reviewState=completed`, object S3 khớp checksum và invocation worker cùng cửa sổ thời gian; xem 5.4.8-C. Chưa chạy lỗi/retry/recovery drill.

### Tài liệu tham khảo

- [Lambda với DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [Xử lý lỗi DynamoDB event source](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Worker của dự án](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/review-worker.mjs)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
- [SQS/SNS — CloudJourney](https://000077.awsfcaj.com/vi/)
