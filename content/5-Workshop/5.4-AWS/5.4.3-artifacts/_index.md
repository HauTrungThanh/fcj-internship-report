---
title: "Create the artifact stack and bucket"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Create the artifact stack in the CloudFormation console

In **AWS Console → CloudFormation → Stacks**, choose **Create stack → With new resources (standard)** at the top right.

![Create stack in the top action bar](../../../images/jd-match-cv/workshop/annotated/5-4-3-create-stack-menu.png)

In **Specify template**, choose **Choose an existing template → Upload a template file → Choose file**. Select **Match-JD-CV → infra → artifacts.yaml** and click **Next**.

In **Specify stack details**, enter the artifact stack name chosen in 5.4.1. Keep the defaults on **Configure stack options** and choose **Next**. On **Review and create**, check the name and choose **Submit**.

### 2. Read the bucket name from the stack

Open the stack you created and wait for **CREATE_COMPLETE** under **Events** or **Stack info**. Select **Outputs** and copy the **Value** for **ArtifactBucketName**. This is the bucket that receives the ZIP in the next step.

![Outputs tab and ArtifactBucketName key](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Next: [5.4.4 — Upload the package and create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
