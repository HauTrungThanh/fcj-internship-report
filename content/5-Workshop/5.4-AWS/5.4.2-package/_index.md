---
title: "Validate and package the application"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Run the local checks

Open **PowerShell** in the **Match-JD-CV** root. Run `npm.cmd ci` to install dependencies from the lockfile. Resolve any error before continuing.

Run `npm.cmd run check` to run ESLint, TypeScript, Node.js tests, and the Vite build. The test summary captured on 2 December 2026 shows **77 pass, 0 fail**.

![PowerShell: 77 tests passed and zero failed](../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

Run `npm.cmd run check:security`. Look for **checked** and **findings**. The screenshot shows **173 files checked** and **findings: []**.

![PowerShell: 173 files checked and no findings](../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

The script scans source files for risk patterns. These screenshots record local checks on `feat/auth-profile-docs`, revision `f606681`.

### 2. Build the Lambda package

Open **PowerShell** in the **Match-JD-CV** root. Run the packaging command and wait for **AWS artifact ready: .aws-build**.

```powershell
npm.cmd run package:aws
```

List the top-level package entries. Check for **dist**, **backend**, **shared**, **node_modules**, **package.json**, and **package-lock.json**.

```powershell
Get-ChildItem -Name -LiteralPath .aws-build
```

Under **dist**, check for **index.html** and **assets**. Under **backend**, check for **lambda.mjs** and **review-worker.mjs**. Compare `CodeUri: ../.aws-build/` in **infra → template.yaml**. Keep real CVs, SQLite files, and credentials out of the package.

Still in the root directory, validate the SAM template. Look for **infra/template.yaml is a valid SAM Template**.

```powershell
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

### 3. Record the build

Keep revision, build time, and the deployment package manifest/hash when available. Both functions use the same CodeUri with different handlers. Compare the new package hash with AWS only after an authorized deployment; this report made no AWS changes.

**Acceptance:** passing commands, existing frontend output, correct entry points, and valid template. Local checks do not establish cloud IAM, trigger, or CV-flow correctness.

### References

- [Project packaging script](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/scripts/package-aws.mjs)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [SAM validate](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-validate.html)
