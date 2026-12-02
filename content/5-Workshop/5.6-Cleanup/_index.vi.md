---
title: "Dọn dẹp tài nguyên lab"
date: 2026-12-02T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

## 1. Xác định đúng stack lab

Đăng nhập AWS Console bằng danh tính được cấp quyền. Ở góc trên bên phải, chọn **Asia Pacific (Singapore)** (`ap-southeast-1`). Tìm **CloudFormation** và chọn **Stacks** trong menu bên trái. Nếu danh sách trống, kiểm tra lại Region trước.

![Region Singapore và mục Stacks trong menu CloudFormation](../../../images/jd-match-cv/workshop/annotated/5-4-3-1-cloudformation-stacks.png)

Trong **Stacks**, tìm đúng tên đã ghi trong hồ sơ lab. Giữ nguyên **`jd-match-cv-demo`** (website) và **`jd-match-cv-artifacts`** (gói triển khai). Ảnh dưới có **`jd-match-cv-workshop-artifacts`** ở trạng thái **REVIEW_IN_PROGRESS**; đây là mục artifact, không xác nhận stack ứng dụng lab **`jd-match-cv-workshop`** đã được tạo. Nếu không tìm thấy stack ứng dụng lab đã xác minh, dừng tại danh sách.

![Danh sách stack phân biệt website, artifact dùng chung và mục workshop artifact đang REVIEW_IN_PROGRESS](../../../images/jd-match-cv/workshop/annotated/5-6-stack-list.png)

## 2. Kiểm tra trước khi mở thao tác xóa

Các ảnh dưới dùng stack website **`jd-match-cv-demo`** để chỉ vị trí các tab. Khi kiểm tra lab, chỉ mở stack lab đã xác minh và đối chiếu theo hồ sơ của stack đó.

**Stack info.** Chọn tab **Stack info** và đọc tên stack, **Status** và Region. Xem **Tags** nếu hồ sơ lab dùng tag để ghi chủ sở hữu hoặc môi trường.

![Stack info: tên stack website và trạng thái UPDATE_COMPLETE](../../../images/jd-match-cv/workshop/annotated/5-6-stack-info.png)

**Resources.** Chọn **Resources**. Dùng cột **Logical ID**, **Physical ID** và **Type** để xác định từng tài nguyên trước khi quyết định giữ lại. Ảnh khoanh dòng Lambda **ApiFunction** làm ví dụ.

![Tab Resources và dòng ApiFunction trong danh sách tài nguyên](../../../images/jd-match-cv/workshop/annotated/5-6-resources.png)

**Outputs.** Chọn **Outputs** và nhìn cột **Key** để biết mỗi giá trị dùng cho tài nguyên nào. Với stack artifact, lấy tên bucket từ output **`ArtifactBucketName`** của chính stack đó. `CvBucketName` trong ảnh là bucket CV của ứng dụng.

![Tab Outputs và tên các khóa output của stack ứng dụng](../../../images/jd-match-cv/workshop/annotated/5-6-outputs.png)

**Events.** Chọn **Events** và xem cột **Status** của thao tác gần nhất. Dòng **UPDATE_COMPLETE** trong ví dụ là cập nhật thành công; đây không phải kết quả xóa.

![Tab Events và trạng thái UPDATE_COMPLETE của lần cập nhật website](../../../images/jd-match-cv/workshop/annotated/5-6-events.png)

**Template.** Chọn **Template** rồi tìm các thuộc tính `DeletionPolicy` và `UpdateReplacePolicy` ở từng resource. Ảnh chỉ vị trí tab và phần đầu template; các thuộc tính cần đọc nằm trong khai báo resource. Nếu một resource đặt `DeletionPolicy: Retain`, tài nguyên đó có thể vẫn tồn tại và phát sinh phí sau khi xóa stack.

![Tab Template và phần đầu SAM template đang hiển thị](../../../images/jd-match-cv/workshop/annotated/5-6-template.png)

Trước khi tiếp tục, xác nhận bucket có dùng chung, có dữ liệu cần giữ, bật versioning hoặc Object Lock không. Với bảng và tệp CV, thống nhất phương án sao lưu và thời gian lưu với chủ dữ liệu. Nếu một trong các điểm này chưa rõ, dừng tại đây.

## 3. Dừng ở hộp thoại xác nhận

Chỉ với **stack lab đã xác minh**, nút **Delete stack** trên trang stack sẽ mở hộp thoại xác nhận. Đọc lại tên stack trong câu cảnh báo, để trống ô xác nhận và chọn **Cancel** để đóng. Nút **Delete stack** trong hộp thoại là nút xóa cuối cùng; không bấm nút này trong workshop.

![Hộp thoại minh họa trên stack website: tên stack trong cảnh báo và nút Cancel](../../../images/jd-match-cv/workshop/annotated/5-6-cancel-delete.png)

Ảnh hộp thoại cho thấy ô xác nhận còn trống trên stack website. Mục này không thực hiện xóa tài nguyên.

### Tài liệu tham khảo

- [Hướng dẫn triển khai AWS của workshop](../5.4-aws/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [DeletionPolicy — AWS documentation](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [S3 Versioning — AWS documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
