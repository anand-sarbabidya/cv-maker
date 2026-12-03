"use client";

import type { ReactNode } from "react";

/** Keeps the CV sheet at true A4 width (210mm) with scroll if the viewport is smaller. */
export function A4Stage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-auto bg-[#dfe6ef] ${className}`}
      style={{ maxHeight: "calc(100vh - 11rem)" }}
    >
      <div className="flex justify-center p-4 sm:p-5">
        <div
          className="a4-frame shrink-0 overflow-hidden rounded-sm shadow-[0_12px_40px_rgba(15,40,70,0.16)]"
          style={{ width: "210mm", minHeight: "297mm" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
