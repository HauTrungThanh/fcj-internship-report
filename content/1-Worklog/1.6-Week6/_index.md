---
title: "Week 6 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

**Calendar window:** 26/10/2026–01/11/2026

**Topic:** CV submission, private storage, and candidate profiles

### Weekly Objectives

Prioritize a safe CV path before scoring: sign-in, file validation, private storage, and correct application linkage. Reserve two midweek sessions for upload and access control.

### Daily Tasks

Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | Connect Apply to the signed-in session and selected JD; let candidates review submitted applications and reopen the relevant JD. | 26/10/2026 | 26/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Tuesday | Handle PDF uploads up to 3 MB: validate type, size, and malformed content; prepare synthetic PDFs for error cases. | 27/10/2026 | 27/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Wednesday | Separate private S3 CV files from DynamoDB metadata; check ownership, company scope, and application-specific file access. | 28/10/2026 | 28/10/2026 | [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) |
| Thursday | Attach JD/CV snapshots to applications and handle repeated submissions and partial failures; verify cross-account CV access is denied. | 29/10/2026 | 29/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Friday | Organize the profile as a read view with separate editing and a CV library outside the form; keep job-recommendation opt-in disabled by default. | 30/10/2026 | 30/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |

### Deliverables and Reviewed Results

**Required deliverables:**

- A PDF application flow, application metadata, and application-scoped CV access.
- A profile page, CV library, and upload-error checklist using synthetic rather than personal CVs.

**Evidence reviewed on 30 November 2026:** The current API and local version contain profile/CV flows; R55 is a local verification record dated 30 November. Existing evidence does not establish authenticated cloud E2E with the worker.

[Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Reference Materials

- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
