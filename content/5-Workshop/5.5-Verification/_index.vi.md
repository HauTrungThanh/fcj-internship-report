---
title: "Nghiệm thu và dự toán chi phí"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### 5.5.1. Kết quả nghiệm thu

| Phạm vi | Kết quả ghi nhận |
|---|---|
| Chạy local | Bản sao sạch commit `0dd11ef` build, đóng gói Lambda và qua kiểm tra SAM. Trang local trả HTTP 200 và có tin **Frontend Developer Intern — Mạch số Studio**. |
| Kiểm tra trên AWS, 30/11/2026 | Stack `jd-match-cv-demo` đạt `UPDATE_COMPLETE`; 16/16 kiểm tra đọc đạt, gồm trang chủ, dữ liệu việc làm và từ chối khách truy cập API riêng tư. Đợt này không thử tải. |
| Luồng ứng tuyển | Luồng ứng viên và HR được ghi nhận riêng tại [mục 5.4.7]({{< relref "5-Workshop/5.4-AWS/5.4.7-end-to-end" >}}). Kết quả từng ca và giới hạn được nêu tại đó. |

Đối với stack mới, nghiệm thu sau khi cả hai stack đạt **CREATE_COMPLETE**, mở được website bằng **FunctionUrl**, thấy dữ liệu mẫu và xác nhận ứng viên nộp được hồ sơ, HR xử lý đúng hồ sơ, ứng viên thấy trạng thái mới. Nếu đã bật luồng bất đồng bộ, đối chiếu kết quả **completed** hoặc **manual**; nếu vẫn **pending**, xem [mục 5.4.8]({{< relref "5-Workshop/5.4-AWS/5.4.8-operations" >}}).

**Kiểm thử local ngày 02/12/2026.** Ảnh PowerShell ghi nhận **77 bài đạt, 0 bài lỗi** trong lần chạy `npm.cmd run check`.

![Kết quả PowerShell: 77 bài test đạt, 0 bài lỗi](../../../images/jd-match-cv/workshop/5-5-powershell-test-results-2026-12-02.png)

Lệnh `npm.cmd run check:security` quét **173 tệp**, không phát hiện mẫu rủi ro trong phạm vi quét.

![Kết quả PowerShell: kiểm tra 173 tệp, danh sách phát hiện rỗng](../../../images/jd-match-cv/workshop/5-5-powershell-source-scan-2026-12-02.png)

[Biên bản ngày 01/12/2026](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-12-01-local-check-record.txt) lưu riêng kết quả kiểm tra mã nguồn, đóng gói và xác thực SAM trên revision `f606681`.

### 5.5.2. Chi phí AWS đã ghi nhận

**Tính đến ảnh Billing ngày 01/12/2026**, thẻ tổng quan tài khoản hiển thị **0,00 USD từ đầu tháng 12** và **0,03 USD cho tháng trước**. Trang **Bills** lúc **16:53 giờ Việt Nam** hiển thị hóa đơn tháng 11 ở trạng thái **Pending**, tổng ước tính **0,00 USD**. Đây là số ở cấp tài khoản, chưa phải hóa đơn chốt hoặc phí riêng của JD Match CV.

![Billing ngày 01/12/2026: từ đầu tháng 0,00 USD, tổng tháng trước 0,03 USD](../../../images/jd-match-cv/cost/billing-summary-values-2026-12-01.png)

[Cost Explorer xuất ngày 30/11/2026](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) có chi tiết cho **ngày 29/11 theo UTC**, tại **Singapore**. Bảng tổng hợp toàn bộ dịch vụ có dòng sử dụng trong lần xuất, theo chỉ số **Unblended cost**. Ngày 30/11 chưa có dòng chi tiết trong bản lưu; [dữ liệu theo tag Project](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-project-tag-cost.json) cũng chưa tách riêng được dự án.

| Dịch vụ | Lượng dùng chính đã ghi nhận | Phí (USD) |
|---|---|---:|
| AWS Lambda | 242 yêu cầu; 17,023 GB-giây | 0,00 |
| Amazon DynamoDB | 838 đơn vị đọc; 719 đơn vị ghi; 1 yêu cầu Streams; có lưu trữ | 0,00 |
| Amazon S3 | 31 yêu cầu Tier 1; 189 yêu cầu Tier 2; có truyền dữ liệu | 0,00 |
| Amazon CloudWatch | Có lượng dùng cảnh báo và nhật ký | 0,00 |
| Amazon SQS | 17 yêu cầu | 0,00 |
| AWS CloudFormation | 42 thao tác tài nguyên | 0,00 |
| **Tổng bản lưu Singapore (Estimated)** | | **0,00** |

### 5.5.3. Chi phí duy trì và ngân sách tham khảo

**Duy trì khi không có truy cập: khoảng 0,64 USD/tháng** trước ưu đãi. Mốc này giả định giữ **1 GB DynamoDB Standard** (0,285 USD), **2,1 GB S3 Standard** (0,0525 USD) và **3 chỉ số cảnh báo CloudWatch** (0,30 USD). Lambda tính theo lượt chạy; mô hình giả định không phát sinh lượt chạy, truyền dữ liệu hoặc đọc/ghi mới trong tháng không có tải.

**Duy trì với tải MVP:** [AWS Pricing Calculator ngày 30/11/2026](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) dự toán **0,00 USD ban đầu, 2,08 USD/tháng và 24,96 USD/12 tháng** nếu giữ mức dùng ổn định. Cấu hình có worker xử lý CV, 100.000 yêu cầu web/API và 1.000 lượt chạy worker mỗi tháng. Đây là một kịch bản độc lập với các kịch bản tải duyệt việc ở mục 5.5.4.

| Dịch vụ | Chi phí/tháng (USD) |
|---|---:|
| Lambda phục vụ web/API | 0,19 |
| Lambda xử lý CV | 0,02 |
| DynamoDB | 0,42 |
| S3 | 0,08 |
| CloudWatch | 0,77 |
| SQS | 0,00 |
| Truyền dữ liệu ra Internet | 0,60 |
| **Tổng theo Calculator** | **2,08** |

Lấy chi phí từng dịch vụ từ cột **Monthly Cost** của bảng dự toán AWS Pricing Calculator rồi cộng lại để tính tổng **2,08 USD/tháng**. Ví dụ, chi phí truyền dữ liệu là **5 GB × 0,12 USD/GB = 0,60 USD/tháng**.

![AWS Pricing Calculator: 2,08 USD/tháng và 24,96 USD trong 12 tháng](../../../images/jd-match-cv/cost/calculator-estimate-totals-2026-11-30.png)

[Cột chi phí theo dịch vụ trên Calculator](../../../images/jd-match-cv/cost/calculator-monthly-cost-column-2026-11-30.png) · [CSV gốc](../../../images/jd-match-cv/cost/2026-11-30-calculator-export.csv) · [Cấu hình và giả định của dự toán](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/COST_ESTIMATION_2026-11-30.md).

### 5.5.4. Chi phí khi có người sử dụng

Mô hình giả định một đợt người dùng vào xem việc làm mỗi ngày, lặp lại trong **30 ngày**. Một lượt truy cập tạo **5 yêu cầu Lambda** (gồm trang, tài nguyên và API), **2 đơn vị đọc DynamoDB**, khoảng **250 kB phản hồi** và **25 kB nhật ký**. Mỗi yêu cầu Lambda tính **200 ms ở 512 MB**. Các thông số là giả định để lập ngân sách; lượng yêu cầu thực tế phụ thuộc bộ đệm trình duyệt và thao tác của người dùng.

| Đơn giá On-Demand tại Singapore | Đơn giá (USD) | Nguồn AWS |
|---|---:|---|
| Lambda x86 | 0,20/triệu yêu cầu; 0,0000166667/GB-giây | [AWS Price List — Lambda](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSLambda/current/ap-southeast-1/index.json) |
| DynamoDB Standard | 0,1425/triệu đơn vị đọc; 0,285/GB-tháng lưu trữ | [AWS Price List — DynamoDB](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/ap-southeast-1/index.json) |
| S3 Standard | 0,025/GB-tháng | [AWS Price List — S3](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/ap-southeast-1/index.json) |
| CloudWatch | 0,70/GB nhật ký nạp; 0,03/GB-tháng lưu; 0,10/chỉ số cảnh báo tiêu chuẩn/tháng | [AWS Price List — CloudWatch](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonCloudWatch/current/ap-southeast-1/index.json) |
| Truyền dữ liệu ra Internet | 0,12/GB (0,60 USD cho 5 GB) | [Bản lưu AWS Pricing Calculator 30/11](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) |

Chi phí được tính từ các đơn giá trong bảng trên. Đơn giá dịch vụ lấy từ **AWS Price List** ngày **05/12/2026**; đơn giá truyền dữ liệu lấy từ bản dự toán **AWS Pricing Calculator** bằng cách chia **0,60 USD cho 5 GB**. Bảng tính dùng bậc trả phí trước Free Tier, credit và thuế. Chi phí mỗi lượt gồm Lambda (số yêu cầu và thời gian chạy), lượt đọc DynamoDB, dữ liệu ra Internet và CloudWatch Logs (lưu 7 ngày). Từ đó, **tổng tháng = chi phí nền + chi phí mỗi lượt × số lượt mỗi đợt × 30**.

| Lượt vào mỗi đợt | Yêu cầu Lambda/tháng | Phát sinh/đợt (USD) | Tăng/tháng so với không tải (USD) | Tổng/tháng (USD) |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0,0000 | 0,00 | **0,64** |
| 500 | 75.000 | 0,0286 | +0,86 | **1,49** |
| 1.000 | 150.000 | 0,0571 | +1,71 | **2,35** |
| 5.000 | 750.000 | 0,2857 | +8,57 | **9,21** |

Tổng được làm tròn sau khi cộng. Đây là chi phí phục vụ toàn bộ tải duyệt việc theo giả định, chưa gồm nộp và xử lý CV, các lần thử lại, dữ liệu phát sinh thêm hoặc dịch vụ ngoài phạm vi. Xem [bảng tính theo dịch vụ và dữ liệu đầu vào](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-12-05-web-traffic-model.json).

### 5.5.5. Nguy cơ quá tải khi truy cập đồng thời

Giả sử các yêu cầu của mỗi đợt dồn trong **1 giây** và phân bố đều trong giây đó. Nhu cầu Lambda đồng thời ước tính bằng **yêu cầu/giây × 0,2 giây**. [AWS công bố hạn mức mặc định](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html) là **1.000 lượt chạy đồng thời** dùng chung theo tài khoản và Region, tương ứng giới hạn danh nghĩa **10.000 yêu cầu/giây**. Hạn mức và số lượt chạy còn khả dụng của stack chưa được xác nhận trong đợt đo này.

| Lượt vào trong 1 giây | Yêu cầu/giây | Lambda đồng thời ước tính | Đánh giá theo mốc mặc định |
|---:|---:|---:|---|
| 500 | 2.500 | 500 | Dưới mốc danh nghĩa; vẫn cần thử tải để xác nhận. |
| 1.000 | 5.000 | 1.000 | Chạm mốc đồng thời; không còn dư địa nếu xử lý chậm hơn hoặc worker dùng chung hạn mức. |
| 5.000 | 25.000 | 5.000 | Vượt cả hai mốc. Có nguy cơ **HTTP 429** nếu giữ hạn mức mặc định. |

Nếu tải rải đều cả ngày, áp lực đồng thời thấp hơn dù chi phí ước tính vẫn theo tổng lượng dùng. Ngược lại, yêu cầu dồn trong khoảng ngắn hơn, Lambda khởi động lạnh hoặc DynamoDB gặp tải tập trung vào cùng phân vùng đều có thể làm kết quả xấu hơn. AWS có [giới hạn tốc độ tăng công suất Lambda](https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html) và [quy tắc mở rộng DynamoDB On-Demand](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html). Để kết luận hệ thống chịu được bao nhiêu lượt, cần thử tải trên môi trường riêng và theo dõi độ trễ p95, tỷ lệ lỗi, Lambda `Throttles` và số lượt đọc DynamoDB bị giới hạn.

Với tải MVP, Lambda và DynamoDB On-Demand giảm nhu cầu giữ công suất chờ. Bộ đệm tài nguyên tĩnh có thể giảm số yêu cầu về Lambda; thời hạn giữ log giúp kiểm soát chi phí lưu trữ. Budget **5 USD/tháng** đã ghi nhận là ngưỡng cảnh báo cấp tài khoản. Kịch bản 5.000 lượt/ngày vượt mốc đó ngay cả khi chưa tính luồng nộp CV.
