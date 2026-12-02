---
title: "Monitor and troubleshoot"
date: 2026-11-30T00:00:00+07:00
weight: 9
chapter: false
pre: " <b> 5.4.9. </b> "
---

### 1. Open the log for the test window

In **Lambda → Functions**, open the worker. Choose **Monitor → View CloudWatch logs**. In **Log streams**, pick the row whose **Last event time** matches the test window. The screenshot marks **04:32:21 UTC** and **1 week** retention.

![Retention and last event time of the log stream](../../../images/jd-match-cv/workshop/annotated/5-4-9-log-streams.png)

Under **Log events**, read **START** and **END** around the synthetic CV submission. The screenshot shows **04:32:20.856Z** and **04:32:21.951Z**. Open **REPORT** in the Console to read Duration, Billed Duration, and Max Memory Used. Record Init Duration when present.

![START and END in CloudWatch Log events](../../../images/jd-match-cv/workshop/annotated/5-4-9-log-events.png)

Compare `reviewedAt=04:32:21.891Z` and `reviewState=completed` in section 5.4.8. The success log has no application ID, so correlate using timestamps.

### 2. Check the three alarms

In **CloudWatch → Alarms → All alarms**, filter by stack name. Open **review-errors**, **review-backlog**, and **review-dead-letters**. The screenshot marks the **OK** states at capture time.

![Alarm list on the left with OK states](../../../images/jd-match-cv/workshop/annotated/5-4-9-alarms.png)

Choose **review-errors → Details**. Check **Threshold: Errors > 0** within five minutes and **Actions: No actions**. State changes will not send notifications until an action is configured.

![Errors threshold and Actions: No actions](../../../images/jd-match-cv/workshop/annotated/5-4-9-alarm-details.png)

Compare the remaining thresholds in each alarm’s **Details** tab:

| Alarm | Template threshold |
| --- | --- |
| `review-errors` | Lambda Errors Sum > 0 in one 300-second period |
| `review-backlog` | IteratorAge Maximum > 120,000 ms over three 60-second periods |
| `review-dead-letters` | SQS ApproximateNumberOfMessagesVisible Maximum > 0 within 60 seconds |

With `TreatMissingData=notBreaching`, **OK** can appear without traffic. Check backlog, queue depth, and application status when investigating the worker.

### 3. Troubleshoot by layer

| Symptom | Inspect first | Response |
| --- | --- | --- |
| Expired CLI / deployment AccessDenied | Identity, profile, region, session, deploy permissions | Sign in again or request scoped permissions; no account-wide wildcard shortcut |
| Stack rollback | First relevant resource error, name collision, quota | Fix the cause and review the next change set |
| API data failure | Table and API role named in the existing deployment outputs | Compare read-only configuration and logs; do not seed or change shared data |
| API transaction failure | Item actions/ConditionCheckItem and concurrency conditions | Inspect policy and logs; preserve concurrency checks |
| Pending CV | Async flag, mapping/filter, stream, worker logs, S3 GetObject | Fix cause; check record availability before recovery |
| Manual CV | Readable text and document format | Human review; not automatically an infrastructure fault |
| Failure queue message | Error, record age, source item | Preserve investigation data; metadata is not a replayable CV payload |

### 4. Costs, rollback, and lab cleanup scope

Use **Billing and Cost Management → Budgets / Cost Explorer** after data refresh. The existing account's USD 5 budget is an alert, not a spending cap. State account/region scope and billing delay with any cost result. No budget or resource is created by this report.

If an update breaks acceptance checks, restore the preserved code/template through the reviewed rollback plan while retaining application data. Code rollback does not restore changed data. Verify old packages still exist despite the artifact bucket's 30-day lifecycle.

Section [Lab resource cleanup]({{< relref "5-Workshop/5.6-Cleanup" >}}) describes how to reach the CloudFormation **Delete** confirmation dialog for a verified lab stack and then stop. It does not cover the website stack, does not confirm deletion, and does not claim that any resource was deleted. Retained buckets, objects, logs, and alarms can continue to incur charges.

**Acceptance:** logs/metrics tied to the test, understood error and recovery limits, and recorded retained resources. Historical measurements and costs remain under [Verification, monitoring, and costs]({{< relref "5-Workshop/5.5-Verification" >}}).

### References

- [Viewing Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
- [CloudWatch — CloudJourney](https://000008.awsfcaj.com/vi/)
- [CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [AWS Budgets — CloudJourney](https://000007.awsfcaj.com/vi/)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Deleting a CloudFormation stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
