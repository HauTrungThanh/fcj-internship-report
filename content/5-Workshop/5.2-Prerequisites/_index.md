---
title: "Prerequisites"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
---

### Prerequisites

The workshop has two scopes. Local execution requires Git, Node.js 22.13 or later (the project record reports 22.23.5), npm, and PowerShell on Windows. Hugo extended 0.134.3 is used to build this report; it is not an application dependency. The local demo needs no AWS credentials. Use fictional companies, jobs, and CVs.

AWS steps are only for an operator authorized by the account owner or instructor. Before opening CloudFormation or running a command that creates or updates a stack, confirm the account, **Asia Pacific (Singapore), `ap-southeast-1`** Region, authorized deployment identity, stack scope, rollback plan, and cost estimate. AWS CLI v2, AWS SAM CLI, permissions for the CloudFormation/IAM/Lambda/DynamoDB/S3/CloudWatch/SQS resources in scope, and a reviewed budget are required. Deployment permissions differ from Lambda runtime permissions. Do not use root access keys, share passwords or MFA codes, or commit credentials.

### Source and version scope

This guide pins source commit `2390f68`; AWS W62 records Lambda application code `5f3bf15`. These are different revisions. Deploying a later revision does not reproduce W62 byte for byte. Before following section 5.4, record the actual commit and tool versions; stop if the revision or target stack differs from the approved plan.

Review `package.json`, `backend/lambda.mjs`, `backend/review-worker.mjs`, `backend/storage/aws-store.mjs`, and `infra/template.yaml` to understand application settings, permissions, and planned resources. Section 5.4 provides Console paths and ordered steps. A described target state is not evidence that deployment has completed.

### Security notes

The current Function URL is open at the transport layer (`AuthType NONE`); the backend must enforce session, role, company, and document checks. A public URL does not grant access to application data. Keep the CV bucket private, with Block Public Access and SSE-S3 encryption. Do not include real CVs, personal email, cookies, passwords, tokens, access keys, MFA codes, account IDs, or Environment variables in report screenshots.

### References

CloudJourney is the primary reference for services covered by the course. AWS documentation supplements CLI/SAM installation and sign-in procedures that are not covered in the course.

- [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)
- [IAM — CloudJourney](https://000002.awsfcaj.com/vi/)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/)
- [Lambda — CloudJourney](https://000022.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [Install AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Install AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Temporary AWS CLI sign-in](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
