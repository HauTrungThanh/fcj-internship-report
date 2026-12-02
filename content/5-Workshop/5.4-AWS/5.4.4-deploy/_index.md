---
title: "Review and update the stack with a change set"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

### 1. Prepare a change set from the new source

The recorded target is the existing website stack, `jd-match-cv-demo`, in `ap-southeast-1`. Do not switch to `jd-match-cv-workshop` or create a second website. This page records the change set and outcome already observed; it does not ask readers to create or execute another update. Deployment operations are for an operator authorized by the AWS account owner.

### 2. Open and review the change set in the Console

1. Open the AWS Console. Region selector at the top right → **Asia Pacific (Singapore)**.
2. Service search → **CloudFormation** → **Stacks** → select exactly **`jd-match-cv-demo`**.
3. Open **Change sets**. Select the newly prepared change set. To inspect the 1 December 2026 history, the change set name is `match-jd-cv-main-d350ca3-20261201`; do not execute a historical change set that has already completed.
4. Open **Changes**. Review every **Action**, **Logical ID**, **Resource type**, and **Replacement** value against the template at the packaged revision.
5. Stop if a change shows **Remove**, **Replacement: True**, IAM/data changes, or a resource outside the approved scope. Capture the screen while the stack and changes remain readable; add numbered callouts and a hollow rectangle around the relevant rows.

> **Image 5.4.4-A — `MISSING EVIDENCE`:** A real screenshot of the change set's **Changes** page is needed before execution. It must show the stack, change set, **Action**, **Logical ID**, **Resource type**, and **Replacement**. A historical, already executed change set cannot replace this capture, and its name does not prove the deployed code hash.

### 3. Record the observed outcome

The responsible operator opens **CloudFormation → Stacks → `jd-match-cv-demo` → Events** and reads the final status of the completed update. Record the actual `UPDATE_COMPLETE` or error and timestamp; do not choose **Execute change set** to recreate evidence. Open **Outputs** to confirm existing URLs/resource names. Do not capture sensitive parameters. No new DNS name or website is needed.

> **Image 5.4.4-B — `MISSING EVIDENCE`:** Two real screenshots are needed: (1) **Events** showing the stack, final status, and timestamp; (2) **Outputs** showing report-relevant names or URLs. Existing captures show loading indicators rather than readable results. Redact account IDs, ARNs, email, and secrets.

### 4. Record the result

Record source revision, change-set name, date/time, stack status, and changed resources. Separate observed status from expected outcome. `UPDATE_COMPLETE` confirms CloudFormation finished the operation; it does not establish that sign-in, HR, or CV processing works. Those workflows are reviewed separately in 5.4.8.

### References

- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
