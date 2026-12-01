# JD Match CV: 500/1,000 lượt truy cập đồng thời

Ngày tính: **01/12/2026**. Khu vực: **Asia Pacific (Singapore), `ap-southeast-1`**. Đơn vị: **USD**. Giá On-Demand, chưa trừ Free Tier, credit, giảm giá hoặc thuế.

## Câu hỏi cần trả lời

Số người truy cập **cùng lúc** cho biết đỉnh tải, nhưng chưa cho biết tổng chi phí tháng. Cần thêm số request mỗi người và số ngày lặp. Bảng dưới đây dùng một thao tác chỉ đọc để có một mốc cụ thể; đây không phải dự báo mọi cách dùng JD Match CV.

## Giả định cho một thao tác

Mỗi người gửi đúng **một API request đọc dữ liệu** trong một đợt đồng thời. Khi quy ra tháng, đợt này lặp **một lần mỗi ngày trong 30 ngày**.

| Input | Giá trị | Căn cứ / giới hạn |
|---|---:|---|
| Lambda | x86_64, 512 MB, trung bình 200 ms | Lấy từ input Calculator MVP; chưa đo thời gian bình quân production |
| DynamoDB | Đọc strong-consistent một mục 1 KB; 1 RRU | Giả định cho một thao tác đọc; không có ghi hoặc transaction trong ví dụ |
| Response | 50 KB/request | Quy đổi từ Calculator: 5 GB/100.000 request |
| CloudWatch logs | 5 KB/request | Quy đổi từ Calculator: 0,5 GB/100.000 request; giả định nén 15%, giữ theo cấu hình template 7 ngày |
| Mức cố định theo tháng | 1 GB DynamoDB; 2,1 GB S3 Standard | Chưa tính alarm hoặc query giám sát chủ động; template repo mới mặc định không bật async review |

Kịch bản theo mặc định của template repo mới `Match-JD-CV`: `EnableAsyncReview=false`, một API Lambda, DynamoDB On-Demand, bucket CV riêng, bucket artifact riêng và log retention 7 ngày. Không tính upload CV, S3 requests, review worker, SQS, alarm, nhiều request trong một lượt xem, tài nguyên dùng chung, tax, hỗ trợ trả phí, credit hoặc Free Tier. Nếu mỗi người mở trang nhưng trình duyệt gọi nhiều API/asset hoặc nộp hồ sơ, cần đổi input.

## Giá và công thức

Lambda, DynamoDB, S3 và CloudWatch lấy từ [snapshot đơn giá Singapore tại revision `f606681`](https://github.com/HauTrungThanh/Match-JD-CV/blob/f606681038f11bb664a09c220502237c5a6f8c50/scripts/measurement/prices-snapshot.json), được kiểm tra ngày **29/11/2026**. Internet transfer lấy từ AWS Pricing Calculator: **5 GB = 0,60 USD**, tương đương **0,12 USD/GB** trong estimate ngày **30/11/2026**. Đơn giá đang được dùng:

| Mục | Đơn giá |
|---|---:|
| Lambda request | 0,0000002 USD/request |
| Lambda x86 compute | 0,0000166667 USD/GB-second |
| DynamoDB read request unit | 0,0000001425 USD/RRU |
| DynamoDB storage | 0,285 USD/GB-month |
| S3 Standard storage | 0,025 USD/GB-month |
| CloudWatch log ingest / archive | 0,70 USD/GB / 0,03 USD/GB-month |
| Data transfer to Internet | 0,12 USD/GB theo Calculator input |

Mỗi request có chi phí biến đổi ước tính:

```text
Lambda = 0.0000002 + (0.2 × 0.5 × 0.0000166667) = 0.00000186667 USD
DynamoDB read = 1 × 0.0000001425 = 0.0000001425 USD
Internet response = 0.00005 GB × 0.12 = 0.000006 USD
Logs = 0.000005 GB × (0.70 + 0.15 × 7/30 × 0.03) = 0.00000350525 USD
```

Log storage dùng retention 7 ngày và giả định lượng log phân bố đều trong tháng. Cộng cùng 1 GB DynamoDB storage và 2,1 GB S3 storage cho ra **0,3375 USD chi phí nền mỗi tháng** trong mô hình này.

Theo công thức trên, **một thao tác đọc** có chi phí biến đổi khoảng **0,00001151442 USD**. Một người dùng thực hiện thao tác này một lần/ngày trong 30 ngày phát sinh khoảng **0,0003454326 USD** chi phí biến đổi; cộng mức nền 0,3375 USD thì tổng mô hình tháng là **0,3378454326 USD** (xấp xỉ **0,34 USD**). Mức nền giả định 1 GB DynamoDB và 2,1 GB S3; không đại diện dung lượng hiện có trên AWS.

## Kết quả

| Người dùng / lượt đồng thời | Request/tháng (một đợt/ngày) | Phí một request / một đợt | Dự toán tháng gồm phần nền |
|---:|---:|---:|---:|
| 1 người × 1 request/ngày | 30 | 0,00001151442 USD / request | **0,34 USD** |
| 500 người × 1 request | 15.000 | 0,00575721 USD / đợt (xấp xỉ **0,0058 USD**) | **0,51 USD** |
| 1.000 người × 1 request | 30.000 | 0,01151442 USD / đợt (xấp xỉ **0,0115 USD**) | **0,68 USD** |

| Thành phần/tháng | 500 người | 1.000 người |
|---|---:|---:|
| DynamoDB 1 GB + S3 2,1 GB | 0,3375 USD | 0,3375 USD |
| Lambda API | 0,02800005 USD | 0,05600010 USD |
| DynamoDB read | 0,00213750 USD | 0,00427500 USD |
| Internet transfer | 0,09000000 USD | 0,18000000 USD |
| CloudWatch logs, gồm lưu 7 ngày | 0,05257875 USD | 0,10515750 USD |
| **Tổng chưa làm tròn** | **0,51021630 USD** | **0,68293260 USD** |

Chi tiết chưa làm tròn, thành phần giá và input nằm trong [JSON kết quả](verification/2026-12-01-concurrent-cost-estimates.json); phép tính Decimal nằm trong [script Python](../scripts/prepare-cost-evidence.py).

Đây là hai workload riêng, **không cộng** vào mức dự toán **2,08 USD/tháng** của profile async-review đầy đủ. Profile 2,08 USD dùng 100.000 API requests, 1.000 worker invocations, 500.000 RRU, 100.000 WRU, 5 GB outbound, request S3, ba alarm và nhiều input giám sát. Kịch bản 500/1.000 ở trên dùng 15.000/30.000 request mỗi tháng theo cấu hình mặc định của template mới, không upload CV và không chạy worker. Không dùng USD 0,51/0,68 làm hóa đơn thực tế.

## Đối chiếu với Billing

Ảnh Billing chụp ngày **01/12/2026** hiển thị month-to-date **0,00 USD** và thẻ tổng tháng trước **0,03 USD**. Kiểm tra trực tiếp **Bills** lúc **16:53 GMT+7** cho kỳ tháng 11 cho thấy trạng thái **Pending**, tổng ước tính **0,00 USD**, cùng thông báo Free Plan credits chi trả các chi phí trong gói. Trang Bills cũng có thẻ “Highest AWS Region spend” là **0,03 USD** ở **US East (N. Virginia)**. Hai màn hình có chỉ số/phạm vi khác nhau; chưa coi số nào là hóa đơn đã chốt hay chi phí riêng của JD Match CV.

Cost Explorer snapshot ngày **30/11/2026** có usage ngày 29/11 tại Singapore và `Estimated=true`; Unblended Cost hiển thị 0,00 USD đến hai chữ số thập phân. Tag `Project=JDMatchCv` chưa được phân bổ. Dữ liệu đó giúp đối chiếu hoạt động AWS rất nhỏ trong kỳ, nhưng không thay thế hóa đơn cuối kỳ hoặc dự toán theo workload.

Không có kiểm thử tải 500/1.000 request đồng thời. Phép tính giá không chứng minh concurrency quota, latency, DynamoDB partition throughput hoặc năng lực xử lý request của phiên bản đang triển khai.

## Lý do lựa chọn kiến trúc và giới hạn kết luận

Template `Match-JD-CV` mặc định dùng Lambda Function URL và DynamoDB On-Demand. Cách này tính theo lượt chạy, request unit và dung lượng, thay vì dành sẵn compute/read-write capacity cho giờ ít truy cập. Function URL không thêm API Gateway vào request path. Điều này phù hợp với MVP có tải chưa ổn định và tránh một số khoản chạy thường trực trong topology mặc định.

Repo `Match-JD-CV` chưa được deploy AWS theo hướng dẫn trong repo; vì vậy mức 0,51/0,68 USD là dự toán cho template, không phải chi phí của website hiện đang chạy. Bills tháng 11 đang Pending; số tiền có thể được cập nhật. Chưa có kiểm thử tải 500/1.000 request đồng thời. Phép tính không chứng minh concurrency quota, latency, DynamoDB partition throughput hoặc năng lực xử lý request của bản triển khai.

Chưa có estimate đối chứng với EC2 hoặc DynamoDB provisioned capacity, nên không kết luận kiến trúc hiện tại rẻ hơn ở 500/1.000 người đồng thời. Với tải ổn định cao, cần đưa cùng số request, thời gian chạy, lưu lượng và mức lưu trữ vào AWS Pricing Calculator rồi so cả chi phí lẫn kết quả thử tải.
