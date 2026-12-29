"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Elements that get a scroll-reveal automatically (AOS-style), staggered by position among siblings. */
const AUTO = [
  ".rf-head", ".rf-ribbon-in span", ".rf-card", ".rf-step", ".rf-quote", ".rf-feat-phone", ".rf-feat-cards .platform-feature-card",
  ".calc-minimal-card", ".modern-calc-showcase-card", ".svc-simple-card", ".svc-key-facts-card", ".sec-card", ".blog-card",
  ".rf-cta-in > *", ".page-hero .wrap > *", ".tool-modern-card", ".landing-news-section .sec-head",
  ".contact-info-card", ".form", ".quiz", ".mvv-card", ".p-card", ".table-wrap",
].join(",");

const ANIMS = ["fade-up", "fade-up", "zoom-in", "fade-up"];

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("aos-ready");

    let pending: HTMLElement[] = [];
    let timer = 0;

    const reveal = (el: HTMLElement) => {
      el.classList.add("aos-in");
      const delay = parseInt(el.style.getPropertyValue("--aos-delay") || "0", 10);
      // once settled, drop the attribute so the element's own hover transitions work again
      window.setTimeout(() => {
        el.removeAttribute("data-aos");
        el.classList.remove("aos-in");
        el.style.removeProperty("--aos-delay");
      }, 900 + delay);
    };

    const check = () => {
      timer = 0;
      const vh = window.innerHeight;
      pending = pending.filter((el) => {
        if (!el.isConnected) return false;
        const r = el.getBoundingClientRect();
        if (r.top < vh - 40 && r.bottom > 0) {
          reveal(el);
          return false;
        }
        return true;
      });
    };
    const schedule = () => {
      if (!timer) timer = window.setTimeout(check, 50);
    };

    let initialDone = false;
    const skipped = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>(AUTO).forEach((el) => {
        if (el.dataset.aosDone || el.hasAttribute("data-aos")) return;
        // anything already on screen stays untouched (no flash, no hydration edits)
        if (skipped.has(el)) return;
        if (!initialDone && el.getBoundingClientRect().top < window.innerHeight) {
          skipped.add(el);
          return;
        }
        el.dataset.aosDone = "1";
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
        const idx = Math.max(0, sibs.indexOf(el)) % 6;
        el.setAttribute("data-aos", el.matches(".calc-minimal-card, .p-card") ? "zoom-in" : ANIMS[idx % ANIMS.length]);
        el.style.setProperty("--aos-delay", `${idx * 80}ms`);
        pending.push(el);
      });
      schedule();
    };

    // wait until React has finished hydrating so we never edit server HTML mid-hydration
    let scanTimer = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(scanTimer);
      scanTimer = window.setTimeout(scan, 300);
    });
    const boot = window.setTimeout(() => {
      scan();
      initialDone = true;
      mo.observe(document.body, { childList: true, subtree: true });
    }, 1500);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // safety net: never leave content hidden if scroll events are throttled
    const safety = window.setInterval(schedule, 600);

    return () => {
      mo.disconnect();
      window.clearTimeout(scanTimer);
      window.clearInterval(safety);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (timer) window.clearTimeout(timer);
      window.clearTimeout(boot);
    };
  }, [pathname]);

  return null;
}
