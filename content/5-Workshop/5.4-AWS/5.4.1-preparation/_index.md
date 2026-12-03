---
title: "Prepare the AWS Management Console"
date: 2026-12-02T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Sign in and select the region

Open the [AWS Management Console](https://console.aws.amazon.com/) and sign in to your assigned lab account. Check the account name in the top right. Open the Region menu next to it and choose **Asia Pacific (Singapore)**, **ap-southeast-1**. Use the same account and region in the console and CloudShell throughout the lab.

![AWS Console region menu showing Asia Pacific (Singapore)](../../../images/jd-match-cv/workshop/annotated/5-4-1-console-singapore-region.png)

### 2. Choose names for your two stacks

Find **CloudFormation** in the top search bar.

![Select CloudFormation in the search results](../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

Open **Stacks** in the left menu. Note the two names you will use:

| Resource | Example name |
| --- | --- |
| Artifact stack | **jd-match-cv-artifacts** |
| Application stack and DynamoDB table | **jd-match-cv-demo** |

If either stack exists or **DynamoDB → Tables** already contains **jd-match-cv-demo**, give both names a suffix such as **-practice01**. Reuse those exact names in the following steps.

Next: [5.4.2 — Build and package locally]({{< relref "5-Workshop/5.4-AWS/5.4.2-package" >}}).
