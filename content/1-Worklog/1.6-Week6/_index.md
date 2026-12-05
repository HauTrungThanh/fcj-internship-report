---
title: "Week 6 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

**Topic:** CV submission, private storage, and candidate profiles

### Weekly Objectives

Prioritize a safe CV path before scoring: sign-in, file validation, private storage, and correct application linkage. Reserve two midweek sessions for upload and access control.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Application navigation**<br>• Connect Apply to the signed-in session and selected JD.<br>• Let candidates review submitted applications and reopen the relevant JD. | 26/10/2026 | 26/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Tuesday | **PDF upload validation**<br>• Handle PDF uploads up to 3 MB: validate type, size, and malformed content.<br>• Prepare synthetic PDFs for error cases. | 27/10/2026 | 27/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Wednesday | **File and metadata separation**<br>• Separate private S3 CV files from DynamoDB metadata.<br>• Check ownership, company scope, and application-specific file access.<br>• S3 holds file content; DynamoDB holds references and application data. | 28/10/2026 | 28/10/2026 | [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/) |
| Thursday | **Preserving submitted revisions**<br>• Attach JD/CV snapshots to applications and handle repeated submissions and partial failures.<br>• Verify cross-account CV access is denied.<br>• Distinguish an application retry from creating a second application and check ownership before reads. | 29/10/2026 | 29/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Friday | **Candidate profile and CV library**<br>• Organize the profile as a read view with separate editing and a CV library outside the form.<br>• Keep job-recommendation opt-in disabled by default. | 30/10/2026 | 30/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV) |

### Achievements

- I implemented PDF submission and linked the correct CV and JD revisions to the application.
- I separated file content in private S3 storage from DynamoDB metadata and scoped reads to the application.
- I learned that updating a library CV must not change the revision on a previous application.
