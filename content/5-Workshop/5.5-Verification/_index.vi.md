---
title: "Kiểm thử, giám sát và chi phí"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### Kết quả đã ghi và giới hạn

| Bằng chứng | Kết quả | Không chứng minh |
|---|---|---|
| Local R55 / main 2390f68 | Log lint/types/77 tests/build đạt; CI thành công | AWS latency/cost, worker E2E hoặc mức thành thạo cá nhân. |
| Rollout W62 | Stack UPDATE_COMPLETE, hai package hashes khớp; 16/16 public/guest checks | Luồng candidate/HR/CV/worker có đăng nhập trên AWS. |
| Mẫu Lambda W62 | 16 REPORT, tổng billed 1.245 ms; 512 MB; max memory 133 MB; một Init Duration | Mọi report còn lại đều warm, usage toàn hệ thống hoặc AWS Billing. |
| UI R54/R55 mới nhất | Hồ sơ/CV/theme local | Đã deploy các thay đổi này lên AWS. |

Task này đọc lại records, không chạy lại cloud. URL production ghi trong biên bản: [JD Match CV](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/). Khả dụng hiện tại và demo đầy đủ có đăng nhập: NOT VERIFIED trong task này. Video demo: [NEED USER INPUT].

### Checklist cho đợt chạy giả lập được duyệt

- Ghi region, commit, memory/timeout/architecture, kích thước PDF giả, số lượt, concurrency và thời gian bắt đầu/kết thúc.
- Chặn khách gọi API private; HR cùng công ty được xem, khác công ty bị chặn; ứng viên chỉ thấy dữ liệu mình. Kiểm tra riêng quyền tệp.
- Nộp một PDF giả, đối chiếu metadata S3 và snapshot DynamoDB; theo dõi worker hoàn tất/manual review. Kiểm tra trạng thái một chiều và phiên bản JD/CV giữ đúng.
- Quan sát CloudWatch request ID/REPORT, errors, Duration, Max Memory, Init Duration khi có, stream IteratorAge và SQS backlog. Không dump payload nhạy cảm.
- Kịch bản tải đề xuất sẵn tối đa 100 đơn/300 HTTP requests, concurrency 2 và 15 phút; dừng khi 401/403/429, ba lỗi hoặc chạm giới hạn. Cần duyệt ngân sách/phạm vi riêng; chưa chạy AWS.

### Chi phí: bốn kết quả riêng

1. Usage đo: mẫu W62 có 0,6225 GB-s và 16 invocations.
2. Giá tính: riêng Lambda tương ứng khoảng 0,000013575 USD theo rate Singapore ghi trong record; chưa có DynamoDB/S3/logs/transfer và traffic khác.
3. AWS Billing/Cost Explorer: chưa đối soát; độ trễ, tài nguyên chung và làm tròn có thể ảnh hưởng quy thuộc.
4. Dự phóng tháng: chỉ theo giả định. Xem Proposal mục 6, subtotal 0,320634 USD của kịch bản 100 đơn giới hạn cùng các khoản loại trừ. Chưa phải hóa đơn toàn hệ thống hiện tại hoặc dự toán theo concurrency.

Link/export AWS Pricing Calculator: [NEED USER INPUT]. Giữ rõ alarm cố định, storage/log giữ lại, artifact và outbound. Chưa có mức tiết kiệm đo được hoặc khả năng 500/10.000 người. Đề xuất nén asset/cache công khai trước, đo rồi mới thêm CloudFront hoặc đổi memory/architecture.

### Rà theo Well-Architected

| Nhóm | Hiện có / việc còn lại |
|---|---|
| Operational Excellence | IaC, checks, change sets, rollback records; demo/runbook evidence chưa đủ. |
| Security | S3 private, role giới hạn riêng và app authorization; danh tính deploy riêng và cloud kiểm tra đăng nhập cần xác nhận. |
| Reliability | Retry/conditional writes/failure destination; chưa nghiệm thu full worker/recovery drill. |
| Performance Efficiency | Asset nén và cache policy trong source; chưa có cloud load benchmark. |
| Cost Optimization | Logs 7 ngày, artifact lifecycle, alerts và mô hình rõ; còn Calculator/full attribution. |
| Sustainability | Đề xuất right-sizing/retention; chưa đo footprint. |

### Hướng phát triển

Document worker cloud, provisioning có giới hạn, cursor index cloud và matching V2 chưa hoàn tất. OCR/NLP/semantic và CloudFront là tương lai. Không báo Accuracy/Precision/Recall/F1.

### Nguồn

- [R55: lint, types, 77 tests, build](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62: AWS rollout and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CI main](https://github.com/HauTrungThanh/JD-Match-Cv/actions/runs/46308106292)
- [Worklog evidence index](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/worklog/EVIDENCE_INDEX.md)
- [Mô hình chi phí và loại trừ](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/CLOUD_READINESS.md)
- [AWS Pricing Calculator](https://calculator.aws/)
- [CloudWatch Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
