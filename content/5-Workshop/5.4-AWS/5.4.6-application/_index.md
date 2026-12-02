---
title: "Initialize the lab and open the website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Open the existing website

In **CloudFormation → Stacks → jd-match-cv-demo → Outputs**, follow `FunctionUrl` to open the homepage. Select **Việc làm** (Jobs) in the navigation bar.

![Homepage and Jobs navigation item](../../../images/jd-match-cv/workshop/annotated/5-4-6-home.png)

On the **Jobs** page, enter a keyword or choose a filter for position, location, or experience. Select a listing to open its details.

![Search, filters, and job listings](../../../images/jd-match-cv/workshop/annotated/5-4-6-jobs.png)

### 2. Check the API Lambda configuration

In **CloudFormation → Stacks → jd-match-cv-demo → Resources**, follow the physical ID for **ApiFunction**. In Lambda, open **Configuration → General configuration** and check **Memory: 512 MB** and **Timeout: 30 secs**.

![General configuration menu, memory, and timeout](../../../images/jd-match-cv/workshop/annotated/5-4-6-api-configuration.png)

Select **Function URL** in the left menu. Compare the displayed URL with `FunctionUrl` and check **Auth type: NONE**. The backend still checks sessions and permissions for features that require sign-in.

![Function URL menu and Auth type NONE](../../../images/jd-match-cv/workshop/annotated/5-4-6-api-url.png)

To verify the runtime settings, open **Code → Runtime settings**. Expected values: **Node.js 22.x**, **x86_64**, and handler `backend/lambda.handler`.

### 3. Check public access boundaries

Guests can browse jobs and companies. GET `/api/jobs` and `/api/companies` expose public data. Profile, CV, application, and HR APIs require an appropriate session. In a private window, opening `/api/profile` or `/api/admin/jobs` without signing in should return HTTP 401 without private data.

`AuthType: NONE` makes the URL public at the AWS layer; the backend still enforces session and authorization. Do not make CV storage public or disable application auth for a demo. Local demo login buttons are not AWS authentication. Password-reset email requires separately configured delivery.

**Observed on 30 November 2026:** production home, catalogue and job details loaded; applying as a guest opened sign-in. The [illustrated candidate case]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) submitted one synthetic PDF successfully. Lambda/Console settings are captured above; storage/worker correlation and HR limitations are recorded separately in 5.4.8.

### References

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Project Lambda entry point](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/lambda.mjs)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
