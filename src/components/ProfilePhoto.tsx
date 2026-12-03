"use client";

import type { PhotoFrame } from "@/lib/cv-types";

type Props = {
  url: string;
  frame: PhotoFrame;
  /** Approximate width in CSS pixels */
  sizePt?: number;
  className?: string;
  accent?: string;
};

function frameRadius(frame: PhotoFrame): string {
  switch (frame) {
    case "circle":
      return "9999px";
    case "oval":
      return "50%";
    case "rounded":
      return "12px";
    case "square":
      return "2px";
    case "rectangle":
    default:
      return "4px";
  }
}

export function ProfilePhoto({
  url,
  frame,
  sizePt = 72,
  className = "",
  accent = "#94a3b8",
}: Props) {
  if (!url) return null;

  // Use explicit pixel sizes — aspect-ratio + height:100% often collapses to 0 in preview.
  const width = Math.round(sizePt * (96 / 72)); // pt → px at 96dpi
  const tall = frame === "rectangle" || frame === "oval";
  const height = tall ? Math.round(width * (4 / 3)) : width;

  return (
    <div
      className={`shrink-0 overflow-hidden ${className}`}
      style={{
        width,
        height,
        borderRadius: frameRadius(frame),
        boxShadow: `inset 0 0 0 1px ${accent}55`,
        backgroundColor: "#e2e8f0",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt="Profile"
        width={width}
        height={height}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
        draggable={false}
      />
    </div>
  );
}
