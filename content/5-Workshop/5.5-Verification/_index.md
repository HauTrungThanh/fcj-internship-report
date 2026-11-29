---
title: "Validation, monitoring and cost"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### Test results

| Item | Results recorded on 30 November 2026 |
|---|---|
| Local lint, TypeScript, tests and build | Passed; 77 tests succeeded and GitHub CI passed. |
| AWS deployment | jd-match-cv-demo is UPDATE_COMPLETE; both Lambda package hashes match the release. |
| Public API and guest access checks | 16/16 checks passed: website, assets, job list/detail, publication/deadline dates, public projection and private API protection. |
| Lambda deployment-check sample | 16 REPORT entries; total billed duration 1,245 ms at 512 MB; highest Max Memory Used 133 MB. |

Website: [JD Match CV](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/). These AWS checks used read requests only. Authenticated application and CV-worker flows were not tested end-to-end in this run. There are no cloud load-test results for 500 or 10,000 concurrent users. The latest local profile/theme UI is newer than the AWS release.

### Monitoring on AWS

1. Select **Asia Pacific (Singapore)**. Open **CloudFormation → Stacks → jd-match-cv-demo → Events / Resources / Outputs** to inspect the stack and its resources.
2. Open **Lambda → Functions → jd-match-cv-demo-api / jd-match-cv-demo-review → Monitor → View CloudWatch logs**. Match request IDs to REPORT entries for Billed Duration, Memory Size, Max Memory Used and Init Duration when present.
3. Open **DynamoDB → Tables → the stack table → Monitor / Indexes / Exports and streams**. Check reads/writes, throttling, both GSIs and DynamoDB Streams.
4. Open **S3 → the stack bucket → Metrics / Properties** and inspect artifact lifecycle rules. Keep CV contents and credentials out of evidence screenshots.
5. Open **CloudWatch → Alarms → All alarms** and **SQS → the failure queue → Monitoring**. The three alarms currently have no notification actions.
6. Open **Billing and Cost Management → Cost Explorer**, choose the date range, filter **Region: ap-southeast-1**, and group by **Service / Usage type**. Review the USD 5 monthly alert in **Budgets**.

### AWS-recorded cost

AWS Cost Explorer was queried directly on **30 November 2026** for **29 November–1 December 2026 (exclusive), UTC**, filtered to **ap-southeast-1**. The response currently contains usage for **29 November 2026**, corresponding to 07:00 on 29 November–07:00 on 30 November in Vietnam. AWS marks these results **Estimated**; usage for 30 November has not appeared in this response.

| Service | AWS-recorded usage in Singapore | Unblended cost (USD) |
|---|---|---:|
| AWS Lambda | 242 requests; 17.023 GB-s | 0.00 |
| Amazon DynamoDB | 838 read request units; 719 write request units; 1 Streams request | 0.00 |
| Amazon S3 | 31 Tier 1 requests; 189 Tier 2 requests | 0.00 |
| Amazon SQS | 17 requests | 0.00 |
| Amazon CloudWatch | Recorded alarm usage and log ingestion | 0.00 |
| AWS CloudFormation | 42 resource operations | 0.00 |

USD 0.00 is the amount currently recorded by AWS, displayed to two decimal places. It is neither a finalized invoice nor the operating cost before benefits. The stack has Project=JDMatchCv, but Cost Explorer returns an unallocated Project group. This table therefore describes account usage in Singapore, without isolating project resources. DynamoDB table/GSI usage and individual S3 buckets are not separated. Values may change as AWS updates billing, applies benefits, or adjusts rounding.

This report reconciliation made **three Cost Explorer queries**. The API may charge USD 0.01 per requested page, or approximately **USD 0.03** for the three single-page responses. This is the expected query charge; it has not appeared in the cost data just retrieved.

### Usage-based cost calculation

The deployment-check sample matches 16 requests to 16 Lambda REPORT entries. Its total billed duration is 1.245 seconds at 512 MB, or **0.6225 GB-s**. Using the Singapore x86_64 Lambda rates retained in the deployment record:

- Compute: 0.6225 × USD 0.0000166667 ≈ USD 0.000010375.
- Requests: 16 × USD 0.0000002 = USD 0.0000032.
- Lambda-only sample total: **approximately USD 0.000013575 before benefits**.

This calculation covers the sample, not an invoice line item. Do not add it again to the 242 Cost Explorer requests. It excludes DynamoDB/GSIs, S3, CloudWatch, SQS, data transfer and other traffic. Monthly forecasts require a workload with defined page views and CV submissions.

### Cost controls and current limits

Logs are retained for seven days and artifacts for thirty days. Images are size-optimized and hashed assets use cache headers. Lambda depends on requests/execution time; DynamoDB uses on-demand capacity. Stored data and the three alarms can still incur charges while the site is idle. Stopping the local computer does not stop the AWS website or resources.

NLP/OCR, a general document-ingestion worker, the new cloud pagination index and CloudFront are outside this deployed release. Matching uses keywords and rubrics to assist HR review. Model accuracy and before/after cost savings have not been measured.

### References

- [Cost Explorer service and usage-type response](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)
- [Project tag allocation response](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-project-tag-cost.json)
- [AWS Cost Explorer data updates](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [Cost Explorer GetCostAndUsage API](https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetCostAndUsage.html)
- [Local quality-check results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [Deployment record and Lambda REPORT data](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/)
- [AWS Cost Explorer pricing](https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/)
- [Viewing Lambda CloudWatch logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
