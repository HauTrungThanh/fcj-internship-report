---
title: "Clone, build and run locally"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.3. </b> "
---

### 1. Create a folder and clone

In **PowerShell**, run each line separately. Replace **$HOME\workshops** with a writable directory such as **D:\FCJ** if preferred. The checkout below pins the public revision used throughout the workshop.

```powershell
New-Item -ItemType Directory -Path "$HOME\workshops" -Force
```

```powershell
Set-Location "$HOME\workshops"
```

```powershell
git clone https://github.com/HauTrungThanh/Match-JD-CV.git
```

```powershell
Set-Location Match-JD-CV
```

```powershell
git switch --detach 0dd11ef787d884475cca59b8dee3d38e0ce78331
```

```powershell
git rev-parse HEAD
```

### 2. Install dependencies and start the demo

From **Match-JD-CV**, next to **package.json**:

```powershell
npm.cmd ci --ignore-scripts
```

```powershell
npm.cmd run demo
```

Open [http://127.0.0.1:4175/](http://127.0.0.1:4175/), choose **Việc làm** (Jobs), then open a sample listing. For local sign-in, see **candidate-access.txt** or **admin-access.txt** under **.local → demo-ui**.

### 3. Move on to AWS

Press **Ctrl+C** to stop the demo. Stay in **Match-JD-CV**, then go to [5.4.1 — Prepare AWS]({{< relref "5-Workshop/5.4-AWS/5.4.1-preparation" >}}). You will rebuild the same source and create separate sample data on AWS.
