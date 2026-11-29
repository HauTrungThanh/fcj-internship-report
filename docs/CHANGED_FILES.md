# Changed files and preservation audit

Ngày 30/11/2026. Baseline template c49d6013b9339beee033cfb09bf97e6690180511; nhánh soạn content/refine-report-for-submission. Nội dung đã push origin/main và xuất bản trên GitHub Pages theo xác nhận công khai của người dùng. Bản nội dung đã kiểm tra: a903dbc.

## Phạm vi thay đổi

- 64 trang Markdown: 32 EN + 32 VI, bảy nhóm và 12 tuần. Bỏ tổng kết tự thêm ngoài tuần 12.
- Thông tin cá nhân dùng dữ liệu xác nhận; bỏ giải thích class, placeholder ảnh và ghi chú biên soạn công khai.
- Ba blog nhóm lấy từ nguồn Kiệt e5fb44c, giữ tác giả/ngày/bài gốc/nội dung và ảnh. Chỉ sửa URL ảnh và chữ hoa/thường đường dẫn index.
- Proposal/Workshop mô tả JD Match CV; chi phí lấy từ phản hồi CE trực tiếp, ghi kỳ dữ liệu, Estimated và giới hạn phân bổ. Không thay hạ tầng AWS.
- Mô tả tự đánh giá nguyên văn template, không chọn điểm thay người dùng. Feedback dựa trên vấn đề kỹ thuật trong dự án. Event chưa có minh chứng để trống; tuần chưa có ngày để ở mức kế hoạch.
- Config chỉ đổi metadata author/baseURL. .gitignore loại output/cache và nguồn tham khảo tải về. Các script/docs kiểm tra không xuất hiện trong navigation.

## Bảo toàn và kiểm tra

335 file được bảo vệ không đổi: themes, layouts, CSS/JS, logo/graphic mặc định và workflow. Chỉ thêm tài sản nội dung dưới static/images/jd-match-cv. Không sửa output public/ thủ công. Không chỉnh repository ứng dụng JD-Match-Cv trong nhiệm vụ báo cáo.

Hugo 0.134.3 trên GitHub Actions và Pages thành công; HTML kiểm tra 4.225 tham chiếu nội bộ không thiếu target. Browser home, switcher, blog, chi phí và tự đánh giá đạt kiểm tra mẫu desktop. Chưa so sánh pixel hoặc kiểm tra mọi thiết bị. Bằng chứng chi tiết tại BUILD_NOTES.md.

## Danh sách so với template

| Status | File |
|---|---|
| M | `.gitignore` |
| A | `FCAJ_COMPLIANCE_REPORT.md` |
| A | `README.md` |
| M | `config.toml` |
| M | `content/1-Worklog/1.1-Week1/_index.md` |
| M | `content/1-Worklog/1.1-Week1/_index.vi.md` |
| M | `content/1-Worklog/1.10-Week10/_index.md` |
| M | `content/1-Worklog/1.10-Week10/_index.vi.md` |
| M | `content/1-Worklog/1.11-Week11/_index.md` |
| M | `content/1-Worklog/1.11-Week11/_index.vi.md` |
| M | `content/1-Worklog/1.12-Week12/_index.md` |
| M | `content/1-Worklog/1.12-Week12/_index.vi.md` |
| M | `content/1-Worklog/1.2-Week2/_index.md` |
| M | `content/1-Worklog/1.2-Week2/_index.vi.md` |
| M | `content/1-Worklog/1.3-Week3/_index.md` |
| M | `content/1-Worklog/1.3-Week3/_index.vi.md` |
| M | `content/1-Worklog/1.4-Week4/_index.md` |
| M | `content/1-Worklog/1.4-Week4/_index.vi.md` |
| M | `content/1-Worklog/1.5-Week5/_index.md` |
| M | `content/1-Worklog/1.5-Week5/_index.vi.md` |
| M | `content/1-Worklog/1.6-Week6/_index.md` |
| M | `content/1-Worklog/1.6-Week6/_index.vi.md` |
| M | `content/1-Worklog/1.7-Week7/_index.md` |
| M | `content/1-Worklog/1.7-Week7/_index.vi.md` |
| M | `content/1-Worklog/1.8-Week8/_index.md` |
| M | `content/1-Worklog/1.8-Week8/_index.vi.md` |
| M | `content/1-Worklog/1.9-Week9/_index.md` |
| M | `content/1-Worklog/1.9-Week9/_index.vi.md` |
| M | `content/1-Worklog/_index.md` |
| M | `content/1-Worklog/_index.vi.md` |
| M | `content/2-Proposal/_index.md` |
| M | `content/2-Proposal/_index.vi.md` |
| M | `content/3-BlogsPosted/3.1-Blog1/_index.md` |
| M | `content/3-BlogsPosted/3.1-Blog1/_index.vi.md` |
| M | `content/3-BlogsPosted/3.2-Blog2/_index.md` |
| M | `content/3-BlogsPosted/3.2-Blog2/_index.vi.md` |
| M | `content/3-BlogsPosted/3.3-Blog3/_index.md` |
| M | `content/3-BlogsPosted/3.3-Blog3/_index.vi.md` |
| M | `content/3-BlogsPosted/_index.md` |
| M | `content/3-BlogsPosted/_index.vi.md` |
| M | `content/4-EventParticipated/4.1-Event1/_index.md` |
| M | `content/4-EventParticipated/4.1-Event1/_index.vi.md` |
| M | `content/4-EventParticipated/4.2-Event2/_index.md` |
| M | `content/4-EventParticipated/4.2-Event2/_index.vi.md` |
| A | `content/4-EventParticipated/4.3-Event3/_index.md` |
| A | `content/4-EventParticipated/4.3-Event3/_index.vi.md` |
| M | `content/4-EventParticipated/_index.md` |
| M | `content/4-EventParticipated/_index.vi.md` |
| A | `content/5-Workshop/5.1-Overview/_index.md` |
| A | `content/5-Workshop/5.1-Overview/_index.vi.md` |
| D | `content/5-Workshop/5.1-Workshop-overview/_index.md` |
| D | `content/5-Workshop/5.1-Workshop-overview/_index.vi.md` |
| A | `content/5-Workshop/5.2-Prerequisites/_index.md` |
| A | `content/5-Workshop/5.2-Prerequisites/_index.vi.md` |
| D | `content/5-Workshop/5.2-Prerequiste/_index.md` |
| D | `content/5-Workshop/5.2-Prerequiste/_index.vi.md` |
| A | `content/5-Workshop/5.3-Local/_index.md` |
| A | `content/5-Workshop/5.3-Local/_index.vi.md` |
| D | `content/5-Workshop/5.3-S3-vpc/5.3.1-create-gwe/_index.md` |
| D | `content/5-Workshop/5.3-S3-vpc/5.3.1-create-gwe/_index.vi.md` |
| D | `content/5-Workshop/5.3-S3-vpc/5.3.2-test-gwe/_index.md` |
| D | `content/5-Workshop/5.3-S3-vpc/5.3.2-test-gwe/_index.vi.md` |
| D | `content/5-Workshop/5.3-S3-vpc/_index.md` |
| D | `content/5-Workshop/5.3-S3-vpc/_index.vi.md` |
| A | `content/5-Workshop/5.4-AWS/_index.md` |
| A | `content/5-Workshop/5.4-AWS/_index.vi.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.1-prepare/_index.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.1-prepare/_index.vi.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.2-create-interface-enpoint/_index.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.2-create-interface-enpoint/_index.vi.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.3-test-endpoint/_index.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.3-test-endpoint/_index.vi.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.4-dns-simulation/_index.md` |
| D | `content/5-Workshop/5.4-S3-onprem/5.4.4-dns-simulation/_index.vi.md` |
| D | `content/5-Workshop/5.4-S3-onprem/_index.md` |
| D | `content/5-Workshop/5.4-S3-onprem/_index.vi.md` |
| D | `content/5-Workshop/5.5-Policy/_index.md` |
| D | `content/5-Workshop/5.5-Policy/_index.vi.md` |
| A | `content/5-Workshop/5.5-Verification/_index.md` |
| A | `content/5-Workshop/5.5-Verification/_index.vi.md` |
| M | `content/5-Workshop/5.6-Cleanup/_index.md` |
| M | `content/5-Workshop/5.6-Cleanup/_index.vi.md` |
| M | `content/5-Workshop/_index.md` |
| M | `content/5-Workshop/_index.vi.md` |
| M | `content/6-Self-evaluation/_index.md` |
| M | `content/6-Self-evaluation/_index.vi.md` |
| M | `content/7-Feedback/_index.md` |
| M | `content/7-Feedback/_index.vi.md` |
| M | `content/_index.md` |
| M | `content/_index.vi.md` |
| A | `docs/BUILD_NOTES.md` |
| A | `docs/CHANGED_FILES.md` |
| A | `docs/CONTENT_MAPPING.md` |
| A | `docs/CONTENT_STATUS.md` |
| A | `docs/DESIGN.md` |
| A | `docs/REPORT_REVIEW_2026-11-30.md` |
| A | `docs/SOURCES.md` |
| A | `docs/verification/2026-11-30-group-blog-source.json` |
| A | `docs/verification/2026-11-30-singapore-project-tag-cost.json` |
| A | `docs/verification/2026-11-30-singapore-service-usage-daily.json` |
| A | `docs/verification/report-source-check.json` |
| A | `docs/verification/template-baseline.json` |
| A | `docs/verification/template-self-assessment.json` |
| A | `scripts/Export-HugoReport.ps1` |
| A | `scripts/Test-ReportRendered.mjs` |
| A | `scripts/Test-ReportSource.mjs` |
| A | `static/images/jd-match-cv/README.md` |
| A | `static/images/jd-match-cv/current-architecture-draft.svg` |
| A | `static/images/jd-match-cv/group-blogs/blog1-flashsale-architecture.jpg` |
| A | `static/images/jd-match-cv/group-blogs/blog2-iam-governance-architecture.jpg` |
| A | `static/images/jd-match-cv/group-blogs/blog3-bedrock-harness-architecture.jpg` |
| A | `docs/verification/2026-11-30-rendered-report-check.json` |
