---
title: "Deploy the website to AWS"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

Use the **AWS Management Console** to create both stacks, upload the package to S3 and open the website. Local commands are only for cloning the source, running locally and preparing the package. Use **AWS CloudShell** in the console when you need to create sample listings and accounts.

| Step | Task | Result |
| --- | --- | --- |
| 5.4.1 | [Prepare the console]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}) | Correct account, region and lab names |
| 5.4.2 | [Build and package locally]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}) | ZIP with the Lambda code |
| 5.4.3 | [Create the deployment bucket]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) | Artifact stack reaches CREATE_COMPLETE |
| 5.4.4 | [Upload the ZIP and create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}) | Application stack reaches CREATE_COMPLETE |
| 5.4.5 | [Read Outputs]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}) | Your lab table, CV bucket and URL |
| 5.4.6 | [Load data and open the site]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}) | Your website shows sample jobs |
| 5.4.7 | [CV review flow]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) | Worker is connected to DynamoDB Streams |
| 5.4.8 | [Run the scenario]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) | Candidate submits a PDF and HR updates its status |
| 5.4.9 | [Troubleshoot]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) | Find the relevant Events and logs |

Screenshots from the team's AWS deployment show where to click. Always use resource names from your own stack.
