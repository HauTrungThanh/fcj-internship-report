# Build và kiểm tra

Ngày ghi nhận: 30/11/2026, Asia/Ho_Chi_Minh.

## Hugo: BLOCKED / NOT VERIFIED

Workflow gốc pin Hugo extended 0.134.3. Binary từ release chính thức nằm tại `.tools/hugo/hugo.exe`. Lệnh version bị Windows Application Control chặn:

```text
An Application Control policy has blocked this file.
```

Không sửa policy, không lách qua môi trường khác, không thay renderer bằng Node. Chưa chạy được version nên không ghi build thành công. Cần bản Hugo được quản trị máy cho phép, rồi chạy lệnh trong README.

## Kiểm tra tĩnh

`node scripts/Test-ReportSource.mjs` kiểm tra cấu trúc Markdown/front matter, cặp EN/VI, tên/thứ tự bảy nhóm, bảng năm cột, shortcode, positional relref, nguồn GitHub đã pin, ảnh nội bộ, tám mục Proposal và trạng thái blog/event/self-evaluation.

Kết quả: **PASS_SOURCE_CHECK_ONLY**, 66 trang (33 EN +33 VI), 64 relrefs và bốn lần chèn sơ đồ; không findings. Manifest đối chiếu 335 file được bảo vệ, chấp nhận chuẩn hóa CRLF/LF do Git checkout; binary giữ hash blob. Git diff của theme/layout/static gốc và workflow cũng rỗng.

Raw: `docs/verification/report-source-check.json`. Đây không phải Hugo parser, network URL validator, HTML link test hoặc visual test. Không coi 77 tests ứng dụng là test report. Pinned project paths được kiểm tra khi có Git repo ứng dụng bên cạnh; khi nhận ZIP riêng, script ghi SKIPPED cho phần đó.

## Visual regression

| Hạng mục | Trạng thái | Giới hạn |
|---|---|---|
| Theme/layout/CSS/JS/default assets | Source check đạt | Đối chiếu baseline, chưa so sánh pixel |
| Hugo build/template rendering | NOT VERIFIED | Executable bị policy chặn |
| EN/VI switcher/rendered links | NOT VERIFIED | Chưa có HTML Hugo mới |
| Sidebar/header/footer/font/table/mobile | NOT VERIFIED | Chưa có before/after cùng renderer |
| 404 và ảnh trên Pages subpath | NOT VERIFIED | Cần Hugo build và browser |

Preview Node cũ đã dừng. Không dùng cổng 1314 hoặc screenshot Node cũ làm bằng chứng Hugo đã chạy.

Khi có Hugo được phép chạy: build baseline c49d601 và bản mới vào hai output riêng, cùng phiên bản 0.134.3/viewport; chụp home, Week1, Proposal, Workshop và Self-Assessment trên desktop/mobile. Kiểm tra chuyển EN/VI cùng section, baseURL root và subpath. Chỉ chấp nhận khác biệt nội dung/độ dài/ảnh. Lưu bằng chứng thật rồi cập nhật checklist.
