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

In the same PowerShell window, read the application stack's **Outputs**. If AWS reports an error, verify the stack name, profile and region before continuing.

```powershell
$LabOutputs = (aws cloudformation describe-stacks --stack-name $AppStack --region $env:AWS_REGION --query 'Stacks[0].Outputs' --output json --no-cli-pager | Out-String) | ConvertFrom-Json
```

Assign each output to its own variable:

```powershell
$Table = ($LabOutputs | Where-Object OutputKey -eq 'TableName').OutputValue
```

```powershell
$CvBucket = ($LabOutputs | Where-Object OutputKey -eq 'CvBucketName').OutputValue
```

```powershell
$Website = ($LabOutputs | Where-Object OutputKey -eq 'FunctionUrl').OutputValue
```

Check that all three variables have values before moving to 5.4.6:

```powershell
Get-Variable -Name Table,CvBucket,Website | Format-Table Name,Value -AutoSize
```

Keep the three variables for [5.4.6 — Load data and open the site]({{< relref "5-Workshop/5.4-AWS/5.4.6-application" >}}).
