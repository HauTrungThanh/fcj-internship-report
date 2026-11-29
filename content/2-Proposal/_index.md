---
title: "Proposal"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 2. </b> "
---

# JD Match CV — A serverless recruitment platform

### 1. Executive Summary

JD Match CV supports public job discovery, candidate CV/application management, and company-scoped recruitment. Its purpose is to keep JDs, document versions, statuses, and communication together for HR review. The running approach uses rubrics/keywords and text evidence requiring human confirmation. No deployed NLP model or unmeasured accuracy is claimed.

### 2. Problem Statement

CVs and JDs are often fragmented; changing criteria after receiving applications undermines consistency. Inappropriate document sharing exposes private information. Keyword scores cannot establish whether experience claims are truthful. This project addresses workflow, access control, and traceability; recruiters verify claims and make hiring decisions.

### 3. Solution Architecture

![JD Match CV — current architecture, draft](../images/jd-match-cv/current-architecture-draft.svg)

*Illustration derived from source/W62, prepared with AI assistance. It is not deployment evidence or a personally authored final diagram. The student must personally review/redraw it, explain each flow, and export a draw.io XML with the current official AWS icon package before submission.*

| Component | Choice and rationale |
|---|---|
| AWS Lambda / Function URL | Same-origin API/web, usage-based execution and application authentication; AuthType NONE does not authorize every API request. |
| Amazon DynamoDB | Account/company/JD/application metadata, on-demand capacity, scope/secondary GSIs and Streams. |
| Amazon S3 | Private CVs/logos, Block Public Access and SSE-S3; a separate deployment artifact bucket. |
| AWS IAM | Separate API/worker execution roles scoped to required table/index/prefix operations. |
| Amazon CloudWatch | Seven-day logs, metrics and three alarms; alarms currently have no notification actions. |
| Amazon SQS | Failure metadata after stream mapping retries/event age; not the incoming CV queue. |
| AWS CloudFormation / AWS SAM | Reviewable infrastructure templates, artifacts, and change sets. |
| AWS Budgets | Account-wide USD 5 monthly alert, not an automatic spending cutoff. |

The browser calls the Function URL. The API checks sessions/company scope and writes S3 documents and DynamoDB metadata. Matching application INSERT events trigger the stream review worker, which reads PDFs and rubric snapshots and conditionally stores results. CloudWatch observes processing; SQS receives unhandled failure metadata. This deployed architecture has no API Gateway, CloudFront, VPC, or NAT Gateway.

### 4. Technical Implementation

React 19/TypeScript/Vite/CSS frontend; Node.js 22 ESM backend. Local storage is SQLite; the cloud adapter uses DynamoDB/S3. Local/cloud data are not automatically synchronized. ISO 8601 publication dates survive JD edits and display in Asia/Ho_Chi_Minh. CVs are versioned; applications retain JD/rubric snapshots.

**Baseline:** Basic at backup/basic-before-intermediate, commit 46b4cdc. **Current local:** main 2390f68, including R54/R55 profiles/themes. **Current AWS:** W62 application code 5f3bf15, two Node22/x86_64 Lambdas; API 512 MB/30 s, worker 512 MB/60 s. **Target:** approved cloud E2E, cloud document worker and matching V2 remain incomplete. **Future:** OCR/NLP/semantic and CDN after demonstrated need and measurement. These are not implemented outcomes.

### 5. Timeline & Milestones

| Milestone | Reference window | Status/output |
|---|---|---|
| FCAJ, Portal, account and AWS foundations | Weeks 1–2 | Unverified; authentic notes/dates needed. |
| Topic, requirements, architecture, feature development | Weeks 3–9 | Reconciliation outline, not confirmed execution history. |
| Project development metadata | 28–29/11/2026 | Git records exist; actual project start is not established. |
| Local checks, W62, main handover | 30/11/2026 | R55/CI and rollout records; cloud authenticated E2E still pending. |
| Integration, evidence, demo, report | 01–21/12/2026 | Planned; complete/check each task and obtain approval before AWS changes. |

### 6. Budget Estimation

Small Singapore (ap-southeast-1) scenario using source rates dated 29 November 2026. This is an **assumption-based subtotal** for the existing PDF/review-worker topology, not the full latest feature set or a bill. An AWS Pricing Calculator share/export remains [NEED USER INPUT].

| Item | Assumptions: 100 applications + one month retention | USD |
|---|---|---:|
| Lambda compute | 250 API × 2 s + 100 worker × 3 s; 0.5 GB | 0.006667 |
| Lambda requests | 350 | 0.000070 |
| DynamoDB requests | 5,000 RRU + 2,000 WRU, assumed inclusive of transactions/GSIs | 0.002133 |
| DynamoDB storage | 0.01 GB-month inclusive of GSIs | 0.002850 |
| S3 requests/storage | 100 PUT + 100 GET; 100 × 128 KiB retained one month | 0.000845 |
| CloudWatch Logs | 0.01 GB ingest, modeled seven-day retention | 0.007070 |
| Three standard alarms | One month | 0.300000 |
| GetMetricData | 100 metric requests | 0.001000 |
| **Subtotal** | Before Free Tier/credits/tax | **0.320634** |

Lambda = GB × billed seconds × compute rate + invocations × request rate. DynamoDB = RRU × read rate + WRU × write rate + GB-month × storage rate. S3 = PUT/GET × request rate + GB-month × storage rate. Image/static outbound, SQS failures, artifacts, shared resources, email/domain and new features are excluded. GSI/transaction capacity must be counted; HTTP counts cannot substitute for capacity units.

W62 records 16 REPORT entries totaling 0.6225 GB-s and 16 invocations. Lambda-only computed cost is approximately USD 0.000013575 using the recorded rates. This is sampled public usage cost, **not per-CV cost, monthly cost, or AWS Billing**. Billing/Cost Explorer reconciliation is pending. Free Tier does not make operating consumption zero.

Proposed optimization: compress assets and cache public data appropriately; exclude private responses from shared caching; bound log retention; manage retained CV versions; measure equivalent before/after workloads before changing memory/architecture/CDN. The USD 5 alert is not a hard cap. Formula/rate source: [Cloud readiness](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/CLOUD_READINESS.md).

### 7. Risk Assessment

| Risk | Mitigation / current limit |
|---|---|
| False claims or context-poor keywords | Show evidence and manual review; HR verifies/interviews, no automatic hiring/rejection. |
| Cross-company access | Backend session/role/ownership and per-CV checks; not all branches accepted on cloud. |
| Rubric edits after receipt | Lock versions after first submission; snapshots and conditional transactions address races. |
| Duplicate events, worker failures, stream retention expiry | Idempotency/conditional updates, finite retries, alarms and failure destination; verify source records before replay. |
| Concurrency quota and lengthy parsing | Last observed account quota was 10; no load test; cloud document parsing remains synchronous in the API. |
| Request/image/storage costs | Alerts, asset optimization and bounded measurement; no automatic cost ceiling promised. |
| Data loss or incorrect rollback | No DB resets; separate data backups; code rollback does not restore data. W62 records PITR disabled. |
| Missing report evidence | Preserve Unverified/Draft labels; no invented study/events/accuracy history. |

### 8. Expected Outcomes

A recruitment system with clear guest/candidate/HR workflows, private CVs, consistent criteria and forward-only status. Local lint/types/77 tests/build are recorded; W62 public canary exists, while authenticated cloud/worker E2E remains pending. Remaining outputs include demo/video, Calculator, a personally completed diagram, authentic daily records, and EN/VI documentation. No unmeasured savings, large-load performance, or model accuracy is promised.

### References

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
