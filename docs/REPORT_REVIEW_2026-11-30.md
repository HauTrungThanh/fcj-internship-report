# Rà nội dung báo cáo ngày 30/11/2026

## Yêu cầu và phạm vi

Bỏ giải thích sau class, điền email, ảnh cập nhật sau. Dùng ba blog nhóm từ báo cáo Kiệt, giữ tác giả và bài gốc. Bỏ ghi chú biên soạn khỏi nội dung nộp. Đọc chi phí trực tiếp AWS. Mô tả tự đánh giá nguyên văn template Lữ Thiện. Bỏ tổng kết tự thêm ngoài 12 tuần. Giữ theme, navigation và các thành phần đồ họa gốc.

Người dùng xác nhận không có nhật ký tuần đầu/sự kiện và yêu cầu biên soạn. Nội dung học tập để ở mức kế hoạch, không điền ngày hoàn thành hoặc sự kiện giả. Sự kiện trống, không lấy ảnh người khác. Ghi chú cần bổ sung chỉ nằm tại docs/.

## Nguồn blog và tự đánh giá

Blog: https://github.com/BirdBB27/aws-fcaj-report/tree/e5fb44c1417f9a6f991f9e5639bc6e9dcaf69964/content/3-BlogsPosted

Chỉ sửa URL ảnh cho subpath Pages và chữ hoa/thường trong đường dẫn index cho khớp output Hugo. Nội dung bài, tác giả, ngày và permalink giữ nguyên nguồn. Hash nguồn/adaptation: docs/verification/2026-11-30-group-blog-source.json. Mô tả self-assessment lấy từ template c49d601; 12 tiêu chí/mô tả mỗi ngôn ngữ lưu trong template-self-assessment.json. Source checker so sánh nguyên văn. Không lấy điểm mẫu.

## AWS: chỉ đọc

Phiên CLI hiện có hoạt động. Stack jd-match-cv-demo tại ap-southeast-1: UPDATE_COMPLETE, tag Project=JDMatchCv / Environment=demo. Không đọc biến môi trường, credentials, CV hoặc payload nghiệp vụ. Không tạo/cập nhật/xóa tài nguyên.

Ba truy vấn Cost Explorer, các khoảng thời gian theo UTC và mốc End không bao gồm:

1. 01/11–01/12, DAILY, group SERVICE, UnblendedCost/NetUnblendedCost/UsageQuantity: tổng quan tài khoản, raw giữ ở .local; không công bố dịch vụ ngoài phạm vi.
2. 29/11–01/12, DAILY, lọc Singapore, group SERVICE/USAGE_TYPE: phản hồi tại docs/verification/2026-11-30-singapore-service-usage-daily.json, không có account ID/secret.
3. Cùng kỳ/region, group Project/SERVICE: Project chưa phân bổ; phản hồi tại docs/verification/2026-11-30-singapore-project-tag-cost.json.

Ngày có usage: 29/11 UTC, Estimated=true. Mỗi dịch vụ liên quan có UnblendedCost=0. Mức hiển thị 0,00 USD chưa phải hóa đơn chốt, chi phí trước ưu đãi hoặc phí riêng dự án. Không cộng UsageQuantity khác đơn vị. Lambda 242 requests/17,023 GB-s; DynamoDB 838 RRU/719 WRU/1 stream request; S3 31 Tier1/189 Tier2; SQS 17 requests. Không cộng lại sample 16 Lambda requests vào tổng CE. Không dự phóng tháng mới khi thiếu workload.

API CE có thể phát sinh 0,01 USD/trang. Ba phản hồi một trang dự kiến 0,03 USD; chưa phải phí được Billing ghi nhận. Không bật cost allocation tag hoặc thay Billing settings.

## Kiểm tra

Source checker đạt với 64 trang; template được bảo toàn. Bằng chứng build/browser: docs/BUILD_NOTES.md. Source secret guard là kiểm tra giới hạn, không phải chứng nhận an toàn tuyệt đối.
