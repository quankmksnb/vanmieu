/** 5 phần của MegaStory: dùng chung cho menu, mục lục trang chủ, nút trước/sau. */
export interface Part {
  no: number;
  slug: string;
  title: string;
  /** Tiêu đề chia 2 dòng cho cover (dùng \n) */
  titleLines: string;
  lead: string;
  cta: string;
  /** Kiểu nền của dải ở mục lục */
  tone: "paper" | "crimson" | "night";
}

export const site = {
  title: "Văn Miếu – Quốc Tử Giám",
  subtitle: "Dòng chảy tri thức và sức sống di sản",
  description:
    "MegaStory về Văn Miếu – Quốc Tử Giám: hơn 950 năm lịch sử, kiến trúc năm lớp sân, 82 bia Tiến sĩ và nhịp sống di sản giữa lòng Hà Nội hôm nay.",
};

export const parts: Part[] = [
  {
    no: 1,
    slug: "phan-1",
    title: "Nguồn gốc & dòng chảy lịch sử",
    titleLines: "Nguồn gốc &\ndòng chảy lịch sử",
    lead: "Từ ngôi miếu dựng năm 1070 và ngôi trường lập năm 1076, qua các triều Lý, Trần, Lê, Nguyễn đến hôm nay: hành trình gần một nghìn năm của dòng chảy tri thức Việt.",
    cta: "Khám phá lịch sử",
    tone: "paper",
  },
  {
    no: 2,
    slug: "phan-2",
    title: "Kiến trúc & không gian di sản",
    titleLines: "Kiến trúc &\nkhông gian di sản",
    lead: "Năm lớp sân nối nhau trên trục thần đạo, gỗ lim, gạch nung, ngói mũi hài và triết lý trời tròn đất vuông làm nên bức tranh di sản độc đáo.",
    cta: "Khám phá kiến trúc",
    tone: "crimson",
  },
  {
    no: 3,
    slug: "phan-3",
    title: "Giá trị biểu tượng & ý nghĩa văn hóa",
    titleLines: "Giá trị biểu tượng\n& ý nghĩa văn hóa",
    lead: "Khuê Văn Các, 82 bia Tiến sĩ, giếng Thiên Quang… là những biểu tượng trường tồn của trí tuệ, văn hiến và bản sắc Thăng Long – Hà Nội.",
    cta: "Tìm hiểu thêm",
    tone: "paper",
  },
  {
    no: 4,
    slug: "phan-4",
    title: "Nhịp sống di sản trong lòng Hà Nội hiện tại",
    titleLines: "Nhịp sống di sản\ntrong lòng Hà Nội",
    lead: "Từ nét chữ đầu xuân, mùa thi của sĩ tử đến những lớp học mở giữa di tích: Văn Miếu vẫn hiện diện trong đời sống hôm nay.",
    cta: "Khám phá nhịp sống",
    tone: "crimson",
  },
  {
    no: 5,
    slug: "phan-5",
    title: "Chuyển mình cùng kỷ nguyên số",
    titleLines: "Chuyển mình cùng\nkỷ nguyên số",
    lead: "Ánh sáng 3D mapping, thực tế ảo và Cụ Rùa Thông Thái mở ra những cách mới để công chúng chạm tới di sản.",
    cta: "Khám phá tương lai",
    tone: "night",
  },
];

export const partBySlug = (slug: string) => parts.find((p) => p.slug === slug)!;
