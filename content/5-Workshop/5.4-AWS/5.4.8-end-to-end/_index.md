---
title: "Run end-to-end checks"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

## Production run on 2 December 2026: candidate, HR, and AWS

This run used the **Frontend Developer Intern — Mạch số Studio** listing and `cv-mau.pdf`. The screenshots focus on the controls and statuses used in the walkthrough.

#### A. Production website

Open the listing while signed out. Check the job title and company, then select **Đăng nhập để ứng tuyển** (Sign in to apply).

![P01 — Job listing and apply button](../../../images/jd-match-cv/workshop/annotated/5-4-8-p01-job-listing.png)

In the sign-in form, enter the candidate email and password (1), then select **Đăng nhập** (Sign in) (2).

![P02 — Sign-in form](../../../images/jd-match-cv/workshop/annotated/5-4-8-p02-sign-in.png)

If no account exists, select **Đăng ký** (Register) at the bottom of the sign-in form. Fill in the fields (1), then select **Tạo tài khoản** (Create account) (2).

![P02 — Registration form](../../../images/jd-match-cv/workshop/annotated/5-4-8-p02b-registration.png)

Open **Hồ sơ cá nhân** (Personal profile). **Thư viện CV** (CV library) is in the right column, below **Thông báo tuyển dụng** (Recruitment notifications). Check **Xem CV** (View CV), **Tải xuống** (Download), **Cập nhật phiên bản mới** (Update to a new version), and **Thêm CV PDF hoặc DOCX** (Add PDF or DOCX).

![P03 — CV library](../../../images/jd-match-cv/workshop/annotated/5-4-8-p03-cv-library-context.png)

In the CV library, select **Chỉnh sửa** (Edit) on the `cv-mau.pdf` row. Enter the display name in **Đổi tên CV** (Rename CV) (1), then select **Lưu tên** (Save name) (2).

![P04 — Rename CV](../../../images/jd-match-cv/workshop/annotated/5-4-8-p04-edit-cv-name-context.png)

Select **Xem CV** to open the file. A PDF opens in the browser PDF viewer; a DOCX opens in a new tab as plain text.

Enable **Gợi ý việc làm theo CV** (CV-based job recommendations) if it is off, then open **Việc làm** (Jobs). Matching recommendations appear below the banner.

Return to the selected listing, scroll to **Ứng tuyển vị trí này** (Apply for this position), below **Thông tin chung** (General information) at the bottom of the right column, choose `cv-mau.pdf` under **Chọn CV** (Choose CV), then select **Nộp CV** (Submit CV).

![P07 — Select CV and submit](../../../images/jd-match-cv/workshop/annotated/5-4-8-p07-select-cv-context.png)

Check **Hồ sơ đã nộp** (Application submitted) the **Đã nộp** (Submitted) status, and the file name `cv-mau.pdf`.

![P08 — Application submission result](../../../images/jd-match-cv/workshop/annotated/5-4-8-p08-application-submitted-context.png)

Open **Đơn đã nộp** (Submitted applications); check the **Frontend Developer Intern — Mạch số Studio** row and its status.

Sign in with the dedicated **Mạch số Studio** HR account. Select **Quản lý tuyển dụng** (Recruitment management) in the top navigation (1). Select **Frontend Developer Intern** in the left sidebar (2); the application queue is in **Bảng xếp hạng** (Ranking) in the center.

![P10 — HR application queue](../../../images/jd-match-cv/workshop/annotated/5-4-8-p10-hr-company-queue-context.png)

To the right of the job title, select **Tiêu chí JD** (Job criteria) to open the criteria dialog. In the screenshot it sits between **Quản lý HR** (Manage HR) and **Đăng tin** (Publish job).

![P11 — Job criteria button](../../../images/jd-match-cv/workshop/annotated/5-4-8-p11-hr-rubric-context.png)

Close the criteria dialog, select the application, and find the review section in **Chi tiết hồ sơ** (Application details).

Select **Tải CV gốc** (Download original CV), then check for the file in the browser’s **Downloads** panel.

In the right-hand **Chi tiết hồ sơ** (Application details) column, scroll past **Tải CV gốc** (Download original CV) to **Trạng thái tuyển dụng** (Recruitment status). Select **Đang xem xét** (Under review) and check that it becomes the active stage.

![P12 — HR updates status](../../../images/jd-match-cv/workshop/annotated/5-4-8-p12-hr-status-context.png)

Scroll below **Ghi chú nội bộ** (Internal notes) to find **Lịch sử trạng thái** (Status history). The screenshot below shows where to find these two stages on a separate application.

![P12 — Location of the status history in application details](../../../images/jd-match-cv/workshop/annotated/5-4-8-p12-hr-status-history-example.png)

Return to the candidate account, open **Đơn đã nộp** (Submitted applications), and check the status and notification for the same listing.

**UI result:** HR history shows **Submitted at 15:19 on 2 December 2026** (Vietnam time); the candidate received the **Under review** notification at **15:24**. Cross-company access was not tested.

#### B. AWS Management Console

Select **Asia Pacific (Singapore)**. Open **CloudFormation → Stacks**, then select `jd-match-cv-demo`.

Open **Change sets**.

![A01 — Stack Change sets](../../../images/jd-match-cv/workshop/annotated/5-4-8-a01-stack-details.png)

Find **Last executed change set** and its execution time.

Open the change set to inspect resource changes. This captures the Console view; it does not independently verify all source code or application behavior.

**A02 — DynamoDB.** In **DynamoDB**, open **Explore items** from the left menu, then select **jd-match-cv-demo**.

The screenshot shows where to find **JSON view**. The item inspected was a `cv-version` record showing that the CV had been processed. Open the separate `application:` record to verify the application.

![A02 — JSON view in the Edit item screen](../../../images/jd-match-cv/workshop/annotated/5-4-8-a02-dynamodb-cv-version.png)

To capture A02, choose **Scan** in **Explore items**, set **key (String) → Begins with → application:**, then choose **Run**. Open the application for the correct listing in **JSON view** and check **jobId**, **submittedAt** (around **08:19 UTC**), **reviewState**, and **fileKey**. Select **Cancel** to leave **Edit item** after viewing.

Open **S3 → Buckets**, then select the stack’s CV bucket.

In **Objects**, open the **cv/** folder.

![A03 — Open the cv/ folder](../../../images/jd-match-cv/workshop/annotated/5-4-8-a03-s3-cv-prefix.png)

Check **Last modified** and **Size**. The selected row is close to the submission time. Match it against **fileKey** from the A02 application record to confirm it is the correct object.

Open **CloudWatch → Logs → Log groups**, then select the log group for the CV processing Lambda.

Under **Log streams**, look around the submission time. This run recorded the latest event time, without `START`, `END`, and `REPORT` for the matching invocation.

**AWS correlation result:** A01 confirms stack/change-set state; A03 shows an object in the bucket; A04 shows a log group and stream. There is no matching A02 application record, no confirmed link between A03 and this application, and no A04 invocation log proving successful worker processing. Nearby timestamps alone are not proof.

## Comparison with the 30 November 2026 runs

Two runs using sample CVs and candidates on 30 November recorded submission, worker processing, and an HR status update. HR could not download the CV in the first run. On 2 December, the browser’s **Downloads** panel showed the browser had received the PDF, and **Submitted applications** showed the new status.

### References

- [Match-JD-CV source](https://github.com/HauTrungThanh/Match-JD-CV)
- [Lambda and DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
- [View Lambda logs in CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
