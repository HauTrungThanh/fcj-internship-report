---
title: "AWS deployment guide"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

### Step 1 — Review the deployment boundary

**Instructions only. No AWS command on this page was run in this report task.** Existing stacks must not be recreated, reseeded or deleted to follow a fresh-lab example. Review account, region, resource names, IAM changes, quota, backup and budget before approval.

The W62 record describes jd-match-cv-demo and an artifact stack in ap-southeast-1. API 512 MB/30 s, worker 512 MB/60 s, Node22/x86_64, two GSIs scope/secondary with projection ALL, Streams KEYS_ONLY. CV/logo bucket private, artifact lifecycle 30 days, logs seven days, three alarms with no actions. Account concurrency was 10 at observation; this is not proof of supporting 500 simultaneous users.

### Step 2 — Authenticate safely after approval

For a configured SSO profile, use aws sso login. For a personal Console-backed temporary session, follow AWS CLI aws login documentation. Do not create root access keys or put credentials into this report. Verify account identity in your private terminal; do not publish its full output.

```powershell
aws login --profile jdmatch-deploy --region ap-southeast-1
aws sts get-caller-identity --profile jdmatch-deploy --region ap-southeast-1
```

### Step 3 — Build and validate locally

```powershell
npm.cmd run check
npm.cmd run package:aws
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

The package excludes .local, personal CVs and credentials. Confirm actual package contents and hash; do not assume a new build matches W62.

### Step 4 — Prepare a fresh approved lab, not an existing stack

The following commands can create billable resources and IAM roles. Run only after reviewing the named resources and cost. Use stack/bucket names for your own approved lab. The source guide contains guided parameters and recovery details.

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name jd-match-cv-artifacts --region ap-southeast-1 --profile jdmatch-deploy
sam deploy --guided --template-file infra/template.yaml --profile jdmatch-deploy --region ap-southeast-1 --no-execute-changeset
```

Choose the created artifact bucket, unique TableName/CvBucketName where needed, AdminEmail for a fictional lab account, EnableAsyncReview=true, EnableMeasurement=false, 512 MB, x86_64, logs seven days. AdminEmail is not an AWS credential. Inspect the generated change set before execution; acknowledge CAPABILITY_IAM only after reviewing scoped roles. Existing stacks use previous parameters, separate code/data rollback, and a reviewed change set rather than this fresh-stack recipe.

Execute only the exact reviewed change set in the AWS CloudFormation console. After stack completion, read FunctionUrl and CvBucketName outputs. Bootstrap accounts are seeded separately; the template does not take a plaintext admin password.

### Step 5 — Seed only the dedicated lab after approval

```powershell
$env:AWS_PROFILE = 'jdmatch-deploy'
$env:AWS_REGION = 'ap-southeast-1'
node scripts/seed-aws.mjs --table YOUR_APPROVED_LAB_TABLE --bucket YOUR_APPROVED_CV_BUCKET --admin-email hr.admin@jdmatch.example --seed-demo
```

Replace both placeholders with outputs of your dedicated lab. Seed writes fictional jobs/accounts and stores random web credentials locally under protected permissions. Do not print/share the access file or use it as an AWS password. Repeated seed does not reset existing passwords. Never run seed against shared/production data without separate review.

### Step 6 — Observe, then validate

In Singapore: CloudFormation → Stacks → lab stack → Events/Resources/Outputs. Lambda → Functions → API/worker → Monitor → View CloudWatch logs. DynamoDB → Tables → table → Indexes/Exports and streams. S3 → approved buckets → Permissions/Properties; do not open real CV objects for evidence. CloudWatch → Alarms → All alarms. SQS → failure queue → Monitoring; preserve records before recovery. Billing and Cost Management → Budgets/Cost Explorer, accounting for data delay.

Missing alarm actions mean no operational email is delivered automatically; budget email is separate. Stream failure SQS holds metadata, not a guaranteed CV payload. DynamoDB Streams has limited retention; investigate source state before replay.

### References

- [Deployment instructions and parameters](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [W62 scoped update evidence](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
- [SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
