export interface CompressedImageResult {
  dataUrl: string;
  width: number;
  height: number;
  sizeKB: number;
  format: 'webp' | 'jpeg';
}

const MAX_LONG_EDGE = 800;
const FALLBACK_LONG_EDGE = 640;
const TARGET_DATA_URL_LENGTH = 140_000; // ~102 KB binary payload
const QUALITY_STEPS = [0.74, 0.62, 0.5, 0.4];

function renderScaled(
  img: HTMLImageElement,
  maxLongEdge: number
): { canvas: HTMLCanvasElement; width: number; height: number } {
  const longest = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const scale = longest > maxLongEdge ? maxLongEdge / longest : 1;
  const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
  const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);
  }
  return { canvas, width, height };
}

function estimateBytesFromDataUrl(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  const base64Len = commaIdx >= 0 ? dataUrl.length - commaIdx - 1 : dataUrl.length;
  return Math.round((base64Len * 3) / 4);
}

export function compressVillagePhoto(file: File): Promise<CompressedImageResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { canvas, width, height } = renderScaled(img, MAX_LONG_EDGE);

        // Detect browser WebP encoding support
        const webpProbe = canvas.toDataURL('image/webp', 0.74);
        const supportsWebp = webpProbe.startsWith('data:image/webp');
        const mime = supportsWebp ? 'image/webp' : 'image/jpeg';
        const format: 'webp' | 'jpeg' = supportsWebp ? 'webp' : 'jpeg';

        let bestDataUrl = supportsWebp ? webpProbe : canvas.toDataURL('image/jpeg', 0.74);

        for (let i = 1; i < QUALITY_STEPS.length; i++) {
          if (bestDataUrl.length <= TARGET_DATA_URL_LENGTH) break;
          bestDataUrl = canvas.toDataURL(mime, QUALITY_STEPS[i]);
        }

        // Extra safety pass for ultra-detailed textures so D1 stays compact
        if (bestDataUrl.length > TARGET_DATA_URL_LENGTH) {
          const smaller = renderScaled(img, FALLBACK_LONG_EDGE);
          canvas = smaller.canvas;
          width = smaller.width;
          height = smaller.height;
          bestDataUrl = canvas.toDataURL(mime, 0.56);
          if (bestDataUrl.length > TARGET_DATA_URL_LENGTH) {
            bestDataUrl = canvas.toDataURL(mime, 0.44);
          }
        }

        const sizeKB = Math.max(1, Math.round(estimateBytesFromDataUrl(bestDataUrl) / 1024));
        resolve({
          dataUrl: bestDataUrl,
          width,
          height,
          sizeKB,
          format,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
