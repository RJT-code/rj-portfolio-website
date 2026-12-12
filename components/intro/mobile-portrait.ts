import { measurePortraitCrop } from "./hero-portrait-target";
import { drawPortrait, portraitTiming, samplePortrait, sizeStage, type Portrait, type Stage } from "./portrait-particles";
import styles from "./dot-portrait.module.css";

const revealDuration = 1350;
const visibilityThreshold = 0.15;
const pointer = { x: 0, y: 0 };

function isPortraitVisible(aperture: HTMLElement) {
  const rect = aperture.getBoundingClientRect();
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  const right = left + (viewport?.width ?? document.documentElement.clientWidth);
  const bottom = top + (viewport?.height ?? window.innerHeight);
  const width = Math.min(right, rect.right) - Math.max(left, rect.left);
  const height = Math.min(bottom, rect.bottom) - Math.max(top, rect.top);

  return width > 0 && height > 0 && height >= rect.height * visibilityThreshold;
}

export function startMobilePortrait(frame: HTMLDivElement, photo: HTMLImageElement, aperture: HTMLElement) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const passive = { signal, passive: true };
  const canvas = document.createElement("canvas");
  canvas.className = styles.portraitCanvas;
  canvas.setAttribute("aria-hidden", "true");
  let intersection: IntersectionObserver | undefined;
  let resize: ResizeObserver | undefined;
  let context: CanvasRenderingContext2D | undefined;
  let stage: Stage | undefined;
  let portrait: Portrait | undefined;
  let animationFrame = 0;
  let started: number | undefined;
  let geometryChanged = true;

  frame.dataset.phase = "mobile-opening";
  const openingTimer = window.setTimeout(finishOpening, 700);

  function finishOpening() {
    window.clearTimeout(openingTimer);
    if (frame.dataset.phase === "mobile-opening") delete frame.dataset.phase;
  }

  function stop() {
    finishOpening();
    listeners.abort();
    intersection?.disconnect();
    resize?.disconnect();
    cancelAnimationFrame(animationFrame);
    canvas.remove();
    canvas.width = 0;
    canvas.height = 0;
  }

  function schedule() {
    if (!signal.aborted && !animationFrame) animationFrame = requestAnimationFrame(render);
  }

  function refreshGeometry() {
    geometryChanged = true;
    schedule();
  }

  function render(now: number) {
    animationFrame = 0;
    if (document.hidden || !aperture.isConnected) {
      stop();
      return;
    }

    try {
      if (!context) {
        if (!photo.complete || !photo.naturalWidth || !isPortraitVisible(aperture)) return;
        const drawing = canvas.getContext("2d");
        if (!drawing) {
          stop();
          return;
        }

        // Both layers share the same scroll position, clipping and entrance transform.
        canvas.style.opacity = "0";
        aperture.append(canvas);
        context = drawing;
        intersection?.disconnect();
      }

      if (geometryChanged) {
        geometryChanged = false;
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
          stop();
          return;
        }

        const crop = photo.complete && measurePortraitCrop(photo, rect);
        if (crop) {
          try {
            portrait = samplePortrait(photo, canvas.clientWidth, true, crop);
          } catch (error) {
            if (!portrait && photo.complete) throw error;
            // A responsive source can change during sampling. Retry on the next load.
          }
        }
        if (stage?.width !== canvas.clientWidth || stage.height !== canvas.clientHeight) {
          stage = sizeStage(canvas, context, true);
        }
      }

      if (!portrait || !stage) return;
      started ??= now;
      const elapsed = now - started;
      if (elapsed >= revealDuration) {
        stop();
        return;
      }

      context.clearRect(0, 0, stage.width, stage.height);
      const time = elapsed / revealDuration * portraitTiming.end;
      const bounds = { left: 0, top: 0, width: stage.width, height: stage.height, radius: 0 };
      const opacity = drawPortrait(context, stage, portrait, time, pointer, bounds);
      canvas.style.opacity = String(Math.min(1, elapsed / 160) * opacity);
      schedule();
    } catch {
      stop();
    }
  }

  try {
    frame.addEventListener("animationend", (event) => {
      if (event.target === frame) finishOpening();
    }, { signal });
    canvas.addEventListener("contextlost", stop, { signal });
    photo.addEventListener("load", refreshGeometry, { signal });
    photo.addEventListener("error", stop, { signal });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    }, { signal });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" || event.key === "Tab") finishOpening();
    }, { signal });
    document.addEventListener("focusin", finishOpening, { signal });
    document.addEventListener("pointerdown", finishOpening, passive);
    window.addEventListener("pagehide", stop, { signal });
    window.addEventListener("scroll", () => {
      finishOpening();
      schedule();
    }, passive);
    window.addEventListener("wheel", finishOpening, passive);
    window.addEventListener("resize", refreshGeometry, passive);
    window.visualViewport?.addEventListener("resize", schedule, passive);
    window.visualViewport?.addEventListener("scroll", schedule, passive);

    if (typeof IntersectionObserver === "function") {
      intersection = new IntersectionObserver(schedule, { threshold: visibilityThreshold });
      intersection.observe(aperture);
    }
    if (typeof ResizeObserver === "function") {
      resize = new ResizeObserver(refreshGeometry);
      resize.observe(aperture);
    }
    if (photo.complete && !photo.naturalWidth) stop();
    else schedule();
  } catch {
    stop();
  }

  return stop;
}
