# JD Match CV — hướng dẫn triển khai và chụp minh chứng AWS

Cập nhật: **30/11/2026**, múi giờ **Asia/Ho_Chi_Minh**. Hướng dẫn khớp chín đầu mục 5.4 của report, gồm **21 nhóm ảnh**; một nhóm được phép có nhiều ảnh để chữ đủ rõ.

## 0. Chọn đúng cách thực hiện

**Hệ thống đã có:** chụp tài nguyên của `jd-match-cv-demo` và `jd-match-cv-artifacts` tại **Asia Pacific (Singapore), ap-southeast-1**. Bắt đầu từ bước 5.4.1-B, rồi xem tài nguyên. Không chạy lại deploy hoặc seed chỉ để có ảnh. Ảnh chụp hôm nay chứng minh trạng thái hôm nay, không chứng minh từng thao tác đã diễn ra trong tháng 9 hoặc tháng 10.

**Lab mới:** dùng `jd-match-cv-workshop` và `jd-match-cv-workshop-artifacts` khi đã duyệt riêng phạm vi, chi phí và quyền. Các lệnh tạo stack, upload gói, seed, nộp CV và dọn tài nguyên dưới đây là hướng dẫn để thực hiện sau khi được duyệt; không được chạy trong lần biên soạn tài liệu. Lab mới có thêm storage, alarm và request; không coi dự toán của một stack là ngân sách cho hai stack.

**Ảnh lịch sử:** nếu change set trước execute, bản package hoặc log cũ không còn, ghi “chưa có minh chứng”. Không tạo lại trạng thái giả, không xóa hệ thống đang chạy để diễn lại. Log giữ 7 ngày; ảnh log cần lấy sớm.

### Chuẩn bị ảnh

1. Đăng nhập AWS bằng danh tính đã được cấp quyền; không đưa mật khẩu, access key, token hoặc cookie vào ảnh/chat/Git.
2. Dùng màn hình 1440 px trở lên nếu có, zoom khoảng 100%. Thu sidebar khi cần. Chụp riêng từng tab thay vì ghép chữ quá nhỏ.
3. Giữ tên dịch vụ, tên tài nguyên, region và trường cấu hình đang giải thích. Che account ID trong ARN, email đăng nhập và mọi dữ liệu cá nhân. **Không chụp tab Environment variables, credentials, session/user items hoặc mật khẩu seed.**
4. Dùng `Windows + Shift + S`, chọn khung cần lấy, lưu PNG. Giữ ảnh gốc riêng; chỉ gửi ảnh đã che thông tin nhạy cảm.
5. Đặt tên theo từng nhóm, ví dụ `5-4-5-a-01.png`, `5-4-5-a-02.png`. Gửi kèm ngày giờ chụp, tên stack và mô tả một câu. Không ghi “đạt” nếu kết quả thực tế chưa đạt.

### Các đường dẫn mở nhanh

Các liên kết dưới mở trang dịch vụ, không chứa account ID. AWS có thể đổi tên tab; nếu link mở trang tổng quan, đi theo đường dẫn menu ghi bên cạnh.

| Trang | Đường dẫn HTTPS | Đi tiếp |
|---|---|---|
| CloudFormation | https://ap-southeast-1.console.aws.amazon.com/cloudformation/home?region=ap-southeast-1 | Stacks → chọn stack → Events / Resources / Outputs / Change sets |
| Lambda | https://ap-southeast-1.console.aws.amazon.com/lambda/home?region=ap-southeast-1 | Functions → chọn function |
| DynamoDB | https://ap-southeast-1.console.aws.amazon.com/dynamodbv2/home?region=ap-southeast-1 | Tables → bảng trong Outputs |
| S3 | https://s3.console.aws.amazon.com/s3/home?region=ap-southeast-1 | General purpose buckets → bucket trong Outputs |
| IAM | https://console.aws.amazon.com/iam/home | Roles → role mở từ stack hoặc Lambda; IAM là dịch vụ global |
| SQS | https://ap-southeast-1.console.aws.amazon.com/sqs/v3/home?region=ap-southeast-1 | Queues → queue mở từ stack |
| CloudWatch | https://ap-southeast-1.console.aws.amazon.com/cloudwatch/home?region=ap-southeast-1 | Logs → Log groups hoặc Alarms → All alarms |
| Cost Explorer | https://console.aws.amazon.com/costmanagement/home#/cost-explorer | Chọn ngày, region, Group by |
| Budgets | https://console.aws.amazon.com/billing/home#/budgets | `jd-match-cv-monthly` |
| Pricing Calculator | https://calculator.aws/ | Tạo hoặc mở estimate; không tạo hạ tầng |
| Website hiện tại | https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/ | Dữ liệu công khai; nộp CV cần đăng nhập |

## 5.4.1. Chuẩn bị source, công cụ và phiên AWS

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.1-preparation/

### Ảnh 5.4.1-A — source và công cụ

1. Mở PowerShell tại `C:\Users\ADMIN\Documents\ChatGPT\Jd match cv\JD-Match-Cv`.
2. Chạy các lệnh chỉ kiểm tra local sau. Nếu công cụ chưa có, theo tài liệu cài đặt AWS ở cuối file; không coi lỗi command not found là đã cài.

```powershell
git rev-parse HEAD
git status --short
node --version
npm.cmd --version
. .\scripts\aws-env.ps1
aws --version
sam --version
```

3. **Chụp:** lệnh và kết quả revision, trạng thái working tree, phiên bản Node/AWS CLI/SAM. Nếu dài, tách `5-4-1-a-01.png` và `-02.png`.
4. **Đối chiếu:** tài liệu đang tham chiếu source `2390f6897a3f830c53497370ea0a9df41a280e0e`. Revision mới hơn phải ghi đúng revision mới; không checkout đè thay đổi đang có. Source local và gói AWS có thể khác, cần ghi riêng.

### Ảnh 5.4.1-B — chọn account và region đúng

1. Mở CloudFormation theo bảng link. Tự đăng nhập nếu AWS yêu cầu.
2. Ở bộ chọn region góc trên, chọn **Asia Pacific (Singapore)**.
3. Chọn **Stacks**, tìm `jd-match-cv-demo`, mở **Stack info**.
4. **Chụp:** tên stack, region, trạng thái hiện tại và thời điểm cập nhật. Che account ID trong Stack ID. Không chụp mật khẩu hoặc mã MFA.
5. Với CLI, dùng phiên tạm thời hiện có: `. .\scripts\aws-env.ps1 -ProjectCredentials`, rồi `aws login --profile jdmatch-deploy --region ap-southeast-1` nếu phiên hết hạn. Luồng hiện có dùng `aws login`; chỉ dùng `aws sso login` khi đã cấu hình profile SSO đúng. Không cần chụp màn hình đăng nhập.

## 5.4.2. Kiểm tra và đóng gói local

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.2-package/

### Ảnh 5.4.2-A — kết quả chất lượng source

1. Tại gốc source ứng dụng, chạy `npm.cmd ci` nếu chưa cài dependency đúng lockfile.
2. Chạy `npm.cmd run check`. Lệnh hiện tại gồm lint, TypeScript, test và build.
3. **Chụp:** đoạn tổng kết tests và build kết thúc thành công; thêm ảnh lint/type check nếu không cùng khung. Giữ tên lệnh và revision ở ghi chú.
4. Không sửa số test trên ảnh cho khớp 77 tests của biên bản cũ; bản hiện tại có bao nhiêu phải ghi bấy nhiêu. Nếu lỗi, giữ kết quả và xử lý trước đóng gói.

### Ảnh 5.4.2-B — package và SAM validation

```powershell
npm.cmd run package:aws
Get-ChildItem -LiteralPath .aws-build -Name
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

1. **Chụp:** dòng `AWS artifact ready`, các mục `backend`, `dist`, `shared`, dependency runtime nếu có, và kết quả SAM validation.
2. Có thể mở Explorer tại `.aws-build` để chụp cây thư mục cấp đầu. Không mở file cache, `.local` hoặc credential.
3. Đây là package mới tạo local; chưa chứng minh đã upload hay đang chạy trên AWS.

## 5.4.3. Bucket chứa gói triển khai

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.3-artifacts/

### Ảnh 5.4.3-A — stack artifact và output

1. CloudFormation → **Stacks → jd-match-cv-artifacts → Events**. Chụp trạng thái hoàn tất cùng thời gian.
2. Mở **Resources**, tìm logical ID **ArtifactBucket**. Chụp dòng có physical ID và loại `AWS::S3::Bucket`.
3. Mở **Outputs**, chụp key **ArtifactBucketName** và tên bucket. Ghi tên để mở ở bước sau; không đoán tên bucket do CloudFormation sinh.
4. Lab mới đã duyệt mới chạy lệnh dưới; không chạy với mục đích bổ sung ảnh cho stack cũ:

```powershell
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name jd-match-cv-workshop-artifacts --region ap-southeast-1 --profile jdmatch-deploy
```

### Ảnh 5.4.3-B — bảo vệ bucket và lifecycle

1. Từ **Resources → ArtifactBucket → Physical ID**, mở bucket S3. Nếu không chuyển trang, tìm chính tên bucket trong S3.
2. **Permissions → Block public access**: chụp trạng thái bật cả bốn thiết lập.
3. **Permissions → Object Ownership**: chụp **Bucket owner enforced**; **Bucket policy** chỉ chụp đoạn `Deny`, `aws:SecureTransport: false`, che account ID nếu có.
4. **Properties → Default encryption**: chụp **SSE-S3**. **Management → Lifecycle rules**: mở rule **ExpireOldDeploymentPackages**; chụp Enabled, hết hạn sau **30 ngày**, abort multipart sau **1 ngày**.
5. Dùng nhiều ảnh `5-4-3-b-01.png`… Không bấm Edit/Save để tạo trạng thái mới. `Retain` xem trong template CloudFormation; không phải thuộc tính hiển thị trên S3.

## 5.4.4. Tạo change set và triển khai

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.4-deploy/

### Ảnh 5.4.4-A — thay đổi trước khi execute

1. **Với stack cũ:** CloudFormation → `jd-match-cv-demo` → **Change sets** → tìm change set đã lưu. Nếu không còn, ảnh này thiếu; ảnh Events hiện tại không thay thế được bằng chứng rà trước execute.
2. **Với lab mới được duyệt:** sau khi package xong, chạy:

```powershell
sam deploy --guided --template-file infra/template.yaml --stack-name jd-match-cv-workshop --profile jdmatch-deploy --region ap-southeast-1 --no-execute-changeset
```

3. Trong guided: chọn bucket artifact vừa kiểm tra; `TableName=jd-match-cv-workshop`; `CvBucketName` để trống; `AdminEmail=hr.admin@jdmatch.example`; `EnableAsyncReview=true`; `EnableMeasurement=false`; memory `512`; architecture `x86_64`; log retention `7`; email reset để trống. Giữ rollback mặc định. Chỉ chấp thuận IAM capability sau khi đã đọc quyền và duyệt phạm vi.
4. Mở stack lab → **Change sets → change set mới → Changes**. **Chụp:** tên change set, stack, Creation time, Action/Add/Modify, Logical ID, Resource type, Replacement.
5. Lab mới chủ yếu Add. Cập nhật hệ thống cũ phải dùng kế hoạch UPDATE riêng; dừng nếu có Remove/Replacement bảng hoặc bucket ngoài phạm vi. **Không áp thông số lab lên demo đang chạy.**

### Ảnh 5.4.4-B — kết quả triển khai

1. Chỉ khi change set đã được duyệt mới chọn **Execute change set**, xác nhận rollback và theo dõi **Events**.
2. **Chụp Events:** tên stack và dòng `CREATE_COMPLETE` cho lab mới hoặc `UPDATE_COMPLETE` cho cập nhật, kèm thời gian; nếu lỗi, chụp Status reason thật.
3. **Chụp Outputs riêng:** `FunctionUrl`, `TableName`, `CvBucketName`, `ReviewWorkerName`, `ReviewFailureQueueUrl`.
4. **Chụp Resources nếu cần:** logical IDs và loại tài nguyên. Không chụp tham số NoEcho hoặc Environment variables.
5. Stack hoàn tất mới chỉ xác nhận hạ tầng, chưa xác nhận CV/HR chạy end-to-end.

## 5.4.5. DynamoDB, S3 và IAM

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.5-data-access/

### Ảnh 5.4.5-A — bảng, hai GSI và Streams

1. CloudFormation → app stack → **Resources → JobTable**, hoặc DynamoDB → **Tables** → đúng tên trong output `TableName`.
2. **Overview / Additional info**: chụp tên bảng, `Active`, partition key **key (String)**; **Capacity** chụp **On-demand**. Nếu Console gộp thông tin ở tab khác, giữ cùng các trường này.
3. **Indexes**: chụp hai GSI **scope**, **secondary**, trạng thái Active, projection **ALL**.
4. **Exports and streams → DynamoDB stream details**: chụp Enabled và **Keys only**. **Additional settings → Time to Live**: chụp attribute **expires** nếu đang bật.
5. Không chọn **Explore table items** rồi chụp danh sách toàn bảng: có thể chứa người dùng/session/CV. Chỉ xem một application giả ở bước E2E.

### Ảnh 5.4.5-B — bucket CV private

1. CloudFormation → **Outputs → CvBucketName**, tìm đúng bucket trong S3.
2. **Permissions**: chụp Block Public Access bật, Object Ownership **Bucket owner enforced**, policy từ chối HTTP không TLS.
3. **Properties → Default encryption**: chụp SSE-S3. Chụp tên bucket và region cùng phần cấu hình nếu vừa khung.
4. Không bật public để chụp/download CV, không đổi sang SSE-KMS để “giống hướng dẫn”. Artifact lifecycle 30 ngày không mặc nhiên áp cho bucket CV.

### Ảnh 5.4.5-C — hai execution role riêng

1. Lambda → **Functions → jd-match-cv-demo-api → Configuration → Permissions**.
2. Trong **Execution role**, mở link role sang IAM. **Permissions → policy ApiDataAccess → JSON**; chụp các nhóm action và resource đã che account ID. Kiểm tra quyền DynamoDB trên bảng/index của app, S3 trên bucket CV, logs trên log group API.
3. Quay Lambda → **jd-match-cv-demo-review → Configuration → Permissions**, mở role → policy **ReviewOnly**.
4. **Chụp:** tên hai role khác nhau; policy worker đọc stream/bảng/CV, cập nhật kết quả và gửi failure tới đúng queue. Có thể chụp **Trust relationships** cho principal `lambda.amazonaws.com`.
5. Đây là IAM role của runtime AWS. Vai trò candidate/HR của web do backend kiểm tra, không phải IAM user. Không chụp hoặc tạo access key.

## 5.4.6. Dữ liệu và website

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.6-application/

### Ảnh 5.4.6-A — catalogue giả

1. Với demo hiện có, mở website → **Việc làm**, chọn một tin mẫu; chụp danh sách và chi tiết có tên tin, công ty, ngày đăng, hạn nộp. Không cần seed lại.
2. Với lab mới được duyệt seed riêng, dùng `scripts/seed-aws.mjs` theo `docs/DEPLOY-AWS.md`; phải truyền đúng table/bucket của lab. Không dùng tên demo cho lab. File truy cập tài khoản chỉ giữ local, không chụp nó.
3. Nếu chụp terminal seed, chỉ lấy summary số bản ghi và tên môi trường, che toàn bộ email/mật khẩu không phải dữ liệu giả. Dữ liệu không xuất hiện thì kiểm tra lỗi, không tự ghi seed thành công.

### Ảnh 5.4.6-B — Lambda và Function URL

1. Mở Lambda → **Functions → jd-match-cv-demo-api → Code → Runtime settings**; chụp Node.js 22 và architecture. **Configuration → General configuration**: chụp **512 MB**, timeout **30 s**.
2. **Configuration → Function URL**: chụp URL, Auth type **NONE** và invoke mode buffered nếu Console hiển thị.
3. Mở URL output trong tab mới; chụp trang chủ/việc làm tải thành công, giữ thanh địa chỉ để thấy cùng endpoint.
4. `NONE` là xác thực ở lớp Function URL; API riêng tư vẫn phải kiểm tra phiên và quyền ở backend. Không dùng ảnh này để tuyên bố mọi endpoint đều có quyền IAM.

## 5.4.7. Worker bất đồng bộ và queue lỗi

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.7-worker/

### Ảnh 5.4.7-A — event source mapping

1. Lambda → **Functions → jd-match-cv-demo-review → Configuration → Triggers**.
2. Mở trigger **DynamoDB**, chọn **Details / View details** nếu cần.
3. **Chụp:** Enabled, bảng nguồn đúng, batch size **1**, parallelization **1**, retry **3**, maximum record age **3600 s**, partial batch failure reporting và failure destination SQS. Dùng nhiều ảnh nếu các trường ở nhiều vùng.
4. Mở phần **Filter criteria**, chụp điều kiện **INSERT** và key bắt đầu `application:` theo template. Không tự bật/tắt trigger.
5. **General configuration**: chụp worker **512 MB**, timeout **60 s**. Stream lưu record hữu hạn; queue lỗi không chứa toàn bộ PDF và không thay bản sao dữ liệu nguồn.

### Ảnh 5.4.7-B — queue nhận lỗi

1. CloudFormation → **Resources → ReviewFailureQueue → Physical ID**, hoặc SQS → **Queues** → queue đúng output.
2. **Details / Configuration**: chụp loại Standard, retention **14 ngày**. **Encryption**: chụp server-side encryption bằng khóa SQS do dịch vụ quản lý nếu đúng hiện trạng.
3. **Monitoring**: chọn cùng khoảng thời gian, chụp **ApproximateNumberOfMessagesVisible** và sent/received nếu có dữ liệu. Không có data hoặc giá trị 0 phải giữ nguyên.
4. Không chọn **Send and receive messages**, không poll/purge hoặc gây lỗi cố ý chỉ để có ảnh. Monitoring không chứng minh đã kiểm tra phục hồi khi queue chưa nhận lỗi.

## 5.4.8. Kiểm chứng end-to-end bằng dữ liệu giả

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.8-end-to-end/

**Phạm vi thao tác ghi:** đăng ký/nộp CV/cập nhật ATS tạo dữ liệu và có request tính phí. Chỉ thực hiện khi đợt E2E và dữ liệu giả đã được duyệt. W62 trước đây chỉ có public/guest checks; không có ảnh để khẳng định authenticated E2E đã đạt.

### Ảnh 5.4.8-A — chuẩn bị JD và PDF giả

1. Chọn một JD demo còn hạn, ghi lại tên tin hoặc ID, công ty và phiên bản tiêu chí ở phía HR.
2. Tạo PDF văn bản 1–2 trang bằng Word/Print to PDF: tên **Ứng viên thử nghiệm**, email `candidate.workshop@example.com`, kỹ năng giả có chủ đích khớp/không khớp JD. Không dùng CV người thật.
3. **Chụp:** JD công khai và PDF giả mở cạnh nhau, tên file/kích thước file ở Properties. Tiêu chí nội bộ chỉ chụp bằng tài khoản HR đã có quyền.
4. Ghi thời điểm bắt đầu, revision cloud, số lượt nộp dự định **1**, không làm thử tải.

### Ảnh 5.4.8-B — ứng viên nộp và xem đơn

1. Đăng nhập candidate thử nghiệm trên **website AWS**, không phải localhost.
2. Vào **Việc làm → JD đã chọn → Ứng tuyển**, chọn PDF giả rồi nộp **một lần**.
3. **Chụp:** thông báo nhận đơn và **Đơn đã nộp**, tên JD, trạng thái ứng tuyển; ghi ID/thời gian tương ứng nếu giao diện có.
4. Nếu lỗi hoặc pending, chụp trạng thái đó rồi kiểm tra log. Không chuyển local để thay ảnh cloud.

### Ảnh 5.4.8-C — nối cùng một đơn qua các dịch vụ

1. DynamoDB → **Tables → bảng app → Explore table items**. Dùng **Query**, nhập partition key chính xác `application:...` của đơn thử nghiệm đã xác định từ dữ liệu được phép xem. Không Scan cả bảng, không mở `session:`/`user:`.
2. Chỉ mở **một** application giả, chụp các trường cần chứng minh: `reviewState`, thời gian, phiên bản tiêu chí và ID đơn. Dữ liệu `value` có thể là JSON string; không lộ CV thật hoặc tiêu chí cho người không có quyền.
3. S3 → bucket CV → **Objects** → tìm object đúng `fileKey` của đơn. **Chụp:** file giả, Last modified, Size, Properties/encryption. Không đặt object public, không gửi signed URL có token.
4. Lambda worker → **Monitor → View CloudWatch logs**; mở log stream quanh thời gian nộp. **Chụp:** START/END/REPORT, thời gian, request ID; giữ lỗi thật nếu có. Worker hiện không log ID đơn khi thành công, nên thời gian gần nhau không đủ để chứng minh quan hệ tuyệt đối: đối chiếu thêm record nguồn và kết quả phía HR.
5. Tách ảnh `5-4-8-c-01.png` DynamoDB, `-02.png` S3, `-03.png` log; không ghi worker hoàn tất nếu `reviewState` chưa chuyển hoặc kết quả không có.

### Ảnh 5.4.8-D — HR và phân quyền

1. Trong phiên trình duyệt riêng, đăng nhập HR được cấp quyền công ty của JD.
2. Vào **Quản trị tuyển dụng → JD đã chọn → Danh sách ứng viên**. Chụp đúng đơn, CV đã nộp, kết quả review hoặc yêu cầu xem thủ công. Không dùng điểm để tự động tuyển/loại.
3. Nếu đã duyệt cập nhật trạng thái cho tài khoản giả, chuyển tới bước tiếp theo; chụp thanh trạng thái HR rồi candidate của **cùng đơn**. Quy trình một chiều; không diễn việc quay lại trạng thái cũ.
4. Đăng xuất, thử mở chính màn hình quản lý từ navigation/URL đã biết và chụp yêu cầu đăng nhập hoặc từ chối quyền. Kiểm tra truy cập chéo HR chỉ trong phạm vi và tài khoản thử được duyệt; không đổi ngẫu nhiên ID dữ liệu thật.
5. Ảnh danh sách chỉ giữ một dòng thử nghiệm, che thông tin ứng viên thật. Một ảnh thành công không chứng minh toàn bộ nhánh phân quyền đã kiểm thử.

## 5.4.9. Log, alarm và dọn tài nguyên

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.9-operations/

### Ảnh 5.4.9-A — REPORT và retention

1. CloudWatch → **Logs → Log groups**, tìm `/aws/lambda/jd-match-cv-demo-api` rồi `/aws/lambda/jd-match-cv-demo-review`.
2. **Chụp danh sách:** tên hai log group và retention **7 days**. Không đổi retention để lấy ảnh.
3. Mở group → **Log streams** → stream có request trong khoảng cần ghi nhận → tìm dòng **REPORT**.
4. **Chụp:** timestamp, RequestId, Duration, **Billed Duration**, Memory Size, Max Memory Used và Init Duration nếu có. Không có Init Duration thì ghi “không xác định” cho cold/warm, không đoán warm.
5. Không dùng thời gian chạy local thay Billed Duration; không dùng một REPORT suy ra tải 500 người. Không bật Logs Insights hay detailed monitoring chỉ để chụp; truy vấn/metrics có thể tính phí.

### Ảnh 5.4.9-B — ba alarm và Actions

1. CloudWatch → **Alarms → All alarms**, tìm `jd-match-cv-demo-review-`.
2. **Chụp danh sách:** `review-errors`, `review-backlog`, `review-dead-letters` cùng state hiện tại.
3. Mở từng alarm → **Details / Configuration**: chụp namespace, metric, threshold và period. Đối chiếu Errors `>0 / 300 s`; IteratorAge `>120000 ms / 3×60 s`; SQS visible `>0 / 60 s`.
4. Mở **Actions** và chụp hiện trạng. Template hiện **chưa có AlarmActions**, không ghi đã gửi email/SNS. `Insufficient data` cũng là trạng thái hợp lệ cần ghi nhận.

### Dọn lab — chỉ khi đã được duyệt xóa

1. Dừng ở bước rà soát nếu còn dữ liệu cần giữ. Ghi đúng account/region/tên lab; không chọn `jd-match-cv-demo` để dọn thử.
2. Lưu ảnh, log và dữ liệu giả cần làm bằng chứng; kiểm tra queue lỗi trước khi xóa.
3. Với **bucket lab được duyệt xóa**, S3 → bucket → **Empty**, đọc và xác nhận thao tác xóa không khôi phục được. Sau đó CloudFormation → app stack lab → **Delete**. Không thực hiện nếu chưa có phê duyệt xóa rõ ràng.
4. CloudFormation → artifact stack lab → **Delete** vẫn có thể giữ bucket do **Retain**. Chỉ Empty/Delete bucket artifact sau khi xác minh không dùng chung và đã duyệt xóa.
5. Chụp stack lab đã xóa và kiểm tra tài nguyên còn lại qua Resources/service list. Nếu chưa dọn, ghi “hướng dẫn dọn”, không ghi “đã dọn”.
6. Storage S3/DynamoDB, log, alarm và tài nguyên Retain còn tồn tại vẫn có thể tính phí. Tắt máy local không dừng AWS. Giữ Budget nếu vẫn cần cảnh báo cho account; Budget không tự chặn chi tiêu.

## 5.5. Minh chứng chi phí và Calculator

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.5-verification/

### Ảnh 5.5-A — My Estimate

1. Mở estimate đã tạo thật: https://calculator.aws/#/estimate?id=29d1ac87c73803a97c602642ba601f9f97988ba8
2. Kiểm tra tên **JD Match CV - Singapore MVP - 2026-11-30**, ngày lưu, tất cả dòng **Asia Pacific (Singapore)**.
3. **Chụp đầu trang:** upfront **0.00 USD**, monthly **2.08 USD**, 12 months **24.96 USD**. Đây là giả định, không phải usage thực tế.
4. **Chụp bảng dịch vụ:** hai Lambda, DynamoDB, S3, CloudWatch, SQS, Data Transfer. Nếu bảng có cuộn, chụp thêm phần dưới; không cắt mất tên dịch vụ/chi phí.

### Ảnh 5.5-B — inputs và phép tính

1. Nếu trang đang read-only, dùng chức năng cập nhật/chỉnh sửa estimate của Calculator để xem input; không ghi đè bản gốc nếu chưa thay giả định.
2. Với mỗi dòng, mở **Show calculations** và chụp inputs + math cùng nhau, ưu tiên Lambda API/worker, DynamoDB, CloudWatch và transfer.
3. Inputs đầy đủ và các giới hạn chuyển đổi nằm trong `docs/COST_ESTIMATION_2026-11-30.md`. Không lấy số RRU điền thẳng vào “Number of reads” khi chưa xét consistency/item size.
4. CloudWatch Calculator đang giả định lưu log một tháng sau nén; template giữ 7 ngày. Ảnh cần giữ phần giải thích này. Không đổi AWS retention để khớp Calculator.

### Ảnh 5.5-C — Share và export

1. Trong Calculator chọn **Share**, lưu đúng **Public share link**. Estimate không chứa account ID, người dùng thật hoặc secret. Chụp hộp share link.
2. Chọn **Export → CSV → OK** hoặc **Export → PDF → OK**, lưu nguyên file tải về; nếu trình duyệt hỏi quyền tải, tự xác nhận theo chính sách máy.
3. Mở file đã tải để kiểm tra tên dự án, region, tổng tiền; gửi nguyên file kèm ảnh. Không tự gõ lại bảng rồi gọi đó là export AWS.
4. Report đã có CSV và JSON xuất thật ngày 30/11/2026 tại `static/images/jd-match-cv/cost/`. Nếu đổi giả định, xuất một bản mới và giữ bản cũ để đối chiếu; không đổi đuôi JSON thành CSV/PDF.

### Ảnh 5.5-D — Cost Explorer thực tế

1. Mở Cost Explorer theo bảng link. Chỉ dùng dashboard đã có; nếu yêu cầu bật dịch vụ/đổi billing access, dừng và xin duyệt quyền trước.
2. Chọn khoảng ngày bao trùm hoạt động, **Granularity: Daily**, **Metric: Unblended cost**. Ở **Filters → Region**, chọn Singapore; **Group by → Service**. Chụp cả bộ lọc và bảng tổng.
3. Đổi Group by sang **Usage type** và chọn từng service nếu cần lượng sử dụng; không cộng các đơn vị GB-s, requests và GB với nhau.
4. Chụp ngày dữ liệu thực sự xuất hiện và nhãn **Estimated** nếu có. Cost Explorer theo ngày UTC; 29/11 UTC tương ứng 07:00 29/11 đến 07:00 30/11 giờ Việt Nam.
5. Nếu lọc tag **Project=JDMatchCv** chưa phân bổ được, giữ ghi chú phạm vi account/region. Không khẳng định mọi chi phí Singapore thuộc app.
6. **Download CSV** của báo cáo nếu có, gửi kèm. Billing cập nhật trễ và có thể làm tròn; 0.00 USD chưa chứng minh vận hành miễn phí. Không chạy lặp API Cost Explorer để làm mới; API có thể tính phí theo trang yêu cầu.

### Ảnh 5.5-E — Budget

1. Billing and Cost Management → **Budgets → jd-match-cv-monthly**.
2. Chụp amount **5 USD/month**, cost filters/scope và các ngưỡng **80%/100% actual** nếu đúng hiện trạng. Che email người nhận.
3. Budget hiện có phạm vi account; không gọi là giới hạn cứng của riêng app. Không thêm action/IAM/SNS trong lần chụp ảnh.

## Cách gửi và chèn ảnh

- Gửi theo nhóm ID ở trên; không cần đợi đủ 21 nhóm mới gửi. Kèm lỗi/chỗ không tìm thấy tab để chỉnh hướng dẫn theo Console thật.
- Workshop ảnh: `static/images/jd-match-cv/workshop/5-4-5-a-01.png`.
- Calculator/chi phí: `static/images/jd-match-cv/cost/5-5-a-01.png`.
- Chỉ chèn đường dẫn khi file thật đã có. Giữ caption `**Ảnh 5.4.5-A — ...**` và bản EN `**Image 5.4.5-A — ...**` để đối chiếu ID.
- Đường dẫn Markdown từ trang con workshop VI: `../../../../images/jd-match-cv/workshop/5-4-5-a-01.png`; từ EN: `../../../images/jd-match-cv/workshop/5-4-5-a-01.png`.
- Khi xuất bản, chạy source checker, build Hugo và kiểm tra ảnh trên Pages. Việc sửa báo cáo không tự deploy ứng dụng AWS.

## Tài liệu AWS và nguồn đối chiếu

- Source/IaC: https://github.com/HauTrungThanh/JD-Match-Cv/tree/2390f6897a3f830c53497370ea0a9df41a280e0e
- AWS CLI: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html
- CLI login: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html
- SAM deploy: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html
- Change sets: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html
- Lambda Function URL: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
- DynamoDB Streams: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html
- Lambda DynamoDB mapping: https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-params.html
- S3 Block Public Access: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html
- S3 Lifecycle: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
- Lambda logs: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
- Calculator share: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/save-share-estimate.html
- Calculator export: https://docs.aws.amazon.com/pricing-calculator/latest/userguide/export-estimate.html
- FCAJ report requirements: https://hcm-rules.awsfcaj.com/project/content
