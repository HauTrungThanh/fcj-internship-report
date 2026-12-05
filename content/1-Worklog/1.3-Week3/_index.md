---
title: "Week 3 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

**Topic:** JD Match CV topic selection and domain design

### Weekly Objectives

Turn CV screening into a scope feasible for the internship. Define actors, workflows, data, and acceptance criteria before coding.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Recruitment problem**<br>• Analyze manual CV-screening difficulties.<br>• Compare project options by data needs, complexity, demo feasibility, and delivery time.<br>• Use data readiness and the ability to demonstrate the complete workflow as topic selection criteria. | 05/10/2026 | 05/10/2026 | [FCAJ report requirements](https://hcm-rules.awsfcaj.com/project/content) |
| Tuesday | **Initial scope**<br>• Define JD Match CV scope: guest browsing, authenticated PDF applications, and HR job/application management.<br>• Defer NLP from the current version. | 06/10/2026 | 06/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV) |
| Wednesday | **Workflow and access**<br>• Map application flows and permissions.<br>• Identify public data, personal data, and scoring criteria visible only to authorized HR staff. | 07/10/2026 | 07/10/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thursday | **Data model**<br>• Design accounts, companies, jobs, applications, and CV metadata.<br>• List primary queries and relationships between an application, its JD version, and submitted CV.<br>• Link the submitted CV revision and JD revision to the application to preserve the submission context. | 08/10/2026 | 08/10/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Friday | **Proposal**<br>• Draft the proposal, S3–DynamoDB–Lambda flow, must-have scope, and risks.<br>• Define synthetic demo and test data.<br>• Choose synthetic demonstration data and document the first version's rubric-based scoring. | 09/10/2026 | 09/10/2026 | [AWS SAM template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/template.yaml) |

### Achievements

- I chose JD Match CV and scoped the first version around guests, candidates and recruiters.
- I prepared the proposal, workflow, access matrix and initial data model. Linking JD and CV revisions to the application showed why submitted data must remain traceable.
- I recorded rubric and keyword scoring as the first approach, with NLP as a research direction.
