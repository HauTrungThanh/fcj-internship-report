---
title: "Review a stack update with a change set"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

This walkthrough reads an existing CloudFormation change set for the website stack. It does not create or execute an update. The screenshots show the existing stack `jd-match-cv-demo` in `ap-southeast-1`; the completed change set is historical evidence.

### 1. Find CloudFormation

In the AWS Console, type **CloudFormation** in the service search and choose the CloudFormation result. The first screenshot highlights the service to open.

![Image 5.4.4-1 — choose CloudFormation from service search](../../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

### 2. Select the existing website stack

In the left **CloudFormation** navigation, open **Stacks** (1). Select the exact **`jd-match-cv-demo`** row (2) in **Asia Pacific (Singapore)**. The capture shows status `UPDATE_COMPLETE`; the other rows are separate stacks.

![Image 5.4.4-2 — open Stacks in CloudFormation, then select jd-match-cv-demo](../../../../images/jd-match-cv/workshop/annotated/5-4-4-2-select-stack.png)

### 3. Open Change sets

The left menu confirms you are in **CloudFormation → Stacks**. In the selected stack's tab bar, choose **Change sets** (3). The table is empty in this capture. The **Last executed change set** panel below it links to the most recent completed change set.

![Image 5.4.4-3 — Change sets tab and Last executed change set panel](../../../../images/jd-match-cv/workshop/annotated/5-4-4-change-sets-tab-2026-12-02.png)

### 4. Select the change set to review

If you just created a change set, open its name in the **Change sets** table to review it. The table was empty when the screenshot was taken. To review the most recent update, open the link under **Last executed change set**. The screenshot shows execution time **1 December 2026, 12:33:10 UTC+07**.

![Image 5.4.4-4 — execution time for the last executed change set](../../../../images/jd-match-cv/workshop/annotated/5-4-4-last-executed-2026-12-02.png)

### 5. Check its status

Read the change set name at the top, then check **Change set status** and **Execution status** on the right. This historical record shows `CREATE_COMPLETE` and `EXECUTE_COMPLETE`, so the change set has already run. Do not execute it again.

![Image 5.4.4-5 — completed change set and execution statuses](../../../../images/jd-match-cv/workshop/annotated/5-4-4-5-execution-status.png)

### 6. Review each resource change

Open **Resource changes**. Read **Logical ID**, **Action**, **Resource type**, and **Replacement** for each row. This capture shows `ApiFunction` and `ReviewWorker`, both `Modify` actions on `AWS::Lambda::Function`, with **Replacement: False**.

![Image 5.4.4-6 — Lambda resource changes and Replacement values](../../../../images/jd-match-cv/workshop/annotated/5-4-4-6-resource-changes.png)

The recorded change set is `match-jd-cv-main-d350ca3-20261201`; its description says the package came from `Match-JD-CV main d350ca3`. These visible fields do not verify every source file or prove end-to-end application behavior; section 5.4.8 covers the application flows.

### References

- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
