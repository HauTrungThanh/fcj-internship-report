---
title: "Workshop overview"
date: 2026-11-30T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
---

### Introduction and scope

JD Match CV is a recruitment workflow for candidates and company-scoped HR. The workshop follows the real source and W62 record, including their limits. This is not an S3 VPC Endpoint lab. Local validation is reproducible without AWS; cloud creation/updates require separate approval and can incur charges.

![JD Match CV — current architecture, draft](../../images/jd-match-cv/current-architecture-draft.svg)

*Illustration derived from source/W62, prepared with AI assistance. It is not deployment evidence or a personally authored final diagram. The student must personally review/redraw it, explain each flow, and export a draw.io XML with the current official AWS icon package before submission.*

### Version boundary

| Version | State |
|---|---|
| Basic 46b4cdc | Preserved baseline at backup/basic-before-intermediate. |
| main 2390f68 | Latest local handover, including profile/CV/theme changes. |
| W62 application 5f3bf15 | Cloud record dated 30/11/2026; excludes newer R54/R55 UI changes. |
| Target/future | Cloud document worker, new cursor/GSI, matching V2 and NLP are not completed. |

### End-to-end data flow

1. Guests browse public company/job projections without private rubric fields.
2. Candidates authenticate and submit a synthetic CV to a selected JD; the API checks input and authorization.
3. The cloud adapter stores private objects in S3 and metadata/snapshots in DynamoDB.
4. Selected application INSERT events reach the review Lambda through DynamoDB Streams. This worker reviews application PDFs; it is not the new general document ingestion worker.
5. Conditional state changes guard retries; text extraction failures need manual review. DOCX application review needs manual HR handling in the current cloud scope.
6. HR views authorized applications and advances statuses. Candidates see their own history and scoped communication.
7. CloudWatch logs/metrics and three alarms observe processing; failed stream processing can send metadata to SQS.

### Why these services

Lambda removes a continuously running application server; DynamoDB stores scoped business records and emits events; S3 separates private document bytes from metadata. IAM roles grant runtime resource access separately from web roles. CloudWatch/SQS aid diagnosis and recovery; SAM/CloudFormation makes changes reviewable. The USD 5 account budget only alerts. No CloudFront, API Gateway, VPC, or NAT Gateway is deployed.

### Measurable acceptance criteria

Guest private endpoints are denied; cross-company HR reads are denied; a CV remains associated with its chosen version and JD snapshot; statuses move forward only. Invalid files produce controlled errors/manual review. Local checks and cloud checks must retain separate evidence.

- [R55: lint, types, 77 tests, build](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62: AWS rollout and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CI main](https://github.com/HauTrungThanh/JD-Match-Cv/actions/runs/46308106292)
- [Worklog evidence index](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/worklog/EVIDENCE_INDEX.md)
