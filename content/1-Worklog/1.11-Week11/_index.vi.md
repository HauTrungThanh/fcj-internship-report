---
title: "Nhật ký tuần 11"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Khoảng thời gian:** 30/11/2026–06/12/2026

**Chuyên đề:** Kiểm chứng hệ thống và hoàn thiện bản báo cáo ngày 30/11

### Mục tiêu trong tuần

Tổng hợp source, log kiểm thử và dữ liệu AWS để hoàn thiện bản báo cáo ngày 30/11/2026. Đối chiếu phạm vi local/cloud, rà chất lượng tài liệu và chuẩn bị hồ sơ bàn giao.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Tổng hợp R55: lint, types, 77 tests và build; W62: cập nhật hai Lambda, 16/16 public checks. Đối soát Cost Explorer, hoàn thiện report EN/VI và xuất bản GitHub Pages. | 30/11/2026 | 30/11/2026 | [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt) |
| Thứ 3 | Rà hồ sơ minh chứng với phiên bản local/cloud; chụp bổ sung các màn hình còn thiếu bằng dữ liệu giả và che thông tin nhạy cảm. | 01/12/2026 | 01/12/2026 | [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md) |
| Thứ 4 | Rà kịch bản CV end-to-end có đăng nhập, worker và quyền HR; chỉ chạy trên AWS sau khi có duyệt phạm vi, request và chi phí. | 02/12/2026 | 02/12/2026 | [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md) |
| Thứ 5 | Đối chiếu số liệu Cost Explorer khi kỳ dữ liệu cập nhật; lập Calculator theo workload riêng, tách usage, đơn giá và chi phí được AWS ghi nhận. | 03/12/2026 | 03/12/2026 | [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) |
| Thứ 6 | Rà references, ảnh, sơ đồ, ba blog nhóm và chuyển ngôn ngữ; sửa sai lệch nội dung và lưu lại danh sách kiểm tra bàn giao. | 04/12/2026 | 04/12/2026 | [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Bản báo cáo EN/VI xuất bản ngày 30/11, có lịch trình đủ 12 tuần và bảng chi phí đúng phạm vi dữ liệu.
- Bộ đối chiếu source, kết quả local, biên bản AWS và danh sách phép kiểm tra bổ sung.

**Đối chiếu ngày 30/11/2026:** Đã có R55 ghi 77 tests, W62 ghi 16/16 public checks và phản hồi Cost Explorer đọc ngày 30/11. CE đang hiển thị 0,00 USD/Estimated cho phạm vi Singapore, chưa tách riêng toàn bộ dự án hoặc chốt hóa đơn. Báo cáo đã có lần Hugo build và Pages thành công; bản lịch trình mới được kiểm tra trong đợt cập nhật này.

[R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt) · [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md) · [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) · [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)

### Tài liệu tham khảo

- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
- [Asynchronous review design](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS-ASYNC-REVIEW.md)
- [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)
- [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)
