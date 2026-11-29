# Build và kiểm tra

Ngày 30/11/2026, Asia/Ho_Chi_Minh.

## Hugo và GitHub Pages

- Phiên bản: Hugo extended 0.134.3, workflow gốc của template.
- Source nội dung đã kiểm tra: a903dbc43f3dc521ec196864184676dadf45fd3b.
- Output gh-pages: df4746a170958c17857167ac286df088f1998984.
- Hugo build/deploy: success, https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46321917357
- GitHub Pages: success, https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46321945824
- Website VI: https://hautrungthanh.github.io/fcj-internship-report/vi/
- Website EN: https://hautrungthanh.github.io/fcj-internship-report/

Binary Hugo local bị Windows Application Control chặn. Không sửa policy hoặc dùng renderer thay thế. Build thật chạy trên GitHub Actions Linux; kiểm tra local bên dưới chỉ đọc source và output Git của lần build đó.

## Kiểm tra nguồn

node scripts/Test-ReportSource.mjs: PASS_SOURCE_CHECK_ONLY, 64 trang (32 EN + 32 VI), 50 relrefs, 10 lần chèn ảnh; 335 file template được bảo vệ không đổi. Bảy nhóm và 12 tuần giữ nguyên; hai trang tổng kết tự thêm đã bỏ.

Kiểm tra cặp ngôn ngữ/front matter, bảng Worklog 5 cột, link/ảnh nguồn, email/class, tác giả/permalink blog nhóm và 12 mô tả tự đánh giá nguyên văn template mỗi ngôn ngữ. Ba blog chỉ đổi URL ảnh và chữ hoa/thường của đường dẫn index để chạy dưới subpath Pages. Hai khoảng trắng cuối metadata bài blog giữ theo nguồn để tạo Markdown hard break.

## Kiểm tra HTML được dựng

Sau khi git fetch origin gh-pages hoàn tất, chạy node scripts/Test-ReportRendered.mjs. Script cố định commit trước khi đọc để tránh trộn output nếu có fetch khác.

Kết quả: PASS_RENDERED_TREE_CHECK, 71 file HTML, 4.225 tham chiếu href/src nội bộ, 80 tham chiếu ảnh; không có target nội bộ thiếu, shortcode placeholder hoặc trang tổng kết đã bỏ. Bằng chứng máy đọc: docs/verification/2026-11-30-rendered-report-check.json.

Build 07a6aa7 phát hiện relref placeholder trong TOC của heading Blog/Event. Build 5f037d6 phát hiện đường dẫn chữ hoa không khớp URL chữ thường của Hugo. Bản a903dbc sửa hai lỗi này, giữ nguyên theme. Source checker có kiểm tra chống lặp lỗi.

## Kiểm tra trình duyệt

Mở website công khai bằng trình duyệt ngày 30/11/2026:

- Home VI hiển thị tên, điện thoại, email, trường, ngành, class và duration đúng; không còn giải thích sau class hoặc mục ảnh tạm.
- Chuyển EN sang VI bằng select-language thành công.
- Xem screenshot home tại viewport mặc định: sidebar, font, màu, bố cục gốc còn nguyên.
- Mở Blog index, nhấn tiêu đề Blog 2 và tới đúng trang; tác giả, ngày, link bài gốc và ảnh kiến trúc hiện diện.
- Mở Workshop 5.5: bảng usage, 0,00 USD và Estimated cùng giới hạn kỳ dữ liệu hiển thị.
- Mở Self-assessment: bảng 12 tiêu chí/mô tả và ô đánh giá trống hiển thị.

Đây là kiểm tra mẫu trên desktop; chưa so sánh pixel với baseline, chưa kiểm tra mọi thiết bị, mọi link ngoài hoặc nội dung trực tiếp trên Facebook. 80 tham chiếu ảnh được kiểm tra target trong Git tree, không phải 80 ảnh được mở thủ công. Test báo cáo không thay thế test JD Match CV hoặc cloud E2E.
