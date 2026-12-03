---
title: "Deploy the website to AWS"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

Create two stacks in **Asia Pacific (Singapore)**, load sample listings and accounts, and open the new URL. Keep the same PowerShell session in **Match-JD-CV** from [5.3]({{< relref "5-Workshop/5.3-Local" >}}) to preserve variables between steps.

| Step | Task | Result |
| --- | --- | --- |
| 5.4.1 | [Prepare AWS]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | Correct account, region and lab names |
| 5.4.2 | [Build and package]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | Backend, frontend and valid template |
| 5.4.3 | [Create the artifact stack]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | S3 bucket for SAM uploads |
| 5.4.4 | [Create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | CloudFormation creates the infrastructure |
| 5.4.5 | [Read stack outputs]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Your own table, CV bucket and URL |
| 5.4.6 | [Load data and open the site]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | AWS website shows sample jobs |
| 5.4.7 | [Set up and understand review]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Worker connects to Streams as part of the stack |
| 5.4.8 | [Run the end-to-end scenario]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Candidate submits a PDF, HR updates its status |
| 5.4.9 | [Troubleshoot if needed]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Find failures by layer and inspect logs |

Screenshots from the team's deployment show where to click. Use the **Outputs** from the stack you create.
