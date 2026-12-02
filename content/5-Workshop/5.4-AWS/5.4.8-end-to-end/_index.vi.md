---
title: "Kiểm thử end-to-end"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

Mục 1–6 giữ minh chứng **ca đầu**. **Mục 7** bổ sung ca thứ hai đã xác minh phía ứng viên và thông báo. Lỗi tải CV gốc vẫn chưa giải quyết.

> **Minh chứng lịch sử:** trang này ghi nhận lần chạy ngày 30/11/2026 trên website hiện có, trước khi source được cập nhật ngày 01/12. Không lặp lại đăng ký ứng viên, nộp CV hoặc đổi trạng thái HR trên production để chụp ảnh. Ảnh không xác nhận E2E của revision mới.

### 1. Chuẩn bị một tình huống có thể đối chiếu

Lần thu minh chứng ngày **30/11/2026** sử dụng production hiện có, một ứng viên giả và một PDF có văn bản, sau khi được duyệt. Bắt đầu gửi thành công lúc **11:32:20 giờ Việt Nam / 04:32:20 UTC**; ảnh đơn đã nộp thu lúc **11:33:36 / 04:33:36 UTC**. Timestamp DynamoDB đã đối chiếu ở bước 3. Storage, kết quả review và chuyển trạng thái HR đã có minh chứng; tải CV qua HR gặp lỗi xác thực và ứng viên ca đầu chưa đăng nhập lại để xác minh mốc mới (ca thứ hai đã xác minh ở mục 7). Toàn ca E2E chưa đạt.

| Thành phần | Giá trị dùng trong lần thử |
| --- | --- |
| Website | [JD Match CV production](https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/) |
| Ứng viên | Workshop Candidate E2E, dữ liệu giả |
| Tin | Frontend Developer Intern / Mạch số Studio |
| Job ID | `demo-machso-frontend-intern` |
| Hạn nộp công khai | 28/01/2027 |
| File | [workshop-candidate-e2e.pdf](../../../../images/jd-match-cv/e2e-2026-11-30/workshop-candidate-e2e.pdf), 2.925 bytes, một trang |
| Phạm vi | Một tài khoản giả, một đơn được xác nhận trên UI; không thử tải |

Lần chạy lịch sử dùng một ứng viên giả, JD Published còn hạn và PDF tổng hợp không có dữ liệu cá nhân. Bảng dưới ghi thông tin đã quan sát; không tạo dữ liệu hay gửi request production để dựng lại ảnh.

**Ảnh 5.4.8-A — Tin tuyển dụng và tiêu chí chấm hồ sơ.**

Trong **Việc làm**, mở tin cần thử. Đối chiếu vị trí, công ty và hạn nộp trước khi bấm **Đăng nhập để ứng tuyển**.

![Vị trí, công ty, hạn nộp và nút Đăng nhập để ứng tuyển](../../../../images/jd-match-cv/workshop/annotated/5-4-8-public-job-guide.png)

Trong **Quản lý tuyển dụng**, chọn tin tương ứng ở thanh bên trái. Mở **Tiêu chí JD** để xem trọng số. Ảnh được chụp sau khi tin đã nhận hồ sơ nên tiêu chí đang khóa.

![Vị trí đang chọn và bảng trọng số trong hộp thoại Tiêu chí tuyển dụng](../../../../images/jd-match-cv/workshop/annotated/5-4-8-hr-rubric-guide.png)

Mở danh sách hồ sơ của tin. Kiểm tra số hồ sơ trước khi ứng viên gửi; ca này bắt đầu ở **0**.

![Số lượng hồ sơ ban đầu: 0](../../../../images/jd-match-cv/workshop/annotated/5-4-8-zero-applications-guide.png)

### 2. Nộp CV bằng tài khoản ứng viên

Nếu chưa đăng nhập, trang chi tiết tin tuyển dụng sẽ hiển thị nút **Đăng nhập để ứng tuyển**. Bấm nút này để mở biểu mẫu **Đăng nhập**. Nếu chưa có tài khoản ứng viên, chọn **Đăng ký** ở cuối biểu mẫu.

![Form đăng nhập và liên kết Đăng ký](../../../../images/jd-match-cv/workshop/annotated/5-4-8-sign-in-guide.png)

Trong môi trường lab, điền **Họ và tên**, **Email** và **Mật khẩu** của tài khoản giả. Chọn **Tạo tài khoản** ở dưới form. Nếu đã có tài khoản thử, quay lại trang đăng nhập.

![1. Điền thông tin ứng viên; 2. Chọn Tạo tài khoản](../../../../images/jd-match-cv/workshop/annotated/5-4-8-sign-up-guide.png)

Sau khi đăng nhập, quay lại trang chi tiết tin. Trong mục **Ứng tuyển vị trí này** ở cuối cột bên phải, bấm ô **Chọn tệp CV PDF hoặc DOCX (1)** và chọn CV mẫu đã chuẩn bị. Khi tên tệp hiện trong ô, bấm **Nộp CV (2)**.

![1. Kiểm tra PDF đã chọn; 2. Chọn Nộp CV](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-cv-submit-full-guide.png)

Mở **Đơn đã nộp**. Nếu đơn xuất hiện với đúng tên tin, công ty, tệp CV và trạng thái **Đã nộp**, CV đã được gửi thành công.

![Tên tin và trạng thái ban đầu Đã nộp](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-submitted-guide.png)

### 3. Đối chiếu S3, DynamoDB và worker

**Ảnh 5.4.8-C — cùng một đơn trên DynamoDB, S3 và worker, chụp 30/11/2026.**

Người phụ trách đã đối chiếu một application giả trong DynamoDB. Báo cáo chỉ ghi các trường của đơn này; không đọc user, session hoặc đơn khác.

Các trường đã ghi nhận trong item lịch sử:

| Trường | Giá trị thực tế |
| --- | --- |
| Application ID | `7b1e26306ffeac86417dc03f24bbbb02b0e1467faf2d5068762318490cec0fb0` |
| Job ID | `demo-machso-frontend-intern` |
| Candidate ID giả | `3cff3a77-7f2d-4dd9-85f2-ba4a4125938f` |
| File key | `a8bd87d0-acf5-49a7-beb7-5fc42353248d.pdf` |
| submittedAt | `2026-11-30T04:32:19.595Z` |
| reviewedAt / reviewState | `2026-11-30T04:32:21.891Z` / `completed` |
| criteriaVersion | `1`, snapshot 5 tiêu chí |

Trong **DynamoDB → PartiQL editor**, chọn **JSON view** để xem tiền tố khóa của bản ghi thử.

![JSON của đúng application giả](../../../../images/jd-match-cv/workshop/annotated/5-4-8-application-json.png)

Ảnh S3 lịch sử ghi nhận object key `cv/a8bd87d0-acf5-49a7-beb7-5fc42353248d.pdf`.

Trong **S3 → bucket CV → Objects**, lọc theo key của PDF mẫu và xem dòng kết quả.

![S3 lọc đúng object của CV giả](../../../../images/jd-match-cv/workshop/annotated/5-4-8-s3-search.png)

Trong **Properties**, đối chiếu Last modified **11:32:20 UTC+07**, size **2.9 KB** trên Console / **2.925 bytes** file mẫu. Object ở Singapore, mã hóa **SSE-S3**. ETag `30f3fd7a63279d33cf9ceffaca83daa7` khớp MD5 file mẫu; CRC32 `zzO+/w==` cũng khớp. Chưa tải về để so từng byte, nên chỉ kết luận khớp metadata/checksum.

Mở PDF rồi chọn **Properties**. Xem **Last modified**, **Size** và **ETag**.

![Object CV giả: key, thời gian và kích thước; owner đã che](../../../../images/jd-match-cv/workshop/annotated/5-4-8-s3-properties.png)

Cuộn tới **Server-side encryption settings** và **Checksums**. Đối chiếu **SSE-S3** và **CRC32**.

![SSE-S3 và CRC32 của object thật](../../../../images/jd-match-cv/workshop/annotated/5-4-5-s3-object-encryption.png)

Log CloudWatch lịch sử của worker trong khoảng **04:32:20–04:32:21 UTC** ghi: START `04:32:20.856Z`, END/REPORT `04:32:21.951Z`; `reviewedAt` của đơn nằm trong khoảng này. Duration **1094.68 ms**, Billed **1583 ms**, Max Memory **122 MB**, Init **487.85 ms**. Log không chứa application ID khi thành công; không gọi đây là trace xuyên dịch vụ. Hai timestamp item chênh **2,296 giây (2296 ms)** trong mẫu này, không phải benchmark tải.

Trong **CloudWatch → Log events** của worker, đối chiếu các mốc **START** và **END**.

![Invocation worker trong cửa sổ xử lý đơn giả](../../../../images/jd-match-cv/workshop/annotated/5-4-9-log-events.png)

Worker `completed` chỉ nghĩa là đã kết thúc xử lý. HR thấy **0/100**, JavaScript/CSS/React/Git có đoạn trích nhưng ở **Cần HR xác nhận**; Dự án cá nhân **Chưa tìm thấy bằng chứng**. Không coi completed là đạt tiêu chí tuyển dụng hoặc tự đổi điểm để ảnh đẹp.

### 4. Kiểm tra HR và ranh giới quyền

**Ảnh 5.4.8-D — HR đọc kết quả và chuyển trạng thái; tải CV còn lỗi.**

Ảnh HR lịch sử ghi một hồ sơ giả, file `workshop-candidate-e2e.pdf` và đúng tin **Frontend Developer Intern / Mạch số Studio**.
Rubric **JavaScript** có trích dẫn **Trang 1**, điểm **0/100** và yêu cầu HR xác nhận.

![HR xem ứng viên giả và kết quả review](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-hr-review-guide.png)

Sau khi HR chuyển sang **Đang xem xét**, trạng thái vẫn còn khi danh sách được tải lại.
Lịch sử ghi HR cập nhật lúc **13:31 ngày 30/11/2026**. Truy vấn lại đúng khóa DynamoDB: `status="Đang xem xét"`, sự kiện `previousStatus="Đã nộp"`, `newStatus="Đang xem xét"`, `changedAt="2026-11-30T06:31:08.464Z"`. Không thay đổi hồ sơ thật.

Trong bảng **Chi tiết hồ sơ** bên phải, cuộn xuống để xem **Trạng thái tuyển dụng** và **Lịch sử trạng thái**.

![Toàn cảnh giao diện tuyển dụng với trạng thái HR và lịch sử ở cột phải](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run1-hr-status-full-guide.png)

Lần thử tải CV trả `{"error":"Vui lòng đăng nhập để tiếp tục."}`; không thu status HTTP và file không tải được. Chưa xác định nguyên nhân.

![Thông báo yêu cầu đăng nhập khi tải CV](../../../../images/jd-match-cv/workshop/annotated/5-4-8-hr-download-error-guide.png)

Ứng viên ca đầu chưa đăng nhập lại để xác minh trạng thái; ca thứ hai được ghi nhận độc lập ở mục 7.
Kiểm tra HR khác công ty/ứng viên thứ hai chỉ trên account và đơn giả được duyệt. Lần này chưa chạy ca truy cập chéo quyền; không suy ra từ S3 private hoặc khách bị chặn.

### 5. Ghi kết quả thật

| Ca kiểm tra | Kết quả / thời điểm | Minh chứng |
| --- | --- | --- |
| Khách xem JD, bị yêu cầu đăng nhập khi nộp | PASS trên UI, 30/11/2026 | 5.4.8-A/B |
| Ứng viên nộp PDF và thấy đơn | PASS trên UI; gửi 11:32:20, thu ảnh 11:33:36 giờ Việt Nam | 5.4.8-B |
| Item đơn khớp object S3 | PASS metadata/checksum; chưa so byte tải về | 5.4.8-C |
| Worker cập nhật review cho đúng đơn | PASS trạng thái completed; tương quan item/log theo thời gian, không có trace ID xuyên dịch vụ | 5.4.8-C |
| HR đọc kết quả và cập nhật mốc | PASS; Đang xem xét lưu ở UI/DynamoDB lúc 13:31:08 | 5.4.8-D |
| HR tải CV gốc | FAIL: yêu cầu đăng nhập; chưa hoàn tất download | 5.4.8-D |
| Ứng viên thấy trạng thái mới; truy cập ngoài quyền bị chặn | Chưa nghiệm thu toàn ca | 5.4.8-D |

Các ảnh E2E bên dưới được chụp **30/11/2026**, trước khi revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663` cập nhật lên website ngày 01/12/2026. Đây là minh chứng lịch sử, không chứng minh luồng E2E của revision mới. Ca đầu chưa PASS do tải CV lỗi và chưa xác minh trạng thái phía ứng viên; ca hai bổ sung phần xác minh trạng thái nhưng lỗi tải CV còn. Không gửi đơn hoặc đổi trạng thái production lần nữa chỉ để tạo ảnh. Nếu gặp HTTP 5xx, AccessDenied, tệp không khớp hoặc trạng thái không cập nhật, dừng và nhờ người được chủ tài khoản ủy quyền kiểm tra log.

### 6. Xử lý tình huống đổi phiên giữa các tab

Lần bấm nộp trước đó nhận **“Trang này dành cho ứng viên.”** Tải lại trang cho thấy phiên hiện tại là **Nhà tuyển dụng**; trước lần gửi thành công, HR kiểm tra đúng JD vẫn **0 hồ sơ**. Sau đăng xuất HR và đăng nhập lại ứng viên giả, nộp thành công đúng một đơn. Hiện tượng này chứng minh cần kiểm tra vai trò sau khi chuyển tài khoản, chưa đủ để kết luận nguyên nhân đổi phiên.

1. Nếu gặp thông báo này, dừng bấm nộp và tải lại để xem vai trò thật.
2. Đăng xuất, đăng nhập đúng ứng viên; kiểm tra **Đơn đã nộp** trước khi gửi lại để tránh trùng.
3. Khi chuyển sang HR để nghiệm thu, không đồng thời đăng nhập vai trò khác ở tab dùng chung phiên. Giữ ảnh lỗi trong hồ sơ troubleshooting, không thay bằng ảnh thành công giả.

### 7. Ca bổ sung: xác minh đủ hai vai trò trên cùng đơn giả

Ca thứ hai được duyệt riêng: tạo thêm **một ứng viên giả**, nộp **một PDF giả** vào tin demo hiện có, ngân sách phát sinh tối đa **0,10 USD**. Đây là giới hạn được duyệt, chưa phải chi phí đo được. Ca này dùng **Workshop Candidate E2E 2**; không ghép ID/thời gian của ca đầu ở mục 1–6.

| Trường đối chiếu | Ca thứ hai, 30/11/2026 |
| --- | --- |
| Application ID | `7b69c028785591b1fc2b9fe4d6a906b17b94f46fe8f75816ce9ee89918cfb04d` |
| Job / Candidate ID giả | `demo-machso-frontend-intern` / `c3f248fd-35b4-46fb-b2dd-83a509277144` |
| File key S3 | `cv/d80b5f02-31e2-4a14-a1f1-d1de17f6df35.pdf` |
| submittedAt / reviewedAt | `2026-11-30T07:19:35.370Z` / `2026-11-30T07:19:37.464Z` |
| HR chuyển trạng thái | `2026-11-30T07:30:28.527Z` = **14:30:28 giờ Việt Nam** |
| Kết quả ứng viên | **Đang xem xét**, **1 thông báo chưa đọc** |

Ca thứ hai ghi nhận ứng viên giả **Workshop Candidate E2E 2**, đúng JD/company và một application với PDF mẫu. Ảnh lịch sử cho thấy trạng thái **Đã nộp**; lần thu không tạo benchmark tải.

Sau khi đăng nhập bằng tài khoản thử thứ hai, tìm mục **Đơn đã nộp** trên thanh điều hướng phía trên. Ảnh dưới chỉ vị trí của mục này.

![Trang Việc làm sau khi ứng viên đăng nhập, khoanh mục Đơn đã nộp trên thanh điều hướng](../../../../images/jd-match-cv/workshop/annotated/5-4-8-candidate-signed-in-full-guide.png)

Quay lại tin demo. Trong mục **Ứng tuyển vị trí này**, bấm ô **Chọn tệp CV PDF hoặc DOCX (1)** và chọn CV mẫu đã chuẩn bị. Khi tên tệp hiện trong ô, bấm **Nộp CV (2)**.

![Ca hai: 1 — PDF giả đã chọn; 2 — nút nộp](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-cv-submit-guide.png)

Mở **Đơn đã nộp** và đọc trạng thái **Đã nộp** của đơn vừa gửi.

![Ca hai: đơn đã gửi và trạng thái ban đầu](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-submitted-guide.png)

Ảnh HR lịch sử ghi rubric JavaScript với trích dẫn trang 1, nhãn **Cần HR xác nhận** và tổng **0/100**. HR chuyển trạng thái sang **Đang xem xét** lúc **14:30:28 giờ Việt Nam**; dữ liệu lịch sử có `changedAt=2026-11-30T07:30:28.527Z` và request ID `08f844fe-e22f-4e3a-9c2b-97c6a83106b4`.

Trong màn hình HR, mở hồ sơ ứng viên thứ hai. Xem điểm và trích dẫn trong phần review.

![HR ca hai: ứng viên được chọn, điểm và trích dẫn](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-hr-review-guide.png)

Chọn **Đang xem xét** cho đơn thử trong lab rồi tải lại. Kiểm tra trạng thái và dòng cập nhật trong lịch sử.

![Trạng thái HR ca hai và lịch sử đã lưu](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-hr-status-guide.png)

Quay lại tài khoản ứng viên, mở **Đơn đã nộp**. Kiểm tra trạng thái **Đang xem xét** và thông báo chưa đọc.

![Ứng viên ca hai: thông báo chưa đọc và trạng thái Đang xem xét](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-candidate-notification-guide.png)

Ảnh S3 ca hai ghi metadata và checksum của PDF mẫu. Log worker ghi START **07:19:36.375Z**, END/REPORT **07:19:37.605Z**, duration **1229.61 ms**, billed **1698 ms**, memory **118 MB**, init **468.27 ms**. Log không có application ID nên chỉ đối chiếu được theo thời gian, chưa có distributed trace. Hai mốc thời gian của mục DynamoDB cách nhau **2.094 ms** trong lần quan sát này. Không đo tải.

Mở **Properties** của object ca hai để xem Region, thời gian ghi và kích thước.

![S3 ca hai: Region, thời gian sửa đổi và kích thước](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-s3-properties-guide.png)

Cuộn đến phần mã hóa và checksum của cùng object để đối chiếu với PDF mẫu.

![S3 ca hai: mã hóa và checksum](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-s3-encryption-guide.png)

Trong **CloudWatch → Log events**, đối chiếu **START**, **END** và số liệu ở dòng **REPORT** của ca hai.

![START END REPORT trong cửa sổ ca thứ hai](../../../../images/jd-match-cv/workshop/annotated/5-4-8-run2-worker-log.png)

| Phạm vi ca thứ hai | Kết quả |
| --- | --- |
| Nộp PDF, thấy đơn, review hoàn tất | PASS theo UI và item Console |
| S3 đúng key, metadata/checksum | PASS phạm vi metadata/checksum |
| HR đọc review, đổi trạng thái, reload vẫn giữ | PASS |
| Ứng viên đăng nhập lại thấy mốc mới và thông báo | PASS |
| HR tải CV gốc | Chưa thử lại trong ca thứ hai; lỗi xác thực ca đầu chưa giải quyết |
| Quyền chéo công ty/tài khoản, tải, recovery | Chưa chạy |

**Luồng nộp PDF → review → HR cập nhật → ứng viên nhận trạng thái/thông báo đã có minh chứng thật. Toàn bộ nghiệm thu vẫn PARTIAL vì tải CV gốc còn lỗi.** Xem [manifest ca thứ hai](../../../../images/jd-match-cv/e2e-2026-11-30/run2-evidence-manifest.json) để đối chiếu ID, timestamp và SHA-256 từng ảnh. Hình chữ nhật đen chỉ che định danh AWS. Không lưu mật khẩu trong báo cáo.

### 8. Phạm vi E2E đã xác minh và còn thiếu

| Scenario | Kết quả thực tế |
| --- | --- |
| 01 — Candidate authentication | Đăng ký/đăng nhập ứng viên giả và xác nhận vai trò trên production; không công khai thông tin đăng nhập. |
| 02 — Candidate profile và CV library | **Chưa kiểm tra** sửa hồ sơ hoặc upload CV library độc lập. Bằng chứng hiện có là upload CV trực tiếp khi ứng tuyển. |
| 03 — Job search và application | JD công khai, chọn tin, nộp PDF và trạng thái đơn đã được kiểm tra. Bộ lọc nâng cao chưa được kiểm tra trong ca E2E này. |
| 04 — HR job management | HR chọn tin đã Published và đọc rubric/hồ sơ; chưa tạo tin hoặc sửa Company Profile trong ca này. |
| 05 — HR CV download | **FAIL** trong ca đầu: endpoint yêu cầu đăng nhập và file không tải được. Ca thứ hai không thử lại. |
| 06 — Matching và review worker | PDF tạo trạng thái `completed`; HR thấy trích dẫn/rubric. Chưa đo độ chính xác tuyển dụng; log được tương quan theo thời gian, không có trace ID xuyên dịch vụ. |
| 07 — Communication và notification | Trạng thái và thông báo trong ứng dụng đã thấy ở tài khoản ứng viên thứ hai; email/SNS không được kiểm tra. |
| 08 — Cross-role / authorization | Cùng đơn giả đã được xem ở candidate, HR, DynamoDB, S3 và worker. Truy cập trái phép, HR khác công ty và ứng viên khác chưa được kiểm tra. |

**Kết luận:** bộ ảnh hỗ trợ tái lập phần luồng đã quan sát, không phải nghiệm thu đầy đủ mọi chức năng. Để chuyển PARTIAL thành PASS, cần sửa và xác minh HR download, rồi chạy kiểm tra quyền bằng tài khoản giả được cấp phép; chưa thực hiện hai việc này trong lần cập nhật tài liệu.

### Tài liệu tham khảo

- [API tạo đơn và kiểm tra quyền](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/api.mjs)
- [Worker review PDF](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/backend/review-worker.mjs)
- [Lambda, DynamoDB và xử lý serverless — CloudJourney](https://000078.awsfcaj.com/vi/)
- [Xem CloudWatch Logs của Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
