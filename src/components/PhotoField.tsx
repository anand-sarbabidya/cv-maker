"use client";

import { useRef, useState } from "react";
import {
  PHOTO_ALIGN_OPTIONS,
  PHOTO_FRAME_OPTIONS,
  type PhotoAlign,
  type PhotoFrame,
} from "@/lib/cv-types";
import { ProfilePhoto } from "@/components/ProfilePhoto";

type Props = {
  photoUrl: string;
  photoAlign: PhotoAlign;
  photoFrame: PhotoFrame;
  onChange: (next: {
    photoUrl?: string;
    photoAlign?: PhotoAlign;
    photoFrame?: PhotoFrame;
  }) => void;
};

const MAX_EDGE = 480;
const JPEG_QUALITY = 0.82;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

async function fileToCompressedDataUrl(file: File): Promise<string> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not process image");
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  } catch {
    const raw = await readFileAsDataUrl(file);
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Could not decode image"));
      img.src = raw;
    });
    const scale = Math.min(1, MAX_EDGE / Math.max(image.width, image.height));
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return raw;
    ctx.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  }
}

export function PhotoField({
  photoUrl,
  photoAlign,
  photoFrame,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(() => !photoUrl);

  const onPick = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file (JPG, PNG, or WebP).");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const url = await fileToCompressedDataUrl(file);
      onChange({ photoUrl: url });
    } catch {
      setError("Could not read that image. Try another file.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const alignLabel =
    PHOTO_ALIGN_OPTIONS.find((o) => o.id === photoAlign)?.label ?? "Left";
  const frameLabel =
    PHOTO_FRAME_OPTIONS.find((o) => o.id === photoFrame)?.label ?? "Circular";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--muted)]">
          Optional. Upload a photo, pick left or right placement, then press Done.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {editing ? (
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--accent-deep)]"
            >
              Done
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-md border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--panel)]"
            >
              Edit
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-4">
        <div className="flex h-[96px] w-[96px] items-center justify-center overflow-hidden rounded-lg border border-dashed border-[var(--line)] bg-[var(--panel)]">
          {photoUrl ? (
            <ProfilePhoto url={photoUrl} frame={photoFrame} sizePt={72} />
          ) : (
            <span className="px-2 text-center text-[11px] text-[var(--muted)]">
              No photo
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          {editing ? (
            <>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => void onPick(e.target.files?.[0] ?? null)}
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => inputRef.current?.click()}
                  className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-deep)] disabled:opacity-50"
                >
                  {busy
                    ? "Uploading…"
                    : photoUrl
                      ? "Replace photo"
                      : "Upload photo"}
                </button>
                {photoUrl ? (
                  <button
                    type="button"
                    onClick={() => onChange({ photoUrl: "" })}
                    className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--ink)]"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              {error ? (
                <p className="text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              ) : null}
            </>
          ) : (
            <p className="text-xs text-[var(--muted)]">
              {photoUrl
                ? `${alignLabel} · ${frameLabel}`
                : "No photo added yet. Click Edit to upload."}
            </p>
          )}
        </div>
      </div>

      {editing ? (
        <>
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Preview alignment
            </p>
            <div className="grid grid-cols-2 gap-1.5 sm:max-w-xs">
              {PHOTO_ALIGN_OPTIONS.map((option) => {
                const selected = photoAlign === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChange({ photoAlign: option.id })}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] ring-2 ring-[var(--accent)]/25"
                        : "border-[var(--line)] bg-white text-[var(--ink)] hover:bg-[var(--panel)]"
                    }`}
                    style={{ textAlign: option.id }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Frame structure
            </p>
            <div className="flex flex-wrap gap-2">
              {PHOTO_FRAME_OPTIONS.map((option) => {
                const selected = photoFrame === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChange({ photoFrame: option.id })}
                    className={`flex flex-col items-center gap-1.5 rounded-md border px-2.5 py-2 text-[10px] font-semibold transition ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] ring-2 ring-[var(--accent)]/25"
                        : "border-[var(--line)] bg-white text-[var(--ink)] hover:bg-[var(--panel)]"
                    }`}
                  >
                    <span
                      className="block border border-current/30 bg-[var(--panel)]"
                      style={{
                        width:
                          option.id === "rectangle" || option.id === "oval"
                            ? 22
                            : 28,
                        height: 28,
                        borderRadius:
                          option.id === "circle"
                            ? 999
                            : option.id === "oval"
                              ? "50%"
                              : option.id === "rounded"
                                ? 8
                                : option.id === "square"
                                  ? 2
                                  : 4,
                      }}
                    />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
