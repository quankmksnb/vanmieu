/**
 * Nạp lười JS của từng đồ họa: phần tử có data-graphic="ten-do-hoa" chỉ tải
 * src/scripts/graphics/ten-do-hoa.ts khi sắp cuộn tới (cách ~1 màn hình).
 * Mỗi module export default (el: HTMLElement) => void | (() => void)  (hàm dọn dẹp tùy chọn).
 */
type Init = (el: HTMLElement) => void | (() => void);
const modules = import.meta.glob<{ default: Init }>("./graphics/*.ts");

let observer: IntersectionObserver | null = null;
const cleanups: Array<() => void> = [];

async function mount(el: HTMLElement) {
  const name = el.dataset.graphic;
  const loader = modules[`./graphics/${name}.ts`];
  if (!loader) {
    console.warn(`[graphic] thiếu module: ${name}`);
    return;
  }
  const mod = await loader();
  const cleanup = mod.default(el);
  if (typeof cleanup === "function") cleanups.push(cleanup);
  el.dataset.graphicReady = "";
}

document.addEventListener("astro:page-load", () => {
  const els = [...document.querySelectorAll<HTMLElement>("[data-graphic]")];
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(mount);
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        observer?.unobserve(e.target);
        mount(e.target as HTMLElement);
      }
    },
    { rootMargin: "100% 0px" },
  );
  els.forEach((el) => observer!.observe(el));
});

document.addEventListener("astro:before-swap", () => {
  observer?.disconnect();
  observer = null;
  cleanups.splice(0).forEach((fn) => fn());
});
