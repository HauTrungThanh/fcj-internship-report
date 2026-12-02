---
title: "Dọn dẹp tài nguyên lab"
date: 2026-12-02T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

## 1. Xác định đúng stack lab

Đăng nhập AWS Console bằng danh tính được cấp quyền. Ở góc trên bên phải, chọn **Asia Pacific (Singapore)** (`ap-southeast-1`). Tìm **CloudFormation** và chọn **Stacks** trong menu bên trái. Nếu danh sách trống, kiểm tra lại Region trước.

Trong **Stacks**, tìm đúng tên đã ghi trong hồ sơ lab. Ảnh dưới cho thấy bộ lọc **Active** đang hiển thị hai stack: **`jd-match-cv-demo`** (website, **UPDATE_COMPLETE**) và **`jd-match-cv-artifacts`** (gói triển khai, **CREATE_COMPLETE**). Giữ nguyên cả hai khi dọn lab. Nếu không thấy stack lab cần dọn, đối chiếu lại tài khoản và Region. Để xác nhận một stack đã xóa xong, kiểm tra trạng thái **DELETE_COMPLETE** theo bước 4.

![Danh sách Active: stack website UPDATE_COMPLETE và stack artifact CREATE_COMPLETE](../../../images/jd-match-cv/workshop/annotated/5-6-active-stacks-2026-12-02.png)

## 2. Kiểm tra trước khi mở thao tác xóa

Các ảnh dưới dùng stack website **`jd-match-cv-demo`** để chỉ vị trí các tab. Khi kiểm tra lab, chỉ mở stack lab đã xác minh và đối chiếu theo hồ sơ của stack đó.

**Stack info.** Chọn tab **Stack info** và đọc tên stack, **Status** và Region. Xem **Tags** nếu hồ sơ lab dùng tag để ghi chủ sở hữu hoặc môi trường.

![Stack info: tên stack website và trạng thái UPDATE_COMPLETE](../../../images/jd-match-cv/workshop/annotated/5-6-stack-info-2026-12-02.png)

**Resources.** Chọn **Resources**. Dùng cột **Logical ID**, **Physical ID** và **Type** để xác định từng tài nguyên trước khi quyết định giữ lại. Ảnh khoanh dòng Lambda **ApiFunction** làm ví dụ.

![Tab Resources và dòng ApiFunction trong danh sách tài nguyên](../../../images/jd-match-cv/workshop/annotated/5-6-resources.png)

**Outputs.** Chọn **Outputs** và nhìn cột **Key** để biết mỗi giá trị dùng cho tài nguyên nào. Với stack artifact, lấy tên bucket từ output **`ArtifactBucketName`** của chính stack đó. `CvBucketName` trong ảnh là bucket CV của ứng dụng.

![Tab Outputs và tên các khóa output của stack ứng dụng](../../../images/jd-match-cv/workshop/annotated/5-6-outputs.png)

**Events.** Chọn **Events** và xem cột **Status** của thao tác gần nhất. Dòng **UPDATE_COMPLETE** trong ví dụ là cập nhật thành công; đây không phải kết quả xóa.

![Tab Events và trạng thái UPDATE_COMPLETE của lần cập nhật website](../../../images/jd-match-cv/workshop/annotated/5-6-events.png)

**Template.** Chọn **Template** rồi tìm các thuộc tính `DeletionPolicy` và `UpdateReplacePolicy` ở từng resource. Ảnh chỉ vị trí tab và phần đầu template; các thuộc tính cần đọc nằm trong khai báo resource. Nếu một resource đặt `DeletionPolicy: Retain`, tài nguyên đó có thể vẫn tồn tại và phát sinh phí sau khi xóa stack.

![Tab Template và phần đầu SAM template đang hiển thị](../../../images/jd-match-cv/workshop/annotated/5-6-template.png)

Trước khi tiếp tục, xác nhận bucket có dùng chung, có dữ liệu cần giữ, bật versioning hoặc Object Lock không. Với bảng và tệp CV, thống nhất phương án sao lưu và thời gian lưu với chủ dữ liệu. Xác minh các điểm còn chưa rõ trước khi mở hộp thoại xóa.

## 3. Mở hộp thoại xóa và xác nhận

> **Cảnh báo:** Xóa stack không thể hoàn tác. Trước khi xác nhận, kiểm tra đúng **tài khoản AWS**, **Region** và **tên stack lab**. **`jd-match-cv-demo`** trong ảnh là stack website dùng để minh họa vị trí nút; khi dọn lab, hãy dùng tên stack lab của bạn.

Trong **CloudFormation → Stacks**, chọn stack lab cần dọn. Trên trang chi tiết của stack, bấm **Delete stack** ở góc trên bên phải, ngay bên trái nút **Update stack**.

![Trang chi tiết stack: tên stack và nút Delete stack trên thanh thao tác](../../../images/jd-match-cv/workshop/annotated/5-6-open-delete-guide.png)

Trong hộp thoại **Delete stack?**, đối chiếu tên trong dòng cảnh báo. **(1)** Nhập chính xác tên stack lab vào ô xác nhận. **(2)** Khi nút **Delete stack** ở góc dưới bên phải bật lên, bấm nút đó để bắt đầu xóa.

![Hộp thoại xác nhận: 1. Nhập tên stack; 2. Bấm Delete stack ở góc dưới bên phải](../../../images/jd-match-cv/workshop/annotated/5-6-confirm-delete-guide.png)

## 4. Kiểm tra sau khi xóa

Vào tab **Events** để theo dõi **DELETE_IN_PROGRESS**. Khi stack biến mất khỏi bộ lọc **Active** ở trang **Stacks**, đổi bộ lọc sang **Deleted** và tìm tên stack để kiểm tra **DELETE_COMPLETE**. Nếu thấy **DELETE_FAILED**, xem cột **Status reason** của tài nguyên lỗi để biết nguyên nhân trước khi thử lại.

Đối chiếu danh sách tài nguyên đã ghi ở bước 2. Kiểm tra riêng các tài nguyên có `DeletionPolicy: Retain` và bucket của lab, vì chúng có thể vẫn tồn tại sau khi stack đã xóa. Chỉ dọn stack artifact hoặc bucket riêng của lab sau khi xác nhận không còn hệ thống nào dùng chúng.

### Tài liệu tham khảo

- [Hướng dẫn triển khai AWS của workshop](../5.4-aws/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [DeletionPolicy — AWS documentation](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [S3 Versioning — AWS documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
