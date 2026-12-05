---
title: "Week 9 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

**Topic:** Infrastructure design and AWS deployment preparation

### Weekly Objectives

Move from local configuration to SAM infrastructure with explicit permissions, storage, and rollback procedures. Use two sessions for access patterns/resources and two for security/packaging.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Queries and indexes**<br>• Map DynamoDB access patterns and scope/secondary GSIs.<br>• Review keys, projections, and on-demand capacity for job/account/company flows. | 16/11/2026 | 16/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Tuesday | **SAM resources**<br>• Review SAM for the Node.js 22 API Lambda, Function URL, private S3, and log group.<br>• Distinguish actual template resources from proposed additions.<br>• Map the relationship between the Function URL, Lambda, the DynamoDB table, storage and log groups. | 17/11/2026 | 17/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Wednesday | **Lambda and S3 permissions**<br>• Review execution-role actions/resources, Block Public Access, and SSE-S3.<br>• Check application authorization with AuthType NONE on the Function URL.<br>• Separate the public entry point from authorization of operations inside the API. | 18/11/2026 | 18/11/2026 | [IAM — CloudJourney](https://000002.awsfcaj.com/vi/) |
| Thursday | **Preparing the deployment package**<br>• Prepare a temporary-session profile and build package.<br>• Review backend/shared modules, asset hashes, required configuration, and keeping secrets out of Git.<br>• Review the contents at the ZIP root and record configuration needed for deployment. | 19/11/2026 | 19/11/2026 | [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Friday | **Review and rollback**<br>• Review the change set, cost assumptions, stop conditions, and rollback.<br>• Document approval before creating or updating billable resources.<br>• Review the change set for affected resources and identify a version that can be restored. | 20/11/2026 | 20/11/2026 | [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/) |

### Achievements

- I compared the SAM template with the Lambda, DynamoDB and S3 architecture and outlined deployment packaging.
- I reviewed Lambda permissions by action and resource. I learned that a public URL does not make application data public.
- I prepared change-set review and rollback steps before infrastructure updates.
