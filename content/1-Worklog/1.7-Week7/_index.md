---
title: "Week 7 Worklog"
date: 2026-11-30T00:00:00+07:00
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
---

**Topic:** PDF extraction, rubrics, and CV comparison

### Weekly Objectives

Allocate two sessions to PDF content and two to rubrics, snapshots, and concurrent updates. Keep scores as HR decision support; keywords do not establish CV truthfulness.

### Daily Tasks

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Monday | **PDF input cases**<br>• Review text extraction.<br>• Create synthetic text, scanned, malformed, and information-poor PDFs to classify input behavior. | 02/11/2026 | 02/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Tuesday | **Evidence by criterion**<br>• Normalize text and compare excerpts against JD criteria.<br>• Document context-poor keywords and files needing manual HR review.<br>• Mark criteria without evidence so recruiters know when manual review is needed. | 03/11/2026 | 03/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Wednesday | **Scoring weights**<br>• Build weighted rubric editing, validate total weights, warn on empty criteria, and exclude rubrics from public APIs. | 04/11/2026 | 04/11/2026 | [Keyword/rubric scoring](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/matching/score.mjs) |
| Thursday | **Rubric versions**<br>• Review rubric-version locking after the first application, per-application snapshots, and concurrent rubric editing during first submission. | 05/11/2026 | 05/11/2026 | [Application API](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs) |
| Friday | **Scoring review**<br>• Review scores and HR-facing evidence using synthetic PDFs.<br>• Document keyword/rule-based limits and deferred NLP/OCR work.<br>• Trace scores back to CV excerpts and record cases where keywords can be misleading. | 06/11/2026 | 06/11/2026 | [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |

### Achievements

- I created a text extraction and weighted rubric workflow with synthetic PDFs to check input handling.
- I associated the rubric revision with each submission so recruiters can explain and verify the result.
- I learned that missing evidence is not evidence of missing skills. Scanned PDFs and ambiguous text still need review; this version did not use OCR or NLP.
