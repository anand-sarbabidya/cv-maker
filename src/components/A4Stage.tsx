"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
/** CSS px per mm at 96dpi */
const MM_TO_PX = 96 / 25.4;

type Props = {
  children: ReactNode;
  className?: string;
  /** Extra vertical room reserved above/below for chrome */
  maxHeight?: string;
};

/** Renders an A4 sheet scaled to fit the container width (never clipped). */
export function A4Stage({
  children,
  className = "",
  maxHeight = "calc(100vh - 11rem)",
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const update = () => {
      const padding = 32; // matches p-4
      const available = Math.max(120, el.clientWidth - padding);
      const natural = A4_WIDTH_MM * MM_TO_PX;
      setScale(Math.min(1, available / natural));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const naturalW = A4_WIDTH_MM * MM_TO_PX;
  const naturalH = A4_HEIGHT_MM * MM_TO_PX;

  return (
    <div
      ref={outerRef}
      className={`overflow-auto bg-[#dfe6ef] ${className}`}
      style={{ maxHeight }}
    >
      <div className="flex justify-center p-4">
        <div
          className="relative"
          style={{
            width: naturalW * scale,
            height: naturalH * scale,
          }}
        >
          <div
            className="a4-frame absolute left-0 top-0 overflow-hidden rounded-sm bg-white shadow-[0_12px_40px_rgba(15,40,70,0.16)]"
            style={{
              width: naturalW,
              height: naturalH,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <div className="h-full w-full overflow-hidden [&>#cv-preview]:max-w-none [&>#cv-preview]:w-full">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
