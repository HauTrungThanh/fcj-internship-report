---
title: "Verify DynamoDB, S3, and IAM"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Verify DynamoDB

Follow **CloudFormation → Resources → JobTable**, then inspect the table in DynamoDB.

| Location | Expected value |
| --- | --- |
| Overview / General information | Active table, String partition key `key` |
| Capacity | On-demand (`PAY_PER_REQUEST`) |
| Indexes | Active `scope` and `secondary` GSIs, same-named String keys, `ALL` projection |
| Additional settings / TTL | `expires` attribute; status transitions can take time |
| Exports and streams | `KEYS_ONLY` stream when async is enabled |

Do not manually rename keys or create extra indexes to match a screenshot. Record differences and review the stack configuration.

> **Image 5.4.5-A — to be added:** Table overview, both GSIs, and Streams configuration, without personal item data.

### 2. Verify private CV/logo storage

Open the `CvBucketName` output bucket. Check all four Block Public Access settings, Bucket owner enforced ownership, and the TLS-only policy under **Permissions**. Check SSE-S3/AES256 under **Properties**.

The application creates `cv/` and `logos/` prefixes when writing objects; an empty bucket need not show them. CV downloads go through application authorization. Do not make the bucket public to enable HR downloads. No objects before seeding/uploading is not a deployment failure.

> **Image 5.4.5-B — to be added:** CV bucket permissions and encryption, clearly distinguished from artifact storage.

### 3. Verify execution roles

Open **Lambda → API function → Configuration → Permissions → Execution role** and inspect its IAM policy. Repeat for the worker.

| Role | Expected scope |
| --- | --- |
| API | Table Get/Put/Update/Delete/ConditionCheckItem; Query both known GSIs; Get/Put/Delete under `cv/*` and `logos/*`; own logs |
| Worker | Table Get/Update; stream reads; Get under `cv/*`; SendMessage to its failure queue; own logs |

The worker's `dynamodb:ListStreams` uses Resource `*` with a region condition in the template; it does not justify wildcard access for other actions. Runtime roles and HR login permissions serve different purposes. Company, application, and CV access also require backend authorization.

> **Image 5.4.5-C — to be added:** Separate execution roles and scoped policy statements, with account IDs redacted and no environment secrets.

**Acceptance:** correct table/index/stream, private S3, and separate scoped roles. Console checks verify configuration; E2E checks verify actual access.

### References

- [DynamoDB global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)
- [DynamoDB Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
- [S3 encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html)
- [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
