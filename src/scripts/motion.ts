/**
 * Cuộn mượt (Lenis) + GSAP ScrollTrigger, chạy đúng với chuyển trang (View Transitions).
 * - Khởi tạo ở mỗi lần vào trang (astro:page-load), dọn sạch trước khi đổi trang (astro:before-swap).
 * - Tắt cuộn mượt và hiệu ứng nặng khi người dùng bật "giảm chuyển động".
 */
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | null = null;
const tick = (time: number) => lenis?.raf(time * 1000);

export function getLenis() {
  return lenis;
}

/** Cuộn tới phần tử/vị trí, dùng Lenis nếu có. */
export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target as never, { offset: 0, duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ behavior: "smooth" });
}

function startLenis() {
  if (reducedMotion()) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}

function stopLenis() {
  gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
}

/** Hiện dần các phần tử [data-reveal] khi cuộn tới (nhẹ, không cần GSAP). */
let revealObserver: IntersectionObserver | null = null;
function startReveal() {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
  if (!("IntersectionObserver" in window) || reducedMotion()) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${Number(el.dataset.revealDelay ?? 0)}ms`;
        el.classList.add("is-in");
        revealObserver?.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  els.forEach((el) => revealObserver!.observe(el));
}

/** Thanh tiến độ đọc ở đầu trang. */
function startProgress() {
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  if (!bar) return;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => bar.style.setProperty("--p", self.progress.toFixed(4)),
  });
}

/** Header: ẩn khi cuộn xuống, hiện khi cuộn lên; đổi nền khi rời cover. */
function startHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  ScrollTrigger.create({
    start: 80,
    end: "max",
    onUpdate: (self) => {
      header.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 400);
    },
    onToggle: (self) => header.classList.toggle("is-scrolled", self.isActive),
  });
}

document.addEventListener("astro:page-load", () => {
  document.documentElement.classList.add("js");
  startLenis();
  startReveal();
  startProgress();
  startHeader();
  // Đồ họa trên trang có thể đăng ký thêm ScrollTrigger; tính lại vị trí khi ảnh/font tải xong
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
});

document.addEventListener("astro:before-swap", () => {
  revealObserver?.disconnect();
  revealObserver = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.globalTimeline.clear();
  stopLenis();
});

export { gsap, ScrollTrigger };
