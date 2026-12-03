---
title: "Read the lab resource names and URL"
date: 2026-12-01T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.4.5. </b> "
---

### 1. Open the application stack outputs

Go to **CloudFormation → Stacks**, select the **application stack** you created, then open **Outputs**. Find **TableName**, **CvBucketName** and **FunctionUrl**. The template already created and connected DynamoDB, S3 and IAM, so these values are ready to use.

![Location of the Outputs tab and its keys](../../../images/jd-match-cv/workshop/annotated/5-4-3-b-app-stack-outputs.png)

### 2. Capture the outputs in PowerShell

In the same PowerShell session, run:

```powershell
function Get-LabOutput($Key) {
    $value = aws cloudformation describe-stacks --stack-name $AppStack --query "Stacks[0].Outputs[?OutputKey=='$Key'].OutputValue | [0]" --output text --no-cli-pager
    if ($LASTEXITCODE -ne 0 -or -not $value -or $value -eq 'None') { throw "Missing stack output: $Key" }
    $value
}
$Table = Get-LabOutput 'TableName'
$CvBucket = Get-LabOutput 'CvBucketName'
$Website = Get-LabOutput 'FunctionUrl'
```

Keep the three variables for [5.4.6 — Load data and open the site]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}).
