// @ts-check
import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://vanmieu.vercel.app",
  trailingSlash: "ignore",

  // Tải trước trang khi rê chuột/chạm vào link → chuyển phần gần như tức thì
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },

  build: { inlineStylesheets: "auto" },

  image: {
    // Ảnh tự xuất AVIF/WebP nhiều kích thước khi build
    responsiveStyles: true,
  },

  integrations: [mdx()],
});