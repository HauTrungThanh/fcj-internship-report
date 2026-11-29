---
title: "Private S3: safe CV storage with authorized downloads"
date: 2026-11-30T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 3.1. </b> "
---

**Status:** Draft. **Published date:** [NEED USER INPUT]. **Published URL:** [NEED USER INPUT]. **Post screenshot:** missing.

> Unpublished draft. This is design analysis, not an account of an observed incident.

## Problem

HR needs CV downloads without making the bucket public. Solving AccessDenied with public access or **s3:*** grants more access than the workflow requires.

## Approach

Keep Block Public Access enabled and scope object access to the backend role. Before returning a document, the API validates the session, company membership, and application. IAM controls the Lambda's AWS permissions; application logic controls each recruiter's access.

If presigned URLs are chosen, issue them only after authorization, with short expiry, and avoid public logging. A holder may use an issued URL until expiration or underlying permission revocation, so sensitive CVs require deliberate access policy.

## Evaluation

Use synthetic files to verify permitted recruiter access, denial for another company, denial for guests, and continued bucket privacy. Record outcomes only after approved execution.

Feedback on revocation and the trade-off between backend proxying and presigned URLs would help refine the design.

## References

- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [Lambda execution roles](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
- [S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

#FirstCloudJourney #FirstCloudAIJourney #AWS #AmazonS3 #IAM #CloudSecurity
