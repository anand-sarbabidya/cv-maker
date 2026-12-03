import type { CSSProperties, ReactNode } from "react";
import { CvData, hasContent, lines } from "@/lib/cv-types";
import { CvTemplate, getTemplate } from "@/lib/templates";
import { CvView, buildCvView } from "@/lib/cv-view";

type Props = {
  data: CvData;
  pageColor?: string;
  templateId?: string;
};

export function CvPreview({
  data,
  pageColor = "#ffffff",
  templateId = "classic-navy",
}: Props) {
  const template = getTemplate(templateId);
  const view = buildCvView(data);

  return (
    <div
      id="cv-preview"
      className="cv-sheet mx-auto w-full max-w-[210mm] text-[10.5pt] leading-[1.45]"
      style={{
        fontFamily: "var(--font-body), 'Segoe UI', sans-serif",
        backgroundColor: pageColor,
        color: template.ink,
      }}
      data-template={template.id}
    >
      {view.isEmpty ? (
        <EmptyState template={template} />
      ) : (
        <TemplateBody template={template} view={view} pageColor={pageColor} />
      )}
    </div>
  );
}

function EmptyState({ template }: { template: CvTemplate }) {
  return (
    <div className="flex min-h-[297mm] flex-col items-center justify-center px-[14mm] py-[14mm] text-center">
      <p
        className="mb-2 text-2xl font-semibold"
        style={{
          color: template.heading,
          fontFamily: "var(--font-display), Georgia, serif",
        }}
      >
        Your CV preview
      </p>
      <p className="max-w-sm text-sm" style={{ color: template.muted }}>
        Fill in the form, pick a template beside this page, then download a PDF of
        only this preview.
      </p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide" style={{ color: template.accent }}>
        {template.name}
      </p>
    </div>
  );
}

function TemplateBody({
  template,
  view,
  pageColor,
}: {
  template: CvTemplate;
  view: CvView;
  pageColor: string;
}) {
  switch (template.layout) {
    case "sidebar-left":
    case "sidebar-soft":
      return <SidebarLayout template={template} view={view} pageColor={pageColor} />;
    case "header-band":
      return <HeaderBandLayout template={template} view={view} />;
    case "accent-bar":
      return <AccentBarLayout template={template} view={view} />;
    case "timeline":
      return <TimelineLayout template={template} view={view} />;
    case "centered":
      return <CenteredLayout template={template} view={view} />;
    case "executive":
      return <ExecutiveLayout template={template} view={view} />;
    case "compact":
      return <CompactLayout template={template} view={view} />;
    case "minimal":
      return <MinimalLayout template={template} view={view} />;
    case "classic":
    default:
      return <ClassicLayout template={template} view={view} />;
  }
}

function SectionTitle({
  template,
  children,
}: {
  template: CvTemplate;
  children: ReactNode;
}) {
  return (
    <h2
      className="mb-2 pb-1 text-[10.5pt] font-bold tracking-[0.08em]"
      style={{
        color: template.heading,
        borderBottom: `1.5px solid ${template.rule}`,
        textTransform: template.uppercaseSections ? "uppercase" : "none",
        letterSpacing: template.uppercaseSections ? "0.08em" : "0.02em",
      }}
    >
      {children}
    </h2>
  );
}

function SoftTitle({
  template,
  children,
}: {
  template: CvTemplate;
  children: ReactNode;
}) {
  return (
    <h2
      className="mb-2 text-[11pt] font-semibold"
      style={{ color: template.heading }}
    >
      {children}
    </h2>
  );
}

function ExperienceBlock({
  template,
  view,
  timeline = false,
}: {
  template: CvTemplate;
  view: CvView;
  timeline?: boolean;
}) {
  if (view.experience.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Experience</SectionTitle>
      <div className={timeline ? "space-y-3 border-l-2 pl-3" : "space-y-2.5"} style={timeline ? { borderColor: template.rule } : undefined}>
        {view.experience.map((item) => (
          <article key={item.id} className={timeline ? "relative" : undefined}>
            {timeline ? (
              <span
                className="absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-white"
                style={{ borderColor: template.accent }}
              />
            ) : null}
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-bold">
                {item.title || "Role"}
                {hasContent(item.company) ? (
                  <span className="font-normal" style={{ color: template.muted }}>
                    {" "}
                    — {item.company}
                  </span>
                ) : null}
              </p>
              {(hasContent(item.start) || hasContent(item.end)) && (
                <p className="whitespace-nowrap text-[9pt]" style={{ color: template.muted }}>
                  {[item.start, item.end].filter(hasContent).join(" – ")}
                </p>
              )}
            </div>
            {hasContent(item.location) ? (
              <p className="text-[9.5pt] italic" style={{ color: template.muted }}>
                {item.location}
              </p>
            ) : null}
            {lines(item.bullets).length > 0 ? (
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {lines(item.bullets).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsBlock({ template, view }: { template: CvTemplate; view: CvView }) {
  if (view.projects.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Projects</SectionTitle>
      <div className="space-y-2.5">
        {view.projects.map((item) => {
          const linkBits = [
            hasContent(item.link) && item.link.replace(/^https?:\/\//, ""),
            hasContent(item.github) && item.github.replace(/^https?:\/\//, ""),
          ].filter(Boolean);
          return (
            <article key={item.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-bold">{item.name || "Project"}</p>
                {linkBits.length > 0 ? (
                  <p className="text-[9pt]" style={{ color: template.muted }}>
                    {linkBits.join(" · ")}
                  </p>
                ) : null}
              </div>
              {hasContent(item.description) ? (
                <p className="text-[9.5pt]" style={{ color: template.muted }}>
                  {item.description}
                </p>
              ) : null}
              {lines(item.bullets).length > 0 ? (
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {lines(item.bullets).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EducationBlock({ template, view }: { template: CvTemplate; view: CvView }) {
  if (view.education.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Education</SectionTitle>
      <div className="space-y-2">
        {view.education.map((item) => (
          <article key={item.id}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-bold">{item.degree || "Degree"}</p>
              {hasContent(item.year) ? (
                <p className="text-[9pt]" style={{ color: template.muted }}>
                  {item.year}
                </p>
              ) : null}
            </div>
            <p className="text-[9.5pt] italic" style={{ color: template.muted }}>
              {[item.school, item.location].filter(hasContent).join(" — ")}
            </p>
            {hasContent(item.details) ? <p className="mt-0.5">{item.details}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function CertsBlock({ template, view }: { template: CvTemplate; view: CvView }) {
  if (view.certs.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Certifications</SectionTitle>
      <ul className="list-disc space-y-0.5 pl-4">
        {view.certs.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  );
}

function SkillsTable({ template, view }: { template: CvTemplate; view: CvView }) {
  if (!view.skillsExist) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Skills</SectionTitle>
      <table className="w-full border-collapse text-[9.5pt]">
        <tbody>
          {view.skillRows.map((row) => (
            <tr key={row.label}>
              <th
                className="w-[28%] py-0.5 pr-2 text-left align-top font-semibold"
                style={{ color: template.muted }}
              >
                {row.label}
              </th>
              <td className="py-0.5 align-top">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function SkillsChips({ template, view }: { template: CvTemplate; view: CvView }) {
  if (!view.skillsExist) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Skills</SectionTitle>
      <div className="flex flex-wrap gap-1.5">
        {view.skillRows
          .flatMap((r) => r.value.split(",").map((s) => s.trim()).filter(Boolean))
          .map((skill) => (
            <span
              key={skill}
              className="rounded-sm px-2 py-0.5 text-[9pt]"
              style={{ backgroundColor: template.accentSoft, color: template.heading }}
            >
              {skill}
            </span>
          ))}
      </div>
    </section>
  );
}

function SummaryBlock({ template, view }: { template: CvTemplate; view: CvView }) {
  if (!hasContent(view.summary)) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>Summary</SectionTitle>
      <p>{view.summary}</p>
    </section>
  );
}

function NameStyle(template: CvTemplate): CSSProperties {
  return {
    color: template.heading,
    fontWeight: template.nameWeight,
    fontFamily: "var(--font-display), Georgia, serif",
  };
}

function ClassicLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[14mm] py-[14mm]">
      <header className="mb-3">
        <h1 className="mb-1 text-[26pt] leading-none tracking-[-0.02em]" style={NameStyle(template)}>
          {view.name}
        </h1>
        {hasContent(view.headline) ? (
          <p className="mb-1 text-[11pt] font-medium" style={{ color: template.muted }}>
            {view.headline}
          </p>
        ) : null}
        {view.contactBits.length > 0 ? (
          <p className="text-[9.5pt]" style={{ color: template.muted }}>
            {view.contactBits.join(" · ")}
          </p>
        ) : null}
        {view.links.length > 0 ? (
          <p className="text-[9.5pt]" style={{ color: template.accent }}>
            {view.links.map((l) => l.label).join(" · ")}
          </p>
        ) : null}
      </header>
      <SummaryBlock template={template} view={view} />
      <SkillsTable template={template} view={view} />
      <ExperienceBlock template={template} view={view} />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}

function MinimalLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[16mm] py-[16mm]">
      <header className="mb-5 border-b pb-4" style={{ borderColor: template.rule }}>
        <h1 className="mb-2 text-[28pt] leading-none tracking-tight" style={NameStyle(template)}>
          {view.name}
        </h1>
        {hasContent(view.headline) ? (
          <p className="mb-2 text-[11pt]" style={{ color: template.muted }}>
            {view.headline}
          </p>
        ) : null}
        <p className="text-[9pt]" style={{ color: template.muted }}>
          {[...view.contactBits, ...view.links.map((l) => l.label)].join("  ·  ")}
        </p>
      </header>
      {hasContent(view.summary) ? (
        <section className="mb-4">
          <SoftTitle template={template}>About</SoftTitle>
          <p className="text-[10pt] leading-relaxed">{view.summary}</p>
        </section>
      ) : null}
      <SkillsChips template={template} view={view} />
      <ExperienceBlock template={template} view={view} />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}

function SidebarLayout({
  template,
  view,
  pageColor,
}: {
  template: CvTemplate;
  view: CvView;
  pageColor: string;
}) {
  return (
    <div className="flex min-h-[297mm]">
      <aside
        className="w-[32%] shrink-0 px-4 py-6 text-[9.5pt]"
        style={{ backgroundColor: template.sidebarBg, color: template.sidebarText }}
      >
        <h1
          className="mb-1 text-[16pt] leading-tight"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: template.nameWeight,
            color: template.sidebarText,
          }}
        >
          {view.name}
        </h1>
        {hasContent(view.headline) ? (
          <p className="mb-4 text-[9pt] opacity-90">{view.headline}</p>
        ) : null}

        {(view.contactBits.length > 0 || view.links.length > 0) && (
          <div className="mb-5">
            <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
              Contact
            </p>
            <ul className="space-y-1.5 break-words">
              {view.contactBits.map((c) => (
                <li key={c}>{c}</li>
              ))}
              {view.links.map((l) => (
                <li key={l.href}>{l.label}</li>
              ))}
            </ul>
          </div>
        )}

        {view.skillsExist ? (
          <div className="mb-5">
            <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
              Skills
            </p>
            <div className="space-y-2">
              {view.skillRows.map((row) => (
                <div key={row.label}>
                  <p className="font-semibold opacity-90">{row.label}</p>
                  <p className="opacity-85">{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {view.certs.length > 0 ? (
          <div>
            <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
              Certifications
            </p>
            <ul className="list-disc space-y-1 pl-4 opacity-90">
              {view.certs.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>

      <main className="min-w-0 flex-1 px-5 py-6" style={{ backgroundColor: pageColor }}>
        <SummaryBlock template={template} view={view} />
        <ExperienceBlock template={template} view={view} />
        <ProjectsBlock template={template} view={view} />
        <EducationBlock template={template} view={view} />
      </main>
    </div>
  );
}

function HeaderBandLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm]">
      <header
        className="px-[14mm] py-6 text-white"
        style={{ backgroundColor: template.sidebarBg }}
      >
        <h1
          className="mb-1 text-[26pt] leading-none"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: template.nameWeight,
          }}
        >
          {view.name}
        </h1>
        {hasContent(view.headline) ? (
          <p className="mb-2 text-[11pt] opacity-95">{view.headline}</p>
        ) : null}
        <p className="text-[9.5pt] opacity-90">
          {[...view.contactBits, ...view.links.map((l) => l.label)].join(" · ")}
        </p>
      </header>
      <div className="px-[14mm] py-5">
        <SummaryBlock template={template} view={view} />
        <SkillsChips template={template} view={view} />
        <ExperienceBlock template={template} view={view} />
        <ProjectsBlock template={template} view={view} />
        <EducationBlock template={template} view={view} />
        <CertsBlock template={template} view={view} />
      </div>
    </div>
  );
}

function AccentBarLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="flex min-h-[297mm]">
      <div className="w-2 shrink-0" style={{ backgroundColor: template.accent }} />
      <div className="min-w-0 flex-1 px-[13mm] py-[14mm]">
        <header className="mb-4">
          <h1 className="mb-1 text-[24pt] leading-none" style={NameStyle(template)}>
            {view.name}
          </h1>
          {hasContent(view.headline) ? (
            <p className="mb-1 text-[11pt] font-semibold" style={{ color: template.accent }}>
              {view.headline}
            </p>
          ) : null}
          <p className="text-[9.5pt]" style={{ color: template.muted }}>
            {[...view.contactBits, ...view.links.map((l) => l.label)].join(" · ")}
          </p>
        </header>
        <SummaryBlock template={template} view={view} />
        <SkillsTable template={template} view={view} />
        <ExperienceBlock template={template} view={view} />
        <ProjectsBlock template={template} view={view} />
        <EducationBlock template={template} view={view} />
        <CertsBlock template={template} view={view} />
      </div>
    </div>
  );
}

function TimelineLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[14mm] py-[14mm]">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 pb-3" style={{ borderColor: template.accent }}>
        <div>
          <h1 className="mb-1 text-[24pt] leading-none" style={NameStyle(template)}>
            {view.name}
          </h1>
          {hasContent(view.headline) ? (
            <p className="text-[11pt]" style={{ color: template.muted }}>
              {view.headline}
            </p>
          ) : null}
        </div>
        <p className="max-w-xs text-right text-[9pt]" style={{ color: template.muted }}>
          {[...view.contactBits, ...view.links.map((l) => l.label)].join(" · ")}
        </p>
      </header>
      <SummaryBlock template={template} view={view} />
      <SkillsChips template={template} view={view} />
      <ExperienceBlock template={template} view={view} timeline />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}

function CenteredLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[14mm] py-[14mm]">
      <header className="mb-4 text-center">
        <h1 className="mb-1 text-[28pt] leading-none" style={NameStyle(template)}>
          {view.name}
        </h1>
        {hasContent(view.headline) ? (
          <p className="mb-2 text-[11pt]" style={{ color: template.accent }}>
            {view.headline}
          </p>
        ) : null}
        <div className="mx-auto mb-2 h-0.5 w-16" style={{ backgroundColor: template.rule }} />
        <p className="text-[9.5pt]" style={{ color: template.muted }}>
          {[...view.contactBits, ...view.links.map((l) => l.label)].join(" · ")}
        </p>
      </header>
      <SummaryBlock template={template} view={view} />
      <SkillsTable template={template} view={view} />
      <ExperienceBlock template={template} view={view} />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}

function ExecutiveLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[15mm] py-[15mm]">
      <header className="mb-4">
        <h1
          className="mb-2 text-[32pt] leading-none tracking-tight"
          style={NameStyle(template)}
        >
          {view.name}
        </h1>
        <div className="mb-3 h-1 w-24" style={{ backgroundColor: template.accent }} />
        {hasContent(view.headline) ? (
          <p className="mb-1 text-[12pt] font-medium tracking-wide" style={{ color: template.muted }}>
            {view.headline}
          </p>
        ) : null}
        <p className="text-[9.5pt]" style={{ color: template.muted }}>
          {[...view.contactBits, ...view.links.map((l) => l.label)].join("  |  ")}
        </p>
      </header>
      <SummaryBlock template={template} view={view} />
      <SkillsTable template={template} view={view} />
      <ExperienceBlock template={template} view={view} />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}

function CompactLayout({ template, view }: { template: CvTemplate; view: CvView }) {
  return (
    <div className="min-h-[297mm] px-[12mm] py-[10mm] text-[10pt] leading-snug">
      <header className="mb-2 border-b pb-2" style={{ borderColor: template.rule }}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-[18pt] leading-none" style={NameStyle(template)}>
            {view.name}
          </h1>
          {hasContent(view.headline) ? (
            <p className="text-[10pt] font-semibold" style={{ color: template.muted }}>
              {view.headline}
            </p>
          ) : null}
        </div>
        <p className="mt-1 text-[8.5pt]" style={{ color: template.muted }}>
          {[...view.contactBits, ...view.links.map((l) => l.label)].join(" | ")}
        </p>
      </header>
      {hasContent(view.summary) ? (
        <section className="mb-2">
          <SectionTitle template={template}>Summary</SectionTitle>
          <p className="text-[9.5pt]">{view.summary}</p>
        </section>
      ) : null}
      <SkillsTable template={template} view={view} />
      <ExperienceBlock template={template} view={view} />
      <ProjectsBlock template={template} view={view} />
      <EducationBlock template={template} view={view} />
      <CertsBlock template={template} view={view} />
    </div>
  );
}
