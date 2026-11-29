# Nguồn và giới hạn

Tra cứu 30/11/2026, Asia/Ho_Chi_Minh. Quy định quyết định nội dung; template quyết định cấu trúc/UI; báo cáo Kiệt tham khảo format; dữ liệu người dùng/source quyết định kết quả cá nhân.

## Quy định đã đọc

Đọc qua browser/WebMCP read-only. Project/content hiển thị cập nhật 23/11/2026. Lần PowerShell gặp 429/Security Checkpoint không còn là lý do ghi chưa đọc nguồn.

- https://hcm-rules.awsfcaj.com/project
- https://hcm-rules.awsfcaj.com/project/content
- https://hcm-rules.awsfcaj.com/project/requirement
- https://hcm-rules.awsfcaj.com/project/standard
- https://hcm-rules.awsfcaj.com/scoring
- https://hcm-rules.awsfcaj.com/scoring/attentions
- https://hcm-rules.awsfcaj.com/scoring/workshop
- https://hcm-rules.awsfcaj.com/scoring/attendance
- https://hcm-rules.awsfcaj.com/scoring/attitude-style
- https://hcm-rules.awsfcaj.com/scoring/bonus
- https://hcm-rules.awsfcaj.com/scoring/deductions
- https://hcm-rules.awsfcaj.com/instructions/fcaj-submission

Route /3-project/ và /5-scoring/ cũ được thay bằng route chính thức đang có trên sidebar.

**Mâu thuẫn cần hỏi chương trình:** scoring tổng quan/bảng con có số tổng/tiêu đề chưa khớp; submission có một dòng nhắc ba lần nhưng nhiều chỗ ghi tối đa một lần. Không tự suy ra barem hoặc quyền nộp lại. Không tự chấm điểm. Chốt deadline/số lần nộp trước submit.

## Template và tham khảo

- https://github.com/thienluhoan/fcj-workshop-template — HEAD c49d6013b9339beee033cfb09bf97e6690180511, Hugo extended 0.134.3, EN/VI, 7 nhóm.
- https://workshop-sample.awsfcaj.com/
- https://github.com/BirdBB27/aws-fcaj-report
- https://birdbb27.github.io/aws-fcaj-report/

Mục 2 tham khảo vẫn IoT Weather Platform; mục 5 vẫn S3 VPC Endpoints; mục 6 tick mẫu; mục 7 cảm nhận mẫu. Không lấy làm của Thành. Không dùng avatar/ảnh check-in của Kiệt. Graphic assets mặc định giữ nguyên để bảo toàn template; content mới không dẫn ảnh cá nhân/lab mẫu. Không tuyên bố quyền sở hữu theme/nội dung gốc; repo mẫu chưa có thông tin license nội dung đã xác minh.

## Dự án

Nguồn dự án được đọc từ source/tài liệu local và đối chiếu Git. Lần rà ngày 30/11 bổ sung ba truy vấn Cost Explorer cùng metadata stack chỉ đọc; không thay hạ tầng AWS:

- https://github.com/HauTrungThanh/JD-Match-Cv/commit/2390f6897a3f830c53497370ea0a9df41a280e0e
- https://github.com/HauTrungThanh/JD-Match-Cv/actions/runs/46308106292
- https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt
- https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md
- https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-w62-lambda-sample.json
- https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/CLOUD_READINESS.md
- https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/worklog/EVIDENCE_INDEX.md

77 tests là kết quả source R55 của ứng dụng, không phải report. W62 code 5f3bf15 khác R54/R55 mới hơn. Stack success/public canary chưa chứng minh cloud authenticated CV/HR/worker E2E. Keywords/rubric hiện có, NLP/semantic chưa triển khai. Giá/usage dẫn hồ sơ cũ có ngày, không phải quote mới/Billing.

## Người dùng và công cụ

Tên Hấu Trung Thành, 0382654367, UMT, Information Technology, duration 21/09–21/12/2026; class AWS082025 giữ theo yêu cầu. Công ty/vị trí metadata mẫu được yêu cầu giữ. Email trungthanhh0410@gmail.com được người dùng xác nhận cho báo cáo; ảnh đại diện cập nhật sau.

- https://github.com/gohugoio/hugo/releases/tag/v0.134.3
- https://aws.amazon.com/architecture/icons/
- https://calculator.aws/

SVG draft dùng nguyên bytes icon từ docs/blog/assets/aws-icons của dự án. Chưa xác minh lại phiên bản icon package mới nhất. Có AI hỗ trợ, chưa đáp ứng sinh viên tự vẽ/giải thích/export XML. Không gọi sơ đồ minh họa là cloud evidence.

## Bổ sung theo phản hồi ngày 30/11/2026

Người dùng xác nhận ba blog là bài nhóm và yêu cầu giữ nội dung/tác giả từ nguồn Kiệt e5fb44c1417f9a6f991f9e5639bc6e9dcaf69964. Đã đọc AWS Cost Explorer trực tiếp bằng CLI; phản hồi CE công bố không chứa account ID hoặc credentials. Chi tiết mới tại REPORT_REVIEW_2026-11-30.md. Ghi chú biên soạn chỉ giữ ở docs, không đưa vào report.
