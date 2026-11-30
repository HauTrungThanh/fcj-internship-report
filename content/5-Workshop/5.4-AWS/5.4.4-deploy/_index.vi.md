---
title: "Tạo và thực thi change set"
date: 2026-11-30T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

### 1. Chuẩn bị tham số cho lab mới

Gói `.aws-build` và bucket artifact phải sẵn sàng. Từ gốc ứng dụng, lệnh sau upload artifact và chuẩn bị change set nhưng **chưa execute**:

```powershell
sam deploy --guided --template-file infra/template.yaml --stack-name jd-match-cv-workshop --profile jdmatch-deploy --region ap-southeast-1 --no-execute-changeset
```

Trong luồng guided, chọn bucket artifact của bước 5.4.3 và đối chiếu các tham số. Nội dung prompt có thể khác theo phiên bản SAM; tên tham số trong bảng lấy từ template.

| Tham số | Giá trị lab |
| --- | --- |
| Stack / Region | `jd-match-cv-workshop` / `ap-southeast-1` |
| TableName | `jd-match-cv-workshop`, chưa thuộc stack khác |
| CvBucketName | Để trống để CloudFormation đặt tên; nếu đặt riêng phải duy nhất toàn cục |
| AdminEmail | `hr.admin@jdmatch.example`, tài khoản web giả lập |
| EnableAsyncReview | `true` |
| EnableMeasurement | `false` |
| FunctionMemorySize / FunctionArchitecture | `512` / `x86_64` |
| LogRetentionDays | `7` |
| ResetEmailKey / ResetEmailFrom | Để trống; email quên mật khẩu chưa bật |

Giữ rollback mặc định. SAM cần khả năng tạo IAM role (`CAPABILITY_IAM`); đọc quyền trong template trước khi chấp thuận. Không lưu secrets vào `samconfig` hoặc ảnh terminal. Profile AWS và tài khoản HR là hai loại danh tính khác nhau.

### 2. Rà change set trước khi thực thi

Mở **CloudFormation → Stacks → jd-match-cv-workshop → Change sets → change set vừa tạo → Changes**. Đối chiếu tài nguyên với template: API Lambda/URL/role/log group, bảng DynamoDB, bucket CV/policy và nhóm worker/mapping/queue/alarm khi async bật. SAM biến đổi template nên có thêm tài nguyên permission/URL sinh tự động.

Với **lab mới**, Add là bình thường. Với **stack đang có**, rà từng Modify, Replacement và Remove; dừng nếu thay bảng, thay bucket hoặc xóa tài nguyên ngoài phạm vi. Không áp cấu hình lab mới lên `jd-match-cv-demo`. Bản cập nhật phải giữ tham số hiện có, chuẩn bị gói rollback và change set UPDATE riêng.

> **Ảnh 5.4.4-A — bổ sung sau:** Change set và danh sách thay đổi trước execute, kèm tên stack, loại thay đổi và kết quả rà soát.

### 3. Execute và theo dõi

1. Khi change set đúng phạm vi đã duyệt, chọn **Execute change set** tại Console.
2. Theo dõi **Events** tới `CREATE_COMPLETE` cho lab mới hoặc `UPDATE_COMPLETE` cho cập nhật.
3. Nếu thất bại, lưu lỗi đầu tiên liên quan tài nguyên và xem rollback; không execute lặp khi stack còn đang xử lý.
4. Trong **Resources**, kiểm tra physical ID của tài nguyên thực tế.
5. Trong **Outputs**, ghi lại `FunctionUrl`, `TableName`, `CvBucketName`, `ReviewWorkerName`, `ReviewFailureQueueUrl`. Hai output cuối chỉ có khi async bật.

> **Ảnh 5.4.4-B — bổ sung sau:** Events hoàn tất và Outputs của cùng stack; che account ID, không chụp giá trị NoEcho hoặc environment secrets.

**Kết quả cần kiểm tra:** stack hoàn tất, Outputs đủ và không có thay đổi ngoài phạm vi. Trạng thái stack chỉ xác nhận triển khai hạ tầng; tiếp tục các bước dữ liệu, ứng dụng và E2E.

### Tài liệu tham khảo

- [SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
- [IAM capabilities](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html)
