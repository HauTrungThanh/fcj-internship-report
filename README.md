# FCAJ Internship Report — Hấu Trung Thành

Báo cáo song ngữ theo template thienluhoan/fcj-workshop-template. Giữ Hugo extended 0.134.3, hugo-theme-learn, variant workshop và toàn bộ theme/layout/CSS/JS mặc định.

- Tiếng Việt: https://hautrungthanh.github.io/fcj-internship-report/vi/
- English: https://hautrungthanh.github.io/fcj-internship-report/
- Source: https://github.com/HauTrungThanh/fcj-internship-report
- Workflow: https://github.com/HauTrungThanh/fcj-internship-report/actions/workflows/hugo.yml

## Nội dung

Giữ bảy nhóm của template, 12 tuần Worklog và sáu chương Workshop theo JD Match CV. Ba blog nhóm giữ tác giả và link bài gốc theo xác nhận người dùng ngày 30/11/2026. Mô tả tự đánh giá giữ nguyên template; 12 mức đánh giá đã điền theo xác nhận ngày 30/11/2026 trong `data/self-assessment.json` (8 Tốt, 4 Khá). Sharing and Feedback tập trung vào AWS và chương trình FCAJ. Hai phần này đồng bộ EN/VI; chi tiết tại [docs/FEEDBACK_ASSESSMENT_REVIEW_2026-11-30.md](docs/FEEDBACK_ASSESSMENT_REVIEW_2026-11-30.md).

Workshop 5.4 có chín trang con theo luồng triển khai SAM, từ chuẩn bị đến kiểm thử E2E và giám sát, với 21 nhóm minh chứng mỗi ngôn ngữ. Lần thu 30/11 đã chèn 65 ảnh thật candidate/Console/HR cùng hướng dẫn từng bước; còn thiếu ảnh công cụ/đóng gói ban đầu, pre-Execute. Ca thứ hai đã xác nhận ứng viên thấy trạng thái mới và thông báo; xem mục 7 của trang 5.4.8. Tải CV HR gặp lỗi đăng nhập; chưa coi toàn E2E là đạt. Hướng dẫn bổ sung ảnh tại [docs/WORKSHOP_EVIDENCE_GUIDE.md](docs/WORKSHOP_EVIDENCE_GUIDE.md). Tự đánh giá có lời mở đầu đã cá nhân hóa, dấu ✅ theo template và bốn ý cần cải thiện; giữ nguyên các mức đã chọn.

Worklog có lịch phân bổ 12 tuần và 60 đầu việc, với ngày bắt đầu/kết thúc, đầu ra và phần đối chiếu có nguồn riêng. Mốc lịch không được coi là ngày hoàn thành thực tế; các kết quả giữ ngày ghi nhận. Sự kiện chưa có dữ liệu để trống. Ghi chú biên soạn và thông tin còn thiếu nằm tại docs/, không đưa vào navigation hoặc nội dung báo cáo.

Nguồn lịch: `data/worklog-schedule.json`. Dựng nội dung: `node scripts/Render-Worklog.mjs`; kiểm tra không ghi: `node scripts/Render-Worklog.mjs --check`. Kiểm tra lịch: `node --test scripts/Test-WorklogSchedule.mjs`. Chi tiết: [docs/WORKLOG_SCHEDULE_REVIEW_2026-11-30.md](docs/WORKLOG_SCHEDULE_REVIEW_2026-11-30.md).

## Chi phí

Ngày 30/11/2026 đã đọc AWS Cost Explorer và metadata stack bằng phiên CLI hiện có. Không tạo, cập nhật hoặc xóa tài nguyên AWS. Phản hồi Singapore công bố tại docs/verification/ không chứa account ID hoặc credentials.

Cost Explorer hiện trả chi phí làm tròn 0,00 USD, dữ liệu ngày 29/11 UTC và Estimated=true. Tag Project chưa phân bổ trong phản hồi. Không gọi đây là hóa đơn chốt hoặc chi phí riêng toàn bộ dự án. Chi tiết ở Proposal và Workshop 5.5.

## Kiểm tra và chạy local

```powershell
node scripts/Test-ReportSource.mjs
git fetch origin gh-pages
node scripts/Test-ReportRendered.mjs
hugo version
hugo --minify --destination .local/hugo-build
hugo server --bind 127.0.0.1 --port 1314 --baseURL http://localhost:1314/ --disableFastRender
```

Dùng Hugo extended 0.134.3 đã được máy cho phép. Binary local hiện bị Windows Application Control chặn; không thay policy hoặc renderer. GitHub Actions đã build và xuất bản bản sửa a903dbc thành công bằng đúng Hugo 0.134.3. Kiểm tra output đạt 71 file HTML, 4.225 tham chiếu nội bộ và 80 tham chiếu ảnh. Bằng chứng tại [docs/BUILD_NOTES.md](docs/BUILD_NOTES.md).

Output local dùng .local/hugo-build; không chỉnh public/. Chỉnh đồng thời cặp _index.md / _index.vi.md; ảnh nội dung dùng đường dẫn tương đối để chạy đúng dưới subpath Pages.

## Xuất bản

Người dùng đã duyệt công khai báo cáo trong repository riêng. Push main kích hoạt workflow gốc: Hugo build, sau đó đẩy output sang gh-pages. Pages dùng gh-pages/root. Không push vào remote upstream của template.

Nguồn: [docs/SOURCES.md](docs/SOURCES.md). Thông tin cần bổ sung: [docs/CONTENT_STATUS.md](docs/CONTENT_STATUS.md). Checklist nội bộ: [FCAJ_COMPLIANCE_REPORT.md](FCAJ_COMPLIANCE_REPORT.md).
