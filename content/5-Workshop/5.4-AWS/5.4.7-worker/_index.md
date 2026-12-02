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

### 2. Check the Lambda worker and trigger

In **CloudFormation → Stacks → jd-match-cv-demo → Resources**, follow the **Physical ID** for **ReviewWorker**. In Lambda, choose **Code** and scroll to **Runtime settings**. Check **Node.js 22.x**, handler `backend/review-worker.handler`, and **x86_64**.

![Worker runtime, handler, and architecture](../../../images/jd-match-cv/workshop/annotated/5-4-7-worker-runtime.png)

Choose **Configuration → General configuration**. Check **Memory: 512 MB** and **Timeout: 1 min**.

![Worker memory and timeout](../../../images/jd-match-cv/workshop/annotated/5-4-7-worker-configuration.png)

In the **Configuration** menu, select **Triggers**. Find the DynamoDB trigger, check **state: Enabled**, and expand **Details**.

![Triggers menu, Enabled state, and Details control](../../../images/jd-match-cv/workshop/annotated/5-4-5-lambda-trigger.png)

Under **Details**, check **Batch size: 1**, **Last processing result: OK**, **Maximum age of record: 3600**, **Retry attempts: 3**, **Report batch item failures: Yes**, and **Starting position: TRIM_HORIZON**.

![Batch, processing result, retry attempts, and record age](../../../images/jd-match-cv/workshop/annotated/5-4-7-trigger-details.png)

Still in **Details**, compare the INSERT filter on the `application:` key and the **On-failure destination** with the template. The failure destination should be the stack’s queue.

### 3. Check the failure queue

In **Amazon SQS → Queues**, find the queue from `ReviewFailureQueueUrl`. Read **Messages available** and **Messages in flight** on its row. Both were **0** when the screenshot was taken.

![Failure queue row and message counts](../../../images/jd-match-cv/workshop/annotated/5-4-7-queue-list.png)

Open the queue and inspect its configuration. Check **Message retention period: 14 Days** and **Amazon SQS key (SSE-SQS)** encryption. Check the TLS-only rule under **Access policy**.

![SSE-SQS encryption and 14-day message retention](../../../images/jd-match-cv/workshop/annotated/5-4-7-queue-configuration.png)

This queue receives failed event metadata after retry or record age limits are reached. It does not accept incoming CVs. Leave existing messages in place during verification.

### 4. Prepare E2E correlation

Record the time and open **Lambda → Monitor → View CloudWatch logs** for the worker before the next section's synthetic submission. Correlate the application item, `fileKey`, criteria version, and final state afterward. API and worker invocations have separate request IDs.

**Acceptance:** a correct mapping and worker processing the submitted test PDF. Enabled mapping or an empty queue without a test application is insufficient. The 30 November capture includes a completed item, matching S3 checksums and a worker invocation in the same time window; see 5.4.8-C. Failure/retry/recovery drills remain unperformed.

### References

- [Lambda with DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)
- [DynamoDB event-source errors](https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html)
- [Project worker](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/review-worker.mjs)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
- [SQS/SNS — CloudJourney](https://000077.awsfcaj.com/vi/)
