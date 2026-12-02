const maskCache = new Map<string, string>();
const transparentLogoCache = new Map<string, string>();

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function getCroppedBounds(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 10
) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a > alphaThreshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { x: 0, y: 0, w: width, h: height };
  }

  const pad = 2;
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const w = Math.min(width - x, maxX - minX + 1 + pad * 2);
  const h = Math.min(height - y, maxY - minY + 1 + pad * 2);
  return { x, y, w, h };
}

function sampleCorners(data: Uint8ClampedArray, width: number, height: number) {
  const coords = [
    [1, 1],
    [Math.max(0, width - 2), 1],
    [1, Math.max(0, height - 2)],
    [Math.max(0, width - 2), Math.max(0, height - 2)],
    [Math.floor(width / 2), 1],
    [Math.floor(width / 2), Math.max(0, height - 2)],
  ];

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let aSum = 0;
  let lumSum = 0;

  for (const [cx, cy] of coords) {
    const idx = (cy * width + cx) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];
    rSum += r;
    gSum += g;
    bSum += b;
    aSum += a;
    lumSum += 0.299 * r + 0.587 * g + 0.114 * b;
  }

  const n = coords.length;
  return {
    r: rSum / n,
    g: gSum / n,
    b: bSum / n,
    a: aSum / n,
    lum: lumSum / n,
  };
}

function processImagePixels(
  img: HTMLImageElement,
  pureWhiteSilhouette: boolean
): string {
  const maxDim = 512;
  let width = img.naturalWidth || img.width || 256;
  let height = img.naturalHeight || img.height || 256;

  if (width > maxDim || height > maxDim) {
    const scale = maxDim / Math.max(width, height);
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return img.src;

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const corners = sampleCorners(data, width, height);
  const isAlreadyTransparent = corners.a < 40;
  const isDarkBg = !isAlreadyTransparent && corners.lum < 85;
  const isLightBg = !isAlreadyTransparent && corners.lum > 170;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    let outAlpha = a;

    if (isAlreadyTransparent) {
      outAlpha = a;
    } else if (isDarkBg) {
      const diff = lum - corners.lum;
      if (diff <= 22) {
        outAlpha = 0;
      } else if (diff >= 105) {
        outAlpha = 255;
      } else {
        outAlpha = Math.round(((diff - 22) / (105 - 22)) * 255);
      }
      outAlpha = Math.round((outAlpha * a) / 255);
    } else if (isLightBg) {
      const diff = corners.lum - lum;
      if (diff <= 20) {
        outAlpha = 0;
      } else if (diff >= 95) {
        outAlpha = 255;
      } else {
        outAlpha = Math.round(((diff - 20) / (95 - 20)) * 255);
      }
      outAlpha = Math.round((outAlpha * a) / 255);
    } else {
      const colorDist = Math.sqrt(
        (r - corners.r) ** 2 + (g - corners.g) ** 2 + (b - corners.b) ** 2
      );
      if (colorDist <= 28) {
        outAlpha = 0;
      } else if (colorDist >= 90) {
        outAlpha = 255;
      } else {
        outAlpha = Math.round(((colorDist - 28) / (90 - 28)) * 255);
      }
      outAlpha = Math.round((outAlpha * a) / 255);
    }

    if (pureWhiteSilhouette) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    }
    data[i + 3] = outAlpha;
  }

  ctx.putImageData(imageData, 0, 0);

  const bounds = getCroppedBounds(data, width, height, 10);
  const croppedCanvas = document.createElement('canvas');
  croppedCanvas.width = bounds.w;
  croppedCanvas.height = bounds.h;
  const croppedCtx = croppedCanvas.getContext('2d');
  if (!croppedCtx) return canvas.toDataURL('image/png');

  croppedCtx.drawImage(
    canvas,
    bounds.x,
    bounds.y,
    bounds.w,
    bounds.h,
    0,
    0,
    bounds.w,
    bounds.h
  );

  return croppedCanvas.toDataURL('image/png');
}

/**
 * Generates a pure-white transparent silhouette PNG Data URL from any logo image,
 * automatically stripping solid black, white, or colored backgrounds and tightly cropping.
 * Designed for CSS mask-image + backgroundColor: currentColor rendering.
 */
export async function getLogoMaskUrl(src: string): Promise<string> {
  if (!src) return '';
  if (maskCache.has(src)) {
    return maskCache.get(src)!;
  }

  try {
    const img = await loadImageElement(src);
    const result = processImagePixels(img, true);
    maskCache.set(src, result);
    return result;
  } catch (err) {
    console.warn('Logo mask processing fallback for:', src, err);
    return src;
  }
}

/**
 * Strips solid background from an uploaded logo data URL while preserving original colors.
 */
export async function stripLogoBackground(src: string): Promise<string> {
  if (!src) return '';
  if (transparentLogoCache.has(src)) {
    return transparentLogoCache.get(src)!;
  }

  try {
    const img = await loadImageElement(src);
    const result = processImagePixels(img, false);
    transparentLogoCache.set(src, result);
    return result;
  } catch (err) {
    console.warn('Logo background strip fallback:', err);
    return src;
  }
}
