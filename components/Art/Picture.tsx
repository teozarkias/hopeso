import Image from "next/image";
import type { ReactNode } from "react";

type Props = { src: string | null; fallback: ReactNode; sizes: string; priority?: boolean };

/** A photo if one is configured, otherwise the illustration. The parent must be positioned and sized. */
export function Picture({ src, fallback, sizes, priority }: Props) {
  if (!src) return <>{fallback}</>;
  return <Image src={src} alt="" fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />;
}
