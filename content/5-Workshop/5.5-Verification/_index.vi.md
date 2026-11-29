---
title: "Kiểm thử, giám sát và chi phí"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### Kết quả kiểm thử

| Hạng mục | Kết quả ghi nhận ngày 30/11/2026 |
|---|---|
| Local: lint, TypeScript, test và build | Đạt; 77 tests thành công, CI trên GitHub thành công. |
| Triển khai AWS | Stack jd-match-cv-demo ở trạng thái UPDATE_COMPLETE; hai gói Lambda khớp hash triển khai. |
| Kiểm tra API công khai và quyền khách | 16/16 checks đạt: trang web, assets, danh sách/chi tiết việc làm, ngày đăng/hạn nộp, dữ liệu công khai và chặn API riêng tư. |
| Lambda của mẫu kiểm tra | 16 REPORT; tổng billed duration 1.245 ms, cấu hình 512 MB; Max Memory Used lớn nhất 133 MB. |

Website: [JD Match CV](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/). Đợt kiểm tra AWS trên chỉ dùng request đọc. Luồng có đăng nhập và worker xử lý CV chưa được kiểm thử end-to-end trong đợt này; chưa có kết quả thử tải 500 hoặc 10.000 người đồng thời. Giao diện hồ sơ và sáng/tối ở bản local mới hơn phiên bản AWS.

### Theo dõi hệ thống trên AWS

1. Chọn region **Asia Pacific (Singapore)**. Mở **CloudFormation → Stacks → jd-match-cv-demo → Events / Resources / Outputs** để xem trạng thái và tài nguyên của stack.
2. Mở **Lambda → Functions → jd-match-cv-demo-api / jd-match-cv-demo-review → Monitor → View CloudWatch logs**. Đối chiếu request ID với dòng REPORT để đọc Billed Duration, Memory Size, Max Memory Used và Init Duration khi có.
3. Mở **DynamoDB → Tables → bảng của stack → Monitor / Indexes / Exports and streams**. Theo dõi đọc/ghi, throttling, hai GSI và DynamoDB Streams.
4. Mở **S3 → bucket của stack → Metrics / Properties** để xem lưu trữ; kiểm tra lifecycle của bucket artifact. Không đưa nội dung CV hoặc thông tin đăng nhập vào ảnh minh chứng.
5. Mở **CloudWatch → Alarms → All alarms** và **SQS → hàng đợi lỗi → Monitoring** để theo dõi worker. Ba alarm hiện chưa cấu hình action gửi thông báo.
6. Mở **Billing and Cost Management → Cost Explorer**, chọn khoảng ngày, lọc **Region: ap-southeast-1**, nhóm theo **Service / Usage type**. Trong **Budgets**, theo dõi ngưỡng cảnh báo 5 USD/tháng.

### Chi phí AWS ghi nhận

Đối chiếu trực tiếp AWS Cost Explorer ngày **30/11/2026**. Truy vấn từ 29/11 đến trước 01/12/2026 theo UTC, lọc region **ap-southeast-1**; dữ liệu trả về hiện có ngày **29/11/2026**, tương ứng từ 07:00 ngày 29/11 đến 07:00 ngày 30/11 theo giờ Việt Nam. AWS vẫn đánh dấu **Estimated**; số liệu ngày 30/11 chưa xuất hiện trong lần truy vấn này.

| Dịch vụ | Loại sử dụng AWS ghi nhận tại Singapore | Unblended cost (USD) |
|---|---|---:|
| AWS Lambda | 242 requests; 17,023 GB-s | 0,00 |
| Amazon DynamoDB | 838 read request units; 719 write request units; 1 Streams request | 0,00 |
| Amazon S3 | 31 Tier 1 requests; 189 Tier 2 requests | 0,00 |
| Amazon SQS | 17 requests | 0,00 |
| Amazon CloudWatch | Có dữ liệu sử dụng alarm và log ingestion | 0,00 |
| AWS CloudFormation | 42 resource operations | 0,00 |

Mức 0,00 USD là số AWS đang ghi nhận ở độ chính xác hai chữ số thập phân, chưa phải hóa đơn chốt hoặc chi phí vận hành trước ưu đãi. Stack đã gắn tag Project=JDMatchCv, nhưng Cost Explorer trả nhóm Project chưa phân bổ; vì vậy bảng trên phản ánh tài khoản tại Singapore, chưa tách riêng từng tài nguyên của dự án. Lượng sử dụng DynamoDB chưa tách table và GSI; nhóm request S3 cũng chưa tách từng bucket. Dữ liệu có thể thay đổi khi AWS cập nhật, áp dụng ưu đãi hoặc điều chỉnh làm tròn.

Lần đối soát báo cáo này dùng **ba truy vấn Cost Explorer**. API có thể tính 0,01 USD mỗi trang yêu cầu, tương ứng khoảng **0,03 USD** cho ba phản hồi một trang; đây là phí truy vấn dự kiến, chưa xuất hiện trong dữ liệu chi phí vừa đọc.

### Đối chiếu lượng sử dụng với chi phí tính theo đơn giá

Mẫu kiểm tra triển khai có 16 request được ghép với đúng 16 dòng Lambda REPORT. Tổng thời gian tính phí 1,245 giây ở 512 MB tương ứng **0,6225 GB-s**. Theo đơn giá Lambda x86_64 tại Singapore đã lưu trong biên bản:

- Compute: 0,6225 × 0,0000166667 ≈ 0,000010375 USD.
- Requests: 16 × 0,0000002 = 0,0000032 USD.
- Tổng riêng Lambda của mẫu: **khoảng 0,000013575 USD trước ưu đãi**.

Đây là phép tính cho mẫu kiểm tra, không phải dòng phí trong hóa đơn. Không cộng lặp mẫu này vào 242 requests của Cost Explorer. Phép tính không gồm DynamoDB/GSI, S3, CloudWatch, SQS, truyền dữ liệu hoặc các request khác; cũng không dùng để suy ra chi phí tháng khi chưa có khối lượng truy cập và nộp CV.

### Kiểm soát chi phí và giới hạn hiện tại

Logs giữ 7 ngày, artifact có lifecycle 30 ngày; ảnh được tối ưu dung lượng và assets có cache theo hash. Lambda trả theo request/thời gian thực thi; DynamoDB dùng on-demand. Storage và ba alarm vẫn có thể phát sinh phí khi không có người truy cập. Tắt máy local không dừng website hoặc tài nguyên AWS.

NLP/OCR, worker nhập tài liệu tổng quát, chỉ mục phân trang mới trên cloud và CloudFront nằm ngoài phiên bản đã triển khai. Matching hiện dùng từ khóa và rubric, hỗ trợ HR đối chiếu; chưa có số liệu độ chính xác mô hình hoặc mức tiết kiệm trước/sau tối ưu.

### Tài liệu tham khảo

- [Dữ liệu Cost Explorer theo dịch vụ và usage type](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)
- [Đối chiếu phân bổ tag Project](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-project-tag-cost.json)
- [AWS Cost Explorer: thời gian cập nhật dữ liệu](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [Cost Explorer GetCostAndUsage API](https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetCostAndUsage.html)
- [Kết quả kiểm thử local](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [Biên bản triển khai và Lambda REPORT](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/)
- [AWS Cost Explorer pricing](https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/)
- [Xem CloudWatch logs của Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
