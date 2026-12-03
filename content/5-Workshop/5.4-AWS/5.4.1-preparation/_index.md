---
title: "Prepare the tools and AWS session"
date: 2026-12-02T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Check the tools in PowerShell

```powershell
git --version
```

```powershell
node --version
```

```powershell
npm.cmd --version
```

```powershell
aws --version
```

```powershell
sam --version
```

![Where to read versions in PowerShell](../../../images/jd-match-cv/workshop/annotated/5-4-1-a-tool-versions-2026-12-02.png)

The screenshot shows where to read the results. Use **Node.js 22 LTS**, version **22.13.0** or later in that line.

### 2. Choose your AWS credentials

If your organization uses IAM Identity Center and you do not yet have a lab profile, configure **jdmatch-lab**, enter the SSO URL and region provided by your administrator, and select the lab account and role.

```powershell
aws configure sso --profile jdmatch-lab
```

Sign in with your SSO profile. If it already exists under another name, substitute that name in the command below.

```powershell
aws sso login --profile jdmatch-lab
```

If you already have a profile that uses another sign-in method, go straight to setting the variables. Substitute your actual profile name for **jdmatch-lab**. Copy each block into the **same PowerShell window**; a new window requires setting the variables again.

```powershell
$env:AWS_PROFILE = 'jdmatch-lab'
```

```powershell
$env:AWS_REGION = 'ap-southeast-1'
```

```powershell
$env:AWS_DEFAULT_REGION = $env:AWS_REGION
```

```powershell
aws sts get-caller-identity --no-cli-pager
```

Match **Account** and **Arn** to your assigned lab account. In **AWS Management Console**, choose the same account and **Asia Pacific (Singapore)**.

### 3. Name your two stacks

```powershell
$ArtifactStack = 'jd-match-cv-artifacts'
```

```powershell
$AppStack = 'jd-match-cv-demo'
```

```powershell
$AdminEmail = 'hr.admin@jdmatch.example'
```

In the console, open **CloudFormation → Stacks**. If either name already exists, give **both stack names** a unique suffix such as **-practice01**. In **DynamoDB → Tables**, ensure **$AppStack** is also free. If you reopen PowerShell later, restore the same profile, region and names.

Next: [5.4.2 — Build and package]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}).
