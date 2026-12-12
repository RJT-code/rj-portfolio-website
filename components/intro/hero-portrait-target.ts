import type { PortraitBounds, PortraitRect, Stage } from "./portrait-particles";

function pixels(value: string) {
  return Number.parseFloat(value) || 0;
}

function position(value: string, space: number) {
  if (value.endsWith("%")) return space * pixels(value) / 100;
  return value.endsWith("px") ? pixels(value) : space * 0.5;
}

export function measurePortraitCrop(image: HTMLImageElement, bounds: PortraitRect, imageRect = image.getBoundingClientRect()) {
  if (!image.naturalWidth || !image.naturalHeight) return;

  const imageStyle = getComputedStyle(image);
  const [positionX = "50%", positionY = "50%"] = imageStyle.objectPosition.split(" ");
  // The hero uses object-fit: cover. Its rendered box includes the CSS image scale.
  const scale = Math.max(imageRect.width / image.naturalWidth, imageRect.height / image.naturalHeight);
  const bitmapLeft = imageRect.left + position(positionX, imageRect.width - image.naturalWidth * scale);
  const bitmapTop = imageRect.top + position(positionY, imageRect.height - image.naturalHeight * scale);

  return {
    left: (bounds.left - bitmapLeft) / scale,
    top: (bounds.top - bitmapTop) / scale,
    width: bounds.width / scale,
    height: bounds.height / scale,
  };
}

export function measureHeroPortrait(image: HTMLImageElement, aperture: HTMLElement, stage: Stage) {
  const imageRect = image.getBoundingClientRect();
  const windowRect = aperture.getBoundingClientRect();
  const style = getComputedStyle(aperture);
  const left = Math.max(windowRect.left + pixels(style.borderLeftWidth), imageRect.left);
  const top = Math.max(windowRect.top + pixels(style.borderTopWidth), imageRect.top);
  const right = Math.min(windowRect.right - pixels(style.borderRightWidth), imageRect.right);
  const bottom = Math.min(windowRect.bottom - pixels(style.borderBottomWidth), imageRect.bottom);
  const width = right - left;
  const height = bottom - top;
  const visibleWidth = Math.min(stage.width, right) - Math.max(0, left);
  const visibleHeight = Math.min(stage.height, bottom) - Math.max(0, top);

  // A mostly offscreen image cannot show a recognizable portrait at its actual scale.
  if (width <= 0 || height <= 0 || visibleWidth < width * 0.75 || visibleHeight < height * 0.75) return;

  const bounds: PortraitBounds = {
    left, top, width, height,
    radius: Math.max(0, pixels(style.borderTopLeftRadius) - pixels(style.borderTopWidth)),
  };

  return { bounds, crop: measurePortraitCrop(image, bounds, imageRect) };
}
