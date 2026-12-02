---
title: "Nhật ký tuần 11"
date: 2026-11-30T00:00:00+07:00
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
---

**Khoảng thời gian:** 30/11/2026–06/12/2026

**Chuyên đề:** Kiểm chứng hệ thống và cập nhật hướng dẫn E2E

### Mục tiêu trong tuần

Tổng hợp source, log kiểm thử và dữ liệu AWS để hoàn thiện bản báo cáo ngày 30/11/2026. Đối chiếu phạm vi local/cloud, rà chất lượng tài liệu và chuẩn bị hồ sơ bàn giao.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Ngày | Công việc | Bắt đầu | Kết thúc | Tài liệu tham khảo |
|---|---|---|---|---|
| Thứ 2 | Tổng hợp R55: lint, types, 77 tests và build; W62: cập nhật hai Lambda, 16/16 public checks. Đối soát Cost Explorer, hoàn thiện report EN/VI và xuất bản GitHub Pages. | 30/11/2026 | 30/11/2026 | [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) |
| Thứ 3 | Rà hồ sơ minh chứng với phiên bản local/cloud; chụp bổ sung các màn hình còn thiếu bằng dữ liệu giả và che thông tin nhạy cảm. | 01/12/2026 | 01/12/2026 | [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) |
| Thứ 4 | Đồng bộ hướng dẫn E2E với giao diện production, thay ảnh hướng dẫn CV và xác nhận bản Việt/Anh trên GitHub Pages. Đối chiếu cách tính điểm CV với repo tham khảo. | 02/12/2026 | 02/12/2026 | [Hướng dẫn E2E]({{< relref "5-Workshop/5.4-AWS/5.4.8-end-to-end" >}}) |
| Thứ 5 | Đối chiếu số liệu Cost Explorer khi kỳ dữ liệu cập nhật; lập Calculator theo workload riêng, tách usage, đơn giá và chi phí được AWS ghi nhận. | 03/12/2026 | 03/12/2026 | [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) |
| Thứ 6 | Rà references, ảnh, sơ đồ, ba blog nhóm và chuyển ngôn ngữ; sửa sai lệch nội dung và lưu lại danh sách kiểm tra bàn giao. | 04/12/2026 | 04/12/2026 | [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Bản báo cáo EN/VI xuất bản ngày 30/11, có lịch trình đủ 12 tuần và bảng chi phí đúng phạm vi dữ liệu.
- Bộ đối chiếu source, kết quả local, biên bản AWS và danh sách phép kiểm tra bổ sung.

**Đối chiếu ngày 30/11/2026:** Đã có R55 ghi 77 tests, W62 ghi 16/16 public checks và phản hồi Cost Explorer đọc ngày 30/11. CE đang hiển thị 0,00 USD/Estimated cho phạm vi Singapore, chưa tách riêng toàn bộ dự án hoặc chốt hóa đơn. Báo cáo đã có lần Hugo build và Pages thành công; bản lịch trình mới được kiểm tra trong đợt cập nhật này.

[Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md) · [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md) · [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json) · [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)

**Kết quả ngày 02/12/2026:** Đã cập nhật hướng dẫn E2E Việt/Anh theo giao diện production và xác nhận bốn ảnh thay thế tải được trên GitHub Pages: Thư viện CV, Đổi tên CV, Chọn CV và Hồ sơ đã nộp. Ảnh giữ bố cục trang, khoanh sát nút và kết quả. Minh chứng giao diện ghi nhận luồng nộp CV đến khi ứng viên nhận trạng thái mới. Chưa xác minh quyền truy cập chéo công ty hoặc khớp bản ghi AWS với đúng đơn trong ca ngày 02/12.

**Nghiên cứu cách chấm điểm:** Đã đối chiếu rubric hiện tại của Match-JD-CV với [cơ chế chấm điểm tham khảo](https://github.com/thaikhang113/cv_jd_mapping/blob/main/backend/app/services/matching.py#L140). Repo tham khảo chia điểm thành kỹ năng (40), kinh nghiệm (20), địa điểm (10) và độ tương đồng văn bản TF-IDF/cosine (30). Hướng thử nghiệm là dùng model tìm và giải thích bằng chứng theo từng tiêu chí, giữ trọng số do HR cấu hình và so kết quả với cách chấm hiện tại trên CV mẫu. Chưa tích hợp hoặc triển khai model.

### Tài liệu tham khảo

- [Project testing strategy](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/TESTING_STRATEGY.md)
- [Deployment guide](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/DEPLOYMENT_GUIDE.md)
- [Processing pipeline](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/docs/PROCESSING_PIPELINE.md)
- [Cost Explorer usage evidence](https://github.com/HauTrungThanh/fcj-internship-report/blob/main/docs/verification/2026-11-30-singapore-service-usage-daily.json)
- [FCAJ report source](https://github.com/HauTrungThanh/fcj-internship-report)
