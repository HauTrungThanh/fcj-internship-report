---
title: "Week 8 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 1.8. </b> "
---

**Topic:** HR workflows, company members, and application messaging

### Weekly Objectives

Complete application handling after CV submission and comparison. Allocate two sessions to forward-only status synchronization and two to company-scoped permissions.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Application status changes**<br>• Design an aligned milestone bar.<br>• Support single-click advancement and block backward transitions at the backend.<br>• Review both milestone presentation and the transition rule in the API. | 09/11/2026 | 09/11/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Tuesday | **Synchronization across roles**<br>• Synchronize HR/candidate status.<br>• Review competing updates and access to the JD, read-only profile, and application-specific CV. | 10/11/2026 | 10/11/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Wednesday | **Company membership**<br>• Separate HR personal settings from company profiles.<br>• Handle multiple HR members, invitations, and data-access permissions.<br>• Separate personal information from the company profile and gate access on membership. | 11/11/2026 | 11/11/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thursday | **Recruiter scope**<br>• Review company- and application-scoped HR permissions.<br>• Add demo-position filters while preserving real-account query boundaries.<br>• Compare position filters with queries scoped to the appropriate company. | 12/11/2026 | 12/11/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Friday | **Notifications and interface**<br>• Organize messages by sender and spacing.<br>• Move recruitment notices to the top and review the CV library and light/dark modes. | 13/11/2026 | 13/11/2026 | [JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV)<br>[Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |

### Achievements

- I added status updates and notifications so candidates can follow an application after recruiter action.
- I separated recruiter and company information and checked application visibility against membership.
- I learned that position filters only help search; the API still has to enforce company and application scope.
