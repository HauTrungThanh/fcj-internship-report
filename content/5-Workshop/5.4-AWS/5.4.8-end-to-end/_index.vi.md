---
title: "Kiểm thử end-to-end"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

### 1. Chuẩn bị một tình huống có thể đối chiếu

Thực hiện sau khi được duyệt kiểm thử ghi dữ liệu trên lab. Giới hạn ban đầu: một ứng viên giả, một HR của đúng công ty, một JD và một CV PDF có thể chọn văn bản. Không chạy vòng lặp hoặc nhiều người đồng thời. Ghi thời gian theo Asia/Ho_Chi_Minh và UTC để đối chiếu CloudWatch.

HR tạo hoặc chọn một tin đang Published, còn hạn nộp và có tiêu chí hợp lệ. Dùng vị trí “Frontend Developer — Workshop” nếu cần tin riêng. CV giả có tên “Ứng viên Workshop”, thông tin liên hệ thuộc `.example`, không có dữ liệu cá nhân. Ví dụ nội dung để xuất PDF:

```text
Workshop Candidate — synthetic CV for testing only.
Built a React and TypeScript application for managing sample job listings.
Implemented form validation and worked with a Node.js API.
Designed sample data and deployed a learning application using AWS Lambda.
This document contains fictional experience and must not be used for recruitment.
```

Chọn từ khóa theo JD do HR quản lý để biết phần nào cần xuất hiện trong kết quả. Không đặt trước điểm số kỳ vọng nếu chưa đối chiếu rubric. Kiểm tra định dạng và kích thước theo giới hạn upload thực tế của form.

> **Ảnh 5.4.8-A — bổ sung sau:** JD lab và thông tin file PDF giả trước khi nộp. Ảnh tiêu chí nội bộ chỉ dùng ở phần minh chứng HR, không phải màn hình ứng viên.

### 2. Kiểm tra ứng viên nộp hồ sơ

1. Mở cửa sổ khách, xem JD và kiểm tra nút ứng tuyển yêu cầu đăng nhập.
2. Đăng ký/đăng nhập bằng tài khoản ứng viên lab, không dùng tài khoản AWS.
3. Mở đúng JD, chọn PDF giả và nộp một lần.
4. Trong Network của trình duyệt, ghi HTTP status và thời gian của request nộp; che cookie, token và request body trước khi chụp.
5. Mở **Đơn đã nộp**, kiểm tra đúng JD, công ty, thời gian và trạng thái tuyển dụng ban đầu.

> **Ảnh 5.4.8-B — bổ sung sau:** Thao tác nộp thành công và đơn xuất hiện phía ứng viên, chỉ dùng dữ liệu giả.

### 3. Đối chiếu S3, DynamoDB và worker

Trong **DynamoDB → Tables → bảng lab → Explore table items**, tìm đúng khóa `application:` của đơn vừa tạo. Chỉ đọc item lab này, không chụp toàn bộ bảng hoặc session. Đối chiếu `jobId`, `candidateId`, `fileKey`, `criteriaVersion`, `criteriaSnapshot`, `jobSnapshot` và `submittedAt`.

Mở **S3 → bucket CV → cv/**, đối chiếu object với `fileKey`, kích thước và mã hóa. Tiếp theo kiểm tra CloudWatch của API và worker trong đúng khoảng thời gian. Đọc lại item để kiểm tra `reviewedAt` và `reviewState` cuối. Worker có thể chạy quá nhanh để chụp `pending`; không dừng trigger hoặc dựng ảnh trạng thái trung gian chỉ để đủ hình.

PDF có văn bản phù hợp có thể được review thành `completed`; nếu parser không đọc được hoặc nội dung quá ít, `manual` là nhánh xử lý cần HR xem. Không ghi `manual` thành điểm 0 hoặc kết luận ứng viên không đủ năng lực.

> **Ảnh 5.4.8-C — bổ sung sau:** Cùng một đơn được đối chiếu giữa item DynamoDB, object S3 và log worker; che trường không cần công bố.

### 4. Kiểm tra HR và ranh giới quyền

Đăng nhập HR ở cửa sổ khác, mở danh sách ứng viên của đúng JD. Xem CV đã nộp, snapshot JD và kết quả đối chiếu. Chuyển sang một mốc tuyển dụng tiếp theo rồi quay lại tài khoản ứng viên để kiểm tra trạng thái đồng bộ. Xác nhận giao diện không cho lùi quy trình đã qua.

Dùng phiên khách kiểm tra lại API riêng tư bị chặn. Nếu cần kiểm tra HR công ty khác hoặc tài khoản ứng viên thứ hai, bổ sung các account giả trong phạm vi được duyệt và kiểm tra backend từ chối đọc đơn/CV ngoài quyền; không thử trên hồ sơ thật hoặc đoán ID người dùng.

> **Ảnh 5.4.8-D — bổ sung sau:** HR đọc đúng CV và kết quả review, trạng thái ứng viên sau cập nhật, cùng kết quả từ chối truy cập ngoài quyền trong lab.

### 5. Ghi kết quả thật

| Ca kiểm tra | Kết quả / thời điểm | Minh chứng |
| --- | --- | --- |
| Khách xem JD, bị yêu cầu đăng nhập khi nộp | — | 5.4.8-A/B |
| Ứng viên nộp PDF và thấy đơn | — | 5.4.8-B |
| Item đơn khớp object S3 | — | 5.4.8-C |
| Worker cập nhật review cho đúng đơn | — | 5.4.8-C |
| HR xem đúng CV và cập nhật mốc | — | 5.4.8-D |
| Ứng viên thấy trạng thái mới; truy cập ngoài quyền bị chặn | — | 5.4.8-D |

Điền PASS/FAIL cùng thời gian, revision và bằng chứng sau khi thực hiện. Nếu lỗi HTTP 5xx, AccessDenied, file không khớp hoặc trạng thái không cập nhật sau cửa sổ theo dõi đã thống nhất, dừng gửi mới và kiểm tra log. Không nộp lặp để che lỗi. Phần này hiện là kịch bản nghiệm thu, chưa phải kết quả cloud đã chạy.

### Tài liệu tham khảo

- [API tạo đơn và kiểm tra quyền](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [Worker review PDF](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/review-worker.mjs)
- [Xem CloudWatch Logs của Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
