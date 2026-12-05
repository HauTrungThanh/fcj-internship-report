---
title: "Week 4 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

**Topic:** React foundation, sign-in, and authorization

### Weekly Objectives

Allocate two sessions to the UI foundation and three to sessions, authorization, and error review. Keep public browsing separate from authenticated applications.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Frontend structure**<br>• Organize frontend features, shared components, and styles.<br>• Configure local development, routing, and build commands.<br>• Separate shared components from candidate and recruiter screens. | 12/10/2026 | 12/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV) |
| Tuesday | **Account forms**<br>• Build guest, candidate, and HR layouts.<br>• Create sign-in/registration forms, error feedback, and a return path to the selected job.<br>• Review how a guest returns to the same listing after signing in to apply. | 13/10/2026 | 13/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Wednesday | **Session management**<br>• Handle password hashing, sessions, and HttpOnly cookies.<br>• Review remember me, sign-out, and password-recovery behavior supported by the backend. | 14/10/2026 | 14/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Thursday | **Server authorization**<br>• Apply the permission matrix at the API.<br>• Check roles, ownership, and company scope even when clients call endpoints directly.<br>• Separate role checks, record ownership and company membership. | 15/10/2026 | 15/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Friday | **Sign-in walkthrough**<br>• Review guest/candidate/HR flows, expired sessions, and private routes.<br>• Fix navigation issues and inspect form responsiveness.<br>• Compare valid sessions, insufficient permissions and expired sessions. | 16/10/2026 | 16/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)<br>[Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |

### Achievements

- I built the React foundation and the sign-in, registration and return-to-listing flows.
- I placed session, ownership and company checks in the API. I learned that hiding a button does not protect private data.
- I reviewed the screens for expired sessions and insufficient permissions.
