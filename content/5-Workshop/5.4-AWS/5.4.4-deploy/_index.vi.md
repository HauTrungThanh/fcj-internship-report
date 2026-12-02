---
title: "Rà thay đổi stack bằng change set"
date: 2026-12-01T00:00:00+07:00
weight: 4
chapter: false
pre: " <b> 5.4.4. </b> "
---

Phần này hướng dẫn xem change set có sẵn của stack website `jd-match-cv-demo` tại `ap-southeast-1`. Ảnh minh họa ghi lại lần cập nhật đã hoàn tất; các bước bên dưới chỉ để xem, không tạo hoặc thực thi bản cập nhật.

### 1. Tìm CloudFormation

Trong AWS Console, gõ **CloudFormation** vào thanh tìm dịch vụ, rồi chọn kết quả CloudFormation. Ảnh đầu tiên khoanh đúng dịch vụ cần mở.

![Ảnh 5.4.4-1 — chọn dịch vụ CloudFormation trong kết quả tìm kiếm](../../../../images/jd-match-cv/workshop/annotated/5-4-4-1-cloudformation-search.png)

### 2. Chọn stack website hiện có

Trong menu bên trái **CloudFormation**, mở **Stacks** (1). Chọn đúng dòng **`jd-match-cv-demo`** (2) ở khu vực **Asia Pacific (Singapore)**. Ảnh chụp cho thấy stack ở trạng thái `UPDATE_COMPLETE`; các dòng còn lại là stack riêng.

![Ảnh 5.4.4-2 — mở Stacks trong CloudFormation rồi chọn jd-match-cv-demo](../../../../images/jd-match-cv/workshop/annotated/5-4-4-2-select-stack.png)

### 3. Mở Change sets

Menu bên trái cho biết bạn đang ở **CloudFormation → Stacks**. Trong thanh tab của stack đã chọn, chọn **Change sets** (3). Ảnh chụp cho thấy danh sách đang trống; phần **Last executed change set** bên dưới là nơi mở change set đã chạy gần nhất.

![Ảnh 5.4.4-3 — vị trí tab Change sets trong chi tiết stack](../../../../images/jd-match-cv/workshop/annotated/5-4-4-change-sets-tab-2026-12-02.png)

### 4. Chọn change set cần xem

Nếu vừa tạo change set mới, tìm đúng tên trong bảng **Change sets**, rồi mở tên đó để kiểm tra. Ảnh hiện tại ghi nhận bảng trống tại thời điểm chụp nên chưa có change set mới đang chờ rà. Nếu cần xem lần cập nhật gần nhất, mở liên kết trong **Last executed change set**; mốc ghi trên ảnh là **01/12/2026 12:33:10 UTC+07**.

![Ảnh 5.4.4-4 — mở Last executed change set và đối chiếu thời điểm thực thi](../../../../images/jd-match-cv/workshop/annotated/5-4-4-last-executed-2026-12-02.png)

### 5. Xác nhận trạng thái change set

Đọc tên change set ở đầu trang, rồi xem **Change set status** và **Execution status** ở cột bên phải. Ví dụ trong ảnh là `CREATE_COMPLETE` và `EXECUTE_COMPLETE`: change set đã chạy xong, vì vậy chỉ xem lịch sử, không chạy lại.

![Ảnh 5.4.4-5 — trạng thái tạo và thực thi của change set lịch sử](../../../../images/jd-match-cv/workshop/annotated/5-4-4-5-execution-status.png)

### 6. Rà từng tài nguyên thay đổi

Mở **Resource changes**. Đọc lần lượt **Logical ID**, **Action**, **Resource type** và **Replacement**. Ảnh này ghi hai dòng `ApiFunction` và `ReviewWorker`, đều là `Modify` loại `AWS::Lambda::Function`, với **Replacement: False**.

![Ảnh 5.4.4-6 — hai tài nguyên Lambda được sửa và cột Replacement](../../../../images/jd-match-cv/workshop/annotated/5-4-4-6-resource-changes.png)

Change set lịch sử có tên `match-jd-cv-main-d350ca3-20261201`; phần mô tả ghi gói mã từ `Match-JD-CV main d350ca3`. Ảnh này chứng minh các trường đang hiển thị trong Console, không thay cho việc đối chiếu toàn bộ mã nguồn hay xác nhận các luồng ứng dụng end-to-end. Phần kiểm tra ứng dụng nằm ở 5.4.8.

### Tài liệu tham khảo

- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [Tùy chọn triển khai bằng AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html)
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
