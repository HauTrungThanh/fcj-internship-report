---
title: "Run end-to-end checks"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

### 1. Prepare a traceable scenario

Obtain approval for lab writes. Start with one fictional candidate, one authorized company HR, one JD, and one text-readable PDF. No loops or concurrent load. Record Asia/Ho_Chi_Minh and UTC times for CloudWatch correlation.

HR selects or creates a Published job with a valid deadline and rubric, such as “Frontend Developer — Workshop.” Use “Workshop Candidate,” `.example` contact information, and no personal data. Example text to export as PDF:

```text
Workshop Candidate — synthetic CV for testing only.
Built a React and TypeScript application for managing sample job listings.
Implemented form validation and worked with a Node.js API.
Designed sample data and deployed a learning application using AWS Lambda.
This document contains fictional experience and must not be used for recruitment.
```

Choose terms from the HR-managed JD so the result can be checked. Do not preassign a score without reviewing the rubric. Follow the actual form's format and size limits.

> **Image 5.4.8-A — to be added:** Lab JD and synthetic PDF details. Internal criteria belong only in HR evidence, not a candidate screen.

### 2. Submit as the candidate

1. As a guest, browse the JD and verify that submission requires login.
2. Register/sign in with the lab candidate account, not an AWS identity.
3. Open the intended JD, select the PDF, and submit once.
4. Record submission status and time from browser Network. Redact cookies, tokens, and request bodies.
5. Open submitted applications and verify JD, company, time, and initial recruitment status.

> **Image 5.4.8-B — to be added:** Successful submission and candidate application entry, using fictional data only.

### 3. Correlate storage and worker processing

In **DynamoDB → Tables → lab table → Explore table items**, locate the exact `application:` key. Read only that lab item, not unrelated records or sessions. Compare `jobId`, `candidateId`, `fileKey`, `criteriaVersion`, `criteriaSnapshot`, `jobSnapshot`, and `submittedAt`.

In **S3 → CV bucket → cv/**, match the object to `fileKey`, size, and encryption. Check API and worker CloudWatch logs during the same time window. Read the application again for `reviewedAt` and final `reviewState`. A fast worker might complete before `pending` can be captured; do not stop the trigger or fabricate an intermediate screenshot.

A readable PDF can finish as `completed`. Unreadable or insufficient text can result in `manual`, requiring HR review. Manual review is not a zero score or evidence of candidate inability.

> **Image 5.4.8-C — to be added:** The same application correlated across DynamoDB, S3, and worker logs, with unnecessary fields redacted.

### 4. Verify HR and authorization

In another browser window, sign in as authorized HR. Open the JD's applications, read the submitted CV, JD snapshot, and assessment. Advance recruitment status, then verify the new status from the candidate account. Confirm the UI prevents backward transitions.

Verify private APIs still reject guests. For cross-company HR or a second candidate, create additional fictional accounts only within the approved scope and check backend rejection outside ownership. Do not probe real CVs or guess other users' IDs.

> **Image 5.4.8-D — to be added:** HR CV/review screen, updated candidate status, and rejected unauthorized access within the lab.

### 5. Record actual results

| Check | Result / time | Evidence |
| --- | --- | --- |
| Guest browses JD and must log in to apply | — | 5.4.8-A/B |
| Candidate submits PDF and sees application | — | 5.4.8-B |
| Application item matches S3 object | — | 5.4.8-C |
| Worker updates the correct application | — | 5.4.8-C |
| HR opens the correct CV and advances status | — | 5.4.8-D |
| Candidate sees update; unauthorized access rejected | — | 5.4.8-D |

Fill PASS/FAIL, time, revision, and evidence only after execution. Stop new submissions on HTTP 5xx, AccessDenied, mismatched files, or no update within the agreed observation window. Investigate logs rather than submitting repeatedly. This section is an acceptance scenario, not an executed cloud result.

### References

- [Application API and authorization](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [PDF review worker](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/review-worker.mjs)
- [Viewing Lambda CloudWatch logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
