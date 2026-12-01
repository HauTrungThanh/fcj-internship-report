# Bổ sung ảnh workshop và tự đánh giá

Ngày rà: 01/12/2026, Asia/Ho_Chi_Minh.

## Nội dung đã dựng

Giữ Hugo extended 0.134.3 và theme/layout/CSS/JS gốc. Mục 5.4 tách thành chín trang con EN/VI, ghi nhận hệ thống tại revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. Các bước hướng dẫn không được chạy lên AWS trong lần biên soạn này. Không tạo stack, seed, nộp CV, kiểm thử tải hoặc đổi IAM.

Mỗi trang ghi nhận thao tác, cấu hình và kết quả theo bằng chứng có sẵn. Ảnh dọc cần thay bằng ảnh ngang sắc nét; nếu chưa chụp lại được, giữ nhãn `MISSING EVIDENCE`. E2E 30/11 là minh chứng lịch sử trước source update 01/12, không chứng minh revision mới đã qua E2E.

## Danh mục 21 ảnh

[Hướng dẫn chi tiết từng menu AWS Console, URL truy cập và khung ảnh cần chụp](AWS_DEPLOY_SCREENSHOT_GUIDE_VI.md) chỉ mô tả tài nguyên hiện có, không đề xuất tạo lab mới. File này cũng hướng dẫn năm nhóm ảnh chi phí 5.5-A–E và cách gửi ảnh đã che thông tin nhạy cảm.

Thư mục nội dung chung: `content/5-Workshop/5.4-AWS/`. Mỗi thư mục con có `_index.md` và `_index.vi.md`.

| ID | Trang con | Nội dung cần chụp |
| --- | --- | --- |
| 5.4.1-A | 5.4.1-preparation | Revision và phiên bản công cụ |
| 5.4.1-B | 5.4.1-preparation | Region và stack đúng phạm vi |
| 5.4.2-A | 5.4.2-package | Lint, types, test, build |
| 5.4.2-B | 5.4.2-package | Cấu trúc package và SAM validate |
| 5.4.3-A | 5.4.3-artifacts | Stack artifact, Resources, Outputs |
| 5.4.3-B | 5.4.3-artifacts | S3 artifact protection/encryption/lifecycle |
| 5.4.4-A | 5.4.4-deploy | Change set trước execute |
| 5.4.4-B | 5.4.4-deploy | Events hoàn tất và Outputs |
| 5.4.5-A | 5.4.5-data-access | DynamoDB table/index/stream |
| 5.4.5-B | 5.4.5-data-access | Bucket CV private và mã hóa |
| 5.4.5-C | 5.4.5-data-access | API/worker execution roles |
| 5.4.6-A | 5.4.6-application | Catalogue giả hoặc seed summary đã che bí mật |
| 5.4.6-B | 5.4.6-application | API Lambda, Function URL và website |
| 5.4.7-A | 5.4.7-worker | Worker mapping, source/filter/retry |
| 5.4.7-B | 5.4.7-worker | SQS configuration và metrics |
| 5.4.8-A | 5.4.8-end-to-end | JD và PDF giả |
| 5.4.8-B | 5.4.8-end-to-end | Nộp CV và đơn phía ứng viên |
| 5.4.8-C | 5.4.8-end-to-end | Cùng đơn trong DynamoDB/S3/worker |
| 5.4.8-D | 5.4.8-end-to-end | HR, cập nhật ATS và kiểm tra quyền |
| 5.4.9-A | 5.4.9-operations | API/worker REPORT và retention |
| 5.4.9-B | 5.4.9-operations | Ba alarm với Actions và trạng thái thật |

Mọi ảnh chụp mới dùng khung ngang, căn sát nội dung cần đọc ở độ phân giải gốc. Dùng khung viền rỗng và số thứ tự để chỉ phần cần chú ý; không dùng hình chữ nhật tô màu để highlight. Một ID có thể cần nhiều ảnh; không ép màn hình vào một ảnh nhỏ. Ghi ngày, region, revision và tài nguyên. Giữ lỗi thật; không dùng ảnh dựng. Phần 5.6 chỉ minh họa đến hộp thoại Delete rồi dừng, không xác nhận xóa.

## Cách chèn ảnh sau

1. Che access key, token, cookie, account ID, email đăng nhập AWS, environment secrets và PII. Chỉ dùng ảnh giả đã có; không tạo application mới để có minh chứng.
2. Lưu ảnh đã che vào `static/images/jd-match-cv/workshop/`. Ví dụ: `5-4-1-a.png`.
3. Thay khung ảnh tương ứng bằng ảnh Markdown, giữ ID và mô tả; cập nhật cả EN/VI.
4. Sau khi chèn, kiểm tra thủ công đường dẫn và độ rõ của ảnh trước khi xuất bản.

Ví dụ đường dẫn từ một trang con EN:

```markdown
![Image 5.4.1-A — Source revision and tool versions](../../../images/jd-match-cv/workshop/5-4-1-a.png)
```

Ví dụ từ trang con VI (thêm một cấp do `/vi/`):

```markdown
![Ảnh 5.4.1-A — Revision và phiên bản công cụ](../../../../images/jd-match-cv/workshop/5-4-1-a.png)
```

Source checker hiện đối chiếu ID của khung ảnh. Khi thay khung bằng ảnh thật, giữ caption dạng `**Ảnh 5.4.1-A — ...**` / `**Image 5.4.1-A — ...**` ngay cạnh ảnh để tiếp tục đối chiếu đủ minh chứng.

## Tự đánh giá

Thêm lời mở đầu theo mẫu: đơn vị/chương trình, duration 21/09–21/12/2026, trường/ngành, dự án và kỹ năng. Ghi cutoff 01/12/2026 để không coi phần thời gian tương lai là đã hoàn tất. Bảng giữ mô tả template và lựa chọn người dùng; chỉ đổi ký hiệu được chọn sang ✅. Mục Cần cải thiện gồm học hỏi, chủ động, giao tiếp và giải quyết vấn đề, tương ứng STT 2, 3, 7, 10 đang chọn Khá. Không sao chép hạn chế về kỷ luật của người khác vào bản này.

## Kiểm tra

```powershell
node scripts/Test-ReportSource.mjs
node --test scripts/Test-WorklogSchedule.mjs
node scripts/Render-Worklog.mjs --check
git diff --check
git fetch origin gh-pages
node scripts/Test-ReportRendered.mjs
```

Source checker kiểm tra chín trang, số thứ tự, link, 21 ID ảnh mỗi ngôn ngữ, lời mở đầu, bốn ý cải thiện và từng dấu ✅. Rendered checker đọc output Hugo đã fetch sau build; không tự suy ra cloud E2E hoặc tính khả dụng của link ngoài. Build local đang bị Windows Application Control chặn, giữ workflow gốc trên GitHub Actions.

Kết quả local trước xuất bản: source check đạt 82 trang (41 EN, 41 VI), 72 relrefs, không có finding; 335 file template được bảo vệ không đổi. Kiểm tra lịch đạt 7/7; generator đối chiếu 26 trang không có thay đổi; kiểm tra cú pháp script và `git diff --check` đạt.

## Bằng chứng xuất bản nội dung

- Source nội dung: `1b2320d6fd2c1345fd60e20f36c3432c0056e34a`.
- Output Hugo: `a2118a4e51fd1f3edcf9719d8a436052016685ad`.
- Build Hugo thành công: https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46344361603
- Pages deployment: https://github.com/HauTrungThanh/fcj-internship-report/actions/runs/46344383281
- Rendered checker đạt: 89 file HTML, 6.137 tham chiếu nội bộ, 98 tham chiếu ảnh (bao gồm tài sản theme lặp trên các trang); không phải 98 ảnh workshop mới. Kết quả máy đọc tại `docs/verification/2026-11-30-rendered-report-check.json`.
- Kiểm tra trình duyệt desktop: lời mở đầu và bốn ý cải thiện có mặt; screenshot bảng xác nhận dấu ✅ hiển thị xanh theo template; menu 5.4 hiển thị đủ chín mục; mở mục 5.4.8 qua menu thành công, khung minh chứng hiển thị đúng. Trang từng có cache cũ, reload nhận nội dung mới.
- Chỉ kiểm tra website báo cáo. Không mở Console để thay tài nguyên hoặc chạy luồng CV trên AWS; 21 vị trí ảnh vẫn chờ ảnh thực tế.