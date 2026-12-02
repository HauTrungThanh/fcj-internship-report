---
title: "Check the stacks and artifact bucket"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Distinguish the two CloudFormation stacks

Open **CloudFormation → Stacks** in **Asia Pacific (Singapore)**. The list contains two separate stacks: `jd-match-cv-demo` runs the application, while `jd-match-cv-artifacts` holds deployment packages. Select the stack that matches the item you need to inspect.

![Image 5.4.3-1 — application and artifact stacks in the same Region](../../../../images/jd-match-cv/workshop/annotated/5-4-3-1-cloudformation-stacks.png)

**Image 5.4.3-1:** marker (1) points to **Stacks** in the CloudFormation sidebar; (2) identifies the application stack; (3) identifies the artifact stack. The sidebar shows the Console location, and **Asia Pacific (Singapore)** appears at the upper right.

### 2. Read Resources and Outputs for the application stack

The next screenshots show **`jd-match-cv-demo`**, the application stack. They locate the **Resources** and **Outputs** tabs. `ApiFunction`, `FunctionUrl`, `ReviewWorkerName`, and `TableName` belong to the application stack, not the artifact stack. Image 5.4.3-1 establishes the **CloudFormation → Stacks** location; the sidebar is collapsed in these two detail screenshots.

1. In `jd-match-cv-demo`, select **Resources**. Read the logical ID, physical ID, resource type, and status for `ApiFunction`.

![Image 5.4.3-A — Resources tab and ApiFunction in the application stack](../../../../images/jd-match-cv/workshop/annotated/5-4-3-a-app-stack-resources.png)

2. Select **Outputs**. The screenshot lists the Lambda URL, worker name, and DynamoDB table name; these are application stack outputs.

![Image 5.4.3-B — application stack outputs](../../../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

### 3. Inspect the artifact stack and deployment bucket

Return to **Stacks** and open **`jd-match-cv-artifacts`**. Select **Resources** and find logical ID `ArtifactBucket`; then open **Outputs** and read `ArtifactBucketName`. Do not use `CvBucketName` or `FunctionUrl` from `jd-match-cv-demo` as the artifact bucket name.

The physical bucket shown in the screenshots below begins with `jd-match-cv-artifacts-artifactbucket`; it is the artifact bucket, separate from the application's CV/logo bucket.

1. Open the artifact bucket and choose **Permissions**. Confirm **Block all public access** is **On**.

![Image 5.4.3-C — Block all public access is On](../../../../images/jd-match-cv/workshop/annotated/5-4-3-c-artifact-public-access.png)

2. Choose **Properties → Default encryption**. Compare the default encryption with `infra/artifacts.yaml`.

![Image 5.4.3-D — SSE-S3 default encryption](../../../../images/jd-match-cv/workshop/annotated/5-4-3-d-artifact-encryption.png)

3. Choose **Management → Lifecycle rules** and open the rule. Check that it is **Enabled** (marker 3), then read **Day 30 — Objects expire** (marker 4). The template also aborts incomplete multipart uploads after one day.

![Image 5.4.3-E — enabled lifecycle rule and expiry point](../../../../images/jd-match-cv/workshop/annotated/5-4-3-e-artifact-lifecycle.png)

### 4. Compare the settings before using the bucket

The artifact template sets **Block Public Access**, SSE-S3 encryption, and the lifecycle shown below. Do not change the bucket or its lifecycle while following this guide. `DeletionPolicy: Retain` can leave storage in place after stack deletion; lifecycle expiry can remove older packages needed for rollback.

| Property | `infra/artifacts.yaml` configuration |
| --- | --- |
| Block Public Access | All four settings enabled |
| Object Ownership | Bucket owner enforced |
| Default encryption | SSE-S3, AES256 |
| Bucket policy | Deny requests without TLS |
| Lifecycle | Expire objects after 30 days; abort incomplete multipart uploads after one day |
| CloudFormation policy | `DeletionPolicy: Retain`, `UpdateReplacePolicy: Retain` |

### References

- [Project artifact template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/artifacts.yaml)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
