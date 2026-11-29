---
title: "Sharing and Feedback"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 7. </b> "
---

### General feedback

JD Match CV connects Information Technology with a recruitment workflow: jobs, candidate profiles, access control and application status. The frontend uses React/TypeScript, while the Node.js backend works with S3, DynamoDB and Lambda. Separating local and AWS environments helps identify which results are supported by checks and which flows need further validation.

### Lessons from the project

A correctly displayed page is not sufficient evidence that the system works correctly. The backend must enforce profile access; CVs must remain private; applications must retain JD and CV versions for later comparison. A one-way recruitment workflow helps preserve the processing history.

On AWS, IAM execution roles and HR account permissions serve different purposes. The execution role limits the resources Lambda can access; application logic determines which company's candidates an HR account may review. Similarly, UPDATE_COMPLETE confirms an infrastructure update, while CV submission and worker processing require separate functional tests.

Cost reconciliation also depends on usage and reporting periods. Cost Explorer updates with a delay. USD 0.00 at the time of inspection does not mean that requests, CV storage and logs will remain free as the workload grows.

### Suggestions and next steps

I want to strengthen my understanding of IAM, asynchronous processing and AWS monitoring, prioritizing cloud application-flow tests before adding NLP. Discussions based on source code, architecture and specific failures would help me explain technical decisions and understand system operations more clearly.
