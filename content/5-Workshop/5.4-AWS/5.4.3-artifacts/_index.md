---
title: "Prepare the artifact bucket"
date: 2026-11-30T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Identify the existing artifact bucket

The artifact bucket holds SAM packages and templates. The CV/logo bucket holds application data. Their permissions and lifecycles differ; do not place deployment packages in the CV bucket.

The existing system uses artifact stack `jd-match-cv-artifacts` in `ap-southeast-1`. This section verifies and reuses the approved stack/bucket; it does not create another artifact stack.

### 2. Follow CloudFormation

1. Open CloudFormation, select **Asia Pacific (Singapore)**, then choose **Stacks**.
2. Find the exact `jd-match-cv-artifacts` stack and open **Stack info**. Stop if its name or Region differs.
3. Choose **Resources**, find logical ID `ArtifactBucket`, and record its physical ID to follow the bucket.
4. Choose **Outputs** and read `ArtifactBucketName`. Use that value during package/deploy; do not infer a bucket name from the stack.

**Image 5.4.3-A — existing stack list, captured 29 November 2026.**

1. The capture marks (1) the Region and (2) the artifact stack name/status.
2. It confirms the stack appeared in the list when captured; it does not replace **Resources** or **Outputs** evidence.

![Landscape capture of the Region and existing artifact stack](../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**Image 5.4.3-A2 — `MISSING EVIDENCE`:** Capture the CloudFormation **Resources** and **Outputs** pages separately, framed so the relevant fields stay readable. Outline `ArtifactBucket` and `ArtifactBucketName`; redact sensitive IDs.

### 3. Verify S3 properties

Open **S3 → artifact bucket → Permissions / Properties / Management**.

| Property | Expected from `infra/artifacts.yaml` |
| --- | --- |
| Block Public Access | All four settings enabled |
| Object Ownership | Bucket owner enforced |
| Default encryption | SSE-S3, AES256 |
| Bucket policy | Deny requests without TLS |
| Lifecycle | Expire objects after 30 days; abort incomplete multipart uploads after one day |
| CloudFormation policy | `DeletionPolicy: Retain`, `UpdateReplacePolicy: Retain` |

**Image 5.4.3-B — observed artifact bucket settings.** Recapture any image that is hard to read; frame the relevant settings closely while keeping the page or bucket name visible for context.

1. Open the Output bucket and **Permissions**; **Block all public access** is **On**.
2. Open **Properties → Default encryption**; record **SSE-S3**.
3. Open **Management → Lifecycle rules** and the enabled rule. Objects expire after **30 days**, and incomplete multipart uploads are aborted after **one day**. No rule was changed for capture.

![Artifact: chặn public / Artifact public access block](../../../images/jd-match-cv/e2e-2026-11-30/41-artifact-public-access.jpg)

![Artifact: mã hóa / Artifact encryption](../../../images/jd-match-cv/e2e-2026-11-30/42-artifact-encryption.jpg)

![Artifact: lifecycle 30 ngày / Artifact lifecycle](../../../images/jd-match-cv/e2e-2026-11-30/40-artifact-lifecycle.jpg)

**Acceptance:** correct account/region, private bucket, lifecycle, and usable output. Retain can leave billable storage after stack deletion. Lifecycle can also expire rollback packages; record retention needs before updating a live system.

### References

- [Project artifact template](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/infra/artifacts.yaml)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
- [S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
