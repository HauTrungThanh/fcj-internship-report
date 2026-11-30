---
title: "Initialize the lab and open the website"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Initialize a new lab

`AdminEmail` does not automatically create a password-backed account. An empty lab needs seeding before API acceptance checks. Run this write operation only against the approved dedicated lab, not an already initialized environment.

Read `TableName` and `CvBucketName` from Outputs. Replace `YOUR_APPROVED_CV_BUCKET` with the actual bucket output:

```powershell
$env:AWS_PROFILE = 'jdmatch-deploy'
$env:AWS_REGION = 'ap-southeast-1'
node scripts/seed-aws.mjs --table jd-match-cv-workshop --bucket YOUR_APPROVED_CV_BUCKET --admin-email hr.admin@jdmatch.example --seed-demo
```

Seed writes synthetic data and stores randomly generated application passwords in a protected local file. Never publish that access file. Repeated seed does not reset existing account passwords; a missing access file requires a separate recovery process. Do not enter AWS passwords into the application.

> **Image 5.4.6-A — to be added:** Synthetic catalogue or sanitized seed summary, without credentials or the access file.

### 2. Verify Lambda and its URL

1. Follow **CloudFormation → Resources → ApiFunction** to Lambda.
2. Check Node.js 22, x86_64, 512 MB, 30-second timeout, and successful update status.
3. Match **Configuration → Function URL** to `FunctionUrl` in Outputs.
4. Verify handler `backend/lambda.handler`. This function packages both frontend and API.
5. Open the URL, then browse jobs, companies, and a JD.

> **Image 5.4.6-B — to be added:** Lambda settings, Function URL, and job listing on the same origin. Exclude environment secrets.

### 3. Check public access boundaries

Guests can browse jobs and companies. GET `/api/jobs` and `/api/companies` expose public data. Profile, CV, application, and HR APIs require an appropriate session. In a private window, opening `/api/profile` or `/api/admin/jobs` without signing in should return HTTP 401 without private data.

`AuthType: NONE` makes the URL public at the AWS layer; the backend still enforces session and authorization. Do not make CV storage public or disable application auth for a demo. Local demo login buttons are not AWS authentication. Password-reset email requires separately configured delivery.

**Acceptance:** correct lab origin, working web/assets/API, expected catalogue, and private APIs rejecting guests. Record status and time; this is neither load testing nor worker acceptance.

### References

- [Lambda Function URLs](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html)
- [Project Lambda entry point](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/lambda.mjs)
- [Project seed script](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/scripts/seed-aws.mjs)
