---
title: "Create the artifact stack and bucket"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Create the deployment bucket

From **Match-JD-CV**, use the PowerShell window prepared in [5.4.1]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}). Copy **one block at a time**, paste it into PowerShell, press **Enter**, then wait for the prompt before continuing. If PowerShell displays **`>>`**, press **Ctrl+C** to cancel the unfinished input.

**Check the profile, region and stack name:**

```powershell
Get-Item Env:AWS_PROFILE, Env:AWS_REGION, Variable:ArtifactStack
```

Look for your lab profile, **ap-southeast-1**, and your chosen **ArtifactStack** name. If a variable is missing or **--region** or **--stack-name** returns **expected one argument**, go back to 5.4.1 and set the variables in this same window. Use an unused lab stack name.

**Create the artifact stack from `infra/artifacts.yaml`:**

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name $ArtifactStack --region $env:AWS_REGION
```

Wait for the command to report success. If it reports an error, resolve it before reading the output.

**Read the bucket name from Outputs:**

```powershell
$ArtifactBucket = aws cloudformation describe-stacks --stack-name $ArtifactStack --region $env:AWS_REGION --query "Stacks[0].Outputs[?OutputKey=='ArtifactBucketName'].OutputValue | [0]" --output text --no-cli-pager
```

**Print the saved bucket name:**

```powershell
$ArtifactBucket
```

If the name is missing or shows **None**, check **Outputs → ArtifactBucketName** in step 2. Keep this PowerShell window open so SAM in 5.4.4 can reuse **$ArtifactBucket**.

### 2. Locate the bucket in the console

In the AWS Console, open **CloudFormation → Stacks**. Find **$ArtifactStack** and wait for its row to show **CREATE_COMPLETE**, then click the stack name.

![Example artifact stack row and CREATE_COMPLETE status in CloudFormation](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-stack-row.png)

On the stack details page, open **Outputs**. Read the **Value** column for **ArtifactBucketName** and match it to **$ArtifactBucket** in PowerShell. If the value is clipped, scroll the table to the right.

![Outputs tab and ArtifactBucketName key](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Keep the bucket value for [5.4.4 — Create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
