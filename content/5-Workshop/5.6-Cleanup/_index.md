---
title: "Clean up the resources you created"
date: 2026-12-02T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

⚠️ **Confirm the account, region and names of the two stacks you created in 5.4.** Cross-check their **Outputs** before deleting. In a shared account, do not select resources created by other people.

### 1. Empty the lab CV bucket

Under **CloudFormation → application stack → Outputs**, note **CvBucketName**.

![Find the exact CV bucket name in the application stack Outputs](../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

Open **S3 → Buckets**, select that bucket and choose **Empty**. Back up any sample files you want to keep. Enter the confirmation phrase AWS displays, then choose **Empty**.

### 2. Delete the application stack

In **CloudFormation → Stacks**, select your application stack. In the top action bar choose **Delete** or **Delete stack**.

![Location of the delete button in the stack header](../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

In the confirmation box, verify the name again, type the stack name if AWS asks, then select **Delete stack** at the bottom right. Monitor **Events** until **DELETE_COMPLETE**, or confirm the stack has disappeared from the Active list.

![Location of the name field and Delete stack button](../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

### 3. Delete the artifact stack and retained bucket

Before deleting the artifact stack, copy **Outputs → ArtifactBucketName**. Return to **Stacks → your artifact stack → Delete** and confirm. The template sets **DeletionPolicy: Retain**, so the S3 bucket survives stack deletion. In **S3 → Buckets**, select that exact bucket, choose **Empty** and confirm. Return to the list and choose **Delete** if you no longer need the packages.

Confirm both stacks are gone from the Active list and both lab buckets have been cleaned up. Cloud cleanup does not affect your local **.local** files.
