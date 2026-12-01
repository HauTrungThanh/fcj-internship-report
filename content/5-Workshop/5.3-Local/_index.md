---
title: "Local implementation"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.3. </b> "
---

### 1. Check out source and run local checks

This section uses the independent project repository [Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV), revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. In PowerShell, run from the parent directory:

```powershell
git clone https://github.com/HauTrungThanh/Match-JD-CV.git Match-JD-CV
Set-Location Match-JD-CV
git switch --detach d350ca3a4cb40bd83214fe92adc490ac27f6a663
node --version
npm.cmd ci --ignore-scripts
npm.cmd run check
npm.cmd run demo
```

Open [http://127.0.0.1:4175/](http://127.0.0.1:4175/). `check` runs lint, type checks, tests, and build for the checked-out revision. Record the actual output; do not reuse a test count from another revision. Demo creates fictional data and accounts on the receiving machine under `.local/`; do not use real CVs or other people's data. AWS credentials are not required for this section.

### 2. Review application workflows

1. **Guest:** search and filter jobs by location/experience, then open company details. Check public responses for rubric or candidate data.
2. **Synthetic candidate:** review the profile, open the private CV library, choose a synthetic PDF, and submit it to a JD. Record a test application ID; keep real IDs, email, and profile content out of report screenshots.
3. **Local HR:** open the correct company, job, and application. Confirm the account sees only data in its scope. Advance the application status and verify its history after reloading.
4. **Compare environments:** local data stays under `.local/`; it is separate from AWS DynamoDB/S3 and does not automatically synchronize.

### 3. Capture evidence

Capture the app window in landscape at native resolution. Crop to the feature being explained while retaining enough title/context to identify it. Use hollow outline boxes and numbered callouts to mark the role, action, and result in order; do not use filled highlight rectangles. Use fictional accounts and CVs only.

### References

- [Match-JD-CV README at the documented revision](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/README.md)
- [Match-JD-CV repository at the documented revision](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
