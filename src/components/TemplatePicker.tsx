import { CV_TEMPLATES } from "@/lib/templates";

type Props = {
  selectedId: string;
  onSelect: (id: string) => void;
};

export function TemplatePicker({ selectedId, onSelect }: Props) {
  return (
    <aside className="w-full shrink-0 lg:w-[168px]">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        Templates
      </p>
      <div
        className="flex gap-2 overflow-x-auto pb-1 lg:max-h-[85vh] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pr-1"
        role="listbox"
        aria-label="CV template designs"
      >
        {CV_TEMPLATES.map((template) => {
          const selected = selectedId === template.id;
          return (
            <button
              key={template.id}
              type="button"
              role="option"
              aria-selected={selected}
              title={template.blurb}
              onClick={() => onSelect(template.id)}
              className={`w-[132px] shrink-0 rounded-lg border bg-white p-2 text-left transition lg:w-full ${
                selected
                  ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/30"
                  : "border-[var(--line)] hover:border-[var(--accent)]/40"
              }`}
            >
              <div
                className="mb-1.5 overflow-hidden rounded-md border border-black/5"
                style={{ backgroundColor: template.previewBars[2] }}
              >
                <div
                  className="h-3 w-full"
                  style={{ backgroundColor: template.previewBars[0] }}
                />
                <div className="space-y-1 p-1.5">
                  <div
                    className="h-1 w-10 rounded-sm"
                    style={{ backgroundColor: template.previewBars[0] }}
                  />
                  <div
                    className="h-1 w-full rounded-sm"
                    style={{ backgroundColor: template.previewBars[1] }}
                  />
                  <div
                    className="h-1 w-[80%] rounded-sm"
                    style={{ backgroundColor: template.previewBars[1] }}
                  />
                  <div className="flex gap-1 pt-0.5">
                    <div
                      className="h-6 w-1/3 rounded-sm"
                      style={{ backgroundColor: template.previewBars[0], opacity: 0.25 }}
                    />
                    <div className="flex-1 space-y-1">
                      <div
                        className="h-1 w-full rounded-sm"
                        style={{ backgroundColor: template.previewBars[1] }}
                      />
                      <div
                        className="h-1 w-[70%] rounded-sm"
                        style={{ backgroundColor: template.previewBars[1] }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-[11px] font-semibold leading-tight text-[var(--ink)]">
                {template.name}
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-[var(--muted)]">
                {template.blurb}
              </p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
