---
title: "Production resource retirement"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

### Note only; no cleanup performed

This is a retirement plan for **JD Match CV production**, not a hands-on cleanup step for completing the workshop. The deployment uses stack `jd-match-cv-demo` and artifact stack `jd-match-cv-demo-artifacts` in `ap-southeast-1`. The API currently has a Lambda Function URL with `AuthType=NONE`; CVs and applications reside in application resources. **No service has been stopped, and no stack, bucket, data, or AWS resource has been deleted.** Start only after the project owner approves the service retirement window and data retention/deletion scope.

### Proposed retirement sequence after approval

1. **Confirm scope and timing:** verify the AWS account, `ap-southeast-1`, owner, dependent users, and downtime window. Review CloudFormation stacks, Resources, Outputs, Tags, and DeletionPolicy to inventory actual resources; do not identify resources by name alone.
2. **Preserve evidence and code:** retain the deployed commit/template, Outputs, change set, required logs, and resource inventory. The artifact bucket has a 30-day lifecycle, so rollback packages can expire; save any package needed for rollback first.
3. **Preserve required data:** export DynamoDB and copy required CVs/objects from S3. Record object versions and delete markers if versioning is enabled. Verify counts, readability, and checksums before deleting source data. The 30 November Console capture shows DynamoDB PITR **Off**, so do not assume an existing PITR recovery point.
4. **Stop new requests in a controlled way:** the API uses a Lambda Function URL with `AuthType=NONE`. Remove the production link from published locations and prepare a reviewed change set to stop ingress. Verify users no longer send requests before removing compute. Do not bypass application authentication or make an ad hoc change for a quick shutdown.
5. **Delete the application stack only after data is settled:** use CloudFormation for `jd-match-cv-demo`; inspect every resource and DeletionPolicy before confirmation. Monitor until `DELETE_COMPLETE` or investigate `DELETE_FAILED`. The stack may retain buckets or data; stack deletion alone does not prove all resources are gone.
6. **Handle artifacts separately:** stack `jd-match-cv-demo-artifacts` has artifact bucket `jd-match-cv-demo-artifacts-artifactbucket-sqs4pf02mhog`, a 30-day lifecycle, and Retain. Keep it through the rollback window. Only after approved deletion, remove objects/versions/incomplete multipart uploads from this specific bucket, then verify it is empty before removing the retained bucket.
7. **Review remaining resources:** reconcile CloudFormation, Lambda/Function URL, DynamoDB, S3, event source mappings, SQS, CloudWatch log groups/alarms, IAM roles, and budget alerts. Keep shared resources; do not purge queues or run account-wide bucket-empty commands.
8. **Verify shutdown and residual charges:** confirm the endpoint receives no requests, account for every remaining resource, and record retained resources. Check Cost Explorer after data refresh. Retained logs, buckets, alarms, and resources may continue to incur charges; the USD 5 budget is an alert, not a spending limit.

### References

- [Delete a CloudFormation stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
- [Considerations for emptying an S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html)
- [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [Project AWS deployment guide](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
