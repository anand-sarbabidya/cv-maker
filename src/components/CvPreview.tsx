"use client";

import { EditableText } from "@/components/EditableText";
import { PreviewEditProvider } from "@/components/PreviewEditContext";
import {
  CertsBlock,
  ExtraSections,
  ContactFields,
  EducationBlock,
  ExperienceBlock,
  NameStyle,
  ProfileHeader,
  ProjectsBlock,
  SkillsChips,
  SkillsTable,
  SoftTitle,
  SummaryBlock,
} from "@/components/cv-blocks";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import {
  CvData,
  getSectionTitle,
  hasContent,
  pageBorderStyle,
} from "@/lib/cv-types";
import { CvTemplate, getTemplate } from "@/lib/templates";
import { CvView, buildCvView } from "@/lib/cv-view";
import {
  CvTypography,
  DEFAULT_TYPOGRAPHY,
  getCvFont,
} from "@/lib/typography";

type Props = {
  data: CvData;
  pageColor?: string;
  pageBorderId?: string;
  templateId?: string;
  typography?: CvTypography;
  editable?: boolean;
  onFieldChange?: (path: string, value: string) => void;
};

export function CvPreview({
  data,
  pageColor = "#ffffff",
  pageBorderId = "none",
  templateId = "classic-navy",
  typography = DEFAULT_TYPOGRAPHY,
  editable = false,
  onFieldChange,
}: Props) {
  const template = getTemplate(templateId);
  const view = buildCvView(data);
  const font = getCvFont(typography.fontId);
  const border = pageBorderStyle(pageBorderId);

  return (
    <PreviewEditProvider
      editable={editable}
      onFieldChange={onFieldChange ?? (() => undefined)}
    >
      <div
        id="cv-preview"
        className="cv-sheet mx-auto w-full max-w-none leading-[1.45]"
        style={{
          fontFamily: font.family,
          fontSize: `${typography.fontSizePt}pt`,
          fontWeight: 400,
          fontStyle: "normal",
          backgroundColor: pageColor,
          color: template.ink,
          ["--cv-page-border" as string]: template.accent,
          ...border,
        }}
        data-template={template.id}
      >
        {view.isEmpty ? (
          <EmptyState template={template} />
        ) : (
          <TemplateBody
            template={template}
            view={view}
            data={data}
            pageColor={pageColor}
            typography={typography}
          />
        )}
      </div>
    </PreviewEditProvider>
  );
}


function sectionTitles(data: CvData) {
  return {
    contact: getSectionTitle(data, "contact"),
    summary: getSectionTitle(data, "summary"),
    skills: getSectionTitle(data, "skills"),
    experience: getSectionTitle(data, "experience"),
    projects: getSectionTitle(data, "projects"),
    education: getSectionTitle(data, "education"),
    certifications: getSectionTitle(data, "certifications"),
    researchInterests: getSectionTitle(data, "researchInterests"),
    publications: getSectionTitle(data, "publications"),
    researchExperience: getSectionTitle(data, "researchExperience"),
    teachingExperience: getSectionTitle(data, "teachingExperience"),
    grants: getSectionTitle(data, "grants"),
    presentations: getSectionTitle(data, "presentations"),
    academicService: getSectionTitle(data, "academicService"),
    references: getSectionTitle(data, "references"),
    honors: getSectionTitle(data, "honors"),
    leadership: getSectionTitle(data, "leadership"),
    patents: getSectionTitle(data, "patents"),
    volunteer: getSectionTitle(data, "volunteer"),
  };
}

function EmptyState({ template }: { template: CvTemplate }) {
  return (
    <div className="flex min-h-[297mm] flex-col items-center justify-center px-[14mm] py-[14mm] text-center">
      <p
        className="mb-2 text-2xl font-semibold"
        style={{ color: template.heading }}
      >
        Your CV preview
      </p>
      <p className="max-w-sm text-sm" style={{ color: template.muted }}>
        Fill in the form or turn on Edit preview to type directly on this page.
      </p>
      <p
        className="mt-3 text-xs font-semibold uppercase tracking-wide"
        style={{ color: template.accent }}
      >
        {template.name}
      </p>
    </div>
  );
}

function TemplateBody({
  template,
  view,
  data,
  pageColor,
  typography,
}: {
  template: CvTemplate;
  view: CvView;
  data: CvData;
  pageColor: string;
  typography: CvTypography;
}) {
  switch (template.layout) {
    case "sidebar-left":
    case "sidebar-soft":
      return (
        <SidebarLayout
          template={template}
          view={view}
          data={data}
          pageColor={pageColor}
          typography={typography}
        />
      );
    case "header-band":
      return <HeaderBandLayout template={template} view={view} data={data} typography={typography} />;
    case "accent-bar":
      return <AccentBarLayout template={template} view={view} data={data} typography={typography} />;
    case "timeline":
      return <TimelineLayout template={template} view={view} data={data} typography={typography} />;
    case "centered":
      return (
        <div className="min-h-[297mm] px-[14mm] py-[14mm]">
          <ProfileHeader
            template={template}
            data={data}
            view={view}
            typography={typography}
            variant="centered"
          />
          <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
          <SkillsTable template={template} view={view} title={sectionTitles(data).skills} />
          <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
          <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
          <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
          <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
          <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
        </div>
      );
    case "executive":
      return (
        <div className="min-h-[297mm] px-[15mm] py-[15mm]">
          <ProfileHeader
            template={template}
            data={data}
            view={view}
            typography={typography}
            variant="executive"
          />
          <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
          <SkillsTable template={template} view={view} title={sectionTitles(data).skills} />
          <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
          <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
          <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
          <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
          <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
        </div>
      );
    case "compact":
      return (
        <div className="min-h-[297mm] px-[12mm] py-[10mm] leading-snug">
          <ProfileHeader
            template={template}
            data={data}
            view={view}
            typography={typography}
            variant="compact"
          />
          <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
          <SkillsTable template={template} view={view} title={sectionTitles(data).skills} />
          <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
          <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
          <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
          <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
          <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
        </div>
      );
    case "minimal":
      return (
        <div className="min-h-[297mm] px-[16mm] py-[16mm]">
          <ProfileHeader
            template={template}
            data={data}
            view={view}
            typography={typography}
            variant="minimal"
          />
          {hasContent(data.summary) ? (
            <section className="mb-4">
              <SoftTitle template={template}>About</SoftTitle>
              <EditableText
                as="p"
                multiline
                fillWidth
                path="summary"
                value={data.summary}
                placeholder="Professional summary"
                className="text-[10pt] leading-relaxed"
              />
            </section>
          ) : null}
          <SkillsChips template={template} view={view} title={sectionTitles(data).skills} />
          <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
          <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
          <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
          <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
          <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
        </div>
      );
    case "classic":
    default:
      return (
        <div className="min-h-[297mm] px-[14mm] py-[14mm]">
          <ProfileHeader
            template={template}
            data={data}
            view={view}
            typography={typography}
            variant="classic"
          />
          <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
          <SkillsTable template={template} view={view} title={sectionTitles(data).skills} />
          <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
          <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
          <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
          <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
          <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
        </div>
      );
  }
}

function SidebarLayout({
  template,
  view,
  data,
  pageColor,
  typography,
}: {
  template: CvTemplate;
  view: CvView;
  data: CvData;
  pageColor: string;
  typography: CvTypography;
}) {
  return (
    <div className="flex min-h-[297mm]">
      <aside
        className="w-[32%] shrink-0 px-4 py-6 text-[9.5pt]"
        style={{ backgroundColor: template.sidebarBg, color: template.sidebarText }}
      >
        <ProfileHeader
          template={template}
          data={data}
          view={view}
          typography={typography}
          variant="sidebar"
        />
        <div className="mb-5">
          <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
            {sectionTitles(data).contact}
          </p>
          <ul className="space-y-1.5 break-words">
            {(
              [
                ["location", data.location],
                ["phone", data.phone],
                ["email", data.email],
                ["linkedin", data.linkedin],
                ["github", data.github],
                ["portfolio", data.portfolio],
              ] as const
            )
              .filter(([, v]) => hasContent(v))
              .map(([path, value]) => (
                <li key={path}>
                  <EditableText path={path} value={value} placeholder={path} />
                </li>
              ))}
          </ul>
        </div>
        {view.skillsExist ? (
          <div className="mb-5">
            <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
              {sectionTitles(data).skills}
            </p>
            <div className="space-y-2">
              {view.skillRows.map((row) => (
                <div key={row.key}>
                  <p className="font-semibold opacity-90">{row.label}</p>
                  <EditableText path={row.key} value={row.value} placeholder={row.label} />
                </div>
              ))}
            </div>
          </div>
        ) : null}
        {hasContent(data.certifications) ? (
          <div>
            <p className="mb-2 text-[8.5pt] font-bold uppercase tracking-[0.12em] opacity-80">
              {sectionTitles(data).certifications}
            </p>
            <EditableText
              as="div"
              multiline
              path="certifications"
              value={data.certifications}
              placeholder="Certifications"
              className="whitespace-pre-wrap opacity-90"
            />
          </div>
        ) : null}
      </aside>
      <main className="min-w-0 flex-1 px-5 py-6" style={{ backgroundColor: pageColor }}>
        <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
        <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
        <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
        <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
        <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
      </main>
    </div>
  );
}

function HeaderBandLayout({
  template,
  view,
  data,
  typography,
}: {
  template: CvTemplate;
  view: CvView;
  data: CvData;
  typography: CvTypography;
}) {
  return (
    <div className="min-h-[297mm]">
      <header
        className="px-[14mm] py-6 text-white"
        style={{ backgroundColor: template.sidebarBg }}
      >
        <ProfileHeader
          template={template}
          data={data}
          view={view}
          typography={typography}
          variant="band"
        />
      </header>
      <div className="px-[14mm] py-5">
        <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
        <SkillsChips template={template} view={view} title={sectionTitles(data).skills} />
        <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
        <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
        <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
        <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
        <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
      </div>
    </div>
  );
}

function AccentBarLayout({
  template,
  view,
  data,
  typography,
}: {
  template: CvTemplate;
  view: CvView;
  data: CvData;
  typography: CvTypography;
}) {
  return (
    <div className="flex min-h-[297mm]">
      <div className="w-2 shrink-0" style={{ backgroundColor: template.accent }} />
      <div className="min-w-0 flex-1 px-[13mm] py-[14mm]">
        <ProfileHeader
          template={template}
          data={data}
          view={view}
          typography={typography}
          variant="classic"
        />
        <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
        <SkillsTable template={template} view={view} title={sectionTitles(data).skills} />
        <ExperienceBlock template={template} view={view} title={sectionTitles(data).experience} />
        <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
        <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
        <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
        <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
      </div>
    </div>
  );
}

function TimelineLayout({
  template,
  view,
  data,
  typography,
}: {
  template: CvTemplate;
  view: CvView;
  data: CvData;
  typography: CvTypography;
}) {
  return (
    <div className="min-h-[297mm] px-[14mm] py-[14mm]">
      <header
        className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 pb-3"
        style={{ borderColor: template.accent }}
      >
        <div
          className={`flex min-w-0 flex-1 items-start gap-3 ${
            data.photoAlign === "right" ? "flex-row-reverse" : "flex-row"
          }`}
        >
          {hasContent(data.photoUrl) ? (
            <ProfilePhoto
              url={data.photoUrl}
              frame={data.photoFrame || "circle"}
              sizePt={64}
              accent={template.accent}
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h1 className="cv-heading mb-1 text-[24pt] leading-none" style={NameStyle(template, typography)}>
              <EditableText path="fullName" value={data.fullName} placeholder="Your Name" />
            </h1>
            <p className="text-[11pt]" style={{ color: template.muted }}>
              <EditableText path="headline" value={data.headline} placeholder="Headline" />
            </p>
          </div>
        </div>
        <ContactFields
          data={data}
          template={template}
          className="max-w-sm text-[9pt]"
          style={{ color: template.muted }}
          align="end"
          separator="|"
        />
      </header>
      <SummaryBlock template={template} summary={data.summary} title={sectionTitles(data).summary} />
      <SkillsChips template={template} view={view} title={sectionTitles(data).skills} />
      <ExperienceBlock template={template} view={view} timeline title={sectionTitles(data).experience} />
      <ProjectsBlock template={template} view={view} title={sectionTitles(data).projects} />
      <EducationBlock template={template} view={view} title={sectionTitles(data).education} />
      <CertsBlock template={template} certifications={data.certifications} title={sectionTitles(data).certifications} />
      <ExtraSections template={template} data={data} titles={sectionTitles(data)} />
    </div>
  );
}
