---
title: "Prerequisites"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.2. </b> "
---

### 1. Install the Windows tools

| Tool | Purpose |
| --- | --- |
| [Git](https://git-scm.com/downloads/win) | Clone the source |
| [Node.js 22 LTS](https://nodejs.org/en/download), from 22.13.0, with npm | Build and run the app on the same major runtime as Lambda |
| [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) | Use an AWS profile and operate CloudFormation |
| [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html) | Validate the template, upload the package and prepare a change set |

Open a fresh **PowerShell** window after installing. Local work needs only Git and Node.js/npm. This path does not need Docker.

### 2. Prepare your account and a sample CV

Use an AWS account authorized for lab resources. The profile needs deployment permissions for CloudFormation, S3, Lambda, DynamoDB, IAM, SQS and CloudWatch. Seeding needs read and write access to the lab table. The Function URL is public; private app features still require sign-in.

Make a one-page fictional CV listing skills such as HTML, CSS, JavaScript and React. Export **cv-mau.pdf** with selectable text to exercise the worker. Use synthetic data, and [clean up the lab]({{< relref "5-Workshop/5.6-Cleanup" >}}) afterward.

Next: [5.3 — Run locally]({{< relref "5-Workshop/5.3-Local" >}}).
