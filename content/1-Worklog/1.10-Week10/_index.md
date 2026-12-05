---
title: "Week 10 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 10
chapter: false
pre: " <b> 1.10. </b> "
---

**Topic:** Asynchronous processing, monitoring, and asset performance

### Weekly Objectives

Reserve three sessions for the worker, duplicate events, and failures, and two for operations/assets. Make the DynamoDB Streams, Lambda worker, and SQS failure path explicit.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **CV processing trigger**<br>• Design application-processing states and DynamoDB Streams events for the Lambda worker.<br>• Identify the rubric/CV snapshots needed for scoring.<br>• Separate the application acknowledgement from extraction and scoring runtime. | 23/11/2026 | 23/11/2026 | [Processing pipeline](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md) |
| Tuesday | **Safe retries**<br>• Review the worker role, retries, and duplicate events.<br>• Check update conditions so stale results cannot overwrite newer state. | 24/11/2026 | 24/11/2026 | [Lambda, DynamoDB, and serverless processing — CloudJourney](https://000078.awsfcaj.com/vi/) |
| Wednesday | **Failure path and alarms**<br>• Design failed-record handling, the SQS failure destination, and three CloudWatch alarms.<br>• Distinguish a failure queue from the primary processing path.<br>• SQS receives failed records; CloudWatch tracks errors, processing lag and the failure queue. | 25/11/2026 | 25/11/2026 | [SQS/SNS — CloudJourney](https://000077.awsfcaj.com/vi/) |
| Thursday | **Logs and retention**<br>• Prepare a log/metric runbook, seven-day log retention, and 30-day artifact retention.<br>• Compare settings with the stack and define a bounded verification run. | 26/11/2026 | 26/11/2026 | [CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/)<br>[Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Friday | **Static asset performance**<br>• Review responsive WebP assets, content-hash caching, and Brotli/gzip.<br>• Define before/after measurements without substituting local timings for AWS results.<br>• Separate image weight, transport compression and browser repeat requests. | 27/11/2026 | 27/11/2026 | [Asset performance and limits](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md)<br>[JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV) |

### Achievements

- I documented the path from DynamoDB Streams to the CV worker and to SQS for failed events.
- I reviewed safe reprocessing and where to observe worker errors, backlog and logs.
- I learned how WebP, Brotli and hashed-asset caching address different costs. Actual gains still need deployment measurements.
