---
title: "Xử lý nền với DynamoDB Streams và Lambda"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 3.2. </b> "
---

**Trạng thái:** Draft. **Ngày đăng:** [NEED USER INPUT]. **URL bài đã đăng:** [NEED USER INPUT]. **Ảnh bài đăng:** chưa có.

> Bản thảo, chưa đăng. Chưa có phép thử đầy đủ worker trên AWS để công bố kết quả.

## Vấn đề

Trích văn bản và đối chiếu CV có thể kéo dài thời gian trả lời request. Tách việc này sang worker giúp API nhận hồ sơ sớm hơn, nhưng phát sinh retry, event trùng và dữ liệu bị kẹt.

## Luồng phối hợp

API ghi metadata đơn vào DynamoDB. Streams phát sinh bản ghi, event source mapping gọi Lambda worker. Worker đọc CV từ S3, kiểm tra trạng thái và lưu kết quả bằng conditional update để tránh ghi đè không hợp lệ.

Luồng này có thể giao sự kiện nhiều lần. Worker cần thao tác idempotent, giữ snapshot tiêu chí gắn với đơn và phân biệt lỗi tạm thời với lỗi tệp cần xem thủ công. Chỉ retry mà không có giới hạn và quan sát sẽ khiến hồ sơ khó được xử lý dứt điểm.

## Quan sát và khôi phục

CloudWatch theo dõi lỗi, IteratorAge và queue lỗi. SQS failure destination hiện có lưu thông tin lỗi sau khi mapping hết retry hoặc quá tuổi; đây không phải hàng đợi đầu vào và không đồng nghĩa toàn bộ payload/CV được giữ để replay.

Một runbook cần chỉ rõ cách tìm application ID, kiểm tra object, đánh giá lỗi và chạy lại an toàn. Mình muốn học thêm từ anh chị và các bạn về cách thiết kế replay có kiểm soát mà vẫn giữ lịch sử xử lý.

## Tài liệu tham khảo

- [Lambda với DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [Xử lý lỗi stream mapping](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Conditional expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

#FirstCloudJourney #FirstCloudAIJourney #AWS #Serverless #AWSLambda #DynamoDB #AmazonSQS #CloudWatch
