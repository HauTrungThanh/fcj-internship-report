---
title: "Prepare the AWS Management Console"
date: 2026-12-02T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Sign in and select the region

Open the [AWS Management Console](https://console.aws.amazon.com/) and sign in to your assigned lab account. Check the account name in the top right. Open the Region menu next to it and choose **Asia Pacific (Singapore)**, **ap-southeast-1**. Use the same account and region in the console and CloudShell throughout the lab.

![AWS Console region menu showing Asia Pacific (Singapore)](../../../images/jd-match-cv/workshop/annotated/5-4-1-console-singapore-region.png)

### 2. Open the stack wizard and select a template

Find **CloudFormation** using the search box in the AWS toolbar.

![Select the CloudFormation service](../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

In **CloudFormation**, select **Stacks** in the left menu. Click **Create stack** in the top right, then select **With new resources (standard)**.

![Create stack in the top right of the Stacks page](../../../images/jd-match-cv/workshop/annotated/5-4-1-open-create-stack.png)

On **Create stack**, select **Choose an existing template (1)** under **Prepare template**. Scroll to **Template source** and select **Upload a template file (2)**.

![(1) Choose an existing template; (2) select Upload a template file](../../../images/jd-match-cv/workshop/annotated/5-4-1-choose-stack-template.png)

Click **Choose file (3)**. In the Windows file picker, go to the folder where you cloned the project, then open **Match-JD-CV → infra**, select **artifacts.yaml**, and click **Open**. If you already have **Match-JD-CV** open in the picker, you can paste this relative path into **File name**:

```text
infra\artifacts.yaml
```

![(3) Click Choose file to open the file picker](../../../images/jd-match-cv/workshop/annotated/5-4-1-upload-artifacts-template.png)

When CloudFormation shows **artifacts.yaml** as the selected file, click **Next (4)** in the bottom right.

![CloudFormation shows artifacts.yaml; click Next (4) to open stack details](../../../images/jd-match-cv/workshop/annotated/5-4-1-artifacts-template-selected.png)

On **Specify stack details**, paste this into **Stack name** for the **artifact stack**:

```text
jd-match-cv-artifacts
```

Keep this example name for the **application stack**. It is used for both **Stack name** and **TableName** in [5.4.4]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}):

```text
jd-match-cv-demo
```

If either stack name or the table under **DynamoDB → Tables** already exists, give both stack names a unique suffix such as **-practice01** and reuse those names throughout.

After entering **Stack name** on **Specify stack details**, click **Next**. On **Configure stack options**, keep the default settings for the artifact stack.

![Configure stack options is active in the left sidebar](../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options.png)

Scroll to the bottom of **Configure stack options** and click **Next** in the bottom right to open **Review and create**.

![Next in the bottom right of Configure stack options](../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options-next.png)

You can leave the CloudFormation tab on **Review and create**, complete [5.4.2 — Build and package locally]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}), then return to [5.4.3 — Create the artifact stack]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}) to choose **Submit**.
