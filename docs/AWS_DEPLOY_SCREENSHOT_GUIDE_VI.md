# JD Match CV — hướng dẫn triển khai và chụp minh chứng AWS

Cập nhật: **01/12/2026**, múi giờ **Asia/Ho_Chi_Minh**. Hướng dẫn khớp chín đầu mục 5.4 của report, gồm **21 nhóm ảnh**; một nhóm được phép có nhiều ảnh để chữ đủ rõ.

## 0. Chọn đúng cách thực hiện

**Phạm vi report:** chỉ ghi nhận hai stack đã thấy trong ảnh ngày 29/11/2026: `jd-match-cv-demo` và `jd-match-cv-artifacts` tại **Asia Pacific (Singapore), ap-southeast-1**. Không tạo stack, deploy, seed, nộp CV mới hoặc xóa tài nguyên để bổ sung ảnh. Người lớn phụ trách AWS mới được thao tác trên tài khoản; phần report chỉ dùng ảnh quan sát có sẵn hoặc ảnh do người phụ trách cung cấp. Ảnh hiện trạng không chứng minh thao tác lịch sử.

**Không có lab mới đã xác minh.** Không dùng tên stack `jd-match-cv-workshop` hoặc `jd-match-cv-workshop-artifacts` làm bằng chứng; không đưa lệnh tạo stack, seed hay xóa tài nguyên vào quy trình chụp report.

**Ảnh lịch sử:** nếu change set trước execute, bản package hoặc log cũ không còn, ghi “chưa có minh chứng”. Không tạo lại trạng thái giả, không xóa hệ thống đang chạy để diễn lại. Log giữ 7 ngày; ảnh log cần lấy sớm.

### Chuẩn bị ảnh

Chụp ngang, căn sát nội dung cần đọc, giữ độ phân giải gốc. Dùng khung viền rỗng và số thứ tự; không tô đặc để highlight. Không phóng ảnh dọc thành ảnh ngang. Nếu nội dung không đọc được, ghi `MISSING EVIDENCE`.

Ảnh AWS Console chỉ do người lớn phụ trách tài khoản chụp hoặc cung cấp. Dùng khung ngang, căn sát nội dung cần đọc và giữ độ phân giải gốc. Dùng khung viền rỗng, đánh số thứ tự; không tô đặc để highlight. Không phóng ảnh dọc thành ảnh ngang. Nếu chữ hoặc trường cần chứng minh không đọc được, ghi `MISSING EVIDENCE`.

1. Không đưa mật khẩu, access key, token hoặc cookie vào ảnh/chat/Git.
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

1. Mở PowerShell tại `C:\Users\ADMIN\Documents\ChatGPT\Jd match cv\Match-JD-CV`.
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
4. **Đối chiếu:** tài liệu đang tham chiếu source `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. Revision mới hơn phải ghi đúng revision mới; không checkout đè thay đổi đang có. Source local và gói AWS có thể khác, cần ghi riêng.

### Ảnh 5.4.1-B — chọn account và region đúng

1. Mở CloudFormation theo bảng link. Tự đăng nhập nếu AWS yêu cầu.
2. Ở bộ chọn region góc trên, chọn **Asia Pacific (Singapore)**.
3. Chọn **Stacks**, tìm `jd-match-cv-demo`, mở **Stack info**.
4. **Chụp:** tên stack, region, trạng thái hiện tại và thời điểm cập nhật. Che account ID trong Stack ID. Không chụp mật khẩu hoặc mã MFA.
5. Không đăng nhập hoặc cấu hình AWS credentials để bổ sung ảnh. Người lớn phụ trách tài khoản mới được xác minh thông tin phiên ở quy trình nội bộ; không chụp màn hình đăng nhập.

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
4. Không tạo stack artifact mới để bổ sung ảnh. Nếu stack hoặc output hiện có không đọc được, ghi `MISSING EVIDENCE` và xin người phụ trách cung cấp ảnh phù hợp.

### Ảnh 5.4.3-B — bảo vệ bucket và lifecycle

1. Từ **Resources → ArtifactBucket → Physical ID**, mở bucket S3. Nếu không chuyển trang, tìm chính tên bucket trong S3.
2. **Permissions → Block public access**: chụp trạng thái bật cả bốn thiết lập.
3. **Permissions → Object Ownership**: chụp **Bucket owner enforced**; **Bucket policy** chỉ chụp đoạn `Deny`, `aws:SecureTransport: false`, che account ID nếu có.
4. **Properties → Default encryption**: chụp **SSE-S3**. **Management → Lifecycle rules**: mở rule **ExpireOldDeploymentPackages**; chụp Enabled, hết hạn sau **30 ngày**, abort multipart sau **1 ngày**.
5. Dùng nhiều ảnh `5-4-3-b-01.png`… Không bấm Edit/Save để tạo trạng thái mới. `Retain` xem trong template CloudFormation; không phải thuộc tính hiển thị trên S3.

## 5.4.4. Ghi nhận change set đã có

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.4-deploy/

Ảnh hiện có ghi nhận change set lịch sử ngày 01/12/2026. Chỉ người lớn phụ trách AWS mới mở Console/tài khoản. Không tạo change set hoặc thực thi thay đổi để lấy ảnh report.

### Ảnh 5.4.4-A — change set

1. Người phụ trách mở **CloudFormation → Stacks → `jd-match-cv-demo` → Change sets**.
2. Chỉ xem change set hiện có; nếu không còn trạng thái trước execute, ghi `MISSING EVIDENCE`. Không dùng ảnh Events để thay ảnh change set.
3. Chụp ngang phần **Changes**, đọc được stack, tên change set, Action, Logical ID, Resource type và Replacement. Dùng khung viền rỗng, số thứ tự; che ID/email/secrets.

### Ảnh 5.4.4-B — kết quả đã triển khai

1. Người phụ trách mở **CloudFormation → Stacks → `jd-match-cv-demo` → Events**.
2. Chụp trạng thái thực tế và thời gian; giữ nguyên lỗi nếu có. Không thực thi lại change set.
3. Mở **Outputs** và chụp riêng tên/URL cần báo cáo; che giá trị nhạy cảm.
4. `UPDATE_COMPLETE` chỉ chứng minh CloudFormation hoàn tất, không thay thế kiểm chứng chức năng ở 5.4.8.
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

### Ảnh 5.4.6-A — catalogue hiện có

1. Với demo hiện có, mở website → **Việc làm**, chọn một tin mẫu; chụp danh sách và chi tiết có tên tin, công ty, ngày đăng, hạn nộp. Không cần seed lại.
2. Không seed hoặc sửa dữ liệu để có ảnh. Nếu không có ảnh catalogue hiện trạng phù hợp, ghi `MISSING EVIDENCE`.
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

## 5.4.8. Đối chiếu end-to-end bằng minh chứng đã có

Report: https://hautrungthanh.github.io/fcj-internship-report/vi/5-workshop/5.4-aws/5.4.8-end-to-end/

**Phạm vi report:** dùng ảnh E2E lịch sử đã có. Không tạo tài khoản, nộp CV, cập nhật ATS hoặc phát sinh request AWS mới để chụp ảnh. Thiếu ảnh thì ghi `MISSING EVIDENCE`; không diễn lại luồng trên production.

### Ảnh 5.4.8-A — JD và PDF giả trong minh chứng lịch sử

1. Dùng ảnh và manifest của lần chạy lịch sử. Nếu cần chụp lại giao diện hiện có, người phụ trách chỉ quan sát và không sửa JD.
2. Không tạo hoặc nộp CV mới trên AWS để bổ sung ảnh. Nếu ảnh mẫu lịch sử không đủ rõ, ghi `MISSING EVIDENCE`.
3. **Chụp:** JD công khai và PDF giả mở cạnh nhau, tên file/kích thước file ở Properties. Tiêu chí nội bộ chỉ chụp bằng tài khoản HR đã có quyền.
4. Ghi ngày của ảnh lịch sử; E2E ngày 30/11 không chứng minh revision cập nhật ngày 01/12.

### Ảnh 5.4.8-B — đơn ứng viên trong minh chứng lịch sử

1. Dùng ảnh đã có từ phiên candidate lịch sử; không đăng nhập hoặc thay đổi tài khoản để diễn lại luồng.
2. Đối chiếu ảnh **Việc làm → JD → Ứng tuyển** đã lưu. Không gửi application mới.
3. **Chụp:** thông báo nhận đơn và **Đơn đã nộp**, tên JD, trạng thái ứng tuyển; ghi ID/thời gian tương ứng nếu giao diện có.
4. Nếu lỗi hoặc pending, chụp trạng thái đó rồi kiểm tra log. Không chuyển local để thay ảnh cloud.

### Ảnh 5.4.8-C — đối chiếu cùng một đơn qua các dịch vụ

1. DynamoDB → **Tables → bảng app → Explore table items**. Dùng **Query**, nhập partition key chính xác `application:...` của đơn thử nghiệm đã xác định từ dữ liệu được phép xem. Không Scan cả bảng, không mở `session:`/`user:`.
2. Chỉ mở **một** application giả, chụp các trường cần chứng minh: `reviewState`, thời gian, phiên bản tiêu chí và ID đơn. Dữ liệu `value` có thể là JSON string; không lộ CV thật hoặc tiêu chí cho người không có quyền.
3. S3 → bucket CV → **Objects** → tìm object đúng `fileKey` của đơn. **Chụp:** file giả, Last modified, Size, Properties/encryption. Không đặt object public, không gửi signed URL có token.
4. Lambda worker → **Monitor → View CloudWatch logs**; mở log stream quanh thời gian nộp. **Chụp:** START/END/REPORT, thời gian, request ID; giữ lỗi thật nếu có. Worker hiện không log ID đơn khi thành công, nên thời gian gần nhau không đủ để chứng minh quan hệ tuyệt đối: đối chiếu thêm record nguồn và kết quả phía HR.
5. Tách ảnh `5-4-8-c-01.png` DynamoDB, `-02.png` S3, `-03.png` log; không ghi worker hoàn tất nếu `reviewState` chưa chuyển hoặc kết quả không có.

### Ảnh 5.4.8-D — HR và phân quyền trong minh chứng lịch sử trong minh chứng lịch sử

1. Dùng ảnh HR lịch sử do người phụ trách cung cấp; không đăng nhập hoặc đổi trạng thái để tái tạo ảnh.
2. Vào **Quản trị tuyển dụng → JD đã chọn → Danh sách ứng viên**. Chụp đúng đơn, CV đã nộp, kết quả review hoặc yêu cầu xem thủ công. Không dùng điểm để tự động tuyển/loại.
3. Đối chiếu ảnh thanh trạng thái HR và candidate của **cùng đơn**. Không cập nhật trạng thái mới để tạo ảnh.
4. Chỉ mô tả kiểm tra quyền đã có bằng chứng; không thử truy cập chéo bằng tài khoản thật hoặc sửa ID. Nếu chưa chạy, ghi `NOT TESTED`.
5. Ảnh danh sách chỉ giữ một dòng thử nghiệm, che thông tin ứng viên thật. Một ảnh thành công không chứng minh toàn bộ nhánh phân quyền đã kiểm thử.

## 5.4.9. Log và alarm trong trạng thái đã ghi nhận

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

### 5.6. Dọn lab — dừng tại hộp thoại xác nhận

1. Người lớn phụ trách mở **CloudFormation → Stacks** và xác minh đúng lab cùng region. Ảnh hiện có chưa xác nhận stack workshop tồn tại.
2. Chỉ với lab đã xác minh, mở stack rồi chọn **Delete**.
3. Khi hộp thoại xác nhận xuất hiện, chụp ảnh ngang và dừng. **Không xác nhận xóa.** Không xóa bucket, object, bảng, log hoặc role. Không chọn `jd-match-cv-demo` hay `jd-match-cv-artifacts`.
4. Nếu không có stack lab xác nhận được, ghi `MISSING EVIDENCE`; không diễn lập trạng thái hoặc suy ra rằng tài nguyên đã xóa.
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

- Source/IaC: https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663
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
