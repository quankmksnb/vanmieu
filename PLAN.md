# Plan: Dựng web MegaStory "Văn Miếu – Quốc Tử Giám: Dòng chảy tri thức và sức sống di sản"

## Context
Đồ án hết môn Thiết kế đồ họa. Nhóm đã viết xong nội dung 5 phần + ý tưởng đồ họa (docs/văn miếu1–7.docx); user dựng web.
Đã chốt: giao diện **mẫu 2 (đỏ crimson + giấy ivory)**, **trang chủ + 5 trang riêng**, Phần 2 dùng **hiệu ứng đi sâu qua cổng**.
**Mới:** deploy lên **Vercel**, ưu tiên tải trang và cuộn mượt nhất có thể → đổi công nghệ từ "HTML thuần" sang **Astro** (vẫn xuất ra web tĩnh, nhưng tự tối ưu ảnh/JS/font lúc build).
Repo hiện có: CLAUDE.md, docs/, tools/extract_docx.py, .claude/agents/ (content-builder, megastory-grader). Node 22.12 / npm 11 đã có. Chưa có code web.
Mục tiêu điểm: Nội dung 2 · Thiết kế 2,5 · Đồ họa 2,5 · Trải nghiệm 1,5 · Hoàn thiện 1,5.
Quy tắc: commit chỉ tên user (không Co-Authored-By); push khi user đồng ý.

## Tiến độ (cập nhật 2026-12-10)
- ✅ **GĐ8** (bản nội dung mới + feedback + bớt cảm giác AI): xem mục Giai đoạn 8 ngay dưới.
- ✅ GĐ0–3: khung Astro, hệ thống thiết kế, trang chủ (cover + mục lục), 5 trang phần đã có đủ chữ của nhóm + khung chờ đồ họa, trang Nguồn tư liệu (bản nháp).
- ⚠️ Số chữ (đếm theo từ): P1 ≈ 1.390 · P2 ≈ 1.670 · P3 ≈ 1.330 · **P4 ≈ 1.060 · P5 ≈ 1.050 (dưới 1.200)** → nhóm cần bổ sung (P5: mục “bảo tồn & phát triển bền vững”).
- ✅ GĐ4 đợt A, B, C: so sánh VM/QTG, timeline thời Trần, thẻ lật (chức quan, giá trị), xin chữ, lớp học mở, Hỏi Cụ Rùa, khung thiết bị · biểu đồ 82 bia, bản đồ dời đô, sách lật tên di tích, zoom Khuê Văn Các, bia + rùa · 5 lớp sân, mở đầu P5 nét sáng. Còn chờ tài nguyên: ảnh xưa/nay (P1), 3 video 3D mapping (P5), quote khách (P4, P5).
- 🔄 GĐ7 (tối ưu, đo bằng Lighthouse ở máy, đã chặn script Kaspersky chèn vào trang):
  - Đã làm: bỏ subset latin-ext + độ đậm 300 không dùng; vân giấy feTurbulence → ảnh WebP dựng sẵn (`public/tex/`); mở màn cover chạy bằng CSS (không chờ JS), lớp phát sáng chỉ đổi opacity; nhịp đập nút Watch now bằng scale/opacity; sửa tương phản + thứ tự tiêu đề (h4 → h3); sửa lỗi mobile (chữ phát sáng lệch dòng, nhãn bia mất chữ).
  - Kết quả mobile / desktop (Performance): trang chủ 81 / 81–85 · P1 77 / 98 · P2 82 / 98 · P3 78 / 98 · P4 83 / 98 · P5 86 / 99 · Nguồn 92 / 100. TBT mobile trang chủ 2.450 ms → 30 ms. Accessibility 98–100. LCP đo thật ≈ 0,9–1,5 s (LCP mô phỏng ~4 s vì server preview không nén HTML; đo lại trên Vercel). Best-practices 81 chỉ do script Kaspersky http ở máy.
  - Còn: đo lại trên link Vercel, chạy grader, kiểm tra điện thoại thật.

---

## Giai đoạn 8 — Bản nội dung mới (docx 8–15) + feedback hiệu ứng + bớt "cảm giác AI" ✅ (2026-12-10 → 11)

**Đầu vào:** docx văn miếu8–15 (8 = dàn ý, giống 1; 9 = ý tưởng cover + đoạn dẫn trang chủ mới; 10–14 = Phần 1–5 bản mới; 15 = feedback hiệu ứng). 3 agent đánh giá độc lập trên bản live: art director (chấm "độ AI" 6/10), UX/QA responsive (16 lỗi), biên tập nội dung + chấm điểm.

**Quyết định của nhóm:** bỏ hẳn trang Nguồn tư liệu; ảnh 5 lớp sân sẽ thay hình vẽ bằng ảnh thật khi nhóm gửi đủ (pending).

Mỗi đợt một commit riêng, push luôn:

1. ✅ **Bỏ trang Nguồn tư liệu** (link ở header/footer/trước-sau; `/nguon` chuyển về trang chủ).
2. ✅ **Đồng bộ nội dung mới**
   - P1: đoạn "Có thể nói…" xuống sau thẻ chức quan; thêm mục "Học, thi và vinh danh"; thanh kéo so sánh Văn Miếu Môn xưa/nay (ảnh mới của nhóm) thay ảnh polaroid + khung chờ.
   - P3: cấu tạo bia viết lại 3 phần (trán bia · bài ký gồm lời tựa và đề danh · rùa đá); bỏ mục "Vì sao bia đặt trên lưng rùa" (đã gộp vào rùa đá).
   - P4: bộ ảnh mùa thi (ảnh mới), lời chia sẻ có ảnh của chị Thúy Hà; Lớp học mở thành lưới ảnh thật + chữ.
   - P5: lời chia sẻ có ảnh của anh Vũ Hoàng Anh Tuấn (đặt cạnh đoạn 3D mapping), ảnh tour đêm.
   - Trang chủ: đoạn dẫn mới của nhóm.
   - Biên tập nhẹ: gạch "–" thống nhất, bỏ quote/danh sách lặp, chữ Hán thẻ giá trị P3 đúng nghĩa (學 師 賢), mốc UNESCO 2010/2011, tiêu đề mục P2, bỏ mọi chú thích "Ảnh: đang cập nhật".
3. ✅ **Feedback hiệu ứng (docx 15)**: bản đồ dời đô nhỏ lại, tới giữa màn đã tới Thăng Long và thấy toàn cảnh · 82 bia sáng hết khi tới giữa màn · sách đổi tên: bấm để mở (bìa sách đóng "biến thiên cùng thời cuộc"), trang tên bên trái, lời bên phải · bia Tiến sĩ: bấm chọn vùng (giữ khung sáng bên trái, danh sách bên phải) · bỏ nút 360° · xin chữ: chỉnh tốc độ nét, nền giấy vàng hoàng cung · bỏ khung polaroid.
4. ✅ **Bớt cảm giác AI (art director)**: bỏ kiểu chữ nhỏ in hoa giãn chữ ở khắp nơi (nhãn nhỏ → chữ nghiêng Cormorant; chỉ giữ dòng tên ở cover) · cover trang chủ bớt hiệu ứng chồng (bỏ vòng xoay, gợi ý cuộn); giữ nút "Watch now" vì là ý của nhóm nhưng luôn thấy ngay khi vào trang (sửa lỗi GSAP giữ lại `translate` đang chạy làm cổng tụt 120px) · mục lục trang chủ: bỏ nút viên thuốc "Khám phá…", câu dẫn tự nhiên · cover phần: số phần chữ Hán 壹 貳 參 肆 伍, tiêu đề chữ thường, số kiểu lining · thẻ thông tin bớt đổ bóng/bo góc, thẻ lật nền phẳng · ảnh không đổ bóng · trước/sau nền giấy, footer bỏ khẩu hiệu, thay bằng câu văn bia có nguồn · microcopy "Cuộn để…", "Chạm vào thẻ…".
5. ✅ **UX/responsive (QA)**: menu mobile giữ focus + trả focus · khung đọc ≤ 70 ký tự · chữ ≥ 12px, vùng chạm ≥ 44px · KVC zoom bị mờ khi phóng · P5 cover: nét sáng gạch qua chữ trên mobile · 5 lớp sân: bản giảm chuyển động gọn, sơ đồ nhỏ trên mobile · thẻ lật 2 cột trên mobile, mặt sau có tên · khung chat bớt khoảng trống · chú thích ảnh đủ tương phản.
6. ✅ **Chấm lại** (2026-12-11): art director chấm "độ AI" còn 4/10 (trước 6/10); UX/grader ước ~8,0/10.
   - Đã sửa theo đợt chấm lại: mỗi cover phần một bố cục (P1 dưới trái · P2 trên phải · P3 giữa trên chữ Hán lớn · P4 tờ giấy đặt lên ảnh · P5 đêm); chú thích ảnh đọc được trên dải tối; khung chat/trình duyệt phẳng; **menu mobile vỡ sau khi cuộn** (backdrop-filter trên header làm menu fixed chỉ cao bằng header); tiêu điểm menu; thẻ lật 3 thẻ không lẻ; vùng chạm sơ đồ 5 lớp sân; tương phản nhãn mục lục.
   - Chưa làm (cân nhắc nếu còn thời gian): Bia82 bớt dáng dashboard (đặt lên nền giấy, bia dạng vòm); FlipCards P1 thành sơ đồ thứ bậc chức quan; Xin chữ thành dải giấy treo chữ dọc; mặt bằng 5 lớp sân vẽ nhìn từ trên. BiaAnatomy (danh sách 01–04) và Lớp học mở (ảnh + chữ) giữ theo đúng mock/feedback của nhóm.

7. ✅ **Feedback của user (2026-12-11): "sinh động hơn, chỉ bớt AI ở hình ảnh"**: bản đồ dời đô dùng ảnh nền bản đồ, ghim giữa màn (thấy Hoa Lư trước rồi cuộn mới chạy đường) · 82 bia ghim rồi sáng dần · sách: trang lời căn giữa · Xin chữ: giấy đỏ như bản trước, bỏ dấu "Xuân", chữ vàng óng viết từng nét đúng thứ tự (dữ liệu Make Me a Hanzi, `src/data/hanzi-strokes.json`) · ảnh "full" thu vào khung nội dung · viền hồi văn thay cho mép giấy xé giữa các dải (`.torn-top/.torn-bottom` trong base.css, `public/svg/hoi-van-gold.svg`) · trả lại vòng xoay, quầng sáng, gợi ý cuộn, thêm bụi vàng ở cover. Agent chấm lại → sửa bóng chữ đen, ảnh lệch trái, số đếm bia xô tiêu đề.

**Rủi ro chấm điểm (do bỏ trang Nguồn):** hiện chỉ 3/26 ảnh có ghi nguồn, chưa có ghi chú phần dùng AI và danh sách thành viên/phân công trên web → cần nhóm gửi để thêm vào chú thích ảnh + vài dòng ở footer (hoặc nộp kèm file riêng). Chưa có video nào (khung 3D mapping P5 đang ẩn khi build).

**Vẫn chờ nhóm:** ảnh thật 5 lớp sân (Văn Miếu Môn, Đại Trung Môn, Khuê Văn Các, Đại Thành Môn, Thái Học) · 3 video 3D mapping · nguồn/tác giả từng ảnh · P3/P4/P5 văn xuôi còn dưới 1.200 chữ (đếm lại 2026-12-11: P1 1.386 · P2 1.664 · P3 983 · P4 1.105 · P5 1.089 · tổng 6.227; tính cả chữ trong đồ họa thì P3–P5 ≈ 1.220–1.240) (gợi ý: P5 "bảo tồn & phát triển bền vững", P4 lễ dâng hương/vinh danh thủ khoa) · xác nhận 1236 là "Quốc Học Viện" hay "Quốc Tử Viện" (thân bài và ghi chú của nhóm đang khác nhau) · P2 và P3 lặp ý (tám mái/cửa sổ tròn, trời tròn đất vuông, rùa đội bia).

---

## Công nghệ (chọn vì tốc độ trên Vercel)
| Việc | Chọn | Lý do mượt |
|---|---|---|
| Khung site | **Astro 5** (static/SSG) | Ra HTML tĩnh, mặc định 0 KB JS; JS chỉ nạp ở trang/khối cần. Vercel nhận diện sẵn, không cần adapter. |
| Ảnh | `astro:assets` `<Picture>` | Build ra **AVIF + WebP**, nhiều kích thước (srcset), có width/height chống giật layout, lazy mặc định. Ảnh cover đặt `loading="eager" fetchpriority="high"`. |
| Font | **@fontsource** tự host: Cormorant Garamond (tiêu đề), Be Vietnam Pro (nội dung), Dancing Script (điểm xuyết) | Chỉ lấy subset `latin + vietnamese`, `font-display: swap`, preload 2 file woff2 chính → không chờ Google Fonts. |
| Hiệu ứng cuộn | **GSAP + ScrollTrigger** | Mượt, ổn định với pin/zoom/scrub. Chỉ animate `transform`/`opacity`. |
| Cuộn mượt | **Lenis** (~4 KB) đồng bộ với ScrollTrigger | Cảm giác cuộn "lụa" như các MegaStory mẫu; tắt khi `prefers-reduced-motion`. |
| Chuyển trang | Astro **View Transitions** (`<ClientRouter />`) + **prefetch** | Bấm sang phần khác gần như tức thì, có hiệu ứng chuyển cảnh, không tải lại trang trắng. |
| Đồ họa nặng | Mỗi đồ họa là 1 module, **import() khi sắp vào khung nhìn** (IntersectionObserver) | Trang chỉ tải JS của đồ họa người đọc sắp xem tới. |
| Video | MP4 H.264 720p, 2–4 MB/clip, `muted playsinline loop preload="none"` + poster | Chỉ tải và phát khi cuộn tới; poster hiện ngay. |
| Cache | `vercel.json` header `Cache-Control: public, max-age=31536000, immutable` cho `/_astro/*`, `/video/*` (+ 7 ngày cho `/svg`, `/tex`, `/fonts`) | Lần xem thứ 2 gần như không tải lại gì. |
| Đo | Vercel **Speed Insights** (gói free) + Lighthouse | Có số liệu thật trên link đã deploy. |

**Ngân sách hiệu năng:** LCP < 2,5s (4G) · CLS < 0,05 · JS mỗi trang < 100 KB gzip · trang chủ tải lần đầu < 1,5 MB · Lighthouse Performance ≥ 90 desktop / ≥ 80 mobile.

**Lưu ý kỹ thuật:** với View Transitions, mọi GSAP/Lenis khởi tạo trong sự kiện `astro:page-load` và `kill()` hết ScrollTrigger ở `astro:before-swap`, tránh rò bộ nhớ và hiệu ứng chồng nhau.

---

## Giai đoạn 0 — Khởi tạo dự án ✅
- `npm create astro@latest` (template minimal, TypeScript nhẹ) ngay trong repo; cài `gsap lenis @fontsource/cormorant-garamond @fontsource/be-vietnam-pro @fontsource/dancing-script`.
- `.gitignore`: `node_modules/`, `dist/`, `.vercel/`, `docs/văn miếu*.docx` (62 MB; giữ `docs/yêu_cầu_và_cơ_chế_chấm.docx`).
- Cấu trúc:
```
src/
  layouts/BaseLayout.astro     head, font, ClientRouter, header/footer, Lenis+GSAP init
  pages/ index.astro · phan-1.astro … phan-5.astro · nguon.astro · styleguide.astro
  components/  PartCover · SectionHeading · Quote · Polaroid · Gallery · FlipCard · PrevNext · GraphicSlot …
  components/graphics/  Bia82.astro · DoiDoMap.astro · LopSan.astro · ... (mỗi đồ họa 1 component + script riêng)
  scripts/     motion.ts (Lenis + ScrollTrigger lifecycle) · lazy-graphics.ts
  styles/      tokens.css · base.css
  assets/img/  home/ p1/ … p5/ common/   (ảnh gốc ≤ 2500px, Astro tự tối ưu)
public/ video/ · favicon · og-image.jpg
vercel.json
```
- Ghi cấu trúc + lệnh chạy (`npm run dev`, `npm run build`, `npm run preview`) vào "Ghi chú kỹ thuật" của CLAUDE.md; cập nhật dòng "Stack" trong brief (HTML thuần → Astro).
- Cập nhật agent `content-builder` cho đúng đường dẫn mới (`src/pages/phan-N.astro`, ảnh trong `src/assets/img/pN/`, dùng component có sẵn).
- Nối repo GitHub với Vercel (preset Astro) → mỗi lần push có link preview.

## Giai đoạn 1 — Hệ thống thiết kế (nền cho 2,5đ Thiết kế) ✅ (còn: styleguide)
- `tokens.css`: Crimson `#9E0E18`, Gold `#CC9E4A`, Ivory `#F7EBE0`, Obsidian `#171721`, Navy dịu; thang cỡ chữ (`clamp()` responsive), khoảng cách, bóng.
- Chất liệu: texture giấy (SVG noise nhỏ, inline), mép giấy xé (SVG mask), họa tiết mây (SVG), con dấu đỏ — tất cả vector, gần như không tốn dung lượng.
- Component dùng chung (liệt kê ở cấu trúc trên) + header menu 5 phần, thanh tiến độ đọc, footer.
- `styleguide.astro` để xem mọi component ở một chỗ.

## Giai đoạn 2 — Trang chủ ✅
- **Cover** 3 lớp: nền trời/cây → chữ "VĂN MIẾU" cực lớn → Khuê Văn Các tách nền (PNG/AVIF có alpha) đè lên. Parallax + glow vàng nhẹ. Ảnh cover là LCP → preload, ưu tiên cao, kích thước vừa đủ.
- Nút **"Watch now"** ở ô cửa → Lenis cuộn mượt xuống mục lục.
- **Mục lục 5 phần** theo mẫu 2: dải xen kẽ đỏ/giấy xé mép, ảnh + tiêu đề + câu dẫn + nút. Link có prefetch.

## Giai đoạn 3 — Đổ nội dung 5 phần (2đ Nội dung) ✅ (còn: deploy Vercel; P4, P5 thiếu chữ)
- Agent **content-builder** lần lượt Phần 1 → 5 (file 3: P1+P2, file 5: P3, file 6: P4+P5; file 1 là dàn ý).
- Mỗi trang: PartCover → nội dung giữ nguyên chữ, h1/h2/h3 đúng → `<GraphicSlot>` ở mỗi chỗ có Idea → PrevNext.
- Kiểm tra số chữ ≥ 1.200/phần (P3 sát ngưỡng; P5 có thể thiếu mục "bảo tồn & phát triển bền vững" → báo nhóm).
- **Deploy Vercel ngay sau giai đoạn này** để có link sớm.

## Giai đoạn 4 — Đồ họa & tương tác (2,5đ Đồ họa + 1,5đ Trải nghiệm) ✅ (còn: xưa/nay, video, quote — chờ nhóm)
Mỗi đồ họa thay một `GraphicSlot`, JS nạp lười khi sắp vào khung nhìn.

**Đợt A — nhẹ, không cần tài nguyên mới** (CSS + chút JS, không cần GSAP)
1. P1 infographic so sánh Văn Miếu / Quốc Tử Giám · 2. P1 timeline thời Trần (hover/chạm) · 3. P1 thẻ lật 6 chức quan · 4. P3 3 thẻ lật giá trị · 5. P5 chat "Hỏi Cụ Rùa" · 6. P4 chọn mong ước → chữ 智/達/福/心 hiện từng nét (SVG stroke) · 7. P4 infographic lớp học mở · 8. Quote các phần.

**Đợt B — trực quan hóa dữ liệu & cuộn (GSAP ScrollTrigger)**
9. P1 biểu đồ 82 bia SVG (sáng dần, đếm 1→82, tô vàng 1653/1717, màu theo triều 13/1/68) · 10. P1 bản đồ dời đô SVG, đường vàng vẽ dần · 11. P1 sách lật trang đổi tên di tích (dự phòng: giấy sớ) · 12. P3 bia + rùa ghim giữa màn, khung sáng chạy theo vùng · 13. P3 zoom từ cửa sổ tròn ra toàn cảnh · 14. P1 kéo so sánh ảnh xưa/nay.

**Đợt C — điểm nhấn lớn**
15. P2 **đi sâu qua 5 lớp sân**: ghim toàn màn, zoom xuyên ô cổng sang lớp sau (ảnh từng lớp nạp trước 1 lớp), sơ đồ mặt bằng nhỏ ở góc, nút mở tour vr360 · 16. P5 mở đầu tối, nét sáng chạy viền Khuê Văn Các (SVG) · 17. P5 3 video 3D mapping tự chạy khi vào khung · 18. Collage ảnh P2/P3/P4 + lightbox · 19. P5 khung laptop/điện thoại website + fanpage.

Trên mobile: hiệu ứng ghim/zoom có bản giản lược (ít lớp hơn, ảnh nhỏ hơn) để giữ 60fps.

## Giai đoạn 5 — Tài nguyên & bản quyền (phụ thuộc nhóm)
- Ảnh từ Drive + nhóm tự chụp → `src/assets/img/pN/` (Astro tự nén). Video nén bằng ffmpeg (720p, CRF ~28) → `public/video/`.
- Mỗi ảnh có chú thích nguồn; phần dùng AI ghi "AI hỗ trợ".
- Chờ nhóm: docx 3/4/6 bản đủ · 3 video 3D mapping · ảnh + quote khách · ảnh bia + Khuê Văn Các chính diện · mục "bảo tồn & phát triển" P5.

## Giai đoạn 6 — Trang Nguồn tư liệu, AI, Nhóm
- `nguon.astro`: nguồn theo phần, credit ảnh/video, bảng phần dùng AI (≤ 30%), thành viên + phân công. Link ở footer mọi trang. Thêm meta OG (ảnh chia sẻ link).

## Giai đoạn 7 — Hoàn thiện & kiểm tra 🔄
- Responsive 360 / 768 / 1440px; bàn phím dùng được thẻ lật/chat/timeline; alt ảnh; tương phản chữ; `prefers-reduced-motion`.
- Lighthouse + Vercel Speed Insights đạt ngân sách ở trên; sửa ảnh/JS vượt ngân sách.
- Agent **megastory-grader** chấm → sửa Top 5 → chấm lại.
- Deploy production, kiểm tra link công khai trên điện thoại thật.

---

## Kiểm tra sau mỗi giai đoạn
- `npm run build` không lỗi → `npm run preview` xem desktop + mobile, console sạch.
- Push → mở link preview Vercel, chạy Lighthouse (mobile) trên link đó.
- Từ GĐ3: grader đếm chữ; từ GĐ4: grader chấm sau mỗi đợt A/B/C.
- Commit cuối mỗi giai đoạn (chỉ tên user).

## Thứ tự
GĐ0 → GĐ1 → GĐ2 → GĐ3 (deploy sớm) → GĐ4 A → B → C (song song GĐ5) → GĐ6 → GĐ7.
