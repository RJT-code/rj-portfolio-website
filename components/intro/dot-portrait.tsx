"use client";

import { useEffect, useRef } from "react";
import {
  drawPortrait, drawRing, portraitTiming, ringDot, ringDotCount, samplePortrait, sizeStage,
  type Portrait, type PortraitBounds,
} from "./portrait-particles";
import { measureHeroPortrait } from "./hero-portrait-target";
import { introPendingAttribute, releaseIntroEvent } from "./intro-bootstrap";
import styles from "./dot-portrait.module.css";

const source = "/images/profile/profile-dots.webp";
const initializationLimit = 900;
const playbackGrace = 175;
const initialRing = Array.from({ length: ringDotCount }, (_, index) => ringDot(index));

function releasePendingIntro() {
  document.dispatchEvent(new Event(releaseIntroEvent));
}

export function DotPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute(introPendingAttribute)) return;

    const overlay = frameRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !canvas || typeof requestAnimationFrame !== "function" || typeof Path2D !== "function" || typeof AbortController !== "function") {
      releasePendingIntro();
      return;
    }

    const frame = overlay;
    const surface = canvas;
    const listeners = new AbortController();
    const { signal } = listeners;
    let animationFrame = 0;
    let initializationTimer = 0;
    let safetyTimer = 0;
    let image: HTMLImageElement | undefined;
    let portraitFrame: HTMLElement | undefined;
    let layoutObserver: ResizeObserver | undefined;
    let hasStarted = false;
    let stopped = false;

    function stop() {
      if (stopped) return;
      stopped = true;
      releasePendingIntro();
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(initializationTimer);
      window.clearTimeout(safetyTimer);
      listeners.abort();
      layoutObserver?.disconnect();
      layoutObserver = undefined;
      if (portraitFrame) delete portraitFrame.dataset.portraitHandoff;
      portraitFrame = undefined;
      if (image) {
        image.onload = null;
        image.onerror = null;
        if (!image.complete) image.removeAttribute("src");
        image = undefined;
      }
      delete frame.dataset.phase;
      delete frame.dataset.portraitTarget;
      frame.style.removeProperty("opacity");
      surface.width = 0;
      surface.height = 0;
    }

    function start() {
      const focused = document.activeElement;
      const startedInteracting = focused !== null && focused !== document.body && focused !== document.documentElement;
      if (!root.hasAttribute(introPendingAttribute) || window.scrollY > 0 || startedInteracting) {
        stop();
        return;
      }
      hasStarted = true;

      const drawing = surface.getContext("2d");
      if (!drawing) {
        stop();
        return;
      }
      const context = drawing;

      frame.dataset.phase = "loading";

      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const mobile = window.matchMedia("(width < 48rem), (pointer: coarse) and (width < 64rem)").matches;
      const mobileContext = mobile ? context : undefined;
      const compact = coarse || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
      let stage = sizeStage(surface, context, compact);
      drawRing(context, stage, 0);
      releasePendingIntro();
      let portrait: Portrait | undefined;
      let readyAt = 0;
      const started = performance.now();
      const entryPath = window.location.pathname;
      const pointer = { x: 0, y: 0 };
      const target = { x: 0, y: 0 };
      let layoutChanged = false;

      const heroImage = document.querySelector<HTMLImageElement>("[data-intro-portrait]");
      const aperture = heroImage?.parentElement;
      const owner = heroImage?.closest<HTMLElement>(".portrait");
      let aligned = heroImage && aperture && owner ? { image: heroImage, aperture } : undefined;
      let mapping: ReturnType<typeof measureHeroPortrait>;
      let destination: PortraitBounds | undefined;

      if (aligned && owner) {
        portraitFrame = owner;
        portraitFrame.dataset.portraitHandoff = "particles";
        if (!measureTarget()) clearHandoff();
      }
      frame.dataset.portraitTarget = aligned ? "hero" : "center";

      function clearHandoff() {
        if (portraitFrame) delete portraitFrame.dataset.portraitHandoff;
        portraitFrame = undefined;
        aligned = undefined;
      }

      function measureTarget() {
        if (aligned) return measureHeroPortrait(aligned.image, aligned.aperture, stage, mobileContext);
      }

      function centerDestination(bounds: PortraitBounds): PortraitBounds {
        const scale = Math.min(1, stage.portraitWidth / Math.max(bounds.width, bounds.height));
        const width = bounds.width * scale;
        const height = bounds.height * scale;
        return { left: stage.centerX - width / 2, top: stage.centerY - height / 2, width, height, radius: bounds.radius * scale };
      }

      function alignPortrait() {
        if (!aligned) return;
        const next = measureTarget();
        if (mobileContext && !next?.crop) {
          if (mapping) {
            // A resize can clip the target or replace the responsive bitmap mid-sequence.
            destination = next?.bounds ?? centerDestination(mapping.bounds);
            frame.dataset.portraitTarget = next ? "hero" : "center";
          } else if (!next) {
            clearHandoff();
            loadCenteredPortrait();
          }
          return;
        }
        if (!next?.crop) throw new Error("Hero portrait is unavailable");

        destination = next.bounds;
        if (mobileContext) frame.dataset.portraitTarget = "hero";
        const previous = mapping?.crop;
        const { crop } = next;
        if (
          !portrait || !previous || previous.left !== crop.left || previous.top !== crop.top
          || previous.width !== crop.width || previous.height !== crop.height
        ) {
          try {
            portrait = samplePortrait(aligned.image, next.sampleWidth, compact, crop);
          } catch (error) {
            if (!mobileContext || !portrait) throw error;
            // Continue drawing the existing sample until the replacement image loads.
            return;
          }
        }
        mapping = next;
      }

      function refreshLayout() {
        layoutChanged = true;
      }

      function render(now: number) {
        if (document.hidden || window.location.pathname !== entryPath) {
          stop();
          return;
        }

        try {
          if (layoutChanged) {
            layoutChanged = false;
            if (stage.width !== surface.clientWidth || stage.height !== surface.clientHeight) {
              stage = sizeStage(surface, context, compact);
            }
            if (portrait) alignPortrait();
          }
          context.clearRect(0, 0, stage.width, stage.height);

          if (!portrait) {
            drawRing(context, stage, now - started);
          } else {
            const time = Math.max(0, now - readyAt);
            if (time >= portraitTiming.end) {
              stop();
              return;
            }

            const phase = time < portraitTiming.reveal
              ? "assembling"
              : time < portraitTiming.dissolve ? "reveal" : "exiting";
            if (frame.dataset.phase !== phase) {
              if (phase !== "assembling") alignPortrait();
              // Expose the photo under the fully covered frame before fading both layers.
              if (phase === "exiting" && portraitFrame) portraitFrame.dataset.portraitHandoff = "photo";
              frame.dataset.phase = phase;
            }

            pointer.x += (target.x - pointer.x) * 0.095;
            pointer.y += (target.y - pointer.y) * 0.095;
            const opacity = drawPortrait(context, stage, portrait, time, pointer, destination, mobile && !destination);
            if (opacity < 1) frame.style.opacity = String(opacity);
          }
          animationFrame = requestAnimationFrame(render);
        } catch {
          stop();
        }
      }

      function initializePortrait(sourceImage: HTMLImageElement) {
        try {
          if (aligned) alignPortrait();
          else portrait = samplePortrait(sourceImage, stage.portraitWidth, compact);
          if (!portrait) return;
          readyAt = performance.now();
          window.clearTimeout(initializationTimer);
          safetyTimer = window.setTimeout(stop, portraitTiming.end + playbackGrace);
        } catch {
          stop();
        }
      }

      function loadCenteredPortrait() {
        frame.dataset.portraitTarget = "center";
        const nextImage = new Image();
        image = nextImage;
        nextImage.decoding = "async";
        nextImage.onload = () => initializePortrait(nextImage);
        nextImage.onerror = stop;
        nextImage.src = source;
      }

      surface.addEventListener("contextlost", stop, { signal });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" || event.key === "Tab") stop();
      }, { signal });
      document.addEventListener("focusin", (event) => {
        if (event.target instanceof Node && !frame.contains(event.target)) stop();
      }, { signal });
      document.addEventListener("pointerdown", (event) => {
        if (event.target instanceof Node && !frame.contains(event.target)) stop();
      }, { signal, passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop();
      }, { signal });
      window.addEventListener("scroll", () => {
        if (window.scrollY !== 0 || window.scrollX !== 0) stop();
      }, { signal, passive: true });
      window.addEventListener("wheel", stop, { signal, passive: true });
      window.addEventListener("popstate", stop, { signal });
      window.addEventListener("hashchange", stop, { signal });
      window.addEventListener("resize", refreshLayout, { signal, passive: true });
      window.visualViewport?.addEventListener("resize", refreshLayout, { signal, passive: true });
      if (mobileContext) window.visualViewport?.addEventListener("scroll", refreshLayout, { signal, passive: true });

      if (!coarse) {
        window.addEventListener("pointermove", (event) => {
          if (event.pointerType !== "mouse") return;
          target.x = event.clientX / stage.width * 2 - 1;
          target.y = event.clientY / stage.height * 2 - 1;
        }, { signal, passive: true });
      }

      initializationTimer = window.setTimeout(stop, initializationLimit);
      animationFrame = requestAnimationFrame(render);

      if (aligned) {
        const { image: photo, aperture } = aligned;
        if (typeof ResizeObserver === "function") {
          layoutObserver = new ResizeObserver(refreshLayout);
          layoutObserver.observe(aperture);
          const section = aperture.closest("section");
          if (section) layoutObserver.observe(section);
        }
        photo.addEventListener("load", () => {
          if (!aligned) return;
          if (portrait) refreshLayout();
          else initializePortrait(photo);
        }, { signal });
        photo.addEventListener("error", () => {
          if (aligned) stop();
        }, { signal });
        if (photo.complete) {
          if (photo.naturalWidth) initializePortrait(photo);
          else stop();
        }
      } else {
        loadCenteredPortrait();
      }
    }

    animationFrame = requestAnimationFrame(() => {
      try {
        start();
      } catch {
        stop();
      }
    });

    return () => {
      // Strict Mode may dispose a setup before it takes ownership of the first frame.
      if (hasStarted) stop();
      else {
        cancelAnimationFrame(animationFrame);
        listeners.abort();
      }
    };
  }, []);

  return (
    <div ref={frameRef} className={styles.frame} data-dot-portrait>
      <svg className={styles.initialRing} aria-hidden="true">
        {initialRing.map((dot, index) => (
          <circle key={index} cx={`${(50 + 50 * dot.x).toFixed(3)}%`} cy={`${(50 + 50 * dot.y).toFixed(3)}%`} r={dot.radius.toFixed(3)} opacity={dot.opacity.toFixed(3)} />
        ))}
      </svg>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <p className={styles.loading} role="status">Loading portrait</p>
    </div>
  );
}
