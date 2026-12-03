---
title: "Build and package the application"
date: 2026-11-30T00:00:00+07:00
weight: 2
chapter: false
pre: " <b> 5.4.2. </b> "
---

### 1. Build from your clone

From **Match-JD-CV**, run each line. If you skipped dependency installation in [5.3]({{< relref "5-Workshop/5.3-Local" >}}), run **npm.cmd ci --ignore-scripts** first.

```powershell
npm.cmd run build
```

```powershell
npm.cmd run package:aws
```

```powershell
sam validate --lint --template-file infra/template.yaml --region $env:AWS_REGION
```

The build creates **dist**. **package:aws** puts the built frontend, backend and runtime dependencies into **.aws-build**. Continue after **AWS artifact ready** and successful SAM validation. Rebuild and repackage after any source change.

### 2. Extra checks when modifying the source

Run `npm.cmd run check` for lint, TypeScript, tests and the build.

```powershell
npm.cmd run check
```

![Where to read passed and failed tests](../../../images/jd-match-cv/workshop/annotated/5-4-2-a-check-test-summary-2026-12-02.png)

Run `npm.cmd run check:security` for source risk patterns. Read **findings**; the screenshot shows the team's run.

```powershell
npm.cmd run check:security
```

![Where to read findings](../../../images/jd-match-cv/workshop/annotated/5-4-2-b-security-check-2026-12-02.png)

Next: [5.4.3 — Create the artifact stack]({{< relref "5-Workshop/5.4-AWS/5.4.3-artifacts" >}}).
