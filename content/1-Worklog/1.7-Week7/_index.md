---
title: "Week 7 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
---

**Calendar window:** 02/11/2026–08/11/2026

**Topic:** PDF extraction, rubrics, and CV comparison

### Weekly Objectives

Allocate two sessions to PDF content and two to rubrics, snapshots, and concurrent updates. Keep scores as HR decision support; keywords do not establish CV truthfulness.

### Daily Tasks

Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | Review text extraction; create synthetic text, scanned, malformed, and information-poor PDFs to classify input behavior. | 02/11/2026 | 02/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Tuesday | Normalize text and compare excerpts against JD criteria; document context-poor keywords and files needing manual HR review. | 03/11/2026 | 03/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Wednesday | Build weighted rubric editing, validate total weights, warn on empty criteria, and exclude rubrics from public APIs. | 04/11/2026 | 04/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) |
| Thursday | Review rubric-version locking after the first application, per-application snapshots, and concurrent rubric editing during first submission. | 05/11/2026 | 05/11/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Friday | Review scores and HR-facing evidence using synthetic PDFs; document keyword/rule-based limits and deferred NLP/OCR work. | 06/11/2026 | 06/11/2026 | [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt) |

### Deliverables and Reviewed Results

**Required deliverables:**

- A rubric-based extraction/comparison flow and input-file matrix.
- Rubric versioning, snapshots, and validation rules; no unmeasured ML accuracy or CV-veracity claim.

**Evidence reviewed on 30 November 2026:** The reviewed score module and API use keywords/rules. R55 verification evidence is stored in Git; NLP and OCR are not recorded as completed features.

[Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs) · [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)

### Reference Materials

- [Keyword/rubric scoring](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/matching/score.mjs)
- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
