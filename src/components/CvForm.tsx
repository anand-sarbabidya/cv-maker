import {
  AddButton,
  Field,
  RemoveButton,
  SectionCard,
} from "@/components/Field";
import { PhotoField } from "@/components/PhotoField";
import {
  CvData,
  DEFAULT_SECTION_OPEN,
  SectionKey,
  emptyEducation,
  emptyExperience,
  emptyProject,
  emptyReference,
  getSectionTitle,
  placeholders,
} from "@/lib/cv-types";

type Props = {
  data: CvData;
  onChange: (data: CvData) => void;
};

export function CvForm({ data, onChange }: Props) {
  const set = <K extends keyof CvData>(key: K, value: CvData[K]) =>
    onChange({ ...data, [key]: value });

  const setSectionTitle = (key: SectionKey, title: string) =>
    set("sectionTitles", { ...data.sectionTitles, [key]: title });

  return (
    <div className="space-y-4">
      <SectionCard
        title={getSectionTitle(data, "contact")}
        onTitleChange={(title) => setSectionTitle("contact", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.contact}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="Full name"
            fieldKey="fullName"
            value={data.fullName}
            onChange={(v) => set("fullName", v)}
            placeholder={placeholders.fullName}
          />
          <Field
            label="Headline"
            fieldKey="headline"
            value={data.headline}
            onChange={(v) => set("headline", v)}
            placeholder={placeholders.headline}
            refineKind="headline"
          />
          <Field
            label="Location"
            fieldKey="location"
            value={data.location}
            onChange={(v) => set("location", v)}
            placeholder={placeholders.location}
          />
          <Field
            label="Phone"
            fieldKey="phone"
            value={data.phone}
            onChange={(v) => set("phone", v)}
            placeholder={placeholders.phone}
            type="tel"
          />
          <Field
            label="Email"
            fieldKey="email"
            value={data.email}
            onChange={(v) => set("email", v)}
            placeholder={placeholders.email}
            type="email"
          />
          <Field
            label="LinkedIn"
            fieldKey="linkedin"
            value={data.linkedin}
            onChange={(v) => set("linkedin", v)}
            placeholder={placeholders.linkedin}
          />
          <Field
            label="GitHub"
            fieldKey="github"
            value={data.github}
            onChange={(v) => set("github", v)}
            placeholder={placeholders.github}
          />
          <Field
            label="Portfolio"
            fieldKey="portfolio"
            value={data.portfolio}
            onChange={(v) => set("portfolio", v)}
            placeholder={placeholders.portfolio}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Photo"
        defaultOpen={false}
        hint="Optional. Shown in the A4 preview with your chosen side and frame."
      >
        <PhotoField
          photoUrl={data.photoUrl}
          photoAlign={data.photoAlign}
          photoFrame={data.photoFrame}
          onChange={(next) => onChange({ ...data, ...next })}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "summary")}
        onTitleChange={(title) => setSectionTitle("summary", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.summary}
      >
        <Field
          label="Professional summary"
          fieldKey="summary"
          value={data.summary}
          onChange={(v) => set("summary", v)}
          placeholder={placeholders.summary}
          multiline
          rows={4}
          refineKind="summary"
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "skills")}
        onTitleChange={(title) => setSectionTitle("skills", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.skills}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="Languages"
            fieldKey="languages"
            value={data.languages}
            onChange={(v) => set("languages", v)}
            placeholder={placeholders.languages}
            refineKind="skills"
          />
          <Field
            label="Frontend"
            fieldKey="frontend"
            value={data.frontend}
            onChange={(v) => set("frontend", v)}
            placeholder={placeholders.frontend}
            refineKind="skills"
          />
          <Field
            label="Backend"
            fieldKey="backend"
            value={data.backend}
            onChange={(v) => set("backend", v)}
            placeholder={placeholders.backend}
            refineKind="skills"
          />
          <Field
            label="Data"
            fieldKey="data"
            value={data.data}
            onChange={(v) => set("data", v)}
            placeholder={placeholders.data}
            refineKind="skills"
          />
          <Field
            label="Cloud & DevOps"
            fieldKey="cloud"
            value={data.cloud}
            onChange={(v) => set("cloud", v)}
            placeholder={placeholders.cloud}
            refineKind="skills"
          />
          <Field
            label="Practices"
            fieldKey="practices"
            value={data.practices}
            onChange={(v) => set("practices", v)}
            placeholder={placeholders.practices}
            refineKind="skills"
          />
        </div>
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "experience")}
        onTitleChange={(title) => setSectionTitle("experience", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.experience}
        action={
          <AddButton
            label="+ Add role"
            onClick={() => set("experience", [...data.experience, emptyExperience()])}
          />
        }
      >
        {data.experience.map((item, index) => (
          <div
            key={item.id}
            className="space-y-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--ink)]">Role {index + 1}</p>
              {data.experience.length > 1 ? (
                <RemoveButton
                  onClick={() =>
                    set(
                      "experience",
                      data.experience.filter((e) => e.id !== item.id),
                    )
                  }
                />
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="Job title"
                fieldKey={`experience.${item.id}.title`}
                value={item.title}
                onChange={(v) =>
                  set(
                    "experience",
                    data.experience.map((e) =>
                      e.id === item.id ? { ...e, title: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.expTitle}
              />
              <Field
                label="Company"
                fieldKey={`experience.${item.id}.company`}
                value={item.company}
                onChange={(v) =>
                  set(
                    "experience",
                    data.experience.map((e) =>
                      e.id === item.id ? { ...e, company: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.expCompany}
              />
              <Field
                label="Location"
                fieldKey={`experience.${item.id}.location`}
                value={item.location}
                onChange={(v) =>
                  set(
                    "experience",
                    data.experience.map((e) =>
                      e.id === item.id ? { ...e, location: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.expLocation}
              />
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Start"
                  fieldKey={`experience.${item.id}.start`}
                  value={item.start}
                  onChange={(v) =>
                    set(
                      "experience",
                      data.experience.map((e) =>
                        e.id === item.id ? { ...e, start: v } : e,
                      ),
                    )
                  }
                  placeholder={placeholders.expStart}
                />
                <Field
                  label="End"
                  fieldKey={`experience.${item.id}.end`}
                  value={item.end}
                  onChange={(v) =>
                    set(
                      "experience",
                      data.experience.map((e) =>
                        e.id === item.id ? { ...e, end: v } : e,
                      ),
                    )
                  }
                  placeholder={placeholders.expEnd}
                />
              </div>
            </div>
            <Field
              label="Bullets (one per line)"
              fieldKey={`experience.${item.id}.bullets`}
              value={item.bullets}
              onChange={(v) =>
                set(
                  "experience",
                  data.experience.map((e) =>
                    e.id === item.id ? { ...e, bullets: v } : e,
                  ),
                )
              }
              placeholder={placeholders.expBullets}
              multiline
              rows={4}
              refineKind="bullets"
              hint="Lead with action verbs and numbers where you can. Click Refine with AI for suggestions."
            />
          </div>
        ))}
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "projects")}
        onTitleChange={(title) => setSectionTitle("projects", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.projects}
        action={
          <AddButton
            label="+ Add project"
            onClick={() => set("projects", [...data.projects, emptyProject()])}
          />
        }
      >
        {data.projects.map((item, index) => (
          <div
            key={item.id}
            className="space-y-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--ink)]">Project {index + 1}</p>
              {data.projects.length > 1 ? (
                <RemoveButton
                  onClick={() =>
                    set(
                      "projects",
                      data.projects.filter((p) => p.id !== item.id),
                    )
                  }
                />
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="Name"
                fieldKey={`projects.${item.id}.name`}
                value={item.name}
                onChange={(v) =>
                  set(
                    "projects",
                    data.projects.map((p) =>
                      p.id === item.id ? { ...p, name: v } : p,
                    ),
                  )
                }
                placeholder={placeholders.projName}
              />
              <Field
                label="Live link"
                fieldKey={`projects.${item.id}.link`}
                value={item.link}
                onChange={(v) =>
                  set(
                    "projects",
                    data.projects.map((p) =>
                      p.id === item.id ? { ...p, link: v } : p,
                    ),
                  )
                }
                placeholder={placeholders.projLink}
              />
              <Field
                label="GitHub"
                fieldKey={`projects.${item.id}.github`}
                value={item.github}
                onChange={(v) =>
                  set(
                    "projects",
                    data.projects.map((p) =>
                      p.id === item.id ? { ...p, github: v } : p,
                    ),
                  )
                }
                placeholder={placeholders.projGithub}
              />
              <Field
                label="One-line description"
                fieldKey={`projects.${item.id}.description`}
                value={item.description}
                onChange={(v) =>
                  set(
                    "projects",
                    data.projects.map((p) =>
                      p.id === item.id ? { ...p, description: v } : p,
                    ),
                  )
                }
                placeholder={placeholders.projDescription}
                refineKind="description"
              />
            </div>
            <Field
              label="Highlights (one per line)"
              fieldKey={`projects.${item.id}.bullets`}
              value={item.bullets}
              onChange={(v) =>
                set(
                  "projects",
                  data.projects.map((p) =>
                    p.id === item.id ? { ...p, bullets: v } : p,
                  ),
                )
              }
              placeholder={placeholders.projBullets}
              multiline
              rows={3}
              refineKind="bullets"
            />
          </div>
        ))}
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "education")}
        onTitleChange={(title) => setSectionTitle("education", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.education}
        action={
          <AddButton
            label="+ Add education"
            onClick={() => set("education", [...data.education, emptyEducation()])}
          />
        }
      >
        {data.education.map((item, index) => (
          <div
            key={item.id}
            className="space-y-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--ink)]">
                Education {index + 1}
              </p>
              {data.education.length > 1 ? (
                <RemoveButton
                  onClick={() =>
                    set(
                      "education",
                      data.education.filter((e) => e.id !== item.id),
                    )
                  }
                />
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="Degree"
                fieldKey={`education.${item.id}.degree`}
                value={item.degree}
                onChange={(v) =>
                  set(
                    "education",
                    data.education.map((e) =>
                      e.id === item.id ? { ...e, degree: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.eduDegree}
              />
              <Field
                label="School"
                fieldKey={`education.${item.id}.school`}
                value={item.school}
                onChange={(v) =>
                  set(
                    "education",
                    data.education.map((e) =>
                      e.id === item.id ? { ...e, school: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.eduSchool}
              />
              <Field
                label="Location"
                fieldKey={`education.${item.id}.location`}
                value={item.location}
                onChange={(v) =>
                  set(
                    "education",
                    data.education.map((e) =>
                      e.id === item.id ? { ...e, location: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.eduLocation}
              />
              <Field
                label="Year"
                fieldKey={`education.${item.id}.year`}
                value={item.year}
                onChange={(v) =>
                  set(
                    "education",
                    data.education.map((e) =>
                      e.id === item.id ? { ...e, year: v } : e,
                    ),
                  )
                }
                placeholder={placeholders.eduYear}
              />
            </div>
            <Field
              label="Details (optional)"
              fieldKey={`education.${item.id}.details`}
              value={item.details}
              onChange={(v) =>
                set(
                  "education",
                  data.education.map((e) =>
                    e.id === item.id ? { ...e, details: v } : e,
                  ),
                )
              }
              placeholder={placeholders.eduDetails}
              refineKind="details"
            />
          </div>
        ))}
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "certifications")}
        onTitleChange={(title) => setSectionTitle("certifications", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.certifications}
        hint="Industry credentials (e.g., AWS, PMP, Coursera specializations)."
      >
        <Field
          label="Certifications & licenses (one per line)"
          fieldKey="certifications"
          value={data.certifications}
          onChange={(v) => set("certifications", v)}
          placeholder={placeholders.certifications}
          multiline
          rows={3}
          refineKind="certifications"
        />
      </SectionCard>

      <p className="pt-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        Academic / research
      </p>

      <SectionCard
        title={getSectionTitle(data, "researchInterests")}
        onTitleChange={(title) => setSectionTitle("researchInterests", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.researchInterests}
        hint="Specific domains or subfields you focus on."
      >
        <Field
          label="Research interests"
          fieldKey="researchInterests"
          value={data.researchInterests}
          onChange={(v) => set("researchInterests", v)}
          placeholder={placeholders.researchInterests}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "publications")}
        onTitleChange={(title) => setSectionTitle("publications", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.publications}
        hint="Journal articles, conference proceedings, and preprints (one per line)."
      >
        <Field
          label="Publications / peer-reviewed papers"
          fieldKey="publications"
          value={data.publications}
          onChange={(v) => set("publications", v)}
          placeholder={placeholders.publications}
          multiline
          rows={5}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "researchExperience")}
        onTitleChange={(title) => setSectionTitle("researchExperience", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.researchExperience}
        hint="Lab affiliations, thesis work, or research assistantships."
      >
        <Field
          label="Research experience"
          fieldKey="researchExperience"
          value={data.researchExperience}
          onChange={(v) => set("researchExperience", v)}
          placeholder={placeholders.researchExperience}
          multiline
          rows={4}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "teachingExperience")}
        onTitleChange={(title) => setSectionTitle("teachingExperience", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.teachingExperience}
        hint="Courses assisted (TA), guest lectures, or students mentored."
      >
        <Field
          label="Teaching / mentorship"
          fieldKey="teachingExperience"
          value={data.teachingExperience}
          onChange={(v) => set("teachingExperience", v)}
          placeholder={placeholders.teachingExperience}
          multiline
          rows={4}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "grants")}
        onTitleChange={(title) => setSectionTitle("grants", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.grants}
        hint="Funded awards, stipends, and competitive scholarships."
      >
        <Field
          label="Grants, fellowships & scholarships"
          fieldKey="grants"
          value={data.grants}
          onChange={(v) => set("grants", v)}
          placeholder={placeholders.grants}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "presentations")}
        onTitleChange={(title) => setSectionTitle("presentations", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.presentations}
        hint="Conference talks, workshops, and poster sessions."
      >
        <Field
          label="Presentations & posters"
          fieldKey="presentations"
          value={data.presentations}
          onChange={(v) => set("presentations", v)}
          placeholder={placeholders.presentations}
          multiline
          rows={4}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "academicService")}
        onTitleChange={(title) => setSectionTitle("academicService", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.academicService}
        hint="Reviewing for journals/conferences or organizing workshops."
      >
        <Field
          label="Academic service / peer review"
          fieldKey="academicService"
          value={data.academicService}
          onChange={(v) => set("academicService", v)}
          placeholder={placeholders.academicService}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "references")}
        onTitleChange={(title) => setSectionTitle("references", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.references}
        hint="Names, titles, affiliations, and contact details of referees."
        action={
          <AddButton
            label="+ Add reference"
            onClick={() => set("references", [...data.references, emptyReference()])}
          />
        }
      >
        {data.references.map((item, index) => (
          <div
            key={item.id}
            className="space-y-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--ink)]">
                Reference {index + 1}
              </p>
              {data.references.length > 1 ? (
                <RemoveButton
                  onClick={() =>
                    set(
                      "references",
                      data.references.filter((r) => r.id !== item.id),
                    )
                  }
                />
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="Name"
                fieldKey={`references.${item.id}.name`}
                value={item.name}
                onChange={(v) =>
                  set(
                    "references",
                    data.references.map((r) =>
                      r.id === item.id ? { ...r, name: v } : r,
                    ),
                  )
                }
                placeholder={placeholders.refName}
              />
              <Field
                label="Title"
                fieldKey={`references.${item.id}.title`}
                value={item.title}
                onChange={(v) =>
                  set(
                    "references",
                    data.references.map((r) =>
                      r.id === item.id ? { ...r, title: v } : r,
                    ),
                  )
                }
                placeholder={placeholders.refTitle}
              />
              <Field
                label="Affiliation"
                fieldKey={`references.${item.id}.affiliation`}
                value={item.affiliation}
                onChange={(v) =>
                  set(
                    "references",
                    data.references.map((r) =>
                      r.id === item.id ? { ...r, affiliation: v } : r,
                    ),
                  )
                }
                placeholder={placeholders.refAffiliation}
              />
              <Field
                label="Contact"
                fieldKey={`references.${item.id}.contact`}
                value={item.contact}
                onChange={(v) =>
                  set(
                    "references",
                    data.references.map((r) =>
                      r.id === item.id ? { ...r, contact: v } : r,
                    ),
                  )
                }
                placeholder={placeholders.refContact}
              />
            </div>
          </div>
        ))}
      </SectionCard>

      <p className="pt-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        Optional · industry & general
      </p>

      <SectionCard
        title={getSectionTitle(data, "honors")}
        onTitleChange={(title) => setSectionTitle("honors", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.honors}
        hint="Dean’s list, hackathon wins, or company recognition."
      >
        <Field
          label="Honors & awards"
          fieldKey="honors"
          value={data.honors}
          onChange={(v) => set("honors", v)}
          placeholder={placeholders.honors}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "leadership")}
        onTitleChange={(title) => setSectionTitle("leadership", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.leadership}
        hint="Club roles, event organization, or student societies."
      >
        <Field
          label="Leadership & extracurricular"
          fieldKey="leadership"
          value={data.leadership}
          onChange={(v) => set("leadership", v)}
          placeholder={placeholders.leadership}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "patents")}
        onTitleChange={(title) => setSectionTitle("patents", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.patents}
        hint="Granted or pending patents."
      >
        <Field
          label="Patents"
          fieldKey="patents"
          value={data.patents}
          onChange={(v) => set("patents", v)}
          placeholder={placeholders.patents}
          multiline
          rows={3}
        />
      </SectionCard>

      <SectionCard
        title={getSectionTitle(data, "volunteer")}
        onTitleChange={(title) => setSectionTitle("volunteer", title)}
        defaultOpen={DEFAULT_SECTION_OPEN.volunteer}
        hint="Community service or pro-bono technical work."
      >
        <Field
          label="Volunteer experience"
          fieldKey="volunteer"
          value={data.volunteer}
          onChange={(v) => set("volunteer", v)}
          placeholder={placeholders.volunteer}
          multiline
          rows={3}
        />
      </SectionCard>
    </div>
  );
}