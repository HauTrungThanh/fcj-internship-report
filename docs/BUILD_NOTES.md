# Build và kiểm tra

Ngày 30/11/2026, Asia/Ho_Chi_Minh.

## Công bố bản đầu

- Source commit: 1aea60091263c920d7c25ad39b164b285924f22a.
- Hugo extended 0.134.3, workflow giữ nguyên template.
- Hugo build/deploy: success, https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46318626922
- GitHub Pages: success, https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46318706335
- Đã mở trang chủ EN/VI và dùng bộ chọn ngôn ngữ chuyển EN sang VI thành công.

## Rà nội dung theo phản hồi

node scripts/Test-ReportSource.mjs: PASS_SOURCE_CHECK_ONLY, 64 trang (32 EN + 32 VI), 50 relrefs, 10 lần chèn ảnh; 335 file template được bảo vệ không đổi. Đã bỏ hai trang tổng kết tự thêm ngoài 12 tuần.

Kiểm tra: cặp ngôn ngữ/front matter, 7 nhóm, 12 tuần/bảng 5 cột/4 nhóm nội dung template, link/ảnh, email/class, không ghi chú biên soạn công khai, ba blog nhóm khớp source adaptation, tác giả/link gốc và mô tả self-assessment nguyên văn template.

Hai khoảng trắng cuối dòng metadata blog giữ theo nguồn để tạo Markdown hard break. Không đổi theme, layout, CSS/JS, config hoặc workflow trong lần rà này.

## Local và cloud

Binary Hugo local vẫn bị Windows Application Control chặn; không sửa policy hoặc thay renderer. Source checker không phải Hugo parser, browser test hoặc phép đo AWS. HTML build trên GitHub Actions Linux theo workflow đã duyệt; bằng chứng bản sửa sẽ ghi sau khi workflow hoàn tất.

Kiểm tra browser không thay thế so sánh pixel với baseline. Chưa tuyên bố visual regression đầy đủ mọi thiết bị hoặc kiểm tra toàn bộ link ngoài. Test JD Match CV khác test website báo cáo.

## Sửa liên kết trong tiêu đề

Hugo build source 07a6aa7 thành công, nhưng kiểm tra output phát hiện shortcode placeholder trong TOC của tiêu đề có relref tại Blog/Event index. Đổi sang link tương đối, giữ theme nguyên vẹn. Lần kiểm tra tiếp theo trên output 41b03fd phát hiện đường dẫn chữ hoa không khớp output chữ thường của Hugo; đã sửa cả EN/VI và thêm kiểm tra nguồn chống lặp lỗi. Kết quả dựng lại được xác minh trước bàn giao bằng scripts/Test-ReportRendered.mjs.
