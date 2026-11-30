---
title: "Inspect asynchronous review"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 5.4.7. </b> "
---

### 1. Follow the actual flow

With `EnableAsyncReview=true`, the API stores the PDF in S3 and creates an application with `reviewState=pending`, a JD snapshot, and criteria snapshot. DynamoDB Streams emits INSERT. A mapping filters `application:` keys and invokes the worker. It reads the item and CV, compares against the snapshot, and sets `reviewState` to `completed` or `manual`, with `reviewedAt`.

Review state is separate from recruitment workflow status. Scoring does not automatically hire or reject candidates. This worker handles PDFs; DOCX needs human review. Matching uses keywords/rubric, not NLP or OCR.

### 2. Verify the worker and trigger

Follow **CloudFormation → Resources → ReviewWorker**, then **Lambda → Configuration → Triggers** and the DynamoDB event source mapping.

| Property | Template value |
| --- | --- |
| Handler / Runtime | `backend/review-worker.handler` / Node.js 22 |
| Memory / Timeout / Architecture | 512 MB / 60 seconds / x86_64 |
| Mapping state | Enabled |
| Source | Correct JobTable stream, `KEYS_ONLY` |
| Starting position | `TRIM_HORIZON` |
| Batch size / Parallelization factor | 1 / 1 |
| Filter | `eventName=INSERT`, `application:` key prefix |
| Retry attempts / Maximum record age | 3 / 3,600 seconds |
| Response types | `ReportBatchItemFailures` |
| On-failure destination | ReviewFailureQueue |

> **Image 5.4.7-A — to be added:** Enabled mapping, correct source/filter/retry settings, with account IDs redacted.

### 3. Verify the failure destination

Open `ReviewFailureQueueUrl` under **SQS → Queues → stack queue → Configuration / Monitoring**. Verify 14-day retention, SQS-managed encryption, and TLS-only policy.

This queue receives mapping failure information after the retry/record-age policy; it is **not the CV processing input queue**. Messages can contain stream reference metadata rather than CV content or a complete replayable record. Do not purge or replay them blindly.

> **Image 5.4.7-B — to be added:** Queue configuration and observed message count during the check; do not assume zero.

### 4. Prepare E2E correlation

Record the time and open **Lambda → Monitor → View CloudWatch logs** for the worker before the next section's synthetic submission. Correlate the application item, `fileKey`, criteria version, and final state afterward. API and worker invocations have separate request IDs.

**Acceptance:** a correct mapping and worker processing the submitted test PDF. Enabled mapping or an empty queue without a test application is insufficient. W62 lacks worker E2E acceptance; add actual evidence through this walkthrough.

### References

- [Lambda with DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [DynamoDB event-source errors](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Project worker](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/review-worker.mjs)
