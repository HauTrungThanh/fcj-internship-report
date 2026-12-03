---
title: "Load sample data and open the AWS site"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.4.6. </b> "
---

### 1. Create the sample accounts and listings

From **Match-JD-CV** in PowerShell, use **$Table** and **$CvBucket** from your new stack. Seed before opening the site because the API expects the bootstrap recruiter account.

```powershell
node scripts/seed-aws.mjs --table $Table --bucket $CvBucket --admin-email $AdminEmail --seed-demo
```

Once you see **seeded: true** and a positive **jobs** count, open **.local → aws-deploy → private → app-access.json** on your machine. Use **candidate** credentials for the candidate and **recruiter** credentials for HR. The script generates separate passwords from the local accounts in 5.3. Use a separate clone for an additional lab so its access file belongs to that lab.

### 2. Open your lab URL

In PowerShell, open the URL you saved:

```powershell
Start-Process $Website
```

Alternatively, open **CloudFormation → application stack → Outputs → FunctionUrl**. The homepage opens over HTTPS.

![Location of the Jobs link on the homepage](../../../images/jd-match-cv/workshop/annotated/5-4-6-home.png)

Choose **Việc làm** (Jobs) and look for **Frontend Developer Intern** at **Mạch số Studio**. If the list is empty or the API returns an error, review the seed output and see [5.4.9]({{< relref "5-Workshop/5.4-AWS/5.4.9-operations" >}}).

![Location of the search box and job listings](../../../images/jd-match-cv/workshop/annotated/5-4-6-jobs.png)

Next: [5.4.7 — Review flow]({{< relref "5-Workshop/5.4-AWS/5.4.7-worker" >}}) and [5.4.8 — Submit a sample CV]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}).
