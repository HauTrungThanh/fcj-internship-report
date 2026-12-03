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

In the confirmation box, verify the name again, type the stack name if AWS asks, then select **Delete stack** at the bottom right. Monitor **Events** until **DELETE_COMPLETE**. If you see **DELETE_FAILED**, read the reason in **Events**, resolve the blocker and retry. Do not retain resources if you intend to remove the entire lab.

![Location of the name field and Delete stack button](../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

After a successful deletion, CloudFormation removes the emptied CV bucket and the resources it manages, including Lambda, the DynamoDB table and any enabled CV processing resources.

### 3. Delete the artifact stack and retained bucket

In **CloudFormation → Stacks**, select your **jd-match-cv-artifacts** stack (1), then open the **Outputs** tab (2). Copy the bucket name from the **Value** column in the **ArtifactBucketName** row.

![Open the artifact stack Outputs and find the ArtifactBucketName value](../../images/jd-match-cv/workshop/annotated/5-6-artifact-stack-outputs.png)

In the stack toolbar, choose **Delete stack**, confirm and wait for **DELETE_COMPLETE**. The template sets **DeletionPolicy: Retain**, so the S3 bucket survives stack deletion.

To remove the entire lab, go to **S3 → Buckets** and open the bucket matching **ArtifactBucketName**. The **Objects** tab shows **jd-match-cv-lambda.zip**, the package uploaded in section 5.4.3. Download a copy first if you still need it.

![Artifact bucket containing jd-match-cv-lambda.zip](../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-zip.png)

Return to **Buckets**, select the correct artifact bucket (1), and choose **Empty** in the toolbar (2).

![Select the artifact bucket and choose Empty](../../images/jd-match-cv/workshop/annotated/5-6-artifact-bucket-select-empty.png)

On the **Empty bucket** page, verify the bucket name, enter `permanently delete`, then choose **Empty** at the bottom right to delete all files. When the bucket is empty, return to **Buckets**, select the artifact bucket again, choose **Delete** in the toolbar, and confirm the bucket name to delete it.

### 4. Remove templates uploaded through CloudFormation

Open **S3 → Buckets → your `cf-templates-*` bucket → Objects**. Use the bucket name and object key from the **Template URL** you noted during deployment to find the lab copies of **artifacts.yaml** and **template.console.yaml**. If you uploaded multiple copies, check which ones belong to this lab. Do not delete a file based on its name or upload date alone if you cannot confirm that it belongs to your lab.

Select the matching files, choose **Delete** in the toolbar, review the list, enter the confirmation phrase shown by AWS and choose **Delete objects**. If the bucket has **Versioning** enabled, turn on **Show versions** to inspect and delete the relevant versions and delete markers for those exact object keys. Keep the `cf-templates-*` bucket and templates used by other stacks.

### 5. Clean up CloudShell and local files

If you used CloudShell in section 5.4.5, open **CloudShell** in the same region. Run each command separately. Return to your home directory and verify the lab path before deleting it:

```bash
cd "$HOME"
```

```bash
ls -ld -- "$HOME/Match-JD-CV-lab"
```

If this is your dedicated lab clone and you have saved anything you need, delete it along with the temporary configuration in **.local** and the lab's `app-access.json`. Enter `y` only if the prompt refers to your lab folder:

```bash
rm -rI -- "$HOME/Match-JD-CV-lab"
```

Run `ls -ld -- "$HOME/Match-JD-CV-lab"` again. **No such file or directory** confirms the folder is gone. Keep the CloudShell environment and any other folders.

On Windows, open **File Explorer → Downloads** and delete the `app-access.json` downloaded for this lab. If the file goes to the **Recycle Bin**, permanently delete only that file. To remove the local clone as well, delete it only if it was dedicated to the lab and you have saved anything you need. If you share the clone with other work, keep the source and remove only lab files such as **jd-match-cv-lambda.zip**, **.aws-build** and the copy of **infra → template.console.yaml**.

### 6. Verify cleanup

In **CloudFormation → Stacks → Filter status**, select **Deleted** and confirm both lab stacks reached **DELETE_COMPLETE**. In **S3 → Buckets**, search for **CvBucketName** and **ArtifactBucketName** to confirm both buckets are gone. Check that the exact template keys you recorded are no longer in the `cf-templates-*` bucket.

If you manually created resources outside the two stacks, such as log groups or backups, check them and remove only resources you can verify belong to this lab. Keep production and shared resources.
