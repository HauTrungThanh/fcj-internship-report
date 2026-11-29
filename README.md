# FCAJ Internship Report — Hấu Trung Thành

Hugo report customized from `thienluhoan/fcj-workshop-template`. **Same Hugo/theme/design; personal content only.** EN mặc định; VI ở `/vi/`. Cập nhật 30/11/2026, Asia/Ho_Chi_Minh.

## Trạng thái

- Giữ Hugo extended 0.134.3, hugo-theme-learn, variant workshop, theme/layout/CSS/JS/logo và workflow gốc.
- Giữ 7 nhóm; mục 2/5 theo JD Match CV; mục 6 không tick thay người dùng; mục 7 chờ cảm nhận thật. Không lấy nội dung/event/ảnh của Kiệt.
- 12 tuần có bảng 5 cột, trạng thái Unverified/Planned/Verified rõ. 3 blog Draft; 3 form sự kiện chưa xác nhận.
- [FCAJ_COMPLIANCE_REPORT.md](FCAJ_COMPLIANCE_REPORT.md) là checklist nội bộ, ngoài navigation.
- Hugo **chưa chạy được**: Windows Application Control chặn binary chính thức. Không thay policy hoặc dùng Node thay renderer.
- Không push/publish/AWS change trong task. Preview Node cũ đã dừng; cổng 1314 chưa có Hugo chạy.

## Chạy local

1. Cài **Hugo extended 0.134.3** bằng quy trình phần mềm được máy cho phép. Nếu Application Control chặn, cần quản trị máy cung cấp bản Hugo được phép; không vô hiệu hóa bảo vệ.
2. Mở PowerShell tại thư mục report:

```powershell
hugo version
node scripts/Test-ReportSource.mjs
hugo --minify --destination .local/hugo-build --baseURL http://localhost:1314/
hugo server --bind 127.0.0.1 --port 1314 --baseURL http://localhost:1314/ --disableFastRender
```

3. Mở EN `http://localhost:1314/`, VI `http://localhost:1314/vi/`. Kiểm tra language switcher, 7 mục, 12 tuần, bảng, link/ảnh và desktop/mobile.
4. So sánh với baseline bằng cùng Hugo/viewport; ghi kết quả thật vào [docs/BUILD_NOTES.md](docs/BUILD_NOTES.md).

Node chỉ kiểm tra source; không render/serve website. Theme được vendor sẵn, không nâng cấp hoặc chạy submodule update. `public` là gitlink lịch sử của template; không chỉnh trực tiếp. Output local dùng `.local/hugo-build`.

## Chỉnh nội dung

Sửa cùng lúc cặp `_index.md` / `_index.vi.md`. Giữ front matter/title/thứ tự 7 mục. Theme override `relref` nhận tham số vị trí như nội dung hiện có; không dùng named args hoặc shortcode riêng. Ảnh cá nhân thật đặt dưới static sau rà dữ liệu nhạy cảm.

Sơ đồ hiện tại là **AI-assisted draft**, chưa phải bản sinh viên tự hoàn thiện hoặc bằng chứng cloud. Cần tự rà/vẽ, hiểu luồng, kiểm tra bộ icon và export draw.io XML trước nộp.

Xem [nguồn](docs/SOURCES.md), [mapping](docs/CONTENT_MAPPING.md), [thông tin còn thiếu](docs/CONTENT_STATUS.md).

## GitHub Pages — sau khi duyệt xuất bản

1. Chọn repository **của mình**. Remote hiện vẫn là template thienluhoan/fcj-workshop-template; không push vào upstream này. Chưa chọn repository đích thay người dùng.
2. Đổi `baseURL` trong config.toml sang HTTPS đầy đủ của Pages, có slash cuối. Không để localhost/URL template/URL bạn khác khi publish.
3. Hoàn tất email/avatar/class và nội dung cá nhân được phép công khai. Chạy Hugo với baseURL đích vào output riêng; kiểm tra EN/VI/link/ảnh dưới subpath.
4. Workflow gốc giữ nguyên: push main → Hugo 0.134.3 → hugo --minify → public sang gh-pages. **Push main có thể tự xuất bản**; cần duyệt publish trước.
5. Sau duyệt, Settings → Pages → Deploy from a branch → gh-pages/root. Theo dõi Actions, kiểm tra URL thật. Task này chưa thực hiện remote.

Nguồn:

- https://gohugo.io/installation/windows/
- https://github.com/gohugoio/hugo/releases/tag/v0.134.3
- https://gohugo.io/host-and-deploy/host-on-github-pages/
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Backup

Nhánh local `content/personalize-fcaj-report`, chưa commit/push. Backup: `.local/checkpoints/before-hugo-content-only-20261130/`, có hashes/status/diff; Node runtime cũ nằm trong retired-runtime.

ZIP cũ `.local/handoff/fcj-report-hau-trung-thanh.zip` là **bản redesign đã bỏ**, không phải bộ Hugo mới. Kết quả77tests/CI dẫn trong nội dung thuộc ứng dụng JD Match CV, không phải report.
