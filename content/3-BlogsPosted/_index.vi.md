---
title: "Các bài blogs đã đăng"
date: 2026-11-29
weight: 3
chapter: false
pre: " <b> 3. </b> "
---

Mục này tổng hợp ba bài viết kỹ thuật của nhóm đã đăng trên cộng đồng [AWS Study Group](https://www.facebook.com/groups/awsstudygroupfcj) trong thời gian thực tập tại **First Cloud AI Journey (FCAJ)**. Tên tác giả và nội dung từng bài được giữ theo bản đăng nguồn.

### [Blog 1 - Xử lý bài toán Flash Sale trên AWS: Tại sao càng dùng Lambda thì Database càng dễ sập, và cách "xếp hàng" bằng SQS FIFO + Step Functions](3.1-blog1/)
*Tác giả: Đỗ Anh Kiệt* — Bài viết phân tích 3 vấn đề kinh điển khi xây dựng hệ thống đặt vé / săn voucher giờ cao điểm bằng kiến trúc Serverless cơ bản (**Connection Storm**, **Overselling**, và **lỗi giao dịch dở dang**), đồng thời trình bày cách thiết kế lại luồng xử lý bằng **API Gateway Direct Integration**, **Amazon SQS FIFO** kết hợp giới hạn `MaximumConcurrency`, **Amazon DynamoDB Conditional Writes** và **AWS Step Functions (Saga Pattern)**.

### [Blog 2 - Team tự chủ trên AWS đến đâu để quyền truy cập vẫn nằm trong kiểm soát?](3.2-blog2/)
*Tác giả: Hấu Trung Thành* — Bài viết trình bày mô hình quản trị phân quyền AWS cấp doanh nghiệp theo nguyên tắc **Centralized Governance, Decentralized Execution**: tách biệt danh tính con người (IAM Identity Center) với danh tính workload/AI Agent, kết hợp **AWS Organizations (SCPs)**, **Permissions Boundaries**, **Policy Evaluation Logic** và kiểm soát `iam:PassRole` an toàn.

### [Blog 3 - Harness trên Bedrock cho Doanh Nghiệp: Mỗi Phòng Ban Tự “Đóng Khung” AI Agent Theo Nghiệp Vụ](3.3-blog3/)
*Tác giả: Cao Thái Khang* — Bài viết khám phá mô hình vận hành **Amazon Bedrock AgentCore Harness** cho doanh nghiệp nhiều phòng ban (CSKH, Vận hành, HR), tách biệt tri thức nghiệp vụ (*Skills* trên S3/Git) khỏi hạ tầng dùng chung với 5 lớp bảo vệ: **Firecracker microVM isolation**, **Outbound Execution Role**, **Inbound Auth (SigV4 / OAuth JWT)**, **AgentCore Gateway** và **CloudWatch Observability**.
