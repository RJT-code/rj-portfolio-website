"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function addPointerDepth(element: HTMLElement) {
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  function update() {
    frame = 0;
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = ((pointerX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((pointerY - bounds.top) / bounds.height) * 2 - 1;
    element.style.setProperty("--pointer-x", String(Math.max(-1, Math.min(1, x))));
    element.style.setProperty("--pointer-y", String(Math.max(-1, Math.min(1, y))));
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;

    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(update);
  }

  function reset() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    element.style.removeProperty("--pointer-x");
    element.style.removeProperty("--pointer-y");
  }

  element.addEventListener("pointermove", move, { passive: true });
  element.addEventListener("pointerleave", reset);
  return () => {
    reset();
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", reset);
  };
}

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const pointer = window.matchMedia("(min-width: 48rem) and (hover: hover) and (pointer: fine)");
    let removeDepth: (() => void)[] = [];

    function syncPointerDepth() {
      removeDepth.forEach((cleanup) => cleanup());
      removeDepth = [];
      if (!pointer.matches || typeof requestAnimationFrame !== "function") return;
      removeDepth = Array.from(document.querySelectorAll<HTMLElement>("[data-pointer-effect]"), addPointerDepth);
    }

    syncPointerDepth();
    pointer.addEventListener("change", syncPointerDepth);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "function") {
      try {
        observer = new IntersectionObserver((entries) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            target.setAttribute("data-entered", "");
            observer?.unobserve(target);
          });
        }, { rootMargin: "0px 0px -10% 0px" });
        document.querySelectorAll("[data-reveal]:not([data-entered])").forEach((element) => observer?.observe(element));
      } catch {
        observer?.disconnect();
      }
    }

    return () => {
      observer?.disconnect();
      pointer.removeEventListener("change", syncPointerDepth);
      removeDepth.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
