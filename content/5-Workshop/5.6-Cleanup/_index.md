---
title: "Clean up"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

### Cleanup boundary

**No deletion is performed by this report task.** Obtain approval and verify the resolved account/region/stack/bucket names, backups and data ownership. Do not delete the existing project stacks to reproduce a lab.

1. Save sanitized evidence, metrics and the exact lab resource manifest. Export data that must be retained and review DeletionPolicy; code rollback does not restore database/CV data.
2. Stop lab traffic/producers and disable the approved event source mapping before cleanup. Inspect failed processing records; do not purge a shared queue or assume metadata can replay expired stream payloads.
3. Review only the dedicated lab’s S3 objects, versions/delete markers and multipart uploads where applicable. Back up or obtain explicit authorization before removing CVs; never use a broad account-wide bucket-empty command.
4. Delete only the approved lab application stack through CloudFormation. Monitor DELETE_COMPLETE/DELETE_FAILED. Non-empty buckets or retained resources can prevent complete cleanup; inspect each remaining resource.
5. The artifact stack/bucket has a separate lifecycle and Retain policy. Deleting its stack may leave the bucket. Remove only reviewed lab artifacts/bucket after authorization. A lifecycle does not instantly remove all objects.
6. Review remaining DynamoDB tables/indexes/backups, S3 objects/buckets, CloudWatch log groups/alarms, SQS queues, IAM roles and budget alerts. Keep shared resources; mark them as retained rather than claiming a zero bill.
7. Check Billing/Cost Explorer after its data updates. Turning off the laptop stops local processes, not AWS traffic or stored-data/alarm charges.

### Resources that may keep accruing charges

S3 CV/logo/artifact storage and requests; DynamoDB table/index/backups where present; CloudWatch retained logs and three alarms; invocations/queue operations/transfer from remaining producers or public traffic. The USD 5 budget is an alert, not a cap. No CloudFront/VPC/NAT resource is assumed to exist in this deployment.

### References

- [CloudFormation stack deletion](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
- [S3 empty-bucket considerations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html)
- [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [Project cleanup guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
