---
title: "Bản đề xuất"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 2. </b> "
---

# JD Match CV — Nền tảng tuyển dụng serverless

### 1. Executive Summary

JD Match CV hỗ trợ khách tra cứu việc, ứng viên quản lý CV và nộp đơn, HR quản lý tuyển dụng theo công ty. Mục tiêu là tập trung JD, phiên bản hồ sơ, trạng thái và trao đổi để HR có đủ thông tin đối chiếu. Phương pháp đang hoạt động là rubric/từ khóa và bằng chứng văn bản, cần người tuyển dụng xác nhận. Không công bố mô hình NLP đã triển khai hoặc điểm chính xác chưa đo.

### 2. Problem Statement

CV và JD thường nằm ở nhiều nơi; thay tiêu chí khi đã nhận hồ sơ làm việc đánh giá mất nhất quán. Chia sẻ CV không đúng quyền gây rủi ro riêng tư. Điểm từ khóa cũng không xác minh được ứng viên khai đúng kinh nghiệm. Phạm vi đồ án giải quyết luồng dữ liệu, quyền và khả năng truy vết; HR quyết định tuyển dụng và xác minh thông tin.

### 3. Solution Architecture

![JD Match CV — kiến trúc hiện tại, bản nháp](../../images/jd-match-cv/current-architecture-draft.svg)

*Sơ đồ minh họa theo source/W62, có AI hỗ trợ. Đây không phải bằng chứng triển khai hoặc bản vẽ cuối do sinh viên tự thực hiện. Sinh viên cần tự rà soát/vẽ lại, giải thích từng luồng và export XML draw.io với bộ icon AWS hiện hành trước khi nộp.*

| Thành phần | Lựa chọn và lý do |
|---|---|
| AWS Lambda / Function URL | API và web chung origin; mô hình trả theo sử dụng, ứng dụng tự xác thực. AuthType NONE không có nghĩa mọi API đều được truy cập. |
| Amazon DynamoDB | Metadata tài khoản, công ty, JD, đơn; hai GSI scope/secondary, on-demand và Streams. |
| Amazon S3 | CV/logo private, Block Public Access và SSE-S3; gói triển khai ở bucket riêng. |
| AWS IAM | API và worker có execution role riêng, quyền theo bảng/index/prefix cần dùng. |
| Amazon CloudWatch | Logs giữ 7 ngày, metrics và ba alarm; alarm hiện chưa có action gửi thông báo. |
| Amazon SQS | Nhận thông tin lỗi sau retry/tuổi event của stream mapping; không phải queue tiếp nhận toàn bộ CV. |
| AWS CloudFormation / AWS SAM | Hạ tầng có template, artifact và change set có thể review. |
| AWS Budgets | Cảnh báo account 5 USD/tháng, không tự ngắt chi tiêu. |

Luồng chính: trình duyệt gọi Function URL; API kiểm tra phiên và company scope, lưu tệp S3 và metadata DynamoDB. Application INSERT phù hợp bộ lọc làm Streams kích hoạt review worker. Worker đọc PDF và snapshot tiêu chí, cập nhật kết quả có điều kiện. CloudWatch quan sát; SQS nhận metadata lỗi không xử lý được. Không có API Gateway, CloudFront, VPC hoặc NAT Gateway trong kiến trúc triển khai này.

### 4. Technical Implementation

Frontend React 19/TypeScript/Vite/CSS; backend Node.js 22 ESM. Local dùng SQLite, cloud dùng DynamoDB/S3 qua adapter. Dữ liệu local và cloud không tự đồng bộ. Ngày đăng ISO 8601 giữ nguyên khi sửa JD, định dạng theo Asia/Ho_Chi_Minh. CV gắn phiên bản; đơn giữ snapshot JD/tiêu chí để đối chiếu về sau.

**Baseline:** Basic tại backup/basic-before-intermediate, commit 46b4cdc. **Current local:** main 2390f68, gồm R54/R55 hồ sơ và sáng/tối. **Current AWS:** W62 code 5f3bf15, hai Lambda Node22/x86_64, API 512 MB/30 giây, worker 512 MB/60 giây. **Target:** cloud E2E được duyệt, document-worker cloud và matching V2 còn thiếu. **Future:** OCR/NLP/semantic, CDN chỉ sau nhu cầu và đo đạc. Không coi các hướng này đã triển khai.

### 5. Timeline & Milestones

| Mốc | Thời gian tham chiếu | Trạng thái/đầu ra |
|---|---|---|
| Làm quen FCAJ, Portal, account và AWS foundations | Tuần 1–2 | Unverified; cần notes/ngày thật. |
| Chọn đề tài, yêu cầu, kiến trúc, xây chức năng | Tuần 3–9 | Khung tái đối chiếu; không phải lịch hoàn thành đã xác nhận. |
| Metadata phát triển dự án | 28–29/11/2026 | Có Git records; không dùng để suy ra ngày bắt đầu thực tế. |
| Kiểm tra local, W62, bàn giao main | 30/11/2026 | Có R55/CI và biên bản rollout; phạm vi cloud E2E còn thiếu. |
| Tích hợp, thu minh chứng, demo và báo cáo | 01–21/12/2026 | Planned; phải hoàn thành từng task, kiểm tra và xin duyệt trước AWS change. |

### 6. Budget Estimation

Dùng kịch bản nhỏ tại Singapore (ap-southeast-1), đơn giá nguồn ngày 29/11/2026. Đây là **subtotal theo giả định** cho PDF/review-worker hiện có, chưa bao quát toàn bộ feature mới và không phải hóa đơn. Cần lập AWS Pricing Calculator có link/export [NEED USER INPUT] trước nộp.

| Khoản | Giả định 100 đơn + giữ dữ liệu 1 tháng | USD |
|---|---|---:|
| Lambda compute | 250 API × 2 s + 100 worker × 3 s; 0,5 GB | 0,006667 |
| Lambda requests | 350 | 0,000070 |
| DynamoDB request | 5.000 RRU + 2.000 WRU, giả định đã gồm transaction/GSI | 0,002133 |
| DynamoDB storage | 0,01 GB-tháng gồm GSI | 0,002850 |
| S3 requests/storage | 100 PUT + 100 GET; 100 × 128 KiB giữ 1 tháng | 0,000845 |
| CloudWatch Logs | 0,01 GB ingest, retention 7 ngày theo mô hình | 0,007070 |
| Ba standard alarms | Một tháng | 0,300000 |
| GetMetricData | 100 metric requests | 0,001000 |
| **Subtotal** | Trước Free Tier/credits/thuế | **0,320634** |

Lambda = GB × billed seconds × đơn giá + invocations × request rate. DynamoDB = RRU × read rate + WRU × write rate + GB-tháng × storage rate. S3 = PUT/GET × request rate + GB-tháng × storage rate. Ảnh/static outbound, SQS lỗi, artifact, tài nguyên chung, email/domain và feature mới chưa nằm trong subtotal. GSI/transaction phải tính theo capacity, không lấy số HTTP request thay thế.

Biên bản W62 có 16 REPORT với 0,6225 GB-s và 16 invocations; riêng Lambda tính ra khoảng 0,000013575 USD theo giá ghi trong biên bản. Đây là chi phí từ usage mẫu công khai, **không phải chi phí một CV, chi phí tháng hoặc AWS Billing**. Billing/Cost Explorer chưa được đối soát. Không dùng Free Tier để kết luận vận hành bằng 0.

Tối ưu đề xuất: nén ảnh/asset và cache dữ liệu công khai đúng phạm vi; không cache response riêng tư; giới hạn log retention; theo dõi số CV versions và object giữ lại; đo trước/sau cùng tải trước đổi memory/architecture/CDN. Cảnh báo 5 USD không phải hard cap. Nguồn phép tính và giá: [Cloud readiness](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/CLOUD_READINESS.md).

### 7. Risk Assessment

| Rủi ro | Biện pháp / giới hạn hiện tại |
|---|---|
| CV khai sai hoặc từ khóa thiếu ngữ cảnh | Hiển thị bằng chứng, chuyển xem thủ công; HR phỏng vấn/xác minh, không tự động tuyển/loại. |
| Truy cập chéo công ty | Kiểm tra phiên, role, ownership ở backend và quyền tải từng CV; chưa cloud E2E đủ mọi nhánh. |
| Sửa tiêu chí sau khi nhận hồ sơ | Khóa phiên bản sau lần nộp đầu; snapshot/conditional transaction tránh race. |
| Event trùng, worker lỗi, stream hết retention | Idempotency/conditional update, retry hữu hạn, alarm và failure destination; phải kiểm tra record nguồn trước replay. |
| Giới hạn concurrency, xử lý PDF dài | Quota quan sát gần nhất 10, chưa thử tải; document parsing cloud còn synchronous trong API. |
| Phí tăng do request/ảnh/storage | Ngân sách cảnh báo, tối ưu asset và kế hoạch đo có giới hạn; không hứa trần phí tự động. |
| Mất dữ liệu/rollback nhầm | Không reset DB; backup dữ liệu riêng, code rollback không khôi phục dữ liệu. PITR chưa bật ở bản ghi W62. |
| Chưa đủ chứng cứ báo cáo | Giữ Unverified/Draft; không tạo lịch sử học/sự kiện/accuracy giả. |

### 8. Expected Outcomes

Hệ thống tuyển dụng có luồng guest/candidate/HR rõ, CV private, tiêu chí nhất quán và trạng thái một chiều. Local có kết quả lint/types/77 tests/build; W62 có public canary, chưa nghiệm thu cloud E2E đăng nhập/worker. Đầu ra cần hoàn thiện gồm demo/video, Calculator, sơ đồ tự hoàn thiện, nhật ký thật và tài liệu EN/VI. Không cam kết mức tiết kiệm, hiệu năng tải lớn hoặc độ chính xác mô hình chưa đo.

### Tài liệu tham khảo

- [R55: lint, types, 77 tests, build](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62: AWS rollout and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CI main](https://github.com/HauTrungThanh/JD-Match-Cv/actions/runs/46308106292)
- [Worklog evidence index](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/worklog/EVIDENCE_INDEX.md)
- [AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [Lambda pricing](https://aws.amazon.com/lambda/pricing/)
- [DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/on-demand/)
- [S3 pricing](https://aws.amazon.com/s3/pricing/)
- [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/)
- [FCAJ standards](https://hcm-rules.awsfcaj.com/project/standard)
