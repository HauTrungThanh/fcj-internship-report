---
title: "Validation, monitoring and cost"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### Recorded results and limits

| Evidence | Result | What it does not prove |
|---|---|---|
| Local R55 / main 2390f68 | lint/types/77 tests/build pass in stored log; CI successful | AWS latency, cost, worker E2E or personal mastery. |
| W62 rollout | Stack UPDATE_COMPLETE, two package hashes matched; 16/16 public/guest checks | Authenticated candidate/HR/CV/worker flows on AWS. |
| W62 Lambda sample | 16 REPORT, 1,245 ms billed total; 512 MB; max memory 133 MB; one Init Duration | All other reports being warm, full system consumption or AWS Billing. |
| Latest R54/R55 UI | Local profile/CV/theme changes | Deployment of those changes to AWS. |

The report reads existing records; it does not repeat cloud checks. Recorded production URL: [JD Match CV](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/). Current availability and complete authenticated demo are NOT VERIFIED in this task. Demo video: [NEED USER INPUT].

### Validation checklist for an approved synthetic run

- Record region, commit, memory/timeout/architecture, synthetic PDF size, count, concurrency and start/end timestamps.
- Guest private route denied; same-company HR succeeds; another-company HR denied; candidate sees only own data. Verify file access separately.
- Submit one synthetic PDF, inspect its S3 metadata and DynamoDB application snapshot, then follow worker completion/manual-review state. Test forward-only status and retained JD/CV versions.
- Observe CloudWatch request IDs/REPORT, errors, Duration, Max Memory, Init Duration when present, stream IteratorAge and SQS backlog. Do not dump sensitive payloads.
- Existing proposed load scenario is at most 100 applications/300 HTTP requests, concurrency 2 and 15 minutes, stopping on 401/403/429, three failures or limits. It requires separate approval and budget; it has not run on AWS.

### Cost: four distinct outputs

1. Measured usage: W62 sample records 0.6225 GB-s and 16 invocations.
2. Computed cost: those Lambda dimensions yield about USD 0.000013575 at recorded Singapore rates; excludes DynamoDB/S3/logs/transfer and other traffic.
3. AWS Billing/Cost Explorer: not reconciled; data delay/shared resources/rounding may affect attribution.
4. Monthly forecast: assumption-based only. See Proposal section 6, USD 0.320634 subtotal for the limited 100-application scenario, with exclusions. It is not the current full-system bill or a concurrency estimate.

AWS Pricing Calculator share/export: [NEED USER INPUT]. Keep fixed alarms, retained storage/logs, artifact and outbound transfer visible. No measured savings or 500/10,000-user capacity claim exists. Propose asset compression/public caching first, then measure before adding CloudFront or altering memory/architecture.

### Well-Architected review

| Area | Present / remaining work |
|---|---|
| Operational Excellence | IaC, checks, change sets and rollback records; demo/runbook evidence still incomplete. |
| Security | Private S3, separate scoped roles and application authorization; dedicated deploy identity and authenticated cloud review need confirmation. |
| Reliability | Retry/conditional writes/failure destination; full worker and recovery drill not yet accepted. |
| Performance Efficiency | Compressed assets and cache policy in source; no cloud load benchmark. |
| Cost Optimization | Seven-day logs, artifact lifecycle, alerts and explicit model; Calculator/full usage attribution pending. |
| Sustainability | Proposed right-sizing/data retention; no measured footprint outcome. |

### Future improvements

Cloud document-worker integration, scoped provisioning, cloud cursor indexes and matching V2 remain incomplete. OCR/NLP/semantic models and CloudFront are future options. No Accuracy/Precision/Recall/F1 is reported.

### Sources

- [R55: lint, types, 77 tests, build](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62: AWS rollout and limits](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CI main](https://github.com/HauTrungThanh/JD-Match-Cv/actions/runs/46308106292)
- [Worklog evidence index](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/worklog/EVIDENCE_INDEX.md)
- [Cost model and exclusions](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/CLOUD_READINESS.md)
- [AWS Pricing Calculator](https://calculator.aws/)
- [CloudWatch Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
