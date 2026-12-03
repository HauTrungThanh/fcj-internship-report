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

Open **S3 → Buckets**, open the bucket matching **CvBucketName**, and check the **Objects** tab. If you have not uploaded a CV to the lab, the bucket may already be empty. If you selected **Empty** and see **No objects found in bucket**, choose **Cancel** and continue to section 2.

If the CV bucket contains files, back up anything you want to keep and return to **Buckets**. Select the correct CV bucket, choose **Empty**, enter `permanently delete`, and choose **Empty** to confirm.

### 2. Delete the application stack

In **CloudFormation → Stacks**, select your application stack. In the top action bar choose **Delete** or **Delete stack**.

![Location of the delete button in the stack header](../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

In the confirmation box, verify the name again, type the stack name if AWS asks, then select **Delete stack** at the bottom right. Monitor **Events** until **DELETE_COMPLETE**, or confirm the stack has disappeared from the Active list.

![Location of the name field and Delete stack button](../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

### 3. Delete the artifact stack and retained bucket

In **CloudFormation → Stacks**, select your **jd-match-cv-artifacts** stack (1), then open the **Outputs** tab (2). Copy the bucket name from the **Value** column in the **ArtifactBucketName** row.

![Open the artifact stack Outputs and find the ArtifactBucketName value](../../images/jd-match-cv/workshop/annotated/5-6-artifact-stack-outputs.png)

In the stack toolbar, choose **Delete stack** and confirm. The template sets **DeletionPolicy: Retain**, so the S3 bucket survives stack deletion.

If you no longer need the deployment package, go to **S3 → Buckets** and open the bucket matching **ArtifactBucketName**. The **Objects** tab shows **jd-match-cv-lambda.zip**, the package uploaded in section 5.4.3.

![Artifact bucket containing jd-match-cv-lambda.zip](../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-zip.png)

Return to **Buckets**, select the correct artifact bucket (1), and choose **Empty** in the toolbar (2).

![Select the artifact bucket and choose Empty](../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-select-empty.png)

On the **Empty bucket** page, verify the bucket name, enter `permanently delete`, then choose **Empty** at the bottom right to delete all files. When the bucket is empty, return to **Buckets**, select the artifact bucket again, choose **Delete** in the toolbar, and confirm the bucket name to delete it.

Confirm both stacks are gone from the Active list and both lab buckets have been cleaned up. Cloud cleanup does not affect your local **.local** files.
