---
title: "Dọn dẹp tài nguyên lab"
date: 2026-11-30T00:00:00+07:00
weight: 6
chapter: false
pre: " <b> 5.6. </b> "
---

## 1. Phạm vi

Mục này mô tả cách nhận diện tài nguyên lab trước khi dọn dẹp. Stack demo đang phục vụ website không thuộc phạm vi. Danh sách đã chụp tại `ap-southeast-1` ngày **29/11/2026** chỉ hiển thị `jd-match-cv-demo` và `jd-match-cv-artifacts`; chưa có bằng chứng stack `jd-match-cv-workshop` tồn tại.

![Ảnh ngang CloudFormation: region và hai stack đang có, chụp 29/11/2026](../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**Cách đọc ảnh:** (1) region Singapore; (2) tên và trạng thái stack demo; (3) tên và trạng thái stack artifact. Khung đánh dấu là nét viền rỗng; ảnh không chứng minh đã tạo hoặc dọn lab.

## 2. Kiểm tra trước khi mở thao tác xóa

1. Đăng nhập Console bằng danh tính được cấp quyền. Ở bộ chọn region góc trên bên phải, chọn **Asia Pacific (Singapore)**; xác nhận URL/region là `ap-southeast-1`.
2. Tìm **CloudFormation** bằng thanh tìm dịch vụ, mở **Stacks**, rồi đối chiếu chính xác tên stack với hồ sơ lab. Không chọn `jd-match-cv-demo` hoặc `jd-match-cv-artifacts`.
3. Nếu stack lab tồn tại, mở stack đó và xem **Stack info**, **Resources**, **Outputs**, **Events**, **Tags** và **Template**. Đối chiếu tên, chủ sở hữu, region và physical ID; đọc `DeletionPolicy` cùng `UpdateReplacePolicy` trong template đã triển khai.
4. Với bucket artifact, lấy tên từ Output `ArtifactBucketName`; không đoán tên. Kiểm tra bucket có dùng chung, còn dữ liệu cần giữ, bật versioning hoặc Object Lock hay không. Với bảng và file CV, xác nhận retention/backup cùng chủ dữ liệu trước khi tiếp tục.
5. Nếu stack không đúng môi trường, resource dùng chung, policy chưa rõ, hoặc dữ liệu chưa được chốt, dừng tại đây.

**Ảnh cần bổ sung — `MISSING EVIDENCE`:** ảnh ngang của stack lab thật, vùng **Resources/Outputs/Template**, cùng cấu hình retention đã che định danh. Không dùng ảnh workshop mẫu thay cho tài nguyên của dự án.

## 3. Điểm dừng tại nút Delete

Chỉ khi người phụ trách đã xác nhận đúng lab, quyền xóa và dữ liệu cần giữ, mở **CloudFormation → Stacks → chọn đúng stack lab**. Chọn nút **Delete** trên trang stack. Khi hộp thoại xác nhận xuất hiện, chụp ảnh ngang để minh họa tên stack và cảnh báo, rồi **dừng tại hộp thoại này; không bấm nút xác nhận xóa**.

Thao tác xóa không được thực hiện trong báo cáo này. Không xóa stack demo/production, không xác nhận hộp thoại và không xóa bucket, object, bảng, log hay role. Không có kết quả `DELETE_COMPLETE` để báo cáo.

**Ảnh cần bổ sung — `MISSING EVIDENCE`:** hộp thoại xác nhận của stack lab đã được xác minh. Ảnh chỉ được chụp đến trước bước xác nhận; che account ID/ARN nếu xuất hiện.

### Tài liệu tham khảo

- [Hướng dẫn triển khai AWS của workshop](../5.4-AWS/)
- [CloudFormation — CloudJourney](https://000037.awsfcaj.com/vi/)
- [DeletionPolicy — AWS documentation](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- [S3 Versioning — AWS documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
