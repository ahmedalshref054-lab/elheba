// Uploads an image file to Cloudinary using an unsigned upload preset
// and returns the resulting hosted image URL. Cloudinary handles
// compression/optimization automatically, so no client-side resizing
// is needed.
//
// Required env vars (see .env.example):
//   VITE_CLOUDINARY_CLOUD_NAME
//   VITE_CLOUDINARY_UPLOAD_PRESET

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export async function uploadToCloudinary(file) {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error(
      'Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in .env'
    );
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  // No folder override here — the upload preset's own "Asset folder"
  // setting (configured in the Cloudinary dashboard) already controls
  // where uploads land.

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Cloudinary upload failed');
  }

  const data = await res.json();
  return data.secure_url;
}

/**
 * Inserts a Cloudinary delivery transformation into an existing Cloudinary
 * URL (no-op for non-Cloudinary URLs, e.g. a manually pasted image link).
 * Used to request an appropriately-sized, auto-optimized version of an
 * image instead of serving/stretching the raw upload — this reduces
 * pixelation when a photo is displayed larger than its natural size and
 * keeps file sizes small via automatic format (WebP/AVIF) + quality.
 *
 * Note: this optimizes encoding at the requested size, it cannot invent
 * detail that isn't in the original — for the sharpest banners, upload
 * source photos that are at least as large as they'll be displayed.
 */
export function cldTransform(url, transformation) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  return url.replace('/upload/', `/upload/${transformation}/`);
}

// Common presets used across the site.
export const cldBanner = (url) =>
  cldTransform(url, 'f_auto,q_auto:good,c_fill,g_auto,w_1400,e_sharpen:40');
export const cldThumb = (url) =>
  cldTransform(url, 'f_auto,q_auto:good,c_fill,g_auto,w_500,h_500,e_sharpen:40');
export const cldCard = (url) =>
  cldTransform(url, 'f_auto,q_auto:good,c_fill,g_auto,w_700,h_600,e_sharpen:30');
