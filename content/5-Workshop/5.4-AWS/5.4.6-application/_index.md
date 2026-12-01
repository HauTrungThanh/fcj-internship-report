---
title: "Initialize the lab and open the website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Open the existing website

Do not seed data, create an HR account, or write to the existing website to obtain screenshots. The account owner should open the URL confirmed in CloudFormation Outputs; this section checks only the public page and read-only configuration.

**Image 5.4.6-A — existing website catalogue, captured on 30 November 2026.** This historical capture shows pre-existing synthetic data; no seed was rerun.

1. In CloudFormation, open **Stacks → `jd-match-cv-demo` → Outputs** and select `FunctionUrl`. Stop if it does not match the approved website.
2. Open the URL in a browser. The home page introduces job browsing and applications.

![JD Match CV production home page](../../../images/jd-match-cv/e2e-2026-11-30/01-public-home.jpg)

3. Select **Việc làm** in the navigation. Wait for the catalogue to load; the historical capture showed **54 positions** on 30 November 2026.
4. Enter a search term or use the position, location, and experience filters; open a job detail. Do not submit forms or download a CV in this read-only section.

![Loaded production filters and job catalogue](../../../images/jd-match-cv/e2e-2026-11-30/02-public-jobs.jpg)

### 2. Verify Lambda and its URL

1. Open **CloudFormation → Stacks → `jd-match-cv-demo` → Resources**. Select the physical ID for `ApiFunction` to open Lambda.
2. Check Node.js 22, x86_64, 512 MB, 30-second timeout, and successful update status.
3. Match **Configuration → Function URL** to `FunctionUrl` in Outputs.
4. Verify handler `backend/lambda.handler`. This function packages both frontend and API.
5. Open the URL, then browse jobs, companies, and a JD.

**Image 5.4.6-B — observed API configuration and Function URL.**

1. In `jd-match-cv-demo-api`, open **Code → Runtime settings**: Node.js **22.x**, handler `backend/lambda.handler`, **x86_64**.
2. **Configuration → General configuration** shows **512 MB**, **30-second** timeout.
3. **Function URL** matches the website opened above, with Auth type **NONE**. Backend authorization still governs private data. Do not open Environment variables.

![API runtime và handler / API runtime and handler](../../../images/jd-match-cv/e2e-2026-11-30/32-api-runtime.jpg)

![API memory và timeout / API memory and timeout](../../../images/jd-match-cv/e2e-2026-11-30/33-api-general-configuration.jpg)

![Function URL cùng origin / Same-origin Function URL](../../../images/jd-match-cv/e2e-2026-11-30/34-api-function-url.jpg)

### 3. Check public access boundaries

Guests can browse jobs and companies. GET `/api/jobs` and `/api/companies` expose public data. Profile, CV, application, and HR APIs require an appropriate session. In a private window, opening `/api/profile` or `/api/admin/jobs` without signing in should return HTTP 401 without private data.

`AuthType: NONE` makes the URL public at the AWS layer; the backend still enforces session and authorization. Do not make CV storage public or disable application auth for a demo. Local demo login buttons are not AWS authentication. Password-reset email requires separately configured delivery.

**Observed on 30 November 2026:** production home, catalogue and job details loaded; applying as a guest opened sign-in. The [illustrated candidate case]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) submitted one synthetic PDF successfully. Lambda/Console settings are captured above; storage/worker correlation and HR limitations are recorded separately in 5.4.8.

### References

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Project Lambda entry point](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/lambda.mjs)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [Serverless Lambda/S3/DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
