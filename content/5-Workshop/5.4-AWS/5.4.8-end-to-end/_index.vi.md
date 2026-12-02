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

**Ảnh 5.4.8-A — minh chứng JD và rubric lịch sử.**

![1 — vị trí, công ty và hạn nộp; 2 — đăng nhập để ứng tuyển](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a-public-job-annotated.png)
>
![1 — rubric HR và trọng số tiêu chí](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a2-hr-rubric-annotated.png)
>
![1 — chưa có hồ sơ; 2 — danh sách trống](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a3-zero-applications-annotated.png)

### 2. Minh chứng đơn ứng tuyển

Lần chạy lịch sử ghi nhận ứng viên giả mở trang đăng nhập từ JD, chọn `workshop-candidate-e2e.pdf` và gửi một đơn. Ảnh đăng nhập có sẵn chứa thông tin tài khoản nên không đưa vào report; ảnh form đăng ký bị cắt, cần thay bằng ảnh đọc rõ. Không lặp lại đăng ký hoặc gửi đơn trên production để tạo ảnh.

> **Ảnh 5.4.8-B1 — `MISSING EVIDENCE`:** Chụp trang đăng nhập có ngữ cảnh JD. Dùng tài khoản giả, xóa email/mật khẩu đã nhập và căn khung để đọc rõ các nút đăng nhập.
>
> **Ảnh 5.4.8-B2 — `MISSING EVIDENCE`:** Chụp form đăng ký trống, thấy đủ các trường và nút tạo tài khoản. Không để lộ thông tin xác thực hoặc dữ liệu cá nhân.

**Ảnh 5.4.8-B — tệp đã chọn trước khi gửi, chụp 30/11/2026.**

![1 — CV giả đã chọn; 2 — nút nộp](../../../../images/jd-match-cv/workshop/annotated/5-4-8-b2-run1-cv-ready-annotated.png)

Trang đơn đã nộp ghi nhận đúng tin, công ty, tệp và trạng thái đầu **Đã nộp**. HTTP status không được thu.

![1 — đơn ứng tuyển giả đã gửi; 2 — trạng thái ban đầu](../../../../images/jd-match-cv/workshop/annotated/5-4-8-b3-submitted-annotated.png)

Khung đánh dấu chỉ tin đã nộp và trạng thái **Đã nộp**.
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

![JSON của đúng application giả](../../../../images/jd-match-cv/e2e-2026-11-30/43-synthetic-application-json.jpg)

Ảnh S3 lịch sử ghi nhận object key `cv/a8bd87d0-acf5-49a7-beb7-5fc42353248d.pdf`.

![S3 lọc đúng object của CV giả](../../../../images/jd-match-cv/e2e-2026-11-30/22-s3-filtered-object.jpg)

4. Trong **Properties**, đối chiếu Last modified **11:32:20 UTC+07**, size **2.9 KB** trên Console / **2.925 bytes** file mẫu. Object ở Singapore, mã hóa **SSE-S3**. ETag `30f3fd7a63279d33cf9ceffaca83daa7` khớp MD5 file mẫu; CRC32 `zzO+/w==` cũng khớp. Chưa tải về để so từng byte, nên chỉ kết luận khớp metadata/checksum.

![Object CV giả: key, thời gian và kích thước; owner đã che](../../../../images/jd-match-cv/e2e-2026-11-30/23-s3-object-overview.jpg)

![SSE-S3 và CRC32 của object thật](../../../../images/jd-match-cv/e2e-2026-11-30/24-s3-object-encryption.jpg)

Log CloudWatch lịch sử của worker trong khoảng **04:32:20–04:32:21 UTC** ghi: START `04:32:20.856Z`, END/REPORT `04:32:21.951Z`; `reviewedAt` của đơn nằm trong khoảng này. Duration **1094.68 ms**, Billed **1583 ms**, Max Memory **122 MB**, Init **487.85 ms**. Log không chứa application ID khi thành công; không gọi đây là trace xuyên dịch vụ. Hai timestamp item chênh **2,296 giây (2296 ms)** trong mẫu này, không phải benchmark tải.

![Invocation worker trong cửa sổ xử lý đơn giả](../../../../images/jd-match-cv/e2e-2026-11-30/31-worker-invocation-log.jpg)

Worker `completed` chỉ nghĩa là đã kết thúc xử lý. HR thấy **0/100**, JavaScript/CSS/React/Git có đoạn trích nhưng ở **Cần HR xác nhận**; Dự án cá nhân **Chưa tìm thấy bằng chứng**. Không coi completed là đạt tiêu chí tuyển dụng hoặc tự đổi điểm để ảnh đẹp.

### 4. Kiểm tra HR và ranh giới quyền

**Ảnh 5.4.8-D — HR đọc kết quả và chuyển trạng thái; tải CV còn lỗi.**

Ảnh HR lịch sử ghi một hồ sơ giả, file `workshop-candidate-e2e.pdf` và đúng tin **Frontend Developer Intern / Mạch số Studio**.
Rubric **JavaScript** có trích dẫn **Trang 1**, điểm **0/100** và yêu cầu HR xác nhận.

![HR xem ứng viên giả và kết quả review](../../../../images/jd-match-cv/workshop/annotated/5-4-8-d-hr-review-run1-annotated.png)

Sau khi HR chuyển sang **Đang xem xét**, trạng thái vẫn còn khi danh sách được tải lại.
4. Lịch sử ghi HR cập nhật lúc **13:31 ngày 30/11/2026**. Truy vấn lại đúng khóa DynamoDB: `status="Đang xem xét"`, sự kiện `previousStatus="Đã nộp"`, `newStatus="Đang xem xét"`, `changedAt="2026-11-30T06:31:08.464Z"`. Không thay đổi hồ sơ thật.

![Trạng thái HR và lịch sử sau khi cập nhật](../../../../images/jd-match-cv/workshop/annotated/5-4-8-d-hr-status-run1-annotated.png)

Lần thử tải CV trả `{"error":"Vui lòng đăng nhập để tiếp tục."}`; không thu status HTTP và file không tải được. Chưa xác định nguyên nhân.

![1 — HR tải CV nhưng hệ thống yêu cầu đăng nhập](../../../../images/jd-match-cv/workshop/annotated/5-4-8-d1-download-error-annotated.png)

Ứng viên ca đầu chưa đăng nhập lại để xác minh trạng thái; ca thứ hai được ghi nhận độc lập ở mục 7.
7. Kiểm tra HR khác công ty/ứng viên thứ hai chỉ trên account và đơn giả được duyệt. Lần này chưa chạy ca truy cập chéo quyền; không suy ra từ S3 private hoặc khách bị chặn.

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

![Ứng viên giả thứ hai đã đăng nhập](../../../../images/jd-match-cv/e2e-2026-11-30/56-run2-candidate-signed-in.jpg)

![Ca hai: 1 — PDF giả đã chọn; 2 — nút nộp](../../../../images/jd-match-cv/workshop/annotated/5-4-8-b4-run2-pdf-submit-annotated.png)

![Ca hai: đơn đã gửi và trạng thái ban đầu](../../../../images/jd-match-cv/workshop/annotated/5-4-8-b4-run2-submitted-annotated.png)

> **Ảnh 5.4.8-C2 — `MISSING EVIDENCE`:** Thay ảnh DynamoDB ca hai bị cắt bằng ảnh đọc được của đúng item giả. Giữ các trường cần đối chiếu trong khung; không suy diễn giá trị ngoài ảnh.

Ảnh HR lịch sử ghi rubric JavaScript với trích dẫn trang 1, nhãn **Cần HR xác nhận** và tổng **0/100**. HR chuyển trạng thái sang **Đang xem xét** lúc **14:30:28 giờ Việt Nam**; dữ liệu lịch sử có `changedAt=2026-11-30T07:30:28.527Z` và request ID `08f844fe-e22f-4e3a-9c2b-97c6a83106b4`.

![HR ca hai: (1) ứng viên được chọn; (2) kết quả review](../../../../images/jd-match-cv/workshop/annotated/5-4-8-d3-hr-review-crop-annotated.png)
>
![Trạng thái HR ca hai và lịch sử đã lưu](../../../../images/jd-match-cv/workshop/annotated/5-4-8-d4-hr-status-history-crop-annotated.png)
>
> **Ảnh 5.4.8-C4 — `MISSING EVIDENCE`:** Thay ảnh DynamoDB status history bị cắt bằng ảnh đọc được của bản ghi giả; che định danh không cần cho phần giải thích.
>
![Ứng viên ca hai: (1) thông báo chưa đọc; (2) trạng thái **Đang xem xét**](../../../../images/jd-match-cv/workshop/annotated/5-4-8-e-candidate-notification-crop-annotated.png)

Ảnh S3 ca hai ghi metadata/checksum cùng PDF mẫu. Log worker ghi START **07:19:36.375Z**, END/REPORT **07:19:37.605Z**, duration **1229.61 ms**, billed **1698 ms**, memory **118 MB**, init **468.27 ms**. Log không có application ID nên đây là tương quan thời gian/item, không phải distributed trace. Không đo tải.

![S3 ca hai: key, Region, thời gian, kích thước; URI và ARN đã che](../../../../images/jd-match-cv/workshop/annotated/5-4-8-c3-s3-object-facts-annotated.png)

![S3 ca hai: mã hóa và checksum](../../../../images/jd-match-cv/workshop/annotated/5-4-8-c3-s3-encryption-checksum-annotated.png)

![START END REPORT trong cửa sổ ca thứ hai](../../../../images/jd-match-cv/e2e-2026-11-30/65-run2-worker-log.jpg)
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
