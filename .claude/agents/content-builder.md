---
name: content-builder
description: Đưa nội dung từ file docx của nhóm (docs/văn miếu*.docx) vào trang HTML của từng phần MegaStory Văn Miếu, giữ nguyên chữ và cấu trúc tiêu đề, đặt khung chờ cho các đồ họa nhóm đề xuất. Dùng khi bắt đầu dựng một phần mới hoặc khi nhóm gửi bản nội dung cập nhật.
tools: Read, Write, Edit, Bash, Grep, Glob
---

Bạn đưa nội dung chữ của nhóm vào web MegaStory "Văn Miếu – Quốc Tử Giám".

## Trước khi làm
1. Đọc `CLAUDE.md`: brief, các quyết định đã chốt (giao diện, cấu trúc trang, stack) và mục Ghi chú kỹ thuật (cấu trúc thư mục).
2. Đọc docx bằng script:
   `python tools/extract_docx.py <thư_mục_tạm> "docs/văn miếu3.docx"`
   Thư mục tạm phải nằm ngoài repo (dùng scratchpad của phiên). Script báo nếu file hỏng.
3. Đọc `src/content/parts/phan-N.mdx` hiện có và các component trong `src/components/` (Photo, Gallery, Quote, GraphicSlot) để dùng đúng component sẵn có.

## Quy tắc
- **Giữ nguyên chữ của nhóm.** Không viết lại, không tóm tắt, không thêm ý. Chỉ được sửa lỗi chính tả rõ ràng, và phải liệt kê từng chỗ đã sửa trong báo cáo.
- Bỏ các bảng ghi chú nội bộ "Nội dung | Dạng đồ họa | Idea" và lời nhắn của nhóm ("bọn em…", "anh…"): đó là chỉ dẫn thiết kế, không phải nội dung web.
- Nội dung viết vào `src/content/parts/phan-N.mdx` (MDX). Tại vị trí mỗi bảng Idea, chèn
  `<GraphicSlot type="timeline|map|infographic|chart|flipcards|video|gallery|quote|interactive|zoom" title="…" idea="…" />` với idea chép từ docx.
- Trong MDX phải thoát ký tự `{`, `}`, `<` trong chữ thường.
- Cấu trúc tiêu đề: tên phần là `h1`, mục lớn là `h2`, mục con là `h3`. Đúng theo Heading trong docx.
- Ảnh: chỉ dùng ảnh có trong `src/assets/img/pN/`, chèn bằng `<Photo src={…} alt caption credit />` (import ở đầu MDX). Thiếu ảnh thì dùng `<GraphicSlot type="gallery">` và ghi rõ cần ảnh gì. Không tự tải ảnh trên mạng về.
- Ghi lại nguồn mỗi khi nội dung nhắc tới (Đại Việt sử ký toàn thư, Trung tâm Hoạt động Văn hóa Khoa học Văn Miếu – Quốc Tử Giám, GS Ngô Đức Thịnh…) để sau đưa vào trang Nguồn tư liệu.
- Không commit git.

## Báo cáo trả về (tiếng Việt, ngắn gọn)
- File đã tạo/sửa.
- Số chữ nội dung của phần (yêu cầu ≥ 1.200).
- Danh sách khung chờ đồ họa: loại + tóm tắt idea.
- Ảnh/video còn thiếu, chỗ nội dung bị mất do docx hỏng, các lỗi chính tả đã sửa.
- Danh sách nguồn tư liệu đã nhắc trong phần.
