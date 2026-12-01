import { useState } from 'react';

const escapeXml = (s) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);

/**
 * Locally generated placeholder matching the reference fallback
 * (1200×800, stone #EFECE6 background, charcoal #161615 label) — no network needed.
 */
const placeholderFor = (label) => {
  const text = escapeXml(label || 'Shitansh Interiors');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">` +
    `<rect width="1200" height="800" fill="#EFECE6"/>` +
    `<text x="600" y="400" text-anchor="middle" dominant-baseline="middle" fill="#161615" ` +
    `font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="48">${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/** <img> that swaps to a branded placeholder once if the source fails (reference behaviour). */
export default function FallbackImage({ src, fallbackLabel, alt, ...rest }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const useFallback = failedSrc === src;

  return (
    <img
      src={useFallback ? placeholderFor(fallbackLabel) : src}
      alt={alt}
      onError={() => {
        if (!useFallback) setFailedSrc(src);
      }}
      {...rest}
    />
  );
}
