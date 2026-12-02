---
title: "Run end-to-end checks"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

Sections 1–6 preserve **run 1**. **Section 7** adds run 2 with candidate-side status and notification verification. Original CV download remains unresolved.

> **Historical evidence:** this page records the 30 November 2026 run on the existing website, before the 1 December source update. Do not repeat candidate registration, CV submission, or HR status changes on production to recreate screenshots. These images do not establish E2E behavior for the updated revision.

### 1. Prepare a traceable scenario

The **30 November 2026** evidence run used the existing production application, one fictional candidate and a text-readable PDF, after approval. The successful submission attempt started at **11:32:20 Vietnam time / 04:32:20 UTC**; the submitted-application image was captured at **11:33:36 / 04:33:36 UTC**. DynamoDB timestamps have now been correlated in step 3. Storage, review completion and the HR transition are evidenced. HR CV download hit an authentication error, and the run 1 candidate has not signed back in to verify the new status (run 2 is verified in section 7). Full E2E acceptance remains incomplete.

| Component | Value used in this run |
| --- | --- |
| Website | [JD Match CV production](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/) |
| Candidate | Workshop Candidate E2E, fictional data |
| Job | Frontend Developer Intern / Mạch số Studio |
| Job ID | `demo-machso-frontend-intern` |
| Public deadline | 28 January 2027 |
| File | [workshop-candidate-e2e.pdf](../../../images/jd-match-cv/e2e-2026-11-30/workshop-candidate-e2e.pdf), 2,925 bytes, one page |
| Scope | One fictional account, one application confirmed in the UI; no load test |

The recorded run used one fictional candidate, a published job with a valid deadline, and a text-readable synthetic PDF. The values below describe that historical run; they are not instructions to create data or send another production request.

**Image 5.4.8-A — Job listing and hiring criteria.**

Open the listing in **Jobs**. Check the position, company, and deadline before selecting **Đăng nhập để ứng tuyển** (Sign in to apply).

![Position, company, deadline, and Sign in to apply button](../../../images/jd-match-cv/workshop/annotated/5-4-8-public-job-guide.png)

In **Quản lý tuyển dụng** (Recruitment management), select the same job in the left sidebar. Open **Tiêu chí JD** (Job criteria) and check the weights. The screenshot was taken after applications were received, so the criteria are locked.

![Selected listing and weights in the hiring criteria dialog](../../../images/jd-match-cv/workshop/annotated/5-4-8-hr-rubric-guide.png)

Open the application list and check the count before submission. This run started at **0**.

![Initial application count: 0](../../../images/jd-match-cv/workshop/annotated/5-4-8-zero-applications-guide.png)

### 2. Submit a CV from a candidate account

If you are signed out, the job details page displays **Đăng nhập để ứng tuyển** (Sign in to apply). Select it to open the sign-in form. If you do not have a candidate account, select **Đăng ký** (Register) at the bottom of the form.

![Sign-in form and Register link](../../../images/jd-match-cv/workshop/annotated/5-4-8-sign-in-guide.png)

In the lab, enter the fictional candidate’s **name**, **email**, and **password**. Select **Tạo tài khoản** (Create account) beneath the form. If you already have a test account, go back to sign in.

![1. Enter candidate details; 2. Select Create account](../../../images/jd-match-cv/workshop/annotated/5-4-8-sign-up-guide.png)

After signing in, return to the job details. In **Ứng tuyển vị trí này** (Apply for this position) at the bottom of the right column, select **Chọn tệp CV PDF hoặc DOCX** (Choose a PDF or DOCX file, **1**) and pick the prepared sample CV. When the file name appears, select **Nộp CV** (Submit CV, **2**).

![1. Check the selected PDF; 2. Select Submit CV](../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-cv-submit-full-guide.png)

Open **Đơn đã nộp** (Submitted applications). The CV was submitted successfully if the correct listing, company, and file appear with the status **Đã nộp** (Submitted).

![Listing and initial Submitted status](../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-submitted-guide.png)

### 3. Correlate storage and worker processing

**Image 5.4.8-C — the same application in DynamoDB, S3 and worker evidence, captured 30 November 2026.**

The responsible operator correlated one synthetic application key in DynamoDB. Only fields for this application are recorded; no user, session, or other application items were inspected.

| Field | Observed value |
| --- | --- |
| Application ID | `7b1e26306ffeac86417dc03f24bbbb02b0e1467faf2d5068762318490cec0fb0` |
| Job ID | `demo-machso-frontend-intern` |
| Fictional candidate ID | `3cff3a77-7f2d-4dd9-85f2-ba4a4125938f` |
| File key | `a8bd87d0-acf5-49a7-beb7-5fc42353248d.pdf` |
| submittedAt | `2026-11-30T04:32:19.595Z` |
| reviewedAt / reviewState | `2026-11-30T04:32:21.891Z` / `completed` |
| criteriaVersion | `1`, five criteria in the snapshot |

In **DynamoDB → PartiQL editor**, select **JSON view** to inspect the sample record key prefix.

![JSON view of the synthetic application](../../../images/jd-match-cv/workshop/annotated/5-4-8-application-json.png)

The historical S3 record in Singapore shows object key `cv/a8bd87d0-acf5-49a7-beb7-5fc42353248d.pdf`, matching the sample file of 2,925 bytes.

In **S3 → CV bucket → Objects**, filter by the sample PDF key and inspect the matching row.

![S3 filtered to the synthetic CV object](../../../images/jd-match-cv/workshop/annotated/5-4-8-s3-search.png)

The historical **Properties** capture records last modified **11:32:20 UTC+07**, Console size **2.9 KB**, **SSE-S3**, ETag `30f3fd7a63279d33cf9ceffaca83daa7`, and CRC32 `zzO+/w==`. The ETag and CRC32 matched the sample PDF. Byte-for-byte comparison was not completed; the result covers metadata and checksums.

Open the PDF and select **Properties**. Check **Last modified**, **Size**, and **ETag**.

![Synthetic object key, time and size, with owner redacted](../../../images/jd-match-cv/workshop/annotated/5-4-8-s3-properties.png)

Scroll to **Server-side encryption settings** and **Checksums**. Check **SSE-S3** and **CRC32**.

![Actual object SSE-S3 and CRC32](../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-object-encryption.png)

The historical worker CloudWatch log in the **04:32:20–04:32:21 UTC** window records: START `04:32:20.856Z`, END/REPORT `04:32:21.951Z`; the item's `reviewedAt` falls within this window. Duration **1094.68 ms**, Billed **1583 ms**, Max Memory **122 MB**, Init **487.85 ms**. Success logs contain no application ID; this is not a distributed trace. Item timestamps differ by **2,296 ms (2.296 seconds)** for this one observation, not a load benchmark.

In the worker log, compare the **START** and **END** timestamps.

![Worker invocation in the synthetic application window](../../../images/jd-match-cv/workshop/annotated/5-4-9-log-events.png)

`completed` means processing ended. HR observed **0/100**: JavaScript/CSS/React/Git had quotes requiring **Cần HR xác nhận**, while personal projects had **Chưa tìm thấy bằng chứng**. Processing completion is not a hiring outcome. The score was not changed for evidence.

### 4. Verify HR and authorization

**Image 5.4.8-D — HR review and status transition; CV download still fails.**

The historical HR capture records one fictional application and `workshop-candidate-e2e.pdf` for **Frontend Developer Intern / Mạch số Studio**. Its JavaScript rubric shows a page 1 quotation, **0/100**, and **Cần HR xác nhận** (HR confirmation required).

![HR review of the fictional candidate and result](../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-hr-review-guide.png)

HR changed the status to **Đang xem xét** (Under review) at **13:31 on 30 November 2026**; the status persisted after reload. The matching DynamoDB history records `previousStatus="Đã nộp"`, `newStatus="Đang xem xét"`, and `changedAt="2026-11-30T06:31:08.464Z"`.

In the **Chi tiết hồ sơ** (Application details) panel on the right, scroll down to **Trạng thái tuyển dụng** (Hiring status) and **Lịch sử trạng thái** (Status history).

![Full recruitment view with the HR status and history on the right](../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-hr-status-full-guide.png)

The original CV download returned `{"error":"Vui lòng đăng nhập để tiếp tục."}`; HTTP status was not captured and download did not complete. Root cause remains undiagnosed.

![Sign-in message returned when downloading the CV](../../../images/jd-match-cv/workshop/annotated/5-4-8-hr-download-error-guide.png)

Run 1 did not verify candidate-side status. Cross-company HR and other authorization cases were not tested. Private S3 and guest rejection do not prove those cases.
### 5. Record actual results

| Check | Result / time | Evidence |
| --- | --- | --- |
| Guest browses JD and must log in to apply | PASS in UI, 30 November 2026 | 5.4.8-A/B |
| Candidate submits PDF and sees application | PASS in UI; attempt 11:32:20, capture 11:33:36 Vietnam time | 5.4.8-B |
| Application matches S3 object | PASS metadata/checksums; downloaded byte comparison incomplete | 5.4.8-C |
| Worker review update | PASS completed state; item/log correlation by time, without distributed trace ID | 5.4.8-C |
| HR reads review and advances status | PASS; UI/DynamoDB persisted Đang xem xét at 13:31:08 | 5.4.8-D |
| HR downloads original CV | FAIL: sign-in required; download incomplete | 5.4.8-D |
| Candidate sees update; unauthorized access rejected | Full case not accepted yet | 5.4.8-D |

These E2E observations were captured on the existing production deployment on 30 November 2026, before the 1 December source update. They are historical evidence and do not establish that revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663` has passed the same E2E checks. Run 1 is not PASS because CV download failed and candidate-side status was not confirmed; run 2 adds candidate confirmation in section 7, while download remains unresolved. W62 `5f3bf15` is historical evidence. The 1 December change-set name does not prove the running package code hash. Do not submit new applications for this report; investigate HTTP 5xx, AccessDenied, file mismatch or missing status updates from approved logs.

### 6. Handle a session-role change between tabs

An earlier submission was rejected with **“Trang này dành cho ứng viên.”** Reloading revealed a **Nhà tuyển dụng** session. Before the successful attempt, HR verified **0 applications** for the selected job. After signing out of HR and back into the fictional candidate, exactly one application appeared. This observation shows why the role must be checked after account switches; it does not establish why the session changed.

1. If you see this message, stop submitting and reload the page to check the current role.
2. Sign out, sign in with the correct candidate account, and check **Đơn đã nộp** (Submitted applications) before retrying to avoid a duplicate.
3. When switching to HR for verification, avoid using another role in tabs that share the same session. Keep the error screenshot in the troubleshooting record.

### 7. Additional run: verify both roles on the same fictional application

Run 2 received separate approval for **one additional fictional candidate**, **one synthetic PDF submission** to the existing demo job and an incremental budget cap of **USD 0.10**. This is an approved limit, not measured spend. This run uses **Workshop Candidate E2E 2**; do not combine its IDs/times with run 1 in sections 1–6.

| Correlation field | Run 2, 30 November 2026 |
| --- | --- |
| Application ID | `7b69c028785591b1fc2b9fe4d6a906b17b94f46fe8f75816ce9ee89918cfb04d` |
| Job / fictional candidate ID | `demo-machso-frontend-intern` / `c3f248fd-35b4-46fb-b2dd-83a509277144` |
| S3 file key | `cv/d80b5f02-31e2-4a14-a1f1-d1de17f6df35.pdf` |
| submittedAt / reviewedAt | `2026-11-30T07:19:35.370Z` / `2026-11-30T07:19:37.464Z` |
| HR transition | `2026-11-30T07:30:28.527Z` = **14:30:28 Vietnam time** |
| Candidate observation | **Đang xem xét**, **1 unread status notification** |

Run 2 records the second fictional candidate, one application for the published job, and the subsequent HR status transition. The candidate-side capture reports **Đang xem xét** and one unread in-app notification. No new production application or status change is needed to update this report.

After signing in as the second test candidate, look for **Đơn đã nộp** (Submitted applications) in the top navigation bar. The screenshot shows where to find it.

![Jobs page after candidate sign-in, with Submitted applications highlighted in the navigation bar](../../../images/jd-match-cv/workshop/annotated/5-4-8-candidate-signed-in-full-guide.png)

Return to the demo listing. In **Ứng tuyển vị trí này** (Apply for this position), select **Chọn tệp CV PDF hoặc DOCX** (Choose a PDF or DOCX file, **1**) and pick the prepared sample CV. When the file name appears, select **Nộp CV** (Submit CV, **2**).

![Run 2: 1 — selected fictional PDF; 2 — submit control](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-cv-submit-guide.png)

Open **Submitted applications** and check the initial **Submitted** status.

![Run 2: submitted application and initial status](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-submitted-guide.png)

The HR capture shows a page 1 quotation for JavaScript, **Cần HR xác nhận** (HR confirmation required), and **0/100**. HR changed the status to **Đang xem xét** (Under review) at **14:30:28 Vietnam time**; the history records `changedAt=2026-11-30T07:30:28.527Z` and request ID `08f844fe-e22f-4e3a-9c2b-97c6a83106b4`.

In the HR view, open the second sample application and inspect the score and excerpt.

![Run 2 HR review: selected candidate, score, and evidence](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-hr-review-guide.png)

In the lab, change the sample application to **Under review**, then reload and check its status history.

![Run 2 HR status and persisted history](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-hr-status-guide.png)

Return to the candidate account and open **Submitted applications**. Check **Under review** and the unread notification.

![Run 2 candidate view: unread notification and Under review status](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-candidate-notification-guide.png)

The run 2 S3 capture records metadata and checksums for the sample PDF. The worker log records START **07:19:36.375Z**, END/REPORT **07:19:37.605Z**, Duration **1229.61 ms**, Billed **1698 ms**, Max Memory **118 MB**, and Init **468.27 ms**. The log has no application ID; timestamps correlate with the item but do not form a distributed trace. The **2,094 ms** between the item timestamps is one observation for this application. No load test was run.

Open **Properties** for the run 2 object. Check the Region, write time, and size.

![Run 2 S3 object: Region, last modified time, and size](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-s3-properties-guide.png)

Scroll to the encryption and checksum fields and compare them with those of the sample PDF.

![Run 2 S3 object: encryption and checksum](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-s3-encryption-guide.png)

In **CloudWatch → Log events**, check **START**, **END**, and **REPORT** for run 2.

![Worker START END REPORT within the second run window](../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-worker-log.png)

| Run 2 scope | Result |
| --- | --- |
| PDF submission, visible application, completed review | PASS based on UI and Console item |
| Correct S3 key, metadata/checksums | PASS for metadata/checksum scope |
| HR reads review, advances status, reload persists | PASS |
| Candidate signs back in and sees update/notification | PASS |
| Original CV download by HR | Not retried in run 2; run 1 authentication failure remains unresolved |
| Cross-company/account authorization, load, recovery | Not run |

**PDF submission → review → HR update → candidate status/notification now has actual evidence. Overall acceptance remains PARTIAL because original CV download still fails.** The [run 2 manifest](../../../images/jd-match-cv/e2e-2026-11-30/run2-evidence-manifest.json) records IDs, timestamps and each image's SHA-256. Black rectangles redact AWS identifiers only. No passwords are stored in the report.

### 8. Verified and missing E2E scenarios

| Scenario | Observed result |
| --- | --- |
| 01 — Candidate authentication | Fictional candidate registered/signed in; production UI confirmed role. Credentials are not published. |
| 02 — Candidate profile and CV library | **Not tested:** profile editing and separate CV-library upload. Current evidence covers CV upload from the application form. |
| 03 — Job search and application | Public JD, job selection, PDF submission and application status checked. Advanced filters were not checked in this E2E run. |
| 04 — HR job management | HR selected a Published job and inspected rubric/application; job creation and Company Profile editing were not exercised. |
| 05 — HR CV download | **FAIL** in run 1: endpoint required sign-in and did not download the file. Not retried in run 2. |
| 06 — Matching and review worker | PDF reached `completed`; HR saw extracted evidence/rubric. Hiring accuracy was not measured; logs were correlated by time without a distributed trace ID. |
| 07 — Communication and notification | Candidate 2 saw updated status and in-app notification; email/SNS delivery was not checked. |
| 08 — Cross-role / authorization | Same synthetic application was observed in candidate, HR, DynamoDB, S3 and worker views. Unauthorized access, cross-company HR and another candidate were not tested. |

**Conclusion:** evidence supports reproduction of the observed flow, not acceptance of every feature. To move from PARTIAL to PASS, fix and verify HR download, then run authorization checks with approved fictional accounts; neither was performed during this documentation update.

### References

- [Application API and authorization](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)
- [PDF review worker](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/review-worker.mjs)
- [Lambda, DynamoDB, and serverless processing — CloudJourney](https://000078.awsfcaj.com/vi/)
- [Viewing Lambda CloudWatch logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
