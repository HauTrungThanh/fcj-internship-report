---
title: "Lab resource cleanup"
date: 2026-12-02T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

## 1. Identify the correct lab stack

Sign in to the AWS Console with an authorized identity. In the upper right, choose **Asia Pacific (Singapore)** (`ap-southeast-1`). Find **CloudFormation** and choose **Stacks** in the left menu. If the list is empty, check the Region first.

![Singapore Region and Stacks in the CloudFormation sidebar](../../images/jd-match-cv/workshop/annotated/5-4-3-1-cloudformation-stacks.png)

In **Stacks**, look for the exact name in your lab record. Leave **`jd-match-cv-demo`** (website) and **`jd-match-cv-artifacts`** (deployment packages) in place. The screenshot shows **`jd-match-cv-workshop-artifacts`** in **REVIEW_IN_PROGRESS**; this artifact entry does not establish that the application lab stack **`jd-match-cv-workshop`** was created. If the application lab stack is absent, check its account and Region against your lab record.

![Stack list showing the website, deployment artifacts, and workshop artifact entry in REVIEW_IN_PROGRESS](../../images/jd-match-cv/workshop/annotated/5-6-stack-list.png)

## 2. Check the stack before opening the delete action

The screenshots use **`jd-match-cv-demo`**, the website stack, to show where the tabs are. For lab cleanup, open only the verified lab stack and compare it with its lab record.

**Stack info.** Select **Stack info** and check the stack name, **Status**, and Region. Open **Tags** if your lab record uses tags to record ownership or environment.

![Stack info showing the website stack name and UPDATE_COMPLETE status](../../images/jd-match-cv/workshop/annotated/5-6-stack-info.png)

**Resources.** Select **Resources**. Use **Logical ID**, **Physical ID**, and **Type** to identify each resource before deciding what to keep. The screenshot marks the Lambda **ApiFunction** row as an example.

![Resources tab and ApiFunction row](../../images/jd-match-cv/workshop/annotated/5-6-resources.png)

**Outputs.** Select **Outputs** and use the **Key** column to identify what each value represents. For the artifact stack, use its own **`ArtifactBucketName`** output. The `CvBucketName` in this screenshot belongs to the application.

![Outputs tab and output keys for the application stack](../../images/jd-match-cv/workshop/annotated/5-6-outputs.png)

**Events.** Select **Events** and read the latest operation's **Status**. The example shows **UPDATE_COMPLETE** for a successful update.

![Events tab and UPDATE_COMPLETE status for the website update](../../images/jd-match-cv/workshop/annotated/5-6-events.png)

**Template.** Select **Template**, then look for `DeletionPolicy` and `UpdateReplacePolicy` in each resource declaration. The screenshot shows where to find the tab and the start of the template. A resource with `DeletionPolicy: Retain` can remain and incur charges after the stack is deleted.

![Template tab and start of the deployed SAM template](../../images/jd-match-cv/workshop/annotated/5-6-template.png)

Before continuing, check for shared buckets, data to retain, versioning, and Object Lock. Confirm backups and retention for the table and CV files with the data owner. Resolve any open checks before opening the confirmation dialog.

## 3. Open the delete dialog and confirm

> **Warning:** Stack deletion cannot be undone. Before confirming, check the **AWS account**, **Region**, and **lab stack name**. The screenshots use the website stack **`jd-match-cv-demo`** to show the controls. Enter your own lab stack name when you clean up.

In **CloudFormation → Stacks**, select the lab stack you want to remove. On the stack details page, choose **Delete stack** in the upper right, immediately to the left of **Update stack**.

![Stack details page showing the stack name and Delete stack in the action bar](../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

In the **Delete stack?** dialog, check the name in the warning. **(1)** Enter the exact lab stack name in the confirmation field. **(2)** When **Delete stack** in the lower right becomes enabled, select it to start deletion.

![Confirmation dialog: 1. Enter the stack name; 2. Select Delete stack in the lower right](../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

## 4. Verify the cleanup

Use the **Events** tab to monitor **DELETE_IN_PROGRESS**. When the stack disappears from the **Active** filter on the **Stacks** page, switch the filter to **Deleted** and find the stack to confirm **DELETE_COMPLETE**. If you see **DELETE_FAILED**, read the failed resource's **Status reason** before retrying.

Compare the remaining resources with the list from step 2. Check resources with `DeletionPolicy: Retain` and the lab bucket separately, since they can remain after stack deletion. Clean up the lab's dedicated artifact stack or bucket only after checking that nothing else still uses it.

### References

- [AWS deployment workshop](../5.4-aws/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [DeletionPolicy — AWS documentation](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [S3 Versioning — AWS documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
