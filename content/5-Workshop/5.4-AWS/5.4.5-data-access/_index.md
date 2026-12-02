---
title: "Verify DynamoDB, S3, and IAM"
date: 2026-12-01T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Verify DynamoDB

In **CloudFormation → Stacks → jd-match-cv-demo → Resources**, find `JobTable` and open the table using its **Physical ID** link.

In **DynamoDB → Tables → jd-match-cv-demo**, select **Settings**. Under **General information**, check the partition key **key (String)** and **On-demand** capacity. The screenshot also marks **PITR: Off** so you can find the point-in-time recovery setting.

![DynamoDB Settings: partition key, capacity mode, and PITR](../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-settings.png)

Stay in **Settings**, scroll to **Time to Live (TTL)**, and check the `expires` attribute. TTL may take time to change state after you enable it.

Select **Indexes** and scroll to **Global secondary indexes (2)**. Open the `scope` and `secondary` rows to check **Active** status, same-named String keys, and **ALL** projection. The screenshot marks the section to scroll to.

![Indexes tab and location of the Global secondary indexes section](../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-indexes.png)

Select **Exports and streams** and scroll to **DynamoDB stream details**. When async processing is enabled, check **Stream status: On** and **View type: Key attributes only** (`KEYS_ONLY`).

![DynamoDB stream is On and uses Key attributes only](../../../images/jd-match-cv/workshop/annotated/5-4-5-dynamodb-stream.png)

To verify the trigger, open **Lambda → jd-match-cv-demo-review → Configuration → Triggers**. Choose **Triggers** in the left menu and find the DynamoDB row. The expected state is **Enabled**.

![Triggers menu and Enabled state for the DynamoDB trigger](../../../images/jd-match-cv/workshop/annotated/5-4-5-lambda-trigger.png)

If a setting differs from the template, record it for change set review. This section checks table configuration only.

### 2. Verify the CV and logo bucket

In **CloudFormation → jd-match-cv-demo → Outputs**, copy the value of `CvBucketName`. In **Amazon S3 → Buckets**, find that exact bucket and select **Permissions**. Under **Block public access (bucket settings)**, check **Block all public access: On**.

![S3 Permissions tab with Block all public access set to On](../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-public-access.png)

In **Permissions**, expand **Individual Block Public Access settings** to see all four settings. Scroll to **Object Ownership** and **Bucket policy** to check **Bucket owner enforced** and the rule that denies requests without TLS. Under the bucket’s **Properties**, check default encryption **SSE-S3 (AES256)**.

Choose **Objects → cv/**, open a sample PDF, and scroll to **Server-side encryption settings**. Check for **SSE-S3** and look for **Checksum function: CRC32** in the sample.

![Sample PDF object: SSE-S3 encryption and CRC32 checksum function](../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-object-encryption.png)

The application creates the `cv/` and `logos/` prefixes when it writes objects. If the bucket is empty, return after uploading a synthetic CV. Keep the bucket private; the application checks permissions before serving CV downloads.

### 3. Verify execution roles

In **Lambda**, open the API function and choose **Configuration → Permissions → Execution role**. Follow the role link into **IAM → Roles → Permissions**, expand **ApiDataAccess**, and look for `dynamodb:ConditionCheckItem` in **Action**.

![API ApiDataAccess policy showing ConditionCheckItem](../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-api-policy.png)

Return to **Lambda**, open the worker function, and follow **Configuration → Permissions → Execution role** again. In **IAM → Roles → Permissions**, expand **ReviewOnly** and check `dynamodb:GetItem` and `dynamodb:UpdateItem`.

![Roles menu and GetItem and UpdateItem actions in ReviewOnly](../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-worker-policy.png)

Still in **ReviewOnly**, scroll to the stream statement and look for `dynamodb:DescribeStream`, `dynamodb:GetRecords`, and `dynamodb:GetShardIterator`.

![DynamoDB Streams read actions in the ReviewOnly policy](../../../images/jd-match-cv/workshop/annotated/5-4-5-iam-worker-stream.png)

Compare the rest of each policy with the template:

| Role | Expected scope |
| --- | --- |
| API | Get/Put/Update/Delete/ConditionCheckItem on the application table; Query on both GSIs; Get/Put/Delete under `cv/*` and `logos/*`; API logging |
| Worker | Get/Update on the table; stream reads; Get under `cv/*`; SendMessage to the failure queue; worker logging |

The worker template uses resource `*` for `dynamodb:ListStreams` with the condition `aws:RequestedRegion=ap-southeast-1`. The IAM screenshots show the relevant part of the policy for each step. Use [section 5.4.8](../5.4.8-end-to-end/) to check application access.

### References

- [DynamoDB global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)
- [DynamoDB Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
- [S3 encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingServerSideEncryption.html)
- [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)
- [DynamoDB — CloudJourney](https://000060.awsfcaj.com/vi/)
- [Amazon S3 — CloudJourney](https://000057.awsfcaj.com/vi/)
- [IAM — CloudJourney](https://000002.awsfcaj.com/vi/)
