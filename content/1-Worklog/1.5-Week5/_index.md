---
title: "Week 5 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
---

**Topic:** Job publishing, companies, and search filters

### Weekly Objectives

Build publishing and browsing around one data contract. Separate summary cards from details, reserving a session for filters and another for public-data review.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **Job publishing form**<br>• Build the HR form for title, description, requirements, benefits, location, and working hours.<br>• Include publishedAt and applicationDeadline.<br>• Keep publication date separate from the application deadline. | 19/10/2026 | 19/10/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Tuesday | **Job and company data**<br>• Prepare demo companies and multiple positions, including no-experience roles.<br>• Separate company listings from full company profiles. | 20/10/2026 | 20/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/Match-JD-CV)<br>[Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Wednesday | **Job cards and detail pages**<br>• Build compact job cards and full details.<br>• Retain two desktop columns, five rows per page, and a last-page link.<br>• Review access to the last page and readability on narrow screens. | 21/10/2026 | 21/10/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Thursday | **Search and pagination**<br>• Combine search, title/experience filters, and pagination.<br>• Handle empty results, long content, and the Asia/Ho_Chi_Minh timezone. | 22/10/2026 | 22/10/2026 | [Public job contract](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/API_DOCUMENTATION.md) |
| Friday | **Public data scope**<br>• Review list/detail public serializers.<br>• Exclude rubrics, ownerId, and candidate data.<br>• Ensure editing a JD does not reset its publication date. | 23/10/2026 | 23/10/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |

### Achievements

- I completed job publishing and the public job list, details, company views and filters.
- I separated publication date from application deadline and preserved publication date when jobs were edited.
- I learned to restrict the public API to needed fields. Rubrics, owner IDs and candidate records are outside the guest view.
