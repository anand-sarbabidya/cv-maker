"use client";

import type { CSSProperties, ReactNode } from "react";
import { EditableText } from "@/components/EditableText";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import {
  CvData,
  DEFAULT_SECTION_TITLES,
  PhotoAlign,
  PhotoFrame,
  ReferenceItem,
  hasContent,
} from "@/lib/cv-types";
import { CvTemplate } from "@/lib/templates";
import { CvView } from "@/lib/cv-view";
import { CvTypography } from "@/lib/typography";

export function weightCss(weight: CvTypography["fontWeight"] | CvTypography["headingWeight"]) {
  return weight === "normal" ? 400 : Number(weight);
}

export function SectionTitle({
  template,
  children,
}: {
  template: CvTemplate;
  children: ReactNode;
}) {
  return (
    <h2
      className="cv-heading mb-2 pb-1 text-[10.5pt] font-bold tracking-[0.08em]"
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

export function SoftTitle({
  template,
  children,
}: {
  template: CvTemplate;
  children: ReactNode;
}) {
  return (
    <h2 className="cv-heading mb-2 text-[11pt] font-semibold" style={{ color: template.heading }}>
      {children}
    </h2>
  );
}

export function NameStyle(
  template: CvTemplate,
  typography?: CvTypography,
): CSSProperties {
  return {
    color: template.heading,
    fontWeight: typography
      ? weightCss(typography.headingWeight)
      : template.nameWeight,
  };
}

export function ContactFields({
  data,
  template,
  className = "",
  style,
  separator = "|",
  align = "start",
}: {
  data: {
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  template: CvTemplate;
  className?: string;
  style?: CSSProperties;
  separator?: string;
  align?: "start" | "center" | "end";
}) {
  const bits: { path: string; value: string }[] = [
    { path: "location", value: data.location },
    { path: "phone", value: data.phone },
    { path: "email", value: data.email },
    { path: "linkedin", value: data.linkedin },
    { path: "github", value: data.github },
    { path: "portfolio", value: data.portfolio },
  ].filter((b) => hasContent(b.value));

  if (bits.length === 0) return null;

  const justify =
    align === "center"
      ? "justify-center"
      : align === "end"
        ? "justify-end"
        : "justify-start";

  return (
    <div
      className={`flex flex-wrap items-center gap-x-0 gap-y-1.5 ${justify} ${className}`}
      style={style}
    >
      {bits.map((bit, i) => (
        <span
          key={bit.path}
          className="inline-flex max-w-full items-baseline"
        >
          <EditableText
            path={bit.path}
            value={bit.value}
            placeholder={bit.path}
            className="min-w-0"
            style={{ color: "inherit" }}
          />
          {i < bits.length - 1 ? (
            <span
              aria-hidden
              className="ml-2 mr-2 inline-block shrink-0 select-none opacity-45"
            >
              {separator.trim() || "|"}
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

export function ExperienceBlock({
  template,
  view,
  timeline = false,
  title = DEFAULT_SECTION_TITLES.experience,
}: {
  template: CvTemplate;
  view: CvView;
  timeline?: boolean;
  title?: string;
}) {
  if (view.experience.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <div
        className={timeline ? "space-y-3 border-l-2 pl-3" : "space-y-2.5"}
        style={timeline ? { borderColor: template.rule } : undefined}
      >
        {view.experience.map((item) => (
          <article key={item.id} className={timeline ? "relative" : undefined}>
            {timeline ? (
              <span
                className="absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-white"
                style={{ borderColor: template.accent }}
              />
            ) : null}
            <div className="flex items-baseline justify-between gap-3">
              <p className="cv-heading font-bold">
                <EditableText
                  path={`experience.${item.id}.title`}
                  value={item.title}
                  placeholder="Role"
                />
                <span className="font-normal" style={{ color: template.muted }}>
                  {" "}
                  —{" "}
                  <EditableText
                    path={`experience.${item.id}.company`}
                    value={item.company}
                    placeholder="Company"
                  />
                </span>
              </p>
              <p className="whitespace-nowrap text-[9pt]" style={{ color: template.muted }}>
                <EditableText
                  path={`experience.${item.id}.start`}
                  value={item.start}
                  placeholder="Start"
                />
                {" – "}
                <EditableText
                  path={`experience.${item.id}.end`}
                  value={item.end}
                  placeholder="End"
                />
              </p>
            </div>
            <p className="text-[9.5pt] italic" style={{ color: template.muted }}>
              <EditableText
                path={`experience.${item.id}.location`}
                value={item.location}
                placeholder="Location"
              />
            </p>
            <EditableText
              as="div"
              multiline
              path={`experience.${item.id}.bullets`}
              value={item.bullets}
              placeholder={"Bullet one\nBullet two"}
              className="mt-1 whitespace-pre-wrap pl-4 text-[10.5pt] [list-style:disc]"
              style={{ display: "block" }}
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectsBlock({
  template,
  view,
  title = DEFAULT_SECTION_TITLES.projects,
}: {
  template: CvTemplate;
  view: CvView;
  title?: string;
}) {
  if (view.projects.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <div className="space-y-2.5">
        {view.projects.map((item) => (
          <article key={item.id}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="cv-heading font-bold">
                <EditableText
                  path={`projects.${item.id}.name`}
                  value={item.name}
                  placeholder="Project"
                />
              </p>
              <p className="text-[9pt]" style={{ color: template.muted }}>
                <EditableText
                  path={`projects.${item.id}.link`}
                  value={item.link}
                  placeholder="Live link"
                />
                {" · "}
                <EditableText
                  path={`projects.${item.id}.github`}
                  value={item.github}
                  placeholder="GitHub"
                />
              </p>
            </div>
            <p className="text-[9.5pt]" style={{ color: template.muted }}>
              <EditableText
                path={`projects.${item.id}.description`}
                value={item.description}
                placeholder="Description"
              />
            </p>
            <EditableText
              as="div"
              multiline
              path={`projects.${item.id}.bullets`}
              value={item.bullets}
              placeholder={"Highlight one\nHighlight two"}
              className="mt-1 whitespace-pre-wrap pl-4"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export function EducationBlock({
  template,
  view,
  title = DEFAULT_SECTION_TITLES.education,
}: {
  template: CvTemplate;
  view: CvView;
  title?: string;
}) {
  if (view.education.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <div className="space-y-2">
        {view.education.map((item) => (
          <article key={item.id}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="cv-heading font-bold">
                <EditableText
                  path={`education.${item.id}.degree`}
                  value={item.degree}
                  placeholder="Degree"
                />
              </p>
              <p className="text-[9pt]" style={{ color: template.muted }}>
                <EditableText
                  path={`education.${item.id}.year`}
                  value={item.year}
                  placeholder="Year"
                />
              </p>
            </div>
            <p className="text-[9.5pt] italic" style={{ color: template.muted }}>
              <EditableText
                path={`education.${item.id}.school`}
                value={item.school}
                placeholder="School"
              />
              {" — "}
              <EditableText
                path={`education.${item.id}.location`}
                value={item.location}
                placeholder="Location"
              />
            </p>
            <p className="mt-0.5">
              <EditableText
                path={`education.${item.id}.details`}
                value={item.details}
                placeholder="Details"
              />
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CertsBlock({
  template,
  certifications,
  title = DEFAULT_SECTION_TITLES.certifications,
}: {
  template: CvTemplate;
  certifications: string;
  title?: string;
}) {
  if (!hasContent(certifications)) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <EditableText
        as="div"
        multiline
        path="certifications"
        value={certifications}
        placeholder={"Certification one\nCertification two"}
        className="whitespace-pre-wrap pl-4"
      />
    </section>
  );
}

export function TextBlock({
  template,
  path,
  value,
  title,
  placeholder,
}: {
  template: CvTemplate;
  path: string;
  value: string;
  title: string;
  placeholder?: string;
}) {
  if (!hasContent(value)) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <EditableText
        as="div"
        multiline
        fillWidth
        path={path}
        value={value}
        placeholder={placeholder || title}
        className="text-[9.5pt]"
      />
    </section>
  );
}

export function ReferencesBlock({
  template,
  references,
  title = DEFAULT_SECTION_TITLES.references,
}: {
  template: CvTemplate;
  references: ReferenceItem[];
  title?: string;
}) {
  const filled = references.filter(
    (item) =>
      hasContent(item.name) ||
      hasContent(item.title) ||
      hasContent(item.affiliation) ||
      hasContent(item.contact),
  );
  if (filled.length === 0) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <div className="space-y-2">
        {filled.map((item) => (
          <article key={item.id} className="text-[9.5pt]">
            <p className="cv-heading font-bold">
              <EditableText
                path={`references.${item.id}.name`}
                value={item.name}
                placeholder="Name"
              />
            </p>
            <p style={{ color: template.muted }}>
              <EditableText
                path={`references.${item.id}.title`}
                value={item.title}
                placeholder="Title"
              />
              {hasContent(item.title) && hasContent(item.affiliation) ? " — " : null}
              <EditableText
                path={`references.${item.id}.affiliation`}
                value={item.affiliation}
                placeholder="Affiliation"
              />
            </p>
            <p style={{ color: template.muted }}>
              <EditableText
                path={`references.${item.id}.contact`}
                value={item.contact}
                placeholder="Contact"
              />
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Extra academic / optional sections — only render when filled. */
export function ExtraSections({
  template,
  data,
  titles,
}: {
  template: CvTemplate;
  data: CvData;
  titles: Record<string, string>;
}) {
  return (
    <>
      <TextBlock
        template={template}
        path="researchInterests"
        value={data.researchInterests}
        title={titles.researchInterests}
        placeholder="Research interests"
      />
      <TextBlock
        template={template}
        path="publications"
        value={data.publications}
        title={titles.publications}
        placeholder="Publications"
      />
      <TextBlock
        template={template}
        path="researchExperience"
        value={data.researchExperience}
        title={titles.researchExperience}
        placeholder="Research experience"
      />
      <TextBlock
        template={template}
        path="teachingExperience"
        value={data.teachingExperience}
        title={titles.teachingExperience}
        placeholder="Teaching experience"
      />
      <TextBlock
        template={template}
        path="grants"
        value={data.grants}
        title={titles.grants}
        placeholder="Grants and fellowships"
      />
      <TextBlock
        template={template}
        path="presentations"
        value={data.presentations}
        title={titles.presentations}
        placeholder="Presentations"
      />
      <TextBlock
        template={template}
        path="academicService"
        value={data.academicService}
        title={titles.academicService}
        placeholder="Academic service"
      />
      <TextBlock
        template={template}
        path="honors"
        value={data.honors}
        title={titles.honors}
        placeholder="Honors and awards"
      />
      <TextBlock
        template={template}
        path="leadership"
        value={data.leadership}
        title={titles.leadership}
        placeholder="Leadership"
      />
      <TextBlock
        template={template}
        path="patents"
        value={data.patents}
        title={titles.patents}
        placeholder="Patents"
      />
      <TextBlock
        template={template}
        path="volunteer"
        value={data.volunteer}
        title={titles.volunteer}
        placeholder="Volunteer experience"
      />
      <ReferencesBlock
        template={template}
        references={data.references}
        title={titles.references}
      />
    </>
  );
}

export function SkillsTable({
  template,
  view,
  title = DEFAULT_SECTION_TITLES.skills,
}: {
  template: CvTemplate;
  view: CvView;
  title?: string;
}) {
  if (!view.skillsExist) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <table className="w-full border-collapse text-[9.5pt]">
        <tbody>
          {view.skillRows.map((row) => (
            <tr key={row.key}>
              <th
                className="w-[28%] py-0.5 pr-2 text-left align-top font-semibold"
                style={{ color: template.muted }}
              >
                {row.label}
              </th>
              <td className="py-0.5 align-top">
                <EditableText path={row.key} value={row.value} placeholder={row.label} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function SkillsChips({
  template,
  view,
  title = DEFAULT_SECTION_TITLES.skills,
}: {
  template: CvTemplate;
  view: CvView;
  title?: string;
}) {
  if (!view.skillsExist) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <div className="space-y-1.5">
        {view.skillRows.map((row) => (
          <div key={row.key} className="text-[9.5pt]">
            <span className="font-semibold" style={{ color: template.muted }}>
              {row.label}:{" "}
            </span>
            <EditableText path={row.key} value={row.value} placeholder={row.label} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function SummaryBlock({
  template,
  summary,
  title = DEFAULT_SECTION_TITLES.summary,
}: {
  template: CvTemplate;
  summary: string;
  title?: string;
}) {
  if (!hasContent(summary)) return null;
  return (
    <section className="mb-3">
      <SectionTitle template={template}>{title}</SectionTitle>
      <EditableText
        as="p"
        multiline
        fillWidth
        path="summary"
        value={summary}
        placeholder="Professional summary"
      />
    </section>
  );
}

type HeaderPhoto = {
  photoUrl?: string;
  photoAlign?: PhotoAlign;
  photoFrame?: PhotoFrame;
};

export function ProfileHeader({
  template,
  data,
  view,
  typography,
  variant = "classic",
}: {
  template: CvTemplate;
  data: {
    fullName: string;
    headline: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    portfolio: string;
  } & HeaderPhoto;
  view: CvView;
  typography?: CvTypography;
  variant?: "classic" | "minimal" | "centered" | "executive" | "compact" | "band" | "sidebar";
}) {
  const name = (
    <EditableText
      as="span"
      path="fullName"
      value={data.fullName || view.name}
      placeholder="Your Name"
    />
  );
  const headline = (
    <EditableText
      path="headline"
      value={data.headline}
      placeholder="Headline"
    />
  );

  const photoUrl = data.photoUrl || "";
  const photoAlign: PhotoAlign = data.photoAlign === "right" ? "right" : "left";
  const photoFrame: PhotoFrame = data.photoFrame || "circle";
  const showPhoto = Boolean(photoUrl);

  const photo = showPhoto ? (
    <ProfilePhoto
      url={photoUrl}
      frame={photoFrame}
      sizePt={variant === "sidebar" ? 64 : variant === "compact" ? 56 : 78}
      accent={template.accent}
    />
  ) : null;

  const withPhotoRow = (body: ReactNode, opts?: { centered?: boolean }) => {
    if (!photo) return body;
    return (
      <div
        className={`flex items-start gap-4 ${
          photoAlign === "right" ? "flex-row-reverse" : "flex-row"
        } ${opts?.centered ? "justify-center" : ""}`}
      >
        {photo}
        <div className={`min-w-0 flex-1 ${opts?.centered ? "text-center" : ""}`}>
          {body}
        </div>
      </div>
    );
  };

  if (variant === "sidebar") {
    return (
      <>
        {photo ? <div className="mb-3">{photo}</div> : null}
        <h1
          className="cv-heading mb-1 text-[16pt] leading-tight"
          style={{
            fontWeight: typography
              ? weightCss(typography.headingWeight)
              : template.nameWeight,
            color: template.sidebarText,
          }}
        >
          {name}
        </h1>
        <p className="mb-4 text-[9pt] opacity-90">{headline}</p>
      </>
    );
  }

  if (variant === "band") {
    return withPhotoRow(
      <>
        <h1
          className="cv-heading mb-1 text-[26pt] leading-none"
          style={{
            fontWeight: typography
              ? weightCss(typography.headingWeight)
              : template.nameWeight,
          }}
        >
          {name}
        </h1>
        <p className="mb-2 text-[11pt] opacity-95">{headline}</p>
        <ContactFields
          data={data}
          template={template}
          className="text-[9.5pt] opacity-90"
          separator="|"
        />
      </>,
    );
  }

  const titleClass =
    variant === "executive"
      ? "mb-2 text-[32pt] leading-none tracking-tight"
      : variant === "compact"
        ? "text-[18pt] leading-none"
        : variant === "centered" || variant === "minimal"
          ? "mb-1 text-[28pt] leading-none"
          : "mb-1 text-[26pt] leading-none tracking-[-0.02em]";

  return (
    <header
      className={
        variant === "centered"
          ? "mb-4"
          : variant === "minimal"
            ? "mb-5 border-b pb-4"
            : variant === "compact"
              ? "mb-2 border-b pb-2"
              : "mb-3"
      }
      style={
        variant === "minimal" || variant === "compact"
          ? { borderColor: template.rule }
          : undefined
      }
    >
      {withPhotoRow(
        <>
          <h1 className={`cv-heading ${titleClass}`} style={NameStyle(template, typography)}>
            {name}
          </h1>
          {variant === "executive" ? (
            <div className="mb-3 h-1 w-24" style={{ backgroundColor: template.accent }} />
          ) : null}
          <p
            className={
              variant === "executive"
                ? "mb-1 text-[12pt] font-medium tracking-wide"
                : variant === "compact"
                  ? "mb-1 text-[10pt] font-semibold"
                  : "mb-1 text-[11pt] font-medium"
            }
            style={{
              color: variant === "centered" ? template.accent : template.muted,
            }}
          >
            {headline}
          </p>
          {variant === "centered" ? (
            <div
              className="mx-auto mb-2 h-0.5 w-16"
              style={{ backgroundColor: template.rule }}
            />
          ) : null}
          <ContactFields
            data={data}
            template={template}
            className={variant === "compact" ? "mt-1 text-[8.5pt]" : "text-[9.5pt]"}
            style={{ color: template.muted }}
            separator="|"
            align={variant === "centered" ? "center" : "start"}
          />
        </>,
        { centered: variant === "centered" },
      )}
    </header>
  );
}
