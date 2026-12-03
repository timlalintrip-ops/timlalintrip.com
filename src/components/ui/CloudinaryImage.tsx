"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import { cloudinaryResized } from "@/lib/cloudinary";

function cloudinaryLoader({ src, width }: ImageLoaderProps): string {
  return cloudinaryResized(src, width);
}

/** next/image served straight from Cloudinary's CDN, resized per screen width. */
export function CloudinaryImage({ alt, ...props }: Omit<ImageProps, "loader">) {
  return <Image alt={alt} {...props} loader={cloudinaryLoader} />;
}
