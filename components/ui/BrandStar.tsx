import Image from "next/image";

type BrandStarProps = {
  /** Rendered size in CSS pixels (square). */
  size?: number;
  className?: string;
};

export function BrandStar({ size = 14, className = "" }: BrandStarProps) {
  return (
    <Image
      src="/images/star-mark.png"
      alt=""
      width={size}
      height={size}
      className={`brand-star shrink-0 object-contain ${className}`.trim()}
      aria-hidden
    />
  );
}