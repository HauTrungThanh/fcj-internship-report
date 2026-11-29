# FCAJ Compliance Report

Review date: **30/11/2026, Asia/Ho_Chi_Minh**. Source baseline: `c49d6013b9339beee033cfb09bf97e6690180511`. Local branch: `content/personalize-fcaj-report`.

**Not ready for final submission.** Content was personalized without redesign. Source checks passed; Hugo build and visual regression are blocked. Personal attendance, publication and reflection evidence remain missing. No AWS deployment, remote push, publication, Portal submission or retrospective evidence fabrication occurred.

PASS below applies only to the scope explicitly stated in its Notes. It does not certify the whole internship.

| Requirement | Official Source | Report Location | Evidence | Status | Notes |
|---|---|---|---|---|---|
| Student information | https://hcm-rules.awsfcaj.com/project/content | content/_index.md and _index.vi.md | User-confirmed name, phone, university, major, duration | PARTIAL | Email/avatar missing; class retained as requested, must be updated before submission. |
| Twelve weekly pages | https://hcm-rules.awsfcaj.com/project/content | content/1-Worklog/1.1-Week1 through 1.12-Week12 | report-source-check.json: 24 paired weekly pages | PASS | Structural scope only; not twelve completed weeks. |
| Daily Worklog, five-column template | https://hcm-rules.awsfcaj.com/scoring/attentions | Each weekly page | Offline source check; R55/W62/Git links in weeks 10–11 | PARTIAL | Weeks 1–9 and several other dates unverified. Future dates remain Planned. A compiled outline does not establish daily logging at the time. |
| Authentic execution vs recording dates | https://hcm-rules.awsfcaj.com/project/content | Worklog index and weekly evidence sections | Git metadata 28–29/11; R55/W62 on 30/11 | PASS | Content explicitly separates source dates and report compilation date. No commit dates changed. |
| Internship duration | https://hcm-rules.awsfcaj.com/project/requirement | Home/Worklog/summary | User supplied 21/09–21/12/2026 | PARTIAL | End date is future at review time. Twelve-page grouping plus 14–21/12 wrap-up needs supervisor confirmation; attendance not established. |
| Relevant references | https://hcm-rules.awsfcaj.com/scoring/attentions | References in every week and technical section | HTTPS references and pinned project paths checked offline | PARTIAL | References compiled now do not prove historical study. Not every external URL availability has been network-checked. |
| Project-specific proposal | https://hcm-rules.awsfcaj.com/project/content | content/2-Proposal, EN/VI | Eight numbered sections, project source, source check | PASS | Content structure and project alignment only. Target features are labeled separately. |
| Scope and problem | https://hcm-rules.awsfcaj.com/project/standard | Proposal sections 1–2; Workshop overview | Guest/candidate/company-scoped HR flows in source | PASS | No automated CV truth verification or hiring decision claimed. |
| At least three AWS services | https://hcm-rules.awsfcaj.com/project/requirement | Proposal/Workshop overview | W62 records Lambda, S3, DynamoDB plus operational services | PARTIAL | Derived from existing records; no new live AWS verification in this task. |
| AWS service/icon/flow accuracy | https://hcm-rules.awsfcaj.com/project/standard | static/images/jd-match-cv/current-architecture-draft.svg | Source/W62, unchanged AWS icon asset bytes from project | PARTIAL | Current package version not reverified; diagram is explicitly AI-assisted draft, not final/student-authored evidence. |
| Personally designed and understood architecture | https://hcm-rules.awsfcaj.com/scoring/workshop | Diagram caption; missing-input list | AI assistance disclosed | NEED USER INPUT | Student must personally review/redraw, explain each connection, and provide final draw.io XML. No false authorship claim. |
| Current production vs local/target/future | https://hcm-rules.awsfcaj.com/scoring/workshop | Proposal section 4; Workshop overview/validation | Local 2390f68 vs cloud application 5f3bf15 | PASS | Records distinguished; R54/R55 are not claimed deployed. No NLP/semantic accuracy invented. |
| Three technical blogs | https://hcm-rules.awsfcaj.com/scoring/attentions | content/3-BlogsPosted, three EN/VI draft pairs | Original technical drafts with references | PARTIAL | Published URLs/dates/screenshots missing. Drafts do not satisfy publication requirement. Student must edit and publish authentic work. |
| At least three personal events | https://hcm-rules.awsfcaj.com/scoring/attendance | content/4-EventParticipated, three paired forms | No confirmed personal event evidence | MISSING | Not counted as attendance. No event or check-in image from Kiệt used. |
| Event details and clear-face check-in | https://hcm-rules.awsfcaj.com/project/content | Event 1–3 forms | Name/date/location/role/lessons/photo placeholders | NEED USER INPUT | Authentic personal data/photos needed; registration alone is not attendance proof. |
| Office attendance | https://hcm-rules.awsfcaj.com/scoring/attendance | Missing-input list | None supplied | MISSING | Rules mention 10 office sessions or accepted booking criteria (20+ bookings and at least 6 slots); confirm application with program. |
| Reproducible workshop | https://hcm-rules.awsfcaj.com/project/requirement | content/5-Workshop, six paired chapters | Actual README/scripts/template and pinned revision | PARTIAL | Commands/guide supplied; full clean-environment reproduction has not been run in this task. |
| Prerequisites/setup/deployment | https://hcm-rules.awsfcaj.com/project/standard | Workshop 5.2–5.4 | CLI/SAM/authentication/packaging/parameter/seed instructions | PARTIAL | Fresh lab separated from existing stacks; approval before billable actions. No deployment executed. |
| Step-by-step screenshots | https://hcm-rules.awsfcaj.com/project/standard | Workshop 5.3 evidence section | No new screenshots supplied | MISSING | No fabricated Console/UI evidence. |
| Live demo/video | https://hcm-rules.awsfcaj.com/scoring/workshop | Workshop 5.5 | Production URL from W62 | NOT VERIFIED | Current availability/authenticated demo not checked; video missing. No new cloud requests made. |
| Testing and measurement | https://hcm-rules.awsfcaj.com/project/standard | Workshop 5.5 | Pinned R55 77 tests/CI; W62 16 public checks | PARTIAL | Existing project results, not report tests or full cloud CV/HR/worker E2E. |
| Logs/metrics/alerts | https://hcm-rules.awsfcaj.com/project/content | Workshop 5.4–5.5 | W62 Lambda REPORT sample, logs and three alarms | PARTIAL | Alarms have no notification actions; worker recovery drill and full end-to-end monitoring evidence incomplete. |
| IAM/least privilege/private S3 | https://hcm-rules.awsfcaj.com/project/standard | Proposal risks; Workshop prerequisites/deployment | Source roles, private bucket, app authorization, W62 scoped IAM update | PARTIAL | Not a complete cloud security audit. Dedicated deploy identity needs confirmation; no new permissions granted. |
| Well-Architected review | https://hcm-rules.awsfcaj.com/scoring/workshop | Workshop 5.5 | Explicit pillar table and remaining work | PARTIAL | Reliability/load/recovery observations incomplete; no assumed performance or sustainability outcome. |
| Cost estimate and optimization | https://hcm-rules.awsfcaj.com/project/standard | Proposal section 6; Workshop 5.5 | Dated Singapore model and usage sample with exclusions | PARTIAL | Calculator share/export missing. Subtotal is not full current-system cost/Billing; no measured savings claimed. |
| AWS Pricing Calculator | https://hcm-rules.awsfcaj.com/project/requirement | Proposal budget/Workshop validation | Link to tool only | MISSING | Need scenario-specific share/export, not a generic homepage as evidence. |
| Cleanup and retained charges | https://hcm-rules.awsfcaj.com/project/standard | Workshop 5.6 | Ordered plan, Retain/lifecycle/shared-data checks | PARTIAL | Documentation supplied; actual cleanup not requested or executed. |
| Self-assessment ratings and examples | https://hcm-rules.awsfcaj.com/project/content | content/6-Self-evaluation | Template-style 12-row table, all ratings unselected | NEED USER INPUT | Student chooses Good/Fair/Average and supplies authentic strengths/limits/examples. |
| Personal sharing/feedback | https://hcm-rules.awsfcaj.com/project/content | content/7-Feedback | Personalized technical prompts; explicit missing reflections | NEED USER INPUT | No copied mentor/team/benefit experiences. Satisfaction/recommendation needs personal confirmation. |
| Bilingual content | https://hcm-rules.awsfcaj.com/project/standard | Entire content tree | 33 EN + 33 VI pages; pair/order/reference checks | PARTIAL | Source structure/statuses aligned and text reviewed; rendered switcher/navigation not verified. |
| Template and design preserved | https://github.com/thienluhoan/fcj-workshop-template | themes/layouts/default static/config/workflow | Source checker: no protected tracked diff; only new content SVG/README | PASS | Source preservation only. Original seven group titles/order retained; no visual regression claim. |
| Build validation | https://github.com/thienluhoan/fcj-workshop-template | docs/BUILD_NOTES.md | Application Control error on Hugo version | NOT VERIFIED | No successful Hugo build, server, generated link/404 check or screenshot comparison. |
| Evidence integrity | https://hcm-rules.awsfcaj.com/project/content | All sections/status docs | Placeholders, pinned sources, local/cloud boundaries | PASS | No backdating, copied check-in photos, fake logs, publication URLs or model metrics. Source guard is not a comprehensive security audit. |
| Individual Portal submission | https://hcm-rules.awsfcaj.com/instructions/fcaj-submission | README/checklist | Instructions read; no submission performed | MISSING | Student must supply report/workshop URL and submit after review. |
| Group summary .md | https://hcm-rules.awsfcaj.com/instructions/fcaj-submission | Missing-input list | Not prepared as final submission | MISSING | ≤2 MB, no images; Problem Statement, Proposed Solution, End-to-End Workflow, Additional (Optional), Cost. |
| Architecture .xml | https://hcm-rules.awsfcaj.com/instructions/fcaj-submission | Missing-input list | SVG draft is not acceptable replacement | MISSING | draw.io export ≤5 MB; final diagram personally completed with official icons. |
| Team/student metadata | https://hcm-rules.awsfcaj.com/instructions/fcaj-submission | Missing-input list | Name/university supplied | NEED USER INPUT | Student ID/email/team name/representative still needed; group 1–5 persons per source. |
| Attitude/style/bonus | https://hcm-rules.awsfcaj.com/scoring/bonus | Not self-scored | No personal attendance/mentor evidence | NOT VERIFIED | Do not infer full attitude/attendance/bonus from repository outcomes. |

## Source inconsistencies and open checks

Official scoring pages have inconsistent headings/totals; submission text includes a contradictory line about three attempts while repeatedly specifying one. Do not infer permission to resubmit or calculate a grade from these inconsistencies. Confirm with program staff and the actual submission portal.

The runtime gate remains blocked by Windows Application Control. Source-level PASS cannot satisfy the full Definition of Done. Run Hugo and browser checks on an approved installation before final acceptance.

## Evidence files

- `docs/verification/report-source-check.json` — offline checks only.
- `docs/BUILD_NOTES.md` — actual blocker and unverified runtime/visual checks.
- `docs/CONTENT_STATUS.md` — user input and execution evidence still needed.
- `docs/CHANGED_FILES.md` — file list and protected diff.
- `docs/SOURCES.md` — official routes, source revision, evidence boundaries.
