---
title: "Week 2 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 1.2. </b> "
---

**Topic:** AWS foundations and development tools

### Weekly Objectives

Understand IAM, S3, Lambda, DynamoDB, and CloudWatch and prepare development tools before building the application. Separate deployment permissions from workload permissions.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **IAM permissions**<br>• Study IAM identities, policies, and roles.<br>• Analyze Allow/Deny examples and least privilege for users and Lambda.<br>• Compare identity policies with the role Lambda assumes when it runs. | 28/09/2026 | 28/09/2026 | [IAM — CloudJourney](https://000002.awsfcaj.com/vi/) |
| Tuesday | **S3 storage**<br>• Study S3 buckets/objects, Block Public Access, and encryption.<br>• Describe a private CV file lifecycle from upload to authorized retrieval.<br>• Identify where public access is blocked and where the application must authorize CV reads. | 29/09/2026 | 29/09/2026 | [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/) |
| Wednesday | **Lambda settings**<br>• Study Lambda runtimes, memory, timeouts, and Function URLs.<br>• Distinguish synchronous requests, cold starts, and background processing at the architectural level.<br>• Relate memory and timeout settings to how Function URLs receive requests. | 30/09/2026 | 30/09/2026 | [AWS Lambda — CloudJourney](https://000022.awsfcaj.com/vi/) |
| Thursday | **DynamoDB key design**<br>• Study DynamoDB items, partition/sort keys, GSIs, and on-demand capacity.<br>• Outline account-, company-, and job-scoped access patterns.<br>• Use a company-scoped query as an example of choosing keys and a secondary index. | 01/10/2026 | 01/10/2026 | [Amazon DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/) |
| Friday | **Tools and monitoring**<br>• Prepare Git, Node.js, and CLI/SAM.<br>• Study temporary sign-in sessions, CloudWatch logs/metrics, and read-only configuration checks.<br>• Record version checks, temporary session usage and where to read execution logs. | 02/10/2026 | 02/10/2026 | [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)<br>[AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)<br>[CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/) |

### Achievements

- I identified the responsibilities of IAM, S3, Lambda, DynamoDB and CloudWatch in an application with private data.
- I outlined CV storage and queries by account, company and job. The examples showed me how access patterns drive key design.
- I prepared the tool list and distinguished the deployer's temporary session from Lambda's execution role.
