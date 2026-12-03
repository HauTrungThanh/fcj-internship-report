---
title: "Kiểm thử end-to-end"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 5.4.8. </b> "
---

## Ca production ngày 02/12/2026: ứng viên, HR và AWS

Ca này dùng tin **Frontend Developer Intern — Mạch số Studio** và `cv-mau.pdf`. Các ảnh bên dưới tập trung vào nút thao tác và trạng thái cần kiểm tra.

#### A. Website production

Mở tin khi chưa đăng nhập. Kiểm tra tên vị trí, công ty và chọn **Đăng nhập để ứng tuyển**.

![P01 — Tin tuyển dụng và nút ứng tuyển](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p01-job-listing.png)

Trong form **Đăng nhập**, điền email và mật khẩu tài khoản ứng viên (1), rồi bấm **Đăng nhập** (2).

![P02 — Form đăng nhập](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p02-sign-in.png)

Nếu chưa có tài khoản, chọn **Đăng ký** ở cuối form đăng nhập. Điền thông tin (1), rồi chọn **Tạo tài khoản** (2).

![P02 — Form đăng ký](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p02b-registration.png)

Mở **Hồ sơ cá nhân**. **Thư viện CV** nằm bên phải **Hồ sơ nghề nghiệp**, ngay dưới **Thông báo tuyển dụng**. Kiểm tra các thao tác **Xem CV**, **Tải xuống**, **Cập nhật phiên bản mới** và **Thêm CV PDF hoặc DOCX**.

![P03 — Thư viện CV](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p03-cv-library-context.png)

Trong **Thư viện CV**, bấm **Chỉnh sửa** ngay trên dòng `cv-mau.pdf`. Nhập tên hiển thị vào ô **Đổi tên CV** (1), rồi bấm **Lưu tên** (2).

![P04 — Đổi tên CV](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p04-edit-cv-name-context.png)

Chọn **Xem CV** để mở tệp. PDF mở bằng trình xem PDF của trình duyệt; DOCX mở ở tab mới dưới dạng văn bản thuần.

Bật **Gợi ý việc làm theo CV** nếu đang tắt, sau đó mở **Việc làm**. Gợi ý phù hợp nằm dưới banner.

Quay lại tin đã chọn, cuộn xuống cuối cột bên phải, dưới **Thông tin chung**, đến **Ứng tuyển vị trí này**; chọn `cv-mau.pdf` trong **Chọn CV**, rồi bấm **Nộp CV**.

![P07 — Chọn CV và nộp](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p07-select-cv-context.png)

Kiểm tra thông báo **Hồ sơ đã nộp**, trạng thái **Đã nộp** và tên tệp `cv-mau.pdf`.

![P08 — Kết quả nộp hồ sơ](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p08-application-submitted-context.png)

Mở **Đơn đã nộp**; kiểm tra dòng **Frontend Developer Intern — Mạch số Studio** và trạng thái.

Đăng nhập bằng HR riêng của **Mạch số Studio**. Trên thanh điều hướng, chọn **Quản lý tuyển dụng** (1). Chọn **Frontend Developer Intern** ở danh sách bên trái (2); hàng đợi hiện trong **Bảng xếp hạng** ở giữa.

![P10 — Hàng đợi hồ sơ của HR](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p10-hr-company-queue-context.png)

Trong thanh công cụ bên phải tên vị trí, bấm **Tiêu chí JD** để mở bảng tiêu chí của tin. Nút nằm giữa **Quản lý HR** và **Đăng tin** trong ảnh.

![P11 — Nút Tiêu chí JD](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p11-hr-rubric-context.png)

Đóng hộp tiêu chí, chọn hồ sơ trong bảng rồi xem vị trí phần đánh giá ở cột **Chi tiết hồ sơ**.

Bấm **Tải CV gốc**, rồi kiểm tra tệp trong bảng **Downloads** của trình duyệt.

Trong cột **Chi tiết hồ sơ** bên phải, cuộn xuống qua **Tải CV gốc** đến **Trạng thái tuyển dụng**. Chọn **Đang xem xét**, rồi kiểm tra mốc này sáng trên thanh trạng thái.

![P12 — HR cập nhật trạng thái](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p12-hr-status-context.png)

Cuộn tiếp xuống dưới **Ghi chú nội bộ** để xem **Lịch sử trạng thái**. Ảnh sau minh họa vị trí hai mốc trên một hồ sơ khác.

![P12 — Vị trí lịch sử trạng thái trong cột chi tiết](../../../../images/jd-match-cv/workshop/annotated/5-4-8-p12-hr-status-history-example.png)

Quay lại tài khoản ứng viên, mở **Đơn đã nộp** rồi xem trạng thái và thông báo của đúng tin.

**Kết quả giao diện:** lịch sử HR ghi **Đã nộp lúc 15:19 ngày 02/12/2026** (giờ Việt Nam); ứng viên nhận thông báo **Đang xem xét lúc 15:24**. Chưa kiểm thử quyền truy cập chéo giữa các công ty.

#### B. AWS Management Console

Chọn region **Asia Pacific (Singapore)**. Mở **CloudFormation → Stacks**, chọn `jd-match-cv-demo`.

Mở tab **Change sets**.

![A01 — Change sets của stack](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a01-stack-details.png)

Tìm **Last executed change set** và thời điểm thực thi.

Mở change set để xem resource changes. Ảnh ghi nhận nội dung trong Console, không tự xác minh toàn bộ mã nguồn hay luồng ứng dụng.

**A02 — DynamoDB.** Trong **DynamoDB**, mở **Explore items** từ menu bên trái, rồi chọn bảng **jd-match-cv-demo**.

Ảnh chỉ vị trí **JSON view**. Bản ghi đã mở thuộc loại `cv-version` và cho thấy CV đã xử lý. Cần mở bản ghi `application:` riêng để xác minh đơn.

![A02 — Vị trí JSON view trong màn hình Edit item](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a02-dynamodb-cv-version.png)

Để chụp đúng A02, trong **Explore items** chọn **Scan**, thêm bộ lọc **key (String) → Begins with → application:**, rồi chọn **Run**. Mở bản ghi của đúng tin và xem **JSON view**: đối chiếu **jobId**, **submittedAt** (khoảng **08:19 UTC**), **reviewState** và **fileKey**. Khi xem xong, chọn **Cancel** để thoát màn hình **Edit item**.

Mở **S3 → Buckets**, chọn bucket CV của stack.

Trong **Objects**, mở thư mục **cv/**.

![A03 — Mở thư mục cv/](../../../../images/jd-match-cv/workshop/annotated/5-4-8-a03-s3-cv-prefix.png)

Đối chiếu **Last modified** và **Size**. Dòng được chọn gần giờ nộp. Cần **fileKey** từ bản ghi đơn A02 để xác nhận đúng object.

Mở **CloudWatch → Logs → Log groups**, chọn log group của Lambda xử lý CV.

Trong **Log streams**, tìm stream gần giờ nộp. Ca này mới ghi nhận thời điểm sự kiện gần nhất; chưa có `START`, `END`, `REPORT` của đúng invocation.

**Kết quả đối chiếu AWS:** A01 xác nhận trạng thái stack/change set; A03 cho thấy object trong bucket; A04 cho thấy log group và stream. Chưa có bản ghi A02 khớp đơn, chưa xác nhận object A03 thuộc đơn này, và chưa có log invocation A04 chứng minh worker xử lý thành công. Không suy diễn từ timestamp gần nhau.

## Đối chiếu với ca ngày 30/11/2026

Hai ca dùng CV và ứng viên mẫu ngày 30/11 ghi nhận ứng viên nộp CV, worker xử lý và HR đổi trạng thái. Ca đầu gặp lỗi khi tải CV bằng tài khoản HR. Ngày 02/12, mục **Downloads** ghi nhận trình duyệt nhận được PDF, còn trang **Đơn đã nộp** hiển thị trạng thái mới.

### Tài liệu tham khảo

- [Mã nguồn Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV)
- [Lambda và DynamoDB — CloudJourney](https://000078.awsfcaj.com/vi/)
- [Xem CloudWatch Logs của Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html)
