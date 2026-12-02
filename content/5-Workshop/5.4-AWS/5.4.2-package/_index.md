---
title: "Validate and package the application"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Run local checks

From the application checkout root, run each command in order and stop on failure:

```powershell
npm.cmd ci
npm.cmd run check
npm.cmd run check:security
```

`check` runs ESLint, TypeScript, Node.js tests, and the Vite build. `check:security` looks for selected source patterns, not complete application security. The screenshots below record a run on 2 December 2026, branch `feat/auth-profile-docs`, revision `f606681`.

![Image 5.4.2-A — 77 passing tests and the Vite build](../../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

**Image 5.4.2-A — `npm.cmd run check` result.** The run on `feat/auth-profile-docs`, revision `f606681`, passed 77 of 77 tests. This is a local check, not proof of an AWS deployment.

Next, run the source-pattern security check and read its output:

![Image 5.4.2-B — security check in PowerShell](../../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

**Image 5.4.2-B — `npm.cmd run check:security` result.** The scan checked 173 files and returned no findings. Its output limits the claim to high-confidence patterns, prints no secret values, and does not describe a full security review.

### 2. Create the Lambda package

```powershell
npm.cmd run package:aws
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

`scripts/package-aws.mjs` assembles `.aws-build` from an explicit runtime module list, `dist`, and production dependencies. Follow this existing packaging flow rather than substituting a different `sam build` workflow without checking its output.

| Package component | Purpose |
| --- | --- |
| `dist/index.html`, `dist/assets` | Built React frontend |
| `backend/lambda.mjs` | API Lambda entry point |
| `backend/review-worker.mjs` | Worker entry point |
| Backend/shared runtime modules | API, authorization, storage, parsers, and business logic |
| Runtime dependencies | AWS SDK and document processing libraries |

Verify `CodeUri: ../.aws-build/`. Exclude `.local`, SQLite data, personal CVs, credentials, and demo access files. Do not open secret files for screenshots.

![Image 5.4.2-C — Lambda package entries and SAM validation output](../../../../images/jd-match-cv/workshop/5-4-2-b-package-sam-2026-12-01.svg)

**Image 5.4.2-C — Lambda package and template validation.** The local package was created from revision `f606681`; `infra/template.yaml` is byte-for-byte the same Git blob on `main` at `d350ca3`. SAM validation passed. The package listing and validation output do not show that the stack was deployed.

### 3. Record the build

Keep revision, build time, and the deployment package manifest/hash when available. Both functions use the same CodeUri with different handlers. Compare the new package hash with AWS only after an authorized deployment; this report made no AWS changes. The captured package comes from feature revision `f606681`, so do not treat it as a `main` release package.

**Acceptance:** passing commands, existing frontend output, correct entry points, and valid template. Local checks do not establish cloud IAM, trigger, or CV-flow correctness.

### References

- [Project packaging script](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/scripts/package-aws.mjs)
- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [SAM validate](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-validate.html)
