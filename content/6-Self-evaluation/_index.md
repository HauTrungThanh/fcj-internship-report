---
title: "Self-Assessment"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 6. </b> "
---

During my internship at **Amazon Web Services Viet Nam Company Limited**, as part of the **Workforce Bootcamp - First Cloud AI Journey** program from **21 September 2026** to **21 December 2026**, I helped build **JD Match CV**, a recruitment system for publishing jobs, managing applications, and comparing CVs with job requirements. It gave me a chance to apply what I study in **Information Technology** at the **University of Management and Technology Ho Chi Minh City - UMT** to an application running on AWS. This assessment reflects my work through **3 December 2026**.

What I enjoyed most was following an application from the moment a candidate selected and submitted a CV to the moment a recruiter updated its status and the candidate saw the result. Reviewing that flow in the deployed interface while updating the evidence on 2 December helped me see why each technical decision mattered: CV files are stored privately in Amazon S3, while application records are kept in Amazon DynamoDB. Working on access control taught me why removing the company filter only simplifies the interface. The server still needs to check that recruiters can view applications only for the companies they manage.

I am pleased with how the deployment guide takes readers from the source code to a working website on AWS, then shows them how to clean up the lab. Reviewing the steps uncovered an easy detail to miss: both stacks can show `DELETE_COMPLETE` while the artifact bucket still exists because of its retention policy. That taught me that responsibility for a system continues after it goes live. The table below records my assessment, including areas where I still need practice.

| No. | Criteria | Description | Good | Fair | Average |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------ | ---- | ---- | ------- |
| 1 | **Professional knowledge & skills** | Understanding of the field, applying knowledge in practice, proficiency with tools, work quality | ✅ | ☐ | ☐ |
| 2 | **Ability to learn** | Ability to absorb new knowledge and learn quickly | ☐ | ✅ | ☐ |
| 3 | **Proactiveness** | Taking initiative, seeking out tasks without waiting for instructions | ☐ | ✅ | ☐ |
| 4 | **Sense of responsibility** | Completing tasks on time and ensuring quality | ✅ | ☐ | ☐ |
| 5 | **Discipline** | Adhering to schedules, rules, and work processes | ✅ | ☐ | ☐ |
| 6 | **Progressive mindset** | Willingness to receive feedback and improve oneself | ✅ | ☐ | ☐ |
| 7 | **Communication** | Presenting ideas and reporting work clearly | ☐ | ✅ | ☐ |
| 8 | **Teamwork** | Working effectively with colleagues and participating in teams | ✅ | ☐ | ☐ |
| 9 | **Professional conduct** | Respecting colleagues, partners, and the work environment | ✅ | ☐ | ☐ |
| 10 | **Problem-solving skills** | Identifying problems, proposing solutions, and showing creativity | ☐ | ✅ | ☐ |
| 11 | **Contribution to project/team** | Work effectiveness, innovative ideas, recognition from the team | ✅ | ☐ | ☐ |
| 12 | **Overall** | General evaluation of the entire internship period | ✅ | ☐ | ☐ |

### Areas for Improvement

- I need to verify each recruiter account's access more thoroughly. Screenshots show what users do in the interface; server checks show whether requests outside a recruiter's company are rejected.
- When I run into a problem, I will document how to reproduce it, what I expected, and the relevant logs before asking mentors or discussing it with the team. This will also help me propose the next check myself.
- When writing documentation, I want to ask someone new to the lab to read it. If they have to guess which screen to open, what to enter, or where to look for the result, that is what I will fix first.
