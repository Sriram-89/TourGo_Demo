import { useState, useEffect } from "react";

/**
 * useTransparentLogo
 *
 * Loads an image, draws it onto an off-screen canvas, then walks every pixel.
 * Any pixel whose luminance falls below `threshold` (0–255) is made fully
 * transparent. Returns a data-URL of the cleaned image.
 *
 * Perfect for logos that were exported with a solid black background.
 *
 * @param {string}  src        – path / URL of the source image
 * @param {number}  threshold  – luminance cut-off (0-255). Default 40.
 *                               Pixels darker than this become transparent.
 * @returns {string|null}  dataURL of the processed image, or null while loading
 */
export function useTransparentLogo(src, threshold = 40) {
  const [dataUrl, setDataUrl] = useState(null);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      // Off-screen canvas, same size as the source image
      const canvas = document.createElement("canvas");
      canvas.width  = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data; // flat Uint8ClampedArray [R,G,B,A, R,G,B,A …]

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Perceived luminance (BT.601 luma)
        const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

        if (luminance < threshold) {
          // Make pixel fully transparent
          data[i + 3] = 0;
        }
        // Pixels above threshold keep their original colour + alpha
      }

      ctx.putImageData(imageData, 0, 0);
      setDataUrl(canvas.toDataURL("image/png"));
    };

    img.onerror = () => {
      // Fallback: render original src unchanged
      setDataUrl(src);
    };

    img.src = src;
  }, [src, threshold]);

  return dataUrl;
}
