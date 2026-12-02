---
title: "Rà và cập nhật stack bằng change set"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

### 1. Chuẩn bị change set từ mã nguồn mới

Stack đang được ghi nhận là website hiện có `jd-match-cv-demo` tại `ap-southeast-1`. Không đổi sang `jd-match-cv-workshop` hoặc tạo website mới. Nội dung trang ghi lại change set và kết quả đã quan sát; không yêu cầu tạo hoặc thực thi thay đổi mới. Thao tác triển khai chỉ dành cho người được chủ tài khoản ủy quyền.

### 2. Mở và rà change set trong Console

1. Mở AWS Console. Bộ chọn region góc trên bên phải → **Asia Pacific (Singapore)**.
2. Thanh tìm dịch vụ → **CloudFormation** → **Stacks** → chọn chính xác **`jd-match-cv-demo`**.
3. Mở tab **Change sets**. Chọn change set mới tạo; nếu xem lịch sử 01/12/2026, change set có tên `match-jd-cv-main-d350ca3-20261201`. Không execute lại change set lịch sử đã hoàn tất.
4. Mở tab **Changes**. Rà từng dòng **Action**, **Logical ID**, **Resource type** và **Replacement**. So sánh với template tại revision đang đóng gói.
5. Dừng nếu có **Remove**, **Replacement: True**, đổi IAM/data hoặc thay resource ngoài phạm vi đã duyệt. Chụp màn hình khi tên stack và các dòng thay đổi còn đọc rõ; đánh số thứ tự và khoanh vùng bằng khung chữ nhật viền rỗng.

> **Ảnh 5.4.4-A — `MISSING EVIDENCE`:** Cần ảnh thật từ trang **Changes** của change set cần rà, trước khi thực thi. Ảnh phải cho thấy stack, change set, **Action**, **Logical ID**, **Resource type** và **Replacement**. Ảnh change set lịch sử đã thực thi không thay thế được ảnh này; tên change set cũng không chứng minh code hash đã khớp.

### 3. Ghi nhận kết quả đã quan sát

Người phụ trách mở **CloudFormation → Stacks → `jd-match-cv-demo` → Events** và đọc trạng thái cuối của lần cập nhật đã thực hiện. Ghi lại `UPDATE_COMPLETE` hoặc lỗi thực tế cùng thời gian; không chọn **Execute change set** để dựng lại bằng chứng. Mở **Outputs** để đối chiếu URL/tên tài nguyên hiện có; không chụp tham số nhạy cảm. Không cần đổi DNS hoặc tạo host mới.

> **Ảnh 5.4.4-B — `MISSING EVIDENCE`:** Cần hai ảnh thật, chụp riêng: (1) **Events** có stack, trạng thái cuối và thời gian; (2) **Outputs** có tên hoặc URL cần báo cáo. Ảnh hiện có chỉ hiển thị trạng thái tải, chưa đọc được kết quả. Che account ID, ARN, email và mọi giá trị bí mật.

### 4. Kết quả cần ghi

Ghi revision source, tên change set, ngày/giờ, trạng thái stack và những resource có thay đổi. Tách rõ trạng thái đã quan sát với kết quả mong đợi. `UPDATE_COMPLETE` chứng minh CloudFormation hoàn tất thao tác, không tự chứng minh luồng đăng nhập, HR hoặc xử lý CV hoạt động; phần đó được đối chiếu riêng ở 5.4.8.

### Tài liệu tham khảo

- [AWS SAM — CloudJourney](https://000080.awsfcaj.com/vi/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [AWS SAM deploy options](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
