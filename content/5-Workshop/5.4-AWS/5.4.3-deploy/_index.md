---
title: "Create the website stack from the SAM template"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
aliases: ["/5-workshop/5.4-aws/5.4.4-deploy/"]
pre: " <b> 5.4.3. </b> "
---

### 1. Upload the ZIP to the artifact bucket

In the AWS Console, open **S3 → Buckets**. Select the bucket named by **ArtifactBucketName** in [5.4.2]({{< relref "5-Workshop/5.4-AWS/5.4.2-artifacts" >}}).

![The bucket name comes from the Value for ArtifactBucketName](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Open **Objects**, choose **Upload → Add files**, and select **jd-match-cv-lambda.zip**. Keep the defaults and choose **Upload** at the bottom. After upload succeeds, return to **Objects**, open the ZIP and find **S3 URI** in **Object overview**. At the bucket root, the URI ends in **/jd-match-cv-lambda.zip**.

### 2. Point the template at the uploaded ZIP

In File Explorer, open **Match-JD-CV → infra**. Open **template.yaml** in Notepad or VS Code and **Save As** **template.console.yaml** in the same folder. In Notepad, choose **Save as type: All files** to avoid a **.txt** extension.

In the copy, search for **CodeUri: ../.aws-build/**. There are **two lines**, one for **ApiFunction** and one for **ReviewWorker**. Keep the indentation and replace both values with the URI you just copied. For example:

```yaml
CodeUri: s3://YOUR_ARTIFACT_BUCKET/jd-match-cv-lambda.zip
```

Replace **YOUR_ARTIFACT_BUCKET** with the actual bucket name. If you uploaded into a folder, use the exact S3 URI from the console. Save **template.console.yaml**.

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
