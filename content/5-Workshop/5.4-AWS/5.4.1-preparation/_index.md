---
title: "Prepare source, tools, and AWS session"
date: 2026-12-01T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Create a working folder and get the source

This guide uses the correct project repository [Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV), branch `main`, revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`.

- **Parent folder:** `D:\FCJ`
- **Repository path after cloning:** `D:\FCJ\Match-JD-CV`

Open PowerShell. Create the parent folder, move into it, then clone the project repository:

```powershell
New-Item -ItemType Directory -Path 'D:\FCJ' -Force
Set-Location 'D:\FCJ'
git clone https://github.com/HauTrungThanh/Match-JD-CV.git
Set-Location 'D:\FCJ\Match-JD-CV'
git switch --detach d350ca3a4cb40bd83214fe92adc490ac27f6a663
git status --short
git rev-parse HEAD
```

`git clone` creates `D:\FCJ\Match-JD-CV`. If that folder already exists, do not clone over it; open the existing folder and check `git status --short`. `git rev-parse HEAD` must match the revision above.

### 2. Record tool versions

In the same PowerShell window, run:

```powershell
git --version
node --version
npm.cmd --version
aws --version
sam --version
```

The project requires Node.js `22.13.0` or later; npm is included with Node.js. Use AWS CLI v2 and install SAM CLI separately. Mark a version as valid only after reading actual terminal output; do not substitute an example. If PowerShell does not recognize `aws` or `sam`, check the installation and Windows **Path** variable: Start → **Edit environment variables for your account** → **Environment Variables → User variables → Path → Edit → New**. Add the actual installation folder, save, then open a new PowerShell window. Do not guess the installation path.

![Image 5.4.1-A — source revision and verified tool version output](../../../../images/jd-match-cv/workshop/5-4-1-a-tool-versions-2026-12-01.svg)

**Image 5.4.1-A — Source revision and tool versions.** The outlined values come from command output recorded on 1 December 2026. AWS CLI and SAM CLI versions were read from their installed executables because this shell did not resolve the `aws` and `sam` command names. The image is a vector summary of the outputs, not a direct PowerShell screenshot. If your PowerShell cannot find either command, update **Path** and open a new window before continuing.

### 3. Verify the AWS Console before proceeding

1. Open the AWS Console with the adult responsible for the account/costs or an authorized instructor. Do not include passwords or MFA codes in the report.
2. Select **Asia Pacific (Singapore)** in the Region selector at the top right. Confirm the Region is `ap-southeast-1`.
3. Find **CloudFormation**, open **Stacks**, and identify the existing stacks. The environment capture dated **29 November 2026** shows `jd-match-cv-demo` in `UPDATE_COMPLETE` and `jd-match-cv-artifacts` in `CREATE_COMPLETE`; these are existing stacks, not a new lab.

![Image 5.4.1-B — Singapore Region and two existing stacks, captured 29 November 2026](../../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**How to read the image:** (1) `Asia Pacific (Singapore)` Region; (2) application stack name and status; (3) artifact stack name and status. Boxes and numbers use hollow outlines and do not cover the content.

### 4. Stop conditions

Continue only after the revision, tools, account, Region, deployment permissions, and change scope have been confirmed with the adult responsible for the account/costs or the instructor. If the task would update the website's active stack, stop and review the change set in 5.4.4; do not guess or create a lab stack. This page does not sign in, create resources, or change AWS.

### References

- [Match-JD-CV project repository](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
- [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)
- [Install AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Install AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Temporary AWS CLI sign-in](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
