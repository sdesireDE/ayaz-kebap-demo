import type { ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import { getImagePath } from "@/data/images";

/** Shared aspect ratio and crop for all food photography on the site. */
export const FOOD_IMAGE_CLASS =
  "object-cover object-center";

export const FOOD_IMAGE_ASPECT = "aspect-square";

type FoodImageProps = {
  filename: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
} & Pick<ImageProps, "fill">;

export function FoodImageFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative ${FOOD_IMAGE_ASPECT} overflow-hidden rounded-[var(--radius-image)] ${className}`}
    >
      {children}
    </div>
  );
}

export function FoodImage({
  filename,
  alt,
  priority = false,
  sizes = "(max-width: 640px) 50vw, 25vw",
  className = "",
}: FoodImageProps) {
  return (
    <FoodImageFrame className={className}>
      <Image
        src={getImagePath(filename)}
        alt={alt}
        fill
        priority={priority}
        className={FOOD_IMAGE_CLASS}
        sizes={sizes}
      />
    </FoodImageFrame>
  );
}
