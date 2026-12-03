/** Every Timlalin photo is uploaded to this Cloudinary account ("thygoswu"). */
export const CLOUDINARY_UPLOAD_URL = "https://res.cloudinary.com/thygoswu/image/upload/";

export function isCloudinaryImage(src: string): boolean {
  return src.startsWith(CLOUDINARY_UPLOAD_URL);
}

/**
 * Asks Cloudinary for a copy of the photo at most `width` pixels wide, in the
 * best format the browser accepts (AVIF/WebP) and with automatic compression.
 */
export function cloudinaryResized(src: string, width: number): string {
  return src.replace(CLOUDINARY_UPLOAD_URL, `${CLOUDINARY_UPLOAD_URL}f_auto,q_auto,c_limit,w_${width}/`);
}
