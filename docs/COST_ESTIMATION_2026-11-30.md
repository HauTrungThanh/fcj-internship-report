# JD Match CV — hồ sơ dự toán và minh chứng chi phí

Ngày lập: **30/11/2026**, Asia/Ho_Chi_Minh. Region **ap-southeast-1**, USD, On-Demand, không trừ Free Tier, credit hoặc thuế. Đây là kịch bản lập ngân sách MVP, không phải kết quả thử tải.

## 1. Phạm vi đã đối chiếu

Nguồn ứng dụng `2390f6897a3f830c53497370ea0a9df41a280e0e`: `infra/template.yaml`, `infra/artifacts.yaml`, `docs/DEPLOY-AWS.md`, `docs/AWS_ROLLOUT_2026-11-30.md`, `backend/lambda.mjs`, `backend/review-worker.mjs`, `backend/storage/aws-store.mjs`, `scripts/package-aws.mjs`. Biên bản W62 ghi code triển khai `5f3bf15`, không phải toàn bộ source local mới hơn.

| Nhóm | Phạm vi |
|---|---|
| Đã triển khai theo W62 | API Lambda + Function URL, review Lambda, hai execution role riêng, DynamoDB on-demand + hai GSI + Streams, bucket CV/logo private, bucket artifact riêng, SQS failure destination, hai log group, ba alarm |
| Quản trị đã ghi nhận | CloudFormation/SAM, IAM; Budget account-wide 5 USD/tháng, không nằm trong template app |
| Chưa hoàn tất trên cloud | Document worker tổng quát, thay đổi index/phân trang mới; không cộng thêm worker/index chưa deploy |
| Future | CloudFront, OCR/NLP/semantic matching; không đưa vào dự toán này |
| Không có trong topology đang tính | API Gateway, VPC, NAT Gateway, public IPv4 được cấp riêng, EC2, load balancer, Route 53, Cognito, KMS customer key, dịch vụ AI/ML |

CloudWatch alarm chưa có AlarmActions nên không cộng SNS/email như dịch vụ đã triển khai. SQS là nơi nhận lỗi stream sau giới hạn retry/age, không phải queue xử lý mọi CV. PITR chưa bật tại W62. Không có phí backup/PITR giả định trong bảng chính; thiếu backup vẫn là rủi ro, không phải tối ưu đã chứng minh.

Đối chiếu thêm Proposal, Workshop, architecture và `../leader-submission/JD-Match-CV-summary.md`. Architecture services/region khớp. Proposal vẫn chỉ có snapshot Cost Explorer; summary/`COST-CALCULATOR-INPUTS.md` còn subtotal sơ bộ **1.965884 USD**, ghi Calculator chưa tạo. Đây là dữ liệu cũ, **không phải tổng mới 2.08 USD**. Ngoài phạm vi sửa 5.5 nên ghi nhận tại đây, chưa tự sửa hồ sơ leader.

## 2. Giả định tháng

| Thông số | Giả định | Cơ sở / giới hạn |
|---|---|---|
| Người dùng hoạt động | 500/tháng | Quy mô MVP, không phải 500 đồng thời |
| JD | 54 tin đang lưu | Mốc catalogue demo; lượng tin không tự quyết định request |
| CV upload | 1.000/tháng, khoảng 2 MB/PDF | Khoảng hai phiên bản mỗi người; dùng CV giả cho kiểm chứng |
| Nộp hồ sơ / matching | 900 đơn PDF; 1.000 worker invocations tổng | 100 invocations dự phòng trigger lặp/retry; không phải mỗi upload thư viện đều tạo đơn |
| API và frontend | 100.000 invocations/tháng | Khoảng 200 request/người gồm assets/API; không phải 100.000 page views |
| API / worker billed duration | Trung bình 200 ms / 2.000 ms | Giả định hỗn hợp request, gồm chi phí init/retry trong mức bình quân; chưa đo production, PDF lớn có thể vượt |
| Lambda | 512 MB, x86_64, ephemeral 512 MB | Không Provisioned Concurrency, không SnapStart, buffered response |
| DynamoDB | 500.000 RRU, 100.000 WRU, tổng storage 1 GB | Đơn vị tính phí tổng table + hai GSI, đã tính write amplification và transaction vào ngân sách đơn vị; chưa đo distribution |
| S3 | CV/logo trung bình 2 GB, artifact 0,1 GB | Dung lượng trung bình một tháng, không phải cam kết lưu miễn phí vô hạn |
| S3 requests | 5.000 PUT/COPY/POST/LIST; 10.000 GET/other | Upload, worker đọc và hoạt động hỗ trợ; chưa gồm scan Console liên tục |
| CloudWatch | 0,5 GB ingest; 1 GB Logs Insights scan; 10.000 GetMetricData metrics; 1.000 other API calls; 3 standard alarm metrics | Ngân sách quan sát/thử nghiệm nhỏ, không bật thêm dịch vụ giám sát |
| SQS | 10 sends + 10 receives + 10 deletes = 30 units | Payload mỗi lần ≤64 KB, không batching, không empty polling; đây là giả định phục hồi lỗi, chưa phải hoạt động đã diễn ra |
| Internet outbound | Tổng 5 GB/tháng từ Function URL | Gồm response/ảnh/CV được backend trả; không cộng lại cùng byte ở S3 |

Nếu giữ thêm 1.000 CV mỗi tháng mà không xóa, storage sẽ tăng; dự phóng 12 tháng bên dưới giả định mức trung bình ổn định, không mô hình hóa tăng trưởng này. Template hiện **không có lifecycle tự xóa CV**. Mọi chính sách xóa cần thống nhất retention/quyền riêng tư trước.

## 3. Nhập lại trên AWS Pricing Calculator

Tạo estimate tên `JD Match CV - Singapore MVP - 2026-11-30`; mỗi dòng chọn **Asia Pacific (Singapore)**. Không cần đăng nhập AWS hoặc tạo tài nguyên.

| Dòng Calculator | Trường và giá trị chính xác |
|---|---|
| AWS Lambda — API | `Lambda Function - Without Free Tier`; architecture x86; Number of requests `100000`, unit per month; duration `200` ms; memory `512` MB; ephemeral `512` MB. Các mục Provisioned Concurrency, SnapStart, Lambda@Edge để trống; Invoke Mode Buffered |
| AWS Lambda — worker | Cấu hình như API; requests `1000`/month; duration `2000` ms; memory `512` MB |
| Amazon DynamoDB | Chọn **on-demand capacity trước**, sau đó bỏ provisioned; Standard; storage `1` GB; average item `1` KB; Standard writes `100%`, Transactional `0%`, Number of writes `0.1` **million/month**; Eventually consistent `100%`, Strongly consistent/Transactional `0%`, Number of reads `1` **million/month** |
| S3 | Standard `2.1` GB/month; “already stored” để không cộng lại upfront ingest; PUT/COPY/POST/LIST `5000`; GET/other `10000`; tắt Data Transfer ở dòng này; không chọn storage class khác |
| CloudWatch | Standard Logs Data Ingested `0.5` GB; storage default **Yes, assuming 1 month retention**; Logs Insights expected scanned `1` GB; Standard Resolution Alarm Metrics `3`; GetMetricData metrics `10000`; other API requests `1000`; mục còn lại để trống |
| SQS | Standard queue requests `0.00003` **million/month**; FIFO/Fair queues để trống; không thêm transfer/KMS |
| AWS Data Transfer | Outbound destination **Internet**, `5` **GB/month**; không trừ 100 GB allowance. Inbound/intra-region để trống; không thêm EC2/NAT |

**DynamoDB là workload quy đổi:** 1 triệu lượt đọc eventual với item 1 KB tương đương **500.000 RRU**; 0,1 triệu standard writes item 1 KB tương đương **100.000 WRU**. Đây không phải tuyên bố code chỉ đọc eventual và không dùng transaction: source có strongly consistent reads và transactions. Các hệ số đó đã được quy về ngân sách RRU/WRU tổng; không nhân ba vì có hai GSI hoặc nhân transaction thêm lần nữa. Storage 1 GB đã gồm index, không tạo thêm hai bảng Calculator.

**Streams:** Lambda-trigger không tính phí DynamoDB Streams GetRecords theo pricing; không thêm một dòng 900 paid stream reads. Consumer khác có thể có phí, ngoài kịch bản này.

**CloudWatch:** Calculator dùng nén 15% và retention 1 tháng, archive `0.5 × 0.15 = 0.075 GB-month`. Đây là dự phòng cho phần lưu trữ trong công cụ, không phải cấu hình thực tế. Template giữ **7 ngày**. Không có input archive độc lập ở form hiện tại; không tăng retention AWS cho khớp. Các property RUM/mobile mặc định có thể hiện trong export; không nhập visits/events nên không dự toán dùng RUM.

## 4. Kết quả Calculator đã lưu

Public link đã mở lại và xác nhận read-only, ngày giá **30/11/2026**:

https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8

JSON export thực tế có share URL riêng do lần export sinh ra:

https://calculator.aws/#/estimate?id=4b9541ee401cb59065b573b44abc5edb70f4e999

| Dòng | Monthly USD như Calculator |
|---|---:|
| Lambda API | 0.19 |
| Lambda worker | 0.02 |
| DynamoDB | 0.42 |
| S3 | 0.08 |
| CloudWatch | 0.77 |
| SQS | 0.00 |
| Data Transfer | 0.60 |
| **Tổng** | **2.08** |

- **Upfront: 0.00 USD; 12 months: 24.96 USD**, đúng tổng cấp estimate của Calculator.
- Dòng SQS 30 × 0.0000004 = **0.000012 USD**, được làm tròn về 0.00; không phải queue không tốn phí.
- Calculator làm tròn ở nhiều cấp. JSON có annual riêng từng service (CloudWatch 9.23) khác phép nhân monthly đã làm tròn (0.77 × 12 = 9.24). Dùng tổng annual cấp estimate 24.96, không thay bằng tổng annual từng dòng hoặc gọi chênh lệch là tiết kiệm.
- JSON/CSV export rút gọn không chứa toàn bộ input duration/memory/read mix; cần giữ bảng inputs trên và ảnh Show calculations để tái lập đầy đủ. CSV tải trực tiếp qua Export → CSV → OK đã được lưu nguyên bản. Giá trị DynamoDB trong CSV là `0.42000000000000004`; bảng report trình bày 0.42 USD đúng giao diện, không sửa file nguồn.

### Công thức đối chiếu theo đơn giá, không thay kết quả Calculator

`Lambda = requests × 0.0000002 + requests × billed_seconds × memory_GB × 0.0000166667`.

`DynamoDB = 500000 × 0.0000001425 + 100000 × 0.00000071 + 1 × 0.285 = 0.42725 USD` trước làm tròn. Calculator Show calculations hiển thị storage `0.28`, writes `0.07`, reads `0.07`, tổng `0.42 USD`. Phép tính gộp chưa làm tròn sẽ ra 0.43 khi làm tròn cuối cùng; report giữ tổng công cụ và nêu chênh lệch, không ép hai kết quả bằng nhau. Nội dung UI được lưu tại `docs/verification/2026-11-30-calculator-ddb.txt`.

`S3 = 2.1 × 0.025 + 5000 × 0.000005 + 10000 × 0.0000004`. `Transfer = 5 × 0.12 = 0.60 USD` theo paid marginal rate, chưa trừ allowance account-wide.

`CloudWatch = ingest + archive + alarms + GetMetricData + other APIs + Logs Insights`. Show calculations xác nhận: ingest `0.5 × 0.70 = 0.35`; archive `0.5 × 0.15 × 0.03 = 0.00225`; alarms `3 × 0.10 = 0.30`; GetMetricData `10000 × 0.00001 = 0.10`; other APIs `1000 × 0.00001 = 0.01`; Logs Insights `1 × 0.007 = 0.007`. Tổng chưa làm tròn `0.76925 USD`, giao diện 0.77; annual riêng 9.23. Nội dung UI được lưu tại `docs/verification/2026-11-30-calculator-cloudwatch.txt`.

Nguồn đơn giá W60 được đọc lúc 02:32 ngày 30/11/2026 giờ Việt Nam, có publication date, SKU/rate code/hash. Calculator được cấu hình cùng ngày, lưu riêng. Các công thức chưa làm tròn có thể khác các dòng hiển thị 2 chữ số; không chỉnh raw export để ép khớp.

## 5. Minh chứng và phần còn thiếu

- `static/images/jd-match-cv/cost/2026-11-30-calculator-export.json`: file tải thật qua Export JSON, giữ nguyên nội dung.
- `static/images/jd-match-cv/calculator-summary-2026-11-30.jpg`: screenshot thật từ trang My Estimate.
- `static/images/jd-match-cv/calculator-services-2026-11-30.jpg`: screenshot thật của bảng đủ bảy dòng dịch vụ.
- `static/images/jd-match-cv/cost/2026-11-30-calculator-export.csv`: CSV gốc từ Calculator; SHA-256 `0f0a4c2a1acc8543b6a8db8995edf83c45bb86577f96d8e629e31eb8a2f7dd70`.
- Hai file `docs/verification/2026-11-30-calculator-{ddb,cloudwatch}.txt` lưu nội dung form/Show calculations được đọc qua giao diện. Đây là bản ghi nội dung UI, không gọi là export PDF/CSV của AWS.
- Ảnh inputs từng service chưa đủ; không tự tạo ảnh để thay minh chứng. Yêu cầu định dạng export PDF hoặc CSV đã đáp ứng bằng CSV, không cần giả lập PDF.
- Snapshot CE gốc: `docs/verification/2026-11-30-singapore-service-usage-daily.json`, `docs/verification/2026-11-30-singapore-project-tag-cost.json`; không truy vấn AWS mới khi biên soạn.
- 21 nhóm ảnh triển khai và authenticated E2E vẫn chờ user chụp theo `docs/AWS_DEPLOY_SCREENSHOT_GUIDE_VI.md`.

## 6. Phân biệt với Billing và khoản chưa gồm

Snapshot Cost Explorer lấy ngày 30/11 trả dữ liệu ngày 29/11 UTC, `Estimated=true`: Lambda 242 requests và 17.023 GB-s; DynamoDB 838 RRU và 719 WRU; S3 31 Tier 1 và 189 Tier 2 requests; SQS 17 requests. Logs, alarms và CloudFormation cũng có lượng sử dụng. Chi phí hiển thị 0.00 USD tại độ chính xác hai chữ số; phạm vi là tài khoản tại Singapore, tag Project chưa phân bổ. Đây chưa phải hóa đơn chốt hoặc chi phí riêng của ứng dụng trước ưu đãi.

Không cộng Billing snapshot vào estimate. Không lấy 16 REPORT W62 làm duration trung bình tháng: mẫu đó chỉ có tổng **1.245 giây billed**, memory **512MB**, max memory **133MB**, không có kiểm thử tải hoặc CV/HR E2E mới.

Ngoài tổng 2.08 USD: thuế, Support trả phí, domain/email bên thứ ba, tài nguyên dùng chung; deploy/redeploy và upload artifact ngoài ngân sách request, Cost Explorer API, S3 optional request metrics, backup/PITR, retry/traffic/storage vượt giả định. Không có NAT/public IPv4 riêng/ALB/DNS hosted zone trong topology này nên không tự thêm chúng.

Đã áp dụng theo template/biên bản: serverless/on-demand, log giữ 7 ngày, artifact hết hạn sau 30 ngày, ảnh nén/Brotli/cache theo hash, role riêng và S3 private. Budget 5 USD có phạm vi toàn tài khoản, chỉ cảnh báo, không phải mức chặn phí. Đề xuất tiếp theo là kiểm chứng E2E có đăng nhập trong phạm vi giới hạn, so sánh memory/architecture Lambda và cách truy cập dữ liệu sau khi có số đo, rà thời hạn giữ dữ liệu và đánh giá CDN khi có lưu lượng thật. Chưa đo mức tiết kiệm trước/sau.

## 7. Tài liệu tham khảo

- FCAJ: https://hcm-rules.awsfcaj.com/project/content
- Calculator: https://calculator.aws/
- Calculator share/export: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/save-share-estimate.html
- Export: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/export-estimate.html
- Lambda: https://aws.amazon.com/lambda/pricing/
- DynamoDB và Lambda Streams exception: https://aws.amazon.com/dynamodb/pricing/on-demand/
- S3: https://aws.amazon.com/s3/pricing/
- CloudWatch: https://aws.amazon.com/cloudwatch/pricing/
- SQS: https://aws.amazon.com/sqs/pricing/
- Data Transfer: https://aws.amazon.com/ec2/pricing/on-demand/#Data_Transfer
- SAM: https://aws.amazon.com/serverless/sam/
- CloudFormation: https://aws.amazon.com/cloudformation/pricing/
- IAM: https://aws.amazon.com/iam/
- Budget: https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/
- Cost Explorer: https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/
- W60 rates: https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-w60-prices.json
- W60 transfer: https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-w60-transfer-prices.json
- Cost Optimization Pillar: https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html
