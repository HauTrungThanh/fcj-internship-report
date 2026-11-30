# Minh chứng AWS đã bổ sung — 30/11/2026

## Đã đưa vào báo cáo

| Phần | Kết quả |
| --- | --- |
| 5.4.1 / 5.4.3 / 5.4.4 | Danh sách stack, artifact output, lifecycle/mã hóa/private, change set lịch sử, Events/Resources/Outputs |
| 5.4.5 | DynamoDB/index/stream, S3 private, role API/worker; ghi PITR Off |
| 5.4.6 | API runtime/memory/timeout/Function URL và website production |
| 5.4.7 | Worker, mapping/filter/retry, failure destination và queue |
| 5.4.8 | Cùng application giữa candidate, DynamoDB, S3, worker và HR; HR chuyển mốc đã lưu; ca thứ hai xác nhận phía ứng viên và thông báo |
| 5.4.9 | Log worker/retention và ba alarm OK/No actions; troubleshooting |

65 ảnh thật, gồm55 ảnh trước đó và10 ảnh ca giả thứ hai, được chèn trong cặp EN/VI theo từng bước. Các rectangle đen che định danh, không thay đổi trạng thái hay điểm.

## Ca bổ sung đã xác minh

Ca thứ hai: Workshop Candidate E2E 2, application `7b69c028785591b1fc2b9fe4d6a906b17b94f46fe8f75816ce9ee89918cfb04d`. Nộp lúc 14:19:35; review completed lúc 14:19:37; HR chuyển mốc lúc 14:30:28 ngày 30/11/2026 (UTC+07). Tải lại HR vẫn giữ lịch sử; ứng viên đăng nhập lại thấy Đang xem xét và 1 thông báo chưa đọc. Mục 7 trang 5.4.8 EN/VI hướng dẫn 10 bước, ảnh56–65, có [manifest riêng](../static/images/jd-match-cv/e2e-2026-11-30/run2-evidence-manifest.json).

## Chưa đạt

- HR tải CV gốc gặp lỗi yêu cầu đăng nhập; chưa có file tải về để so byte.
- Ca thứ hai đã đăng nhập lại ứng viên, xác minh Đang xem xét và 1 thông báo chưa đọc; ca đầu vẫn thiếu quan sát này. Không ghép hai application thành một ca.
- Chưa có notification actions; PITR Off; chưa có recovery drill, cloud load test và ca truy cập chéo quyền.
- Chưa có ảnh công cụ/đóng gói ban đầu hoặc trước Execute; change set được chụp sau triển khai.
- Chưa tái lập lab từ môi trường sạch. Sơ đồ cuối cần người học tự rà/chỉnh/giải thích; sự kiện/attendance không thể bổ sung bằng dữ liệu AWS.

**Không tuyên bố toàn đồ án đạt chuẩn.** Báo cáo phân biệt các bước đã quan sát, lỗi và phần chưa nghiệm thu.

## Mở nội dung

- [Luồng E2E tiếng Việt](../content/5-Workshop/5.4-AWS/5.4.8-end-to-end/_index.vi.md)
- [Triển khai CloudFormation](../content/5-Workshop/5.4-AWS/5.4.4-deploy/_index.vi.md)
- [Giám sát](../content/5-Workshop/5.4-AWS/5.4.9-operations/_index.vi.md)
- [Checkpoint chi tiết](E2E_CAPTURE_2026-11-30.md)
- [Manifest ảnh/checksum/kết quả](../static/images/jd-match-cv/e2e-2026-11-30/console-evidence-manifest.json)

Bộ ảnh và hướng dẫn Workshop thuộc lần cập nhật này; commit `4196ba1` chỉ xuất bản avatar. Chờ GitHub Pages hoàn tất sau khi đẩy nội dung Workshop.
