---
title: "AWS deployment guide"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

### Objective

This section documents how to review and update the existing AWS website from the separate [Match-JD-CV project repository](https://github.com/HauTrungThanh/Match-JD-CV), revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. It uses the existing stack and website; it does not create a second host, a replacement lab stack, or seed the current data.

Only an operator authorized by the AWS account owner should make changes to resources. Before continuing, confirm the account, `ap-southeast-1`, stack, and change set. Each screenshot must show the actual screen and result for the step it illustrates.

### Walkthrough

| Section | Instructions | Required output |
| --- | --- | --- |
| 5.4.1 | [Prepare source, tools, and AWS session]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | New project repo/revision, tool versions, correct account and Region |
| 5.4.2 | [Validate and package the application]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | Local checks, new package, valid SAM template |
| 5.4.3 | [Verify the existing artifact bucket]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | Correct artifact bucket, permissions, and retention verified |
| 5.4.4 | [Review and update the stack with a change set]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | In-scope changes, no unplanned replacements |
| 5.4.5 | [Verify DynamoDB, S3, and IAM]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Existing resources, permissions, and data correlated |
| 5.4.6 | [Open the website and verify the API]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | Existing website and Function URL confirmed as one system |
| 5.4.7 | [Verify asynchronous processing]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Mapping, retries, failure destination, and logs |
| 5.4.8 | [Correlate the end-to-end workflow]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Results labeled with their actual revision and date |
| 5.4.9 | [Monitor and troubleshoot]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Logs, alarms, limits, and safe stop conditions |

### System scope

The existing website runs in Singapore, `ap-southeast-1`, on stack `jd-match-cv-demo`; the artifact stack is `jd-match-cv-artifacts`. These names identify existing resources; they are not instructions to create more. Each update must be reviewed against the target stack while preserving resources and data outside scope. Do not choose **Create stack**, seed data, change IAM, or alter runtime settings if the change set does not explain the change.

| Component | What to verify |
| --- | --- |
| API Lambda / Function URL | Serves frontend/API; backend still enforces application sessions and permissions |
| DynamoDB | Company, job, profile, and application metadata follow application access patterns |
| CV/logo S3 | Private storage; verify Block Public Access, encryption, and policy |
| Review worker | Asynchronous processing, if enabled on the stack |
| SQS / CloudWatch | Failure destination, logs, and alarms match deployed configuration |

Do not infer parameter values from a stack name. Compare the repository template at the packaged revision with the existing stack before preparing a change set. The running infrastructure may retain parameter values from an earlier deployment.

### Capture and add screenshots

Frame each screenshot around the step being explained, while keeping enough title, menu, Region, or stack name to orient the reader. Choose portrait or landscape framing to fit the content; keep labels and results readable instead of shrinking them into a full-screen capture. Use hollow numbered circles to show step order and a hollow rectangle outline around the exact control or result to notice. Add each screenshot below its matching step. Do not enlarge low-resolution images or combine screens until text is unreadable.

The existing stack-list capture is dated **29 November 2026**. Commit/version terminal evidence and a current change-set capture are missing and must come from real output. Redact account IDs, ARNs, sign-in email/usernames, tokens, and personal data. Exclude Environment variables, passwords, MFA codes, credential caches, and real CVs.

### References

- [Match-JD-CV repository at the documented revision](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
