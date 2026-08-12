import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { education, languages, skillGroups, references } from "@/data/about";
import { experiences } from "@/data/experience";
import { allProjects } from "@/data/projects";

function Entry({
  title,
  subtitle,
  period,
  detail,
}: {
  title: string;
  subtitle: string;
  period: string;
  detail?: string;
}) {
  return (
    <li className="grid grid-cols-[1fr] gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[9rem_1fr]">
      <div className="font-mono text-[0.8rem] text-ink-3">{period}</div>
      <div className="max-w-prose">
        <h3 className="text-[1.1rem] font-semibold text-ink">{title}</h3>
        <div className="text-[0.95rem] text-ink-2">{subtitle}</div>
        {detail && <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">{detail}</p>}
      </div>
    </li>
  );
}

function Block({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="mt-20 first:mt-0">
        <div className="flex items-baseline gap-4">
          <span className="label">{label}</span>
        </div>
        <h2 className="mt-3 text-title font-semibold tracking-tight">{title}</h2>
        <div className="mt-8">{children}</div>
      </section>
    </Reveal>
  );
}

export default function Resume() {
  return (
    <>
      <Seo title="Résumé" description="Interactive résumé of Tang Sonika — education, experience, projects and skills." path="/resume" />
      <PageHeader
        index="Résumé"
        eyebrow="Curriculum vitae"
        title="The whole picture, on one page."
        description="An interactive version of my CV. Prefer paper? The PDF is a click away."
      />

      <section className="measure mt-12">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="a-underline text-[0.98rem] text-ink">
            Download PDF résumé →
          </a>
          <a href={`mailto:${site.email}`} className="a-underline text-[0.98rem] text-ink">
            {site.email}
          </a>
          <span className="text-[0.98rem] text-ink-3">{site.phone}</span>
          <span className="text-[0.98rem] text-ink-3">{site.location}</span>
        </div>
      </section>

      <section className="measure mt-16 border-t border-line pt-4">
        <Block label="01" title="Experience">
          <ul>
            {experiences.map((e) => (
              <Entry key={e.id} title={e.role} subtitle={e.company} period={e.period} detail={e.summary} />
            ))}
          </ul>
        </Block>

        <Block label="02" title="Education">
          <ul>
            {education.map((e) => (
              <Entry key={e.school} title={e.degree} subtitle={e.school} period={e.period} detail={e.detail} />
            ))}
          </ul>
        </Block>

        <Block label="03" title="Selected projects">
          <ul>
            {allProjects.slice(0, 6).map((p) => (
              <Entry key={p.slug} title={p.title} subtitle={`${p.role} · ${p.category}`} period={p.period} detail={p.summary} />
            ))}
          </ul>
        </Block>

        <Block label="04" title="Skills">
          <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.category}>
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">{g.category}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
                  {g.skills.map((s) => s.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="05" title="Languages">
          <ul className="max-w-md">
            {languages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between border-b border-line py-3">
                <span className="text-[1.05rem] text-ink">{l.name}</span>
                <span className="text-[0.92rem] text-ink-3">{l.level}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="06" title="References">
          <div className="grid gap-10 sm:grid-cols-2">
            {references.map((r) => (
              <div key={r.name} className="border-t border-line pt-5">
                <div className="text-[1.05rem] font-semibold text-ink">{r.name}</div>
                <div className="text-[0.92rem] text-ink-2">{r.role}</div>
                <div className="mt-2 text-[0.9rem] text-ink-3">{r.email}</div>
                <div className="text-[0.9rem] text-ink-3">{r.phone}</div>
              </div>
            ))}
          </div>
        </Block>
      </section>
    </>
  );
}
