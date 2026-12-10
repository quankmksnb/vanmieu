# Dự án: MegaStory về Văn Miếu – Quốc Tử Giám

> File tạm thời: tóm tắt đề bài và tiêu chí chấm để mọi phiên làm việc đọc trước khi code.
> Nguồn gốc: [docs/yêu_cầu_và_cơ_chế_chấm.docx](docs/yêu_cầu_và_cơ_chế_chấm.docx) (đề bài hết môn Thiết kế đồ họa).
> Đây là **tiêu chí chấm để tham khảo**, không phải spec cứng: dùng để định hướng và tự đánh giá sản phẩm.

## Mục tiêu

Làm một website truyền thông dạng **MegaStory** (siêu tác phẩm số) về Văn Miếu – Quốc Tử Giám, kết hợp nội dung, thiết kế đồ họa và kể chuyện đa phương tiện.

## Yêu cầu chính (rút gọn từ đề)

### Nội dung
- Tổng **5.000 – 20.000 chữ**, tối thiểu **3 phần**, mỗi phần **≥ 1.200 chữ** (được copy và dùng AI viết).
- Có **tiêu đề chính**, **tiêu đề từng phần**, **tiêu đề mục** ngắn gọn.
- Tổ chức khoa học, có **mạch kể chuyện**.

### Thiết kế đồ họa
- **Trang chủ**: Cover chính + tên tác phẩm + **hệ thống nút điều hướng** tới các phần.
- **Mỗi phần** có Cover / hình thức mở đầu riêng.
- Dùng đa dạng và phù hợp: ảnh, bộ ảnh, quote, infographic tĩnh/động, interactive graphic, videographic, timeline, bản đồ, biểu đồ / trực quan hóa dữ liệu, có thể thêm 3D. (Không bắt buộc dùng hết.)
- **Ngôn ngữ thiết kế thống nhất**: bảng màu, font, phân cấp typography, bố cục, khoảng trắng, phong cách hình ảnh.
- Thẩm mỹ, khoa học, dễ đọc, dễ tương tác, hợp môi trường số.

### Sản phẩm nộp
- 01 MegaStory hoàn chỉnh + **link xem được đầy đủ**.
- File thiết kế / source code.
- Danh sách thành viên, phân công, **nguồn tư liệu**.
- **Ghi nguồn** mọi nội dung, ảnh, dữ liệu, video; bảo đảm bản quyền.
- AI hỗ trợ **tối đa 30%** sản phẩm; phần dùng AI phải **ghi chú rõ**; ≥ 70% do nhóm tự làm.

## Thang điểm (tổng 10)

| Tiêu chí | Nội dung đánh giá | Điểm |
|---|---|---|
| Nội dung và cấu trúc | Chủ đề, chất lượng nội dung, cấu trúc các phần, khả năng kể chuyện | 2,0 |
| Thiết kế tổng thể | Trang chủ, Cover, bố cục, màu sắc, typography, tính thống nhất | 2,5 |
| Đồ họa và đa phương tiện | Quote, infographic, interactive, videographic, trực quan hóa dữ liệu, 3D… | 2,5 |
| Trải nghiệm MegaStory | Điều hướng, trình bày khoa học, khả năng đọc và tương tác | 1,5 |
| Sáng tạo và hoàn thiện | Ý tưởng, thẩm mỹ, kỹ thuật, bản quyền, mức độ hoàn thiện | 1,5 |

Điểm cá nhân điều chỉnh theo mức đóng góp (bảng phân công, phần việc thực tế, trình bày/bảo vệ).

## Checklist tự chấm khi làm

- [ ] Trang chủ có Cover + tên tác phẩm + nút điều hướng tới từng phần
- [ ] ≥ 3 phần, mỗi phần ≥ 1.200 chữ, tổng 5.000–20.000 chữ
- [ ] Mỗi phần có Cover / mở đầu riêng
- [ ] Có quote, timeline, bản đồ, infographic, biểu đồ, ảnh / bộ ảnh, video, interactive (càng đa dạng càng tốt, nhưng phải hợp nội dung)
- [ ] Bảng màu, font, typography thống nhất toàn site
- [ ] Điều hướng rõ ràng, đọc dễ, responsive
- [ ] Trang / mục **Nguồn tư liệu** + **ghi chú phần dùng AI**
- [ ] Trang / mục **Nhóm thực hiện & phân công**
- [ ] Deploy có link xem công khai

## Kế hoạch

Làm theo [PLAN.md](PLAN.md) (chia giai đoạn 0 → 7). Plan mới hoặc plan sửa đổi luôn lưu vào repo (PLAN.md), không chỉ để ngoài dự án. Xong giai đoạn nào thì đánh dấu trong PLAN.md.

## Quy tắc Git

- Thư mục `docs/` (docx của nhóm, đề bài) chỉ để ở máy, đã nằm trong `.gitignore`, không đưa lên git.

- Commit chỉ để user là author. **Không** thêm `Co-Authored-By: Claude` hay bất kỳ dòng attribution nào của Claude vào commit message / PR.

## Brief từ nhóm (tóm tắt docs/văn miếu1–7.docx)

Nhóm viết nội dung + ý tưởng đồ họa; user dựng web. Tên tác phẩm: **"Văn Miếu – Quốc Tử Giám: Dòng chảy tri thức và sức sống di sản"**.

**Đã chốt (2026-12-08):**
- Giao diện theo **mẫu 2: đỏ crimson + giấy ivory** (giấy xé mép, ảnh polaroid, chữ viết tay, họa tiết mây). Bảng màu: Crimson `#9E0E18`, Gold `#CC9E4A`, Ivory `#F7EBE0`, Obsidian `#171721`, Navy `#0A1D4B` (navy chỉ dùng phụ, giảm độ đậm cho bớt ngả đen).
- Cấu trúc: **trang chủ (cover + mục lục 5 phần) + 5 trang riêng**, có nút trước/sau.
- Stack: **Astro 5 (web tĩnh) + GSAP/ScrollTrigger + Lenis**, deploy **Vercel**, ưu tiên tải trang mượt (chi tiết trong [PLAN.md](PLAN.md)).
- Phần 2, 5 lớp sân: **hiệu ứng đi sâu xuyên qua từng cổng** khi cuộn + sơ đồ mặt bằng nhỏ; thêm nút mở tour 360° vr360 nếu nhúng được.

**Cover:** chữ "VĂN MIẾU" cực lớn phía sau Khuê Văn Các, có chuyển động và phát sáng → nút "Watch now" ở cửa → cuộn xuống hiện mục lục 5 phần.

**Đồ họa từng phần (theo ý nhóm):**
1. Nguồn gốc & lịch sử: bản đồ dời đô Hoa Lư → Thăng Long (đường vàng vẽ dần) · infographic so sánh Văn Miếu và Quốc Tử Giám · timeline thời Trần (hover hiện nội dung) · biểu đồ 82 bia (1442–1779; 13 Lê sơ, 1 Mạc, 68 Lê Trung Hưng; 1653: 25 bia, 1717: 21 bia; sáng dần + đếm số) · đổi tên di tích dạng **sách lật trang** (dự phòng: giấy sớ cuộn) · ảnh xưa/nay · thẻ lật chức quan (Tế tửu, Tư nghiệp, Giáo thụ, Trực giảng, Bác sĩ, Trợ giáo).
2. Kiến trúc: 5 lớp sân (như trên) · ghép ảnh kiến trúc/điêu khắc kèm tiêu đề con.
3. Biểu tượng: zoom từ cửa sổ tròn ra toàn cảnh Khuê Văn Các · ghép ảnh tem/ấn phẩm · bia + rùa cố định giữa màn hình, khung sáng chạy từ trán bia xuống rùa · ảnh giếng Thiên Quang · 3 thẻ lật (Hiếu học, Tôn sư trọng đạo, Trọng dụng nhân tài).
4. Nhịp sống: "Năm nay bạn mong điều gì?" → chữ hiện từng nét (Học hành: TRÍ 智, Công danh: ĐẠT 達, Gia đình: PHÚC 福, Cách sống: TÂM 心) · ảnh xin chữ, ảnh sĩ tử · quote khách · infographic lớp học mở.
5. Kỷ nguyên số: mở đầu tối đen, nét sáng chạy viền Khuê Văn Các rồi hiện tiêu đề · 3 video 3D mapping tự chạy (Tinh hoa đạo học 2023, Sử đá lưu danh 28/11/2024, Vun đắp hiền tài 18/9/2026) · khung chat "Hỏi Cụ Rùa" với 3 câu hỏi có sẵn · minh họa website + fanpage.

**Mẫu tham khảo:** Trống Đọi Tam https://quando407.github.io/trong-doi-tam/ · Trống Đồng (Wix) · ảnh: Drive `14KBuocjgG6Qf9ABg2pX6jLDD7QWeQq9G`.

**Còn chờ nhóm:** file 3/4/6 bị hỏng (mất ảnh, cần gửi lại) · 3 video 3D mapping · ảnh và quote của khách · ảnh bia chụp chính diện · có thể thiếu mục "bảo tồn và phát triển bền vững" ở Phần 5.

## Ghi chú kỹ thuật

- Chạy: `npm install` → `npm run dev` (http://localhost:4321) · `npm run build` → `npm run preview`.
- Deploy: Vercel (preset Astro), cache header trong `vercel.json`.
- Cấu trúc:
  - `src/pages/` – `index.astro` (cover + mục lục), `phan-1..5.astro` (đã bỏ trang Nguồn tư liệu theo yêu cầu của nhóm, 2026-12-10).
  - `src/content/parts/phan-N.mdx` – **nội dung chữ** từng phần (giữ nguyên chữ của nhóm) + component ảnh/đồ họa chèn giữa.
  - `src/layouts/` – `BaseLayout` (head, font, View Transitions, header/footer), `PartLayout` (cover phần + bài + trước/sau).
  - `src/components/` – `Photo` (ảnh AVIF/WebP + chú thích nguồn), `Gallery`, `Quote`, `PartCover`, `PrevNext`, `KhueVanCac` (SVG tự vẽ), `GraphicSlot` (khung chờ đồ họa, chỉ hiện ở dev hoặc khi build với `PUBLIC_SHOW_SLOTS=1`).
  - `Voice` (ảnh + lời chia sẻ của khách/hướng dẫn viên), `graphics/XuaNay` (kéo so sánh ảnh xưa/nay), các đồ họa khác trong `src/components/graphics/`.
  - Font chữ Hán: `public/fonts/wenkai-han.woff2` là bản cắt chỉ chứa các chữ đang dùng (智達福心學師賢文廟國子監門壹貳參肆伍). Thêm chữ Hán mới → tải lại subset từ Google Fonts CSS2 với `text=` và sửa `unicode-range` trong `src/styles/fonts.css`.
  - Ngôn ngữ hình ảnh (sau GĐ8, để bớt "cảm giác AI"): không đổ bóng thẻ/ảnh, bo góc ≤ 2px, nhãn nhỏ dùng Cormorant nghiêng thay vì chữ in hoa giãn chữ, không dùng khung polaroid. GSAP không đặt lên phần tử đang có `translate`/animation CSS (bọc thêm một lớp).
  - `src/scripts/motion.ts` – Lenis + GSAP ScrollTrigger; khởi tạo ở `astro:page-load`, dọn ở `astro:before-swap`.
  - `src/scripts/lazy-graphics.ts` – phần tử `data-graphic="ten"` sẽ tự nạp `src/scripts/graphics/ten.ts` khi sắp cuộn tới.
  - `src/data/parts.ts` – tên, câu dẫn 5 phần (dùng cho menu, mục lục, trước/sau).
  - `src/assets/img/{common,p1..p5}/` – ảnh gốc (Astro tự nén khi build). Ảnh hiện tại là ảnh tạm lấy từ docx của nhóm.
- Hiệu ứng chỉ animate `transform`/`opacity`; luôn tôn trọng `prefers-reduced-motion`.
