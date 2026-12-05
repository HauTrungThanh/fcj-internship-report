---
title: "Week 11 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Topic:** System verification and E2E walkthrough update

### Weekly Objectives

Compile source, test logs, and AWS data for the report. Reconcile local/cloud scope, review documentation quality, and prepare handoff materials.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Acceptance evidence**<br>• Compile R55 lint/types/77 tests/build and W62 two-Lambda rollout/16 public checks.<br>• Reconcile Cost Explorer, finalize EN/VI report content, and publish GitHub Pages.<br>• Separate local checks from the 16 read-only AWS checks to preserve evidence scope. | 30/11/2026 | 30/11/2026 | [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Tuesday | **Screenshot provenance**<br>• Review evidence against local/cloud versions.<br>• Capture missing screens with synthetic data and redact sensitive details. | 01/12/2026 | 01/12/2026 | [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)<br>[Processing pipeline](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md) |
| Wednesday | **End-to-end walkthrough**<br>• Update the CV library, rename, selection and submitted application screenshots to match the live interface.<br>• Compare the current CV scoring with the reference implementation to prepare a separate experiment.<br>• Check library, CV selection and submitted application images against the actual action order. | 02/12/2026 | 02/12/2026 | [E2E walkthrough]({{< relref "5-Workshop/5.4-AWS/5.4.7-end-to-end" >}})<br>[Reference scoring implementation](https://github.com/thaikhang113/cv_jd_mapping/blob/main/backend/app/services/matching.py#L140) |
| Thursday | **Cost reconciliation**<br>• Review the saved Cost Explorer export for its billing period, Region and account scope.<br>• Compare it with the workload assumptions and rates in AWS Pricing Calculator. | 03/12/2026 | 03/12/2026 | [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)<br>[AWS Pricing Calculator estimate](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) |
| Friday | **Bilingual report review**<br>• Review references, images, architecture, group blogs, and language switching.<br>• Correct inconsistencies and retain the handoff checklist.<br>• Review cross-section links and the submission checklist. | 04/12/2026 | 04/12/2026 | [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report) |
| Saturday | **Acceptance and traffic cost estimates**<br>• Use original PowerShell, Billing and Calculator screenshots to show results.<br>• Separate recorded charges, idle costs and three traffic scenarios. Compare estimated processing demand with published AWS quotas. | 05/12/2026 | 05/12/2026 | [Acceptance and cost estimates]({{< relref "5-Workshop/5.5-Verification" >}}) |

### Achievements

- I consolidated acceptance evidence and aligned candidate and recruiter screenshots in both report languages. The documented runs do not establish complete cross-company access coverage or load capacity.
- I separated Billing figures, ongoing expenses and usage-driven costs. Comparing 500, 1,000 and 5,000 visits showed how a burst can create more pressure than the same number of visits spread over a day.
- I compared skill, experience, location and TF-IDF/cosine scoring with the current rubric to guide an experiment on finding evidence for each criterion. No model was integrated or deployed.
