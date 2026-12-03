---
title: "Create the artifact stack and bucket"
date: 2026-12-02T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.4.3. </b> "
---

### 1. Create the deployment bucket

From **Match-JD-CV**, use **infra → artifacts.yaml**. The command creates and executes the artifact stack's change set. Use the unused lab name chosen in 5.4.1.

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name $ArtifactStack --region $env:AWS_REGION
if ($LASTEXITCODE -ne 0) { throw 'Artifact stack deployment failed.' }
$ArtifactBucket = aws cloudformation describe-stacks --stack-name $ArtifactStack --query "Stacks[0].Outputs[?OutputKey=='ArtifactBucketName'].OutputValue | [0]" --output text --no-cli-pager
if ($LASTEXITCODE -ne 0 -or -not $ArtifactBucket -or $ArtifactBucket -eq 'None') { throw 'ArtifactBucketName is missing.' }
$ArtifactBucket
```

### 2. Locate the bucket in the console

In the AWS Console, open **CloudFormation → Stacks**. Find **$ArtifactStack** and wait for its row to show **CREATE_COMPLETE**, then click the stack name.

![Example artifact stack row and CREATE_COMPLETE status in CloudFormation](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-stack-row.png)

On the stack details page, open **Outputs**. Read the **Value** column for **ArtifactBucketName** and match it to **$ArtifactBucket** in PowerShell. If the value is clipped, scroll the table to the right.

![Outputs tab and ArtifactBucketName key](../../../images/jd-match-cv/workshop/annotated/5-4-3-artifact-output-key.png)

Keep the bucket value for [5.4.4 — Create the website stack]({{< relref "5-Workshop/5.4-AWS/5.4.4-deploy" >}}).
