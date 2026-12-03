---
title: "Create the website stack from the SAM template"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

### 1. Upload the package and create a change set

Stay in **Match-JD-CV** in the same PowerShell session. Use **infra → template.yaml** and **.aws-build**. SAM uploads your code to the deployment bucket, then sends a change set to CloudFormation.

```powershell
sam deploy --template-file infra/template.yaml --stack-name $AppStack --s3-bucket $ArtifactBucket --s3-prefix "$AppStack/releases" --region $env:AWS_REGION --capabilities CAPABILITY_IAM --parameter-overrides "TableName=$AppStack" "AdminEmail=$AdminEmail" "EnableAsyncReview=true" --no-execute-changeset
```

| Value | Effect |
| --- | --- |
| **TableName=$AppStack** | Names the new table after the lab stack |
| **AdminEmail=$AdminEmail** | Bootstrap recruiter email, used again in 5.4.6 |
| **EnableAsyncReview=true** | Creates the worker, stream, SQS queue and alarms |
| **CAPABILITY_IAM** | Acknowledges that the template creates execution roles |

Leave **CvBucketName** at its empty default so AWS assigns a unique bucket name. PowerShell prints the change set name or ARN. The new stack may show **REVIEW_IN_PROGRESS** before execution.

### 2. Open the change set and create the resources

Use the console search bar to find **CloudFormation**.

![Select the CloudFormation service](../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

Go to **Stacks → your application stack → Change sets**.

![Location of the Change sets tab on an example stack](../../../images/jd-match-cv/workshop/annotated/5-4-4-change-sets-tab-2026-12-02.png)

Select the change set that matches SAM's name or ARN. Under **Changes**, a fresh deployment should show **Add** actions for the app resources. If there are unexpected **Modify** or **Remove** actions, recheck the account and stack name.

When the change set reaches **CREATE_COMPLETE** and is available, select **Execute change set** on its details page and confirm. Open **Events** and wait for the **application stack** to reach **CREATE_COMPLETE**. On failure, open the status reason of the first failed resource; see [5.4.9 — Troubleshoot]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}) if needed.

Next: [5.4.5 — Read resource names and URL]({{< relref "5-Workshop/5.4-AWS/5.4.5-data-access" >}}).
