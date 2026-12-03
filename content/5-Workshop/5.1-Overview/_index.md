---
title: "Workshop overview"
date: 2026-11-30T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
---

Run the same source in two environments:

| Environment | Website | Data |
| --- | --- | --- |
| Local | Node.js serves frontend and API | SQLite and local files |
| AWS | Lambda serves frontend and API through a Function URL | DynamoDB and private S3 |

The **jd-match-cv-artifacts** stack creates the deployment bucket. The **jd-match-cv-demo** stack creates the website, data stores and **DynamoDB Streams → review Lambda** flow, with SQS for failed records. Each environment has its own sample data.

**You're done when:** the local site shows sample jobs; your two AWS stacks reach **CREATE_COMPLETE**; the URL in **Outputs** opens the site; a candidate submits a PDF and sees the status after a recruiter updates it.

Start at [5.2 — Prerequisites]({{< relref "5-Workshop/5.2-Prerequisites" >}}).
