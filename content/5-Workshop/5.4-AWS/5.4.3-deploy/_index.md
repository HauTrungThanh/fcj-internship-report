---
title: "Create the website stack from the SAM template"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
aliases: ["/5-workshop/5.4-aws/5.4.4-deploy/"]
pre: " <b> 5.4.3. </b> "
---

### 1. Upload the deployment ZIP to the artifact bucket

In the AWS Console, open **S3 → Buckets**. Select the bucket whose name appears in **ArtifactBucketName** from [5.4.2]({{< relref "5-Workshop/5.4-AWS/5.4.2-artifacts" >}}). CloudFormation generates the bucket name, so it differs from the example in the screenshot.

![1. Select the bucket that matches ArtifactBucketName](../../../images/jd-match-cv/workshop/annotated/5-4-3-1-select-artifact-bucket.png)

Open that bucket, select the **Objects** tab, then click **Upload** in the top right.

![2. Open the upload page from the Objects tab](../../../images/jd-match-cv/workshop/annotated/5-4-3-2-open-upload.png)

On the **Upload** page, click **Add files** to open the file picker.

![3. Choose Add files on the Upload page](../../../images/jd-match-cv/workshop/annotated/5-4-3-3-add-files.png)

In the file picker, open **Match-JD-CV → .aws-build** and select **jd-match-cv-lambda.zip**. Return to the **Upload** page, confirm that **Destination** is the artifact bucket you selected, then click **Upload** in the bottom right.

![4. Check the ZIP file and destination before uploading](../../../images/jd-match-cv/workshop/annotated/5-4-3-4-confirm-and-upload-zip.png)

Wait for **Upload succeeded**. Confirm **1 file, 23.1 MB (100.00%)** and **0 files failed**, then click **Close** to return to the bucket.

![5. Confirm the upload succeeded and close the status page](../../../images/jd-match-cv/workshop/annotated/5-4-3-5-upload-succeeded.png)

In the **Objects** tab, confirm that **jd-match-cv-lambda.zip** appears in the list. Click the file name to open its details.

![6. Open the ZIP in the Objects list](../../../images/jd-match-cv/workshop/annotated/5-4-3-6-open-uploaded-zip.png)

On the ZIP details page, click **Copy S3 URI**. Use this URI for both **CodeUri** entries in step 2; do not use **Object URL**.

![7. Copy S3 URI button and URI value on the object details page](../../../images/jd-match-cv/workshop/annotated/5-4-3-7-copy-s3-uri.png)

### 2. Paste the S3 URI into the template

In File Explorer, open **Match-JD-CV → infra**. Open **template.yaml** in Notepad or VS Code, then save a copy in the same folder as **template.console.yaml**. In Notepad, choose **Save as type: All files** so the file does not get a **.txt** extension.

Use the S3 URI copied in step 1. In **template.console.yaml**, find **ApiFunction → Properties → CodeUri** and replace its current value with the copied URI. Keep **CodeUri:** and the indentation unchanged.

![1. Paste the S3 URI into ApiFunction CodeUri](../../../images/jd-match-cv/workshop/annotated/5-4-3-2a-api-function-codeuri.png)

Repeat for **ReviewWorker → Properties → CodeUri**, using the same S3 URI copied in step 1. Keep **CodeUri:** and the indentation unchanged, then save **template.console.yaml**.

![2. Paste the same S3 URI into ReviewWorker CodeUri](../../../images/jd-match-cv/workshop/annotated/5-4-3-2b-review-worker-codeuri.png)

### 3. Create the website stack

Open **CloudFormation → Stacks → Create stack → With new resources (standard)**.

![Create stack in the top action bar](../../../images/jd-match-cv/workshop/annotated/5-4-3-create-stack-menu.png)

1. In **Specify template**, choose **Choose an existing template → Upload a template file → Choose file**. Select **infra → template.console.yaml** and click **Next**.
2. On **Specify stack details**, enter **jd-match-cv-demo** in **Stack name** for the application stack:

   ```text
   jd-match-cv-demo
   ```

   If the stack or table name is in use, pick a unique name, such as **jd-match-cv-demo-practice01**, and use the same name for **TableName**. Fill in the parameters below, then click **Next**.

| Parameter | Value |
| --- | --- |
| **TableName** | Same as the application stack name, for example **jd-match-cv-demo**. |
| **AdminEmail** | **hr.admin@jdmatch.example** or your chosen sample recruiter email. Keep it for 5.4.5. |
| **EnableAsyncReview** | Select **true** to create the worker, stream, failure queue and alarms. |
| **CvBucketName** | Leave blank so CloudFormation assigns the CV bucket name. |
| Other parameters | Keep the defaults. |

3. On **Configure stack options**, keep the defaults and choose **Next**. Select **I acknowledge that AWS CloudFormation might create IAM resources** wherever the console displays **Capabilities**.
4. On **Review and create**, check the name, template and parameters. Select **Submit** to create the resources.
5. Open **Events** for your new stack. Wait for **CREATE_COMPLETE** on the **application stack** itself. If creation fails, read **Status reason** for the first failing resource; see [5.4.8 — Troubleshoot]({{< relref "5-Workshop/5.4-AWS/5.4.8-operations" >}}).

Next: [5.4.4 — Read stack outputs]({{< relref "5-Workshop/5.4-AWS/5.4.4-data-access" >}}).
