---
title: "Create the artifact stack and bucket"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Create the artifact stack in the CloudFormation console

If you reached **Review and create** in [5.4.1]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}), skip to **Review and create** below. Otherwise, open **CloudFormation → Stacks** and click **Create stack → With new resources (standard)**.

![Create stack in the top right of the Stacks page](../../../images/jd-match-cv/workshop/annotated/5-4-1-open-create-stack.png)

Select **Choose an existing template (1) → Upload a template file (2)**.

![(1) Choose an existing template; (2) select Upload a template file](../../../images/jd-match-cv/workshop/annotated/5-4-1-choose-stack-template.png)

Click **Choose file (3)**. In the Windows file picker, go to the folder where you cloned the project, then open **Match-JD-CV → infra**, select **artifacts.yaml**, and click **Open**. If you already have **Match-JD-CV** open in the picker, you can paste this relative path into **File name**:

```text
infra\artifacts.yaml
```

![(3) Click Choose file to open the file picker](../../../images/jd-match-cv/workshop/annotated/5-4-1-upload-artifacts-template.png)

When CloudFormation shows **artifacts.yaml** as the selected file, click **Next (4)** in the bottom right.

![CloudFormation shows artifacts.yaml; click Next (4) to open stack details](../../../images/jd-match-cv/workshop/annotated/5-4-1-artifacts-template-selected.png)

On **Specify stack details**, under **Provide a stack name**, enter **jd-match-cv-artifacts** in **Stack name**:

```text
jd-match-cv-artifacts
```

If **jd-match-cv-artifacts** is already in use, add a unique suffix, such as **jd-match-cv-artifacts-practice01**, and use that name in the following steps.

There are no parameters to enter for **artifacts.yaml**. Click **Next** in the bottom right.

![Stack name field and Next button on Specify stack details](../../../images/jd-match-cv/workshop/annotated/5-4-1-specify-stack-name.png)

On **Configure stack options**, keep the default settings for the artifact stack.

![Configure stack options is active in the left sidebar](../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options.png)

Scroll to the bottom of **Configure stack options** and click **Next** in the bottom right to open **Review and create**.

![Next in the bottom right of Configure stack options](../../../images/jd-match-cv/workshop/annotated/5-4-1-configure-stack-options-next.png)

On **Review and create**, check the stack name and template file, then click **Submit**.

### 2. Read the bucket name from the stack

Open the stack you created and wait for **CREATE_COMPLETE** under **Events** or **Stack info**. Select **Outputs** and copy the **Value** for **ArtifactBucketName**. This is the bucket that receives the ZIP in the next step.

![Outputs tab and ArtifactBucketName key](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Next: [5.4.4 — Upload the package and create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
