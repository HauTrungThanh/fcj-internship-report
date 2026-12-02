---
title: "Prepare source, tools, and AWS session"
date: 2026-12-02T00:00:00+07:00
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

The project requires Node.js `22.13.0` or later; npm is included with Node.js. The screenshot confirms that this PowerShell session resolves both `aws` and `sam`; compare the displayed versions with the project requirements before continuing.

![Image 5.4.1-A — PowerShell tool version check](../../../../images/jd-match-cv/workshop/annotated/5-4-1-a-tool-versions-2026-12-02.png)

**Image 5.4.1-A — Tool versions recorded on 2 December 2026.** PowerShell is open at `D:\FCJ\Match-JD-CV`; the captured outputs show Git `2.56.0.windows.4`, Node.js `v26.13.0`, npm `11.20.0`, AWS CLI `2.42.7`, and SAM CLI `1.174.1`. Both `aws` and `sam` resolve in this shell.

### 3. Verify the AWS Console before proceeding

1. Open the AWS Console with an account authorized by its owner. Do not include passwords or MFA codes in the report.
2. Select **Asia Pacific (Singapore)** in the Region selector at the top right. Confirm the Region is `ap-southeast-1`.
3. Find **CloudFormation**, open **Stacks**, and identify the existing stacks. The environment capture dated **29 November 2026** shows `jd-match-cv-demo` in `UPDATE_COMPLETE` and `jd-match-cv-artifacts` in `CREATE_COMPLETE`; these are existing stacks, not a new lab.

![Image 5.4.1-B — Singapore Region and two existing stacks, captured 29 November 2026](../../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**How to read the image:** (1) `Asia Pacific (Singapore)` Region; (2) application stack name and status; (3) artifact stack name and status. Boxes and numbers use hollow outlines and do not cover the content.

### 4. Stop conditions

Continue only after the revision, tools, account, Region, deployment permissions, and change scope have been confirmed with an operator authorized by the account owner. If the task would update the website's active stack, stop and review the change set in 5.4.4; do not guess or create a lab stack. This page does not sign in, create resources, or change AWS.

### References

- [Match-JD-CV project repository](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
- [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)
- [Install AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Install AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Temporary AWS CLI sign-in](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
