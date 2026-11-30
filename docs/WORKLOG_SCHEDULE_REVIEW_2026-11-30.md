# Rà lịch trình Worklog 12 tuần

Ngày 30/11/2026, Asia/Ho_Chi_Minh. Thay đổi theo phản hồi: bỏ nhãn “Kế hoạch” trên từng dòng, điền lịch cụ thể, phân bổ theo độ khó và chốt bản báo cáo trong ngày.

## Phân bổ

- Tuần 1–2: chương trình, Portal/tài khoản, kiến thức AWS và công cụ.
- Tuần 3: đề tài, nghiệp vụ, quyền, dữ liệu và proposal.
- Tuần 4–8: React/auth, job/company, CV/private storage, rubric/PDF và HR workflow. Các phần khó được trải qua nhiều buổi theo thứ tự phụ thuộc.
- Tuần 9–10: SAM/IAM/data access, worker/Streams, failure destination, giám sát và asset.
- Tuần 11: tổng hợp R55/W62/CE và bản báo cáo ngày 30/11; các buổi sau dành kiểm chứng bổ sung.
- Tuần 12: diễn tập, rà hồ sơ nộp và bàn giao.

Giữ đúng 12 trang tuần, khung 21/09–13/12/2026. Duration cá nhân 21/09–21/12/2026 ở home không đổi; không tạo thêm trang tổng kết ngoài mẫu.

## Nguồn duy nhất và tái lập

`data/worklog-schedule.json` lưu lịch 60 đầu việc với `scheduledStartDate` và `scheduledEndDate`, nội dung EN/VI, đầu ra và nguồn đối chiếu. Đây là phân bổ học tập/phát triển, không phải timestamp thực thi trong quá khứ. Các kết quả R55/W62/CE vẫn giữ ngày ghi nhận thật; lịch sau 30/11 không chuyển thành việc đã hoàn thành.

Chạy `node scripts/Render-Worklog.mjs` để cập nhật 24 trang tuần và hai index EN/VI. Chạy với `--check` chỉ so sánh, không ghi. Không sửa theme, CSS/JS, layout hoặc navigation. Bảng ngày giữ năm cột gốc; trang tổng quan dùng bảng 12 hàng để dễ xem toàn kỳ.

Kiểm tra:

```powershell
node --test scripts/Test-WorklogSchedule.mjs
node scripts/Render-Worklog.mjs --check
node scripts/Test-ReportSource.mjs
git diff --check
```

Hugo local vẫn bị Application Control chặn như BUILD_NOTES.md. Build thật thực hiện qua workflow Hugo hiện có sau khi push bản báo cáo đã được duyệt xuất bản. Kiểm tra output sau build bằng Test-ReportRendered.mjs và kiểm tra trang công khai.

Không gọi lại AWS hoặc thay hạ tầng trong lần sửa lịch trình. Thiếu sự kiện/ảnh hoặc nhật ký cũ không được giải quyết bằng cách tạo minh chứng giả.

Các sửa đổi có sẵn ở `FCAJ_COMPLIANCE_REPORT.md`, `docs/CONTENT_STATUS.md` và tài liệu leader thuộc phần việc khác, được giữ nguyên và không đưa vào commit lịch trình.
