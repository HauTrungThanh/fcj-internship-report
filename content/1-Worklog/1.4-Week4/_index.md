---
title: "Week 4 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

**Calendar window:** 12/10/2026–18/10/2026

**Topic:** React foundation, sign-in, and authorization

### Weekly Objectives

Allocate two sessions to the UI foundation and three to sessions, authorization, and error review. Keep public browsing separate from authenticated applications.

### Daily Tasks

Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | Organize frontend features, shared components, and styles; configure local development, routing, and build commands. | 12/10/2026 | 12/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Tuesday | Build guest, candidate, and HR layouts; create sign-in/registration forms, error feedback, and a return path to the selected job. | 13/10/2026 | 13/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Wednesday | Handle password hashing, sessions, and HttpOnly cookies; review remember me, sign-out, and password-recovery behavior supported by the backend. | 14/10/2026 | 14/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thursday | Apply the permission matrix at the API; check roles, ownership, and company scope even when clients call endpoints directly. | 15/10/2026 | 15/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Friday | Review guest/candidate/HR flows, expired sessions, and private routes; fix navigation issues and inspect form responsiveness. | 16/10/2026 | 16/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |

### Deliverables and Reviewed Results

**Required deliverables:**

- A React UI foundation and role-aware access flow.
- A checklist for sign-in, expired sessions, API permissions, and navigation; frontend route guards do not replace server authorization.

**Evidence reviewed on 30 November 2026:** The backend source contains session and authorization logic. R55 records regression results on 30 November for the current version.

[Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Reference Materials

- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
