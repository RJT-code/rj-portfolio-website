const palette = [
  "#354139", "#4d5a50", "#657267", "#7e8d7e", "#96a594",
  "#aebda8", "#c3cdb7", "#d9ddc7", "#edebd8", "#fbf4e6",
];

const fullTurn = Math.PI * 2;
const aspectRatio = 360 / 385;

export const portraitTiming = { reveal: 2300, dissolve: 3040, end: 3710 };

type Particle = {
  x: number;
  y: number;
  radius: number;
  angle: number;
  strand: number;
  delay: number;
  depth: number;
  shade: number;
};

export type Portrait = { groups: Particle[][]; columns: number };
export type PortraitRect = { left: number; top: number; width: number; height: number };
export type PortraitBounds = PortraitRect & { radius: number };
export type Stage = {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  ring: number;
  portraitWidth: number;
};

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function ease(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

export function sizeStage(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, compact: boolean): Stage {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.6);

  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  return {
    width, height,
    centerX: width * 0.5,
    centerY: height * 0.48,
    ring: Math.min(width * 0.16, height * 0.125, 100),
    portraitWidth: Math.min(width * 0.86, height * 0.74 * aspectRatio, 520),
  };
}

export function samplePortrait(image: HTMLImageElement, displayWidth: number, compact: boolean, crop?: PortraitRect): Portrait {
  const columns = Math.min(compact ? 76 : 112, Math.max(48, Math.round(displayWidth / (compact ? 3.85 : 4.65))));
  const source = crop ?? { left: 0, top: 0, width: image.naturalWidth, height: image.naturalHeight };
  const rows = Math.max(1, Math.round(columns * source.height / source.width));
  const sampler = document.createElement("canvas");
  sampler.width = columns;
  sampler.height = rows;
  const context = sampler.getContext("2d");
  if (!context) throw new Error("Portrait sampling is unavailable");

  // Draw the full bitmap into the crop. A responsive image's natural dimensions can be
  // density-corrected CSS pixels, while Canvas source coordinates address the bitmap.
  const scaleX = columns / source.width;
  const scaleY = rows / source.height;
  context.drawImage(image, -source.left * scaleX, -source.top * scaleY, image.naturalWidth * scaleX, image.naturalHeight * scaleY);
  const { data } = context.getImageData(0, 0, columns, rows);
  sampler.width = 0;
  sampler.height = 0;

  const particles: Particle[] = [];
  const luminance = new Float32Array(columns * rows);
  for (let index = 0; index < luminance.length; index++) {
    const channel = index * 4;
    luminance[index] = data[channel] * 0.2126 + data[channel + 1] * 0.7152 + data[channel + 2] * 0.0722;
  }
  let seed = 217;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const pixel = row * columns + column;
      const gray = luminance[pixel];
      if (gray < 16) continue;

      const neighbors = (
        luminance[pixel - (column > 0 ? 1 : 0)] +
        luminance[pixel + (column < columns - 1 ? 1 : 0)] +
        luminance[pixel - (row > 0 ? columns : 0)] +
        luminance[pixel + (row < rows - 1 ? columns : 0)]
      ) / 4;
      const tone = clamp(((gray - 16 + (gray - neighbors) * 0.82) / 239 - 0.5) * 1.13 + 0.5);
      const x = (column + 0.5 + (random() - 0.5) * 0.18) / columns - 0.5;
      const y = (row + 0.5 + (random() - 0.5) * 0.18) / rows - 0.5;
      const lowerEdge = crop ? 1 : 1 - ease((y - 0.29) / 0.21) * 0.86;
      particles.push({
        x, y,
        angle: Math.atan2(y, x),
        radius: (0.19 + Math.sqrt(tone) * 0.245) * lowerEdge,
        strand: 0.94 + random() * 0.12,
        delay: row / rows * 0.18 + random() * 0.15,
        depth: 0.25 + tone * 0.75,
        shade: Math.min(palette.length - 1, Math.floor(Math.pow(tone, 0.78) * palette.length)),
      });
    }
  }

  if (!particles.length) throw new Error("Portrait has no visible samples");
  particles.sort((a, b) => a.angle - b.angle);

  const groups = palette.map((): Particle[] => []);
  particles.forEach((particle, index) => {
    particle.angle = index / particles.length * fullTurn;
    groups[particle.shade].push(particle);
  });
  return { groups, columns };
}

export const ringDotCount = 64;

export function ringDot(index: number, rotation = 0) {
  const angle = index / ringDotCount * fullTurn;
  const pulse = Math.pow((Math.cos(angle - rotation * 2) + 1) * 0.5, 4);
  return {
    x: Math.cos(angle + rotation),
    y: Math.sin(angle + rotation),
    radius: 1.2 + 0.9 * pulse,
    opacity: 0.27 + 0.66 * pulse,
  };
}

export function drawRing(context: CanvasRenderingContext2D, stage: Stage, time: number, opacity = 1) {
  const { centerX, centerY, ring } = stage;
  const rotation = time * 0.00065;

  context.save();
  context.fillStyle = "#c4d0ba";
  context.shadowColor = "#becdb8a6";
  context.shadowBlur = 7;
  for (let index = 0; index < ringDotCount; index++) {
    const dot = ringDot(index, rotation);
    context.globalAlpha = opacity * dot.opacity;
    context.beginPath();
    context.arc(centerX + dot.x * ring, centerY + dot.y * ring, dot.radius, 0, fullTurn);
    context.fill();
  }
  context.restore();
}

export function drawPortrait(
  context: CanvasRenderingContext2D,
  stage: Stage,
  portrait: Portrait,
  time: number,
  pointer: { x: number; y: number },
  bounds?: PortraitBounds,
  dissolveInPlace = false,
) {
  const dissolve = ease((time - portraitTiming.dissolve) / (portraitTiming.end - portraitTiming.dissolve));
  const assembly = clamp((time - 80) / (portraitTiming.reveal - 80));
  const revealTime = time - portraitTiming.reveal;
  const revealDuration = portraitTiming.dissolve - portraitTiming.reveal;
  const glow = ease((revealTime + 90) / 170) * (1 - ease((revealTime - revealDuration + 110) / 140));
  const sweep = -0.88 + clamp((revealTime + 80) / (revealDuration + 80)) * 1.76 + pointer.x * 0.095;
  const rotation = assembly * 0.85;
  const width = bounds?.width ?? stage.portraitWidth;
  const height = bounds?.height ?? stage.portraitWidth / aspectRatio;
  const offsetX = bounds ? bounds.left + width / 2 - stage.centerX : 0;
  const offsetY = bounds ? bounds.top + height / 2 - stage.centerY : 0;
  const spacing = width / portrait.columns;
  const emphasis = glow > 0 ? new Path2D() : undefined;

  if (time < 500) drawRing(context, stage, time, 1 - ease((time - 70) / 430));

  const clip = bounds && time >= portraitTiming.reveal ? bounds : undefined;
  if (clip) {
    context.save();
    context.beginPath();
    if (typeof context.roundRect === "function") context.roundRect(clip.left, clip.top, clip.width, clip.height, clip.radius);
    else context.rect(clip.left, clip.top, clip.width, clip.height);
    context.clip();
  }

  context.globalAlpha = ease((time - 95) / 490) * (1 - dissolve * 0.72);
  portrait.groups.forEach((group, index) => {
    context.fillStyle = palette[index];
    context.beginPath();

    for (const particle of group) {
      const progress = ease((assembly - particle.delay) / (1 - particle.delay));
      const light = glow * ease(1 - Math.abs(particle.x + particle.y * 0.45 - sweep) * 5.5);
      // Aligned dots register with the photo; centered mobile dots fade where they formed.
      const drift = bounds || dissolveInPlace ? 0 : dissolve * (11 + particle.depth * 11);
      const depth = bounds ? 0 : particle.depth * glow;
      const targetX = offsetX + particle.x * (width + drift) + pointer.x * depth * 7;
      const targetY = offsetY + particle.y * (height + drift) + pointer.y * depth * 5;
      let x = stage.centerX + targetX * progress;
      let y = stage.centerY + targetY * progress;

      if (progress < 1) {
        const angle = particle.angle + rotation * (1 - progress);
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        const arc = Math.sin(progress * Math.PI) * 21;
        const origin = stage.ring * particle.strand * (1 - progress);
        x += cosine * origin - sine * arc;
        y += sine * origin + cosine * arc;
      }

      const radius = spacing * particle.radius * (0.42 + 0.58 * progress) * (1 + light * 0.24) * (1 - dissolve * 0.38);

      context.moveTo(x + radius, y);
      context.arc(x, y, radius, 0, fullTurn);
      if (emphasis && light > 0.32 && index > 1) {
        const litRadius = radius * light;
        emphasis.moveTo(x + litRadius, y);
        emphasis.arc(x, y, litRadius, 0, fullTurn);
      }
    }
    context.fill();
  });

  if (emphasis) {
    context.globalAlpha = glow * 0.42;
    context.fillStyle = "#fff6df";
    context.fill(emphasis);
  }
  context.globalAlpha = 1;
  if (clip) context.restore();
  return 1 - dissolve;
}
