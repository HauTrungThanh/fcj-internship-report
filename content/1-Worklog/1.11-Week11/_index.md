---
title: "Week 11 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Calendar window:** 30/11/2026–06/12/2026

**Topic:** System verification and E2E walkthrough update

### Weekly Objectives

Compile source, test logs, and AWS data for the 30 November 2026 report edition. Reconcile local/cloud scope, review documentation quality, and prepare handoff materials.

### Daily Tasks

Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | Compile R55 lint/types/77 tests/build and W62 two-Lambda rollout/16 public checks. Reconcile Cost Explorer, finalize EN/VI report content, and publish GitHub Pages. | 30/11/2026 | 30/11/2026 | [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Tuesday | Review evidence against local/cloud versions; capture missing screens with synthetic data and redact sensitive details. | 01/12/2026 | 01/12/2026 | [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Wednesday | Sync the E2E walkthrough with the production interface, replace CV screenshots, verify both languages on GitHub Pages, and compare CV scoring with the reference repository. | 02/12/2026 | 02/12/2026 | [E2E walkthrough]({{< relref "5-Workshop/5.4-AWS/5.4.7-end-to-end" >}}) |
| Thursday | Reconcile Cost Explorer as the reporting period updates; prepare a workload-specific Calculator estimate separating usage, rates, and AWS-recorded cost. | 03/12/2026 | 03/12/2026 | [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) |
| Friday | Review references, images, architecture, group blogs, and language switching; correct inconsistencies and retain the handoff checklist. | 04/12/2026 | 04/12/2026 | [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report) |

### Deliverables and Reviewed Results

**Required deliverables:**

- An EN/VI report edition published on 30 November, including the full twelve-week schedule and correctly scoped cost data.
- Source, local-test, and AWS-rollout cross-references, plus a follow-up verification checklist.

**Evidence reviewed on 30 November 2026:** R55 records 77 tests, W62 records 16 passing public checks, and Cost Explorer was read on 30 November. CE currently shows USD 0.00/Estimated for the Singapore scope, not a complete project allocation or final invoice. Earlier Hugo/Pages publication succeeded; the revised schedule is verified in this update.

[Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) · [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) · [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) · [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)

**Results on 2 December 2026:** Updated the English and Vietnamese E2E walkthroughs for the production interface and verified that four replacement images loaded on GitHub Pages: CV library, rename CV, choose CV, and application submitted. The images preserve page layout and highlight the relevant controls and results. UI evidence covers submission through the candidate receiving the new status. Cross-company access and matching the AWS records to the same 2 December application remain unverified.

**Scoring review:** Compared the current Match-JD-CV rubric with the [reference scoring implementation](https://github.com/thaikhang113/cv_jd_mapping/blob/main/backend/app/services/matching.py#L140). The reference splits scoring into skills (40), experience (20), location (10), and TF-IDF/cosine text similarity (30). The proposed experiment is to use a model to find and explain the evidence for each criterion, retain HR-defined weights, and compare results with current scoring on sample CVs. No model has been integrated or deployed.

### Reference Materials

- [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md)
- [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)
- [Processing pipeline](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md)
- [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)
- [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)
