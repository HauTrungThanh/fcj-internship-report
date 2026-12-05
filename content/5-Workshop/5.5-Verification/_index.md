---
title: "Acceptance checks and cost estimates"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 5.5. </b> "
---

### 5.5.1. Acceptance results

| Scope | Recorded result |
|---|---|
| Local run | A clean copy of commit `0dd11ef` built successfully, produced a Lambda package and passed SAM validation. The local page returned HTTP 200 and listed **Frontend Developer Intern — Mạch số Studio**. |
| AWS checks, 30 November 2026 | Stack `jd-match-cv-demo` reached `UPDATE_COMPLETE`. All 16 read checks passed, including the homepage, job data and denial of guest access to private APIs. This run did not test load. |
| Application workflow | The candidate and recruiter workflow is recorded separately in [section 5.4.7]({{< relref "5-Workshop/5.4-AWS/5.4.7-end-to-end" >}}), with the outcome and limitations of each run. |

For a new deployment, check that both stacks reach **CREATE_COMPLETE**, the **FunctionUrl** opens the website with sample data, the candidate can submit an application, and the recruiter can update the correct application so the candidate sees the new status. For asynchronous review, record **completed** or **manual**. If the status remains **pending**, see [section 5.4.8]({{< relref "5-Workshop/5.4-AWS/5.4.8-operations" >}}).

**Local checks, 2 December 2026.** The PowerShell capture shows **77 passes and 0 failures** from `npm.cmd run check`.

![PowerShell results: 77 tests passed, 0 failed](../../images/jd-match-cv/workshop/5-5-powershell-test-results-2026-12-02.png)

The `npm.cmd run check:security` command scanned **173 files** and returned no findings within its scope.

![PowerShell results: 173 files checked, empty findings list](../../images/jd-match-cv/workshop/5-5-powershell-source-scan-2026-12-02.png)

The [1 December 2026 record](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-12-01-local-check-record.txt) separately documents source checks, packaging and SAM validation on revision `f606681`.

### 5.5.2. Recorded AWS costs

The **Billing screenshot from 1 December 2026** shows **USD 0.00 for December to date** and **USD 0.03 for the previous month** on the account dashboard. At **4:53 PM Vietnam time**, the **Bills** page showed a **Pending** November bill with an estimated total of **USD 0.00**. These are provisional account figures. They do not isolate JD Match CV spending.

![Billing on 1 December 2026: USD 0.00 month to date and USD 0.03 last month](../../images/jd-match-cv/cost/billing-summary-values-2026-12-01.png)

The [Cost Explorer export saved on 30 November 2026](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) contains details for **29 November UTC** in **Singapore**. The table covers every service with a usage row in the export, using **Unblended cost**. No detailed rows had appeared for 30 November in the saved data. The [Project tag export](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-project-tag-cost.json) did not isolate the project.

| Service | Main recorded usage | Cost (USD) |
|---|---|---:|
| AWS Lambda | 242 requests; 17.023 GB-seconds | 0.00 |
| Amazon DynamoDB | 838 read units, 719 write units, 1 Streams request and storage usage | 0.00 |
| Amazon S3 | 31 Tier 1 requests, 189 Tier 2 requests and data transfer | 0.00 |
| Amazon CloudWatch | Alarm and log usage | 0.00 |
| Amazon SQS | 17 requests | 0.00 |
| AWS CloudFormation | 42 resource operations | 0.00 |
| **Singapore export total (Estimated)** | | **0.00** |

### 5.5.3. Cost to keep the system running

**Running without visitors: about USD 0.64 per month** before allowances. This assumes **1 GB of DynamoDB Standard** (USD 0.285), **2.1 GB of S3 Standard** (USD 0.0525) and **3 CloudWatch alarm metrics** (USD 0.30). Lambda charges for invocations; the idle model assumes no new invocations, transfer, reads or writes during the month.

**Running with the MVP workload:** The [30 November 2026 AWS Pricing Calculator estimate](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) gives **USD 0.00 upfront, USD 2.08 per month and USD 24.96 over 12 months** at constant usage. This configuration includes the CV worker, 100,000 web/API requests and 1,000 worker invocations per month. It is a separate scenario from the browsing model in section 5.5.4.

| Service | Monthly cost (USD) |
|---|---:|
| Web/API Lambda | 0.19 |
| CV review Lambda | 0.02 |
| DynamoDB | 0.42 |
| S3 | 0.08 |
| CloudWatch | 0.77 |
| SQS | 0.00 |
| Internet data transfer | 0.60 |
| **Calculator total** | **2.08** |

The costs in the **Monthly Cost** column of the AWS Pricing Calculator estimate add up to **USD 2.08 per month**. For example, Internet data transfer costs **5 GB × USD 0.12/GB = USD 0.60 per month**.

![AWS Pricing Calculator: USD 2.08 monthly and USD 24.96 over 12 months](../../images/jd-match-cv/cost/calculator-estimate-totals-2026-11-30.png)

[Service cost column in Calculator](../../images/jd-match-cv/cost/calculator-monthly-cost-column-2026-11-30.png) · [Original CSV](../../images/jd-match-cv/cost/2026-11-30-calculator-export.csv) · [Estimate configuration and assumptions](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/COST_ESTIMATION_2026-11-30.md).

### 5.5.4. Cost as visits increase

The model assumes one burst of job browsing per day for **30 days**. One visit generates **5 Lambda requests** for the page, assets and API, **2 DynamoDB read units**, approximately **250 kB of responses** and **25 kB of logs**. Each Lambda request takes **200 ms at 512 MB**. These are budgeting assumptions. Actual requests depend on the browser cache and what users do.

| Singapore on-demand price | Rate (USD) | AWS source |
|---|---:|---|
| Lambda x86 | 0.20 per million requests; 0.0000166667 per GB-second | [AWS Price List — Lambda](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSLambda/current/ap-southeast-1/index.json) |
| DynamoDB Standard | 0.1425 per million read units; 0.285 per GB-month of storage | [AWS Price List — DynamoDB](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/ap-southeast-1/index.json) |
| S3 Standard | 0.025 per GB-month | [AWS Price List — S3](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/ap-southeast-1/index.json) |
| CloudWatch | 0.70 per GB of ingested logs; 0.03 per GB-month retained; 0.10 per standard alarm metric per month | [AWS Price List — CloudWatch](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonCloudWatch/current/ap-southeast-1/index.json) |
| Internet data transfer | 0.12 per GB (USD 0.60 for 5 GB) | [30 November AWS Pricing Calculator estimate](https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8) |

The estimate uses the rates in the table above. Service rates come from the **AWS Price List** as of **5 December 2026**. The Internet data transfer rate comes from the **AWS Pricing Calculator** estimate: **USD 0.60 divided by 5 GB**. The model uses the first paid rates before Free Tier, credits and tax. Each visit adds Lambda request and runtime charges, DynamoDB reads, Internet transfer and CloudWatch Logs with seven days of retention. **Monthly total = baseline cost + cost per visit × visits per burst × 30**.

| Visits per burst | Lambda requests/month | Added per burst (USD) | Added per month vs. idle (USD) | Monthly total (USD) |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0.0000 | 0.00 | **0.64** |
| 500 | 75,000 | 0.0286 | +0.86 | **1.49** |
| 1,000 | 150,000 | 0.0571 | +1.71 | **2.35** |
| 5,000 | 750,000 | 0.2857 | +8.57 | **9.21** |

Totals are rounded after addition. The model prices the full browsing workload under these assumptions. It excludes CV submissions and processing, retries, additional data and out-of-scope services. See [the inputs and calculation by service](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-12-05-web-traffic-model.json).

### 5.5.5. Overload risk during a burst

The model spreads each burst evenly over **one second**. Estimated Lambda concurrency is **requests per second × 0.2 seconds**. The [AWS default quota](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html) is **1,000 concurrent executions** shared across an account and Region, with a nominal limit of **10,000 requests per second**. The stack's actual quota and available concurrency were not confirmed for this assessment.

| Visits in one second | Requests/second | Estimated Lambda concurrency | Assessment against default limits |
|---:|---:|---:|---|
| 500 | 2,500 | 500 | Below nominal limits; load testing is needed to confirm performance. |
| 1,000 | 5,000 | 1,000 | Reaches the concurrency limit, with no headroom for slower requests or a worker sharing capacity. |
| 5,000 | 25,000 | 5,000 | Exceeds both limits. **HTTP 429** responses are likely if the default limits apply. |

Spreading the same visits over a day lowers peak load, while the estimated bill still depends on total usage. A tighter burst, Lambda cold starts or traffic concentrated on a DynamoDB partition can worsen performance. AWS documents [Lambda scaling rates](https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html) and [DynamoDB On-Demand scaling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html). Establishing the site's capacity requires a load test in a separate environment that records p95 latency, error rate, Lambda `Throttles` and throttled DynamoDB reads.

For the MVP, Lambda and DynamoDB On-Demand reduce the need to reserve capacity in advance. Static asset caching can reduce Lambda requests, and log retention controls storage costs. The recorded **USD 5/month** AWS Budget is an account alert threshold. The 5,000-visit daily scenario exceeds it before CV traffic.
