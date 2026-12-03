"use client";

import type { CSSProperties } from "react";
import type { PhotoFrame } from "@/lib/cv-types";

const FRAME_STYLE: Record<
  PhotoFrame,
  Pick<CSSProperties, "borderRadius" | "aspectRatio">
> = {
  circle: { borderRadius: "9999px", aspectRatio: "1 / 1" },
  square: { borderRadius: "2px", aspectRatio: "1 / 1" },
  rounded: { borderRadius: "12px", aspectRatio: "1 / 1" },
  rectangle: { borderRadius: "4px", aspectRatio: "3 / 4" },
  oval: { borderRadius: "50%", aspectRatio: "3 / 4" },
};

type Props = {
  url: string;
  frame: PhotoFrame;
  /** CSS size for the photo box (width). Height follows frame aspect. */
  sizePt?: number;
  className?: string;
  accent?: string;
};

export function ProfilePhoto({
  url,
  frame,
  sizePt = 72,
  className = "",
  accent = "#94a3b8",
}: Props) {
  if (!url) return null;
  const shape = FRAME_STYLE[frame] ?? FRAME_STYLE.circle;

  return (
    <div
      className={`shrink-0 overflow-hidden bg-[var(--panel)] ${className}`}
      style={{
        width: `${sizePt}pt`,
        ...shape,
        boxShadow: `inset 0 0 0 1px ${accent}33`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt="Profile"
        className="h-full w-full object-cover"
        draggable={false}
      />
    </div>
  );
}
