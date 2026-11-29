---
title: "Hướng dẫn triển khai AWS"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4. </b> "
---

### Bước 1 — Rà phạm vi triển khai

**Chỉ hướng dẫn; task báo cáo này không chạy lệnh AWS.** Không tạo lại, seed lại hoặc xóa stack đang dùng để làm theo ví dụ lab mới. Rà account/region/tên tài nguyên/IAM/quota/backup/ngân sách trước duyệt.

W62 ghi jd-match-cv-demo và stack artifact tại ap-southeast-1. API 512 MB/30 s, worker 512 MB/60 s, Node22/x86_64; hai GSI scope/secondary, projection ALL; Streams KEYS_ONLY. Bucket CV/logo private, artifact lifecycle 30 ngày, logs 7 ngày, ba alarm chưa có actions. Quota account ghi nhận 10 tại lúc quan sát; chưa chứng minh phục vụ 500 người đồng thời.

### Bước 2 — Đăng nhập an toàn sau duyệt

Profile SSO đã cấu hình dùng aws sso login. Phiên tạm thời từ Console cá nhân theo tài liệu aws login. Không tạo root access key hoặc ghi credential vào báo cáo. Xác minh danh tính ở terminal riêng, không công khai toàn bộ output.

```powershell
aws login --profile jdmatch-deploy --region ap-southeast-1
aws sts get-caller-identity --profile jdmatch-deploy --region ap-southeast-1
```

### Bước 3 — Build và validate local

```powershell
npm.cmd run check
npm.cmd run package:aws
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

Gói loại .local, CV cá nhân và credentials. Kiểm tra nội dung/hash thật, không tự coi build mới khớp W62.

### Bước 4 — Chuẩn bị lab mới đã duyệt, không áp vào stack đang dùng

Các lệnh sau có thể tạo tài nguyên tính phí và IAM role. Chỉ chạy sau review tài nguyên/chi phí; dùng tên stack/bucket đúng lab của mình. Tài liệu nguồn có các tham số guided và cách khôi phục.

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name jd-match-cv-artifacts --region ap-southeast-1 --profile jdmatch-deploy
sam deploy --guided --template-file infra/template.yaml --profile jdmatch-deploy --region ap-southeast-1 --no-execute-changeset
```

Chọn artifact bucket vừa tạo, TableName/CvBucketName riêng khi cần, AdminEmail giả cho lab, EnableAsyncReview=true, EnableMeasurement=false, 512 MB, x86_64, logs 7 ngày. AdminEmail không phải credential AWS. Rà change set trước execute; chỉ chấp thuận CAPABILITY_IAM sau khi đọc role có giới hạn. Stack hiện có giữ tham số trước đó, rollback code/data riêng và change set đã review thay vì công thức tạo mới này.

Chỉ execute đúng change set đã duyệt tại AWS CloudFormation Console. Khi stack hoàn tất, đọc output FunctionUrl/CvBucketName. Bootstrap account seed riêng; template không nhận plaintext admin password.

### Bước 5 — Chỉ seed lab riêng sau duyệt

```powershell
$env:AWS_PROFILE = 'jdmatch-deploy'
$env:AWS_REGION = 'ap-southeast-1'
node scripts/seed-aws.mjs --table YOUR_APPROVED_LAB_TABLE --bucket YOUR_APPROVED_CV_BUCKET --admin-email hr.admin@jdmatch.example --seed-demo
```

Thay hai placeholder bằng output lab riêng. Seed ghi tin/account giả, mật khẩu web ngẫu nhiên lưu local có quyền bảo vệ. Không in/chia sẻ file truy cập hoặc dùng làm mật khẩu AWS. Seed lại không reset password hiện có. Không chạy lên dữ liệu dùng chung/production khi chưa review riêng.

### Bước 6 — Quan sát rồi nghiệm thu

Chọn Singapore: CloudFormation → Stacks → stack lab → Events/Resources/Outputs. Lambda → Functions → API/worker → Monitor → View CloudWatch logs. DynamoDB → Tables → table → Indexes/Exports and streams. S3 → bucket đã duyệt → Permissions/Properties; không mở CV thật để chụp minh chứng. CloudWatch → Alarms → All alarms. SQS → failure queue → Monitoring; giữ record trước phục hồi. Billing and Cost Management → Budgets/Cost Explorer, lưu ý độ trễ.

Alarm chưa có action thì không tự gửi email vận hành; email budget là cấu hình khác. SQS failure destination chứa metadata, không đảm bảo giữ payload CV. Streams có retention hữu hạn; kiểm tra record nguồn trước replay.

### Tài liệu tham khảo

- [Hướng dẫn và tham số deploy](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/DEPLOY-AWS.md)
- [Bằng chứng cập nhật W62](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
- [SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
