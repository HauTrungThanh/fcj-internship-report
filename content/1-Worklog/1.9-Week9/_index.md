---
title: "Week 9 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

**Calendar window:** 16/11/2026–22/11/2026

**Topic:** Infrastructure design and AWS deployment preparation

### Weekly Objectives

Move from local configuration to SAM infrastructure with explicit permissions, storage, and rollback procedures. Use two sessions for access patterns/resources and two for security/packaging.

### Daily Tasks

Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | Map DynamoDB access patterns and scope/secondary GSIs; review keys, projections, and on-demand capacity for job/account/company flows. | 16/11/2026 | 16/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Tuesday | Review SAM for the Node.js 22 API Lambda, Function URL, private S3, and log group; distinguish actual template resources from proposed additions. | 17/11/2026 | 17/11/2026 | [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |
| Wednesday | Review execution-role actions/resources, Block Public Access, and SSE-S3; check application authorization with AuthType NONE on the Function URL. | 18/11/2026 | 18/11/2026 | [IAM — CloudJourney](https://000002.awsfcaj.com/vi/) |
| Thursday | Prepare a temporary-session profile and build package; review backend/shared modules, asset hashes, required configuration, and keeping secrets out of Git. | 19/11/2026 | 19/11/2026 | [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Friday | Review the change set, cost assumptions, stop conditions, and rollback; document approval before creating or updating billable resources. | 20/11/2026 | 20/11/2026 | [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/) |

### Deliverables and Reviewed Results

**Required deliverables:**

- A resource diagram, DynamoDB access patterns, SAM template, and IAM matrix.
- Packaging, deployment, rollback, and cleanup runbooks.

**Evidence reviewed on 30 November 2026:** SAM and deployment guidance are stored in the source. Stack metadata read on 30 November reports UPDATE_COMPLETE; W62 records the configuration and post-deployment check scope.

[AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) · [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) · [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)

### Reference Materials

- [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml)
- [IAM — CloudJourney](https://000002.awsfcaj.com/vi/)
- [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)
