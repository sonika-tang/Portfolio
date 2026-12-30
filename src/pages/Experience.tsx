import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { awards, experiences, type Experience } from "@/data/experience";

/** Page sections, in display order. Entries keep their order from the data file. */
const sections: { id: string; title: string; label: string; types: Experience["type"][] }[] = [
  { id: "work", title: "Work Experience", label: "Internship", types: ["internship"] },
  { id: "leadership", title: "Leadership", label: "Leading & mentoring", types: ["leadership"] },
  { id: "volunteering", title: "Volunteering", label: "Community & events", types: ["volunteer"] },
];

const jumpLinks = [...sections.map(({ id, title }) => ({ id, title })), { id: "award", title: "Award" }];

function SectionHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <Reveal>
      <div className="border-t border-line pt-10">
        <span className="label">{label}</span>
        <h2 id={`${id}-heading`} className="mt-4 text-display font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}

function ExperienceEntry({ exp, n, first }: { exp: Experience; n: string; first: boolean }) {
  return (
    <Reveal>
      <article className={first ? undefined : "border-t border-line pt-12"}>
        {/* Header row */}
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-[12rem_1fr]">
          <div className="flex items-baseline gap-4 md:flex-col md:gap-3">
            <span className="font-mono text-[0.8rem] text-ink-3">{n}</span>
            <span className="font-mono text-[0.82rem] text-ink-3">{exp.period}</span>
            <span className="text-[0.85rem] text-ink-3">{exp.location}</span>
          </div>
          <div className="max-w-prose">
            <h3 className="text-title font-semibold tracking-tight text-ink">{exp.role}</h3>
            <div className="mt-1 text-[1.05rem] text-ink-2">{exp.company}</div>
            <p className="mt-6 text-lg leading-relaxed text-ink-2 text-pretty">{exp.overview}</p>
            <p className="mt-5 text-[0.85rem] text-ink-3">{exp.tech.join(" · ")}</p>
          </div>
        </div>

        {/* Detail columns */}
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-[12rem_1fr]">
          <div />
          <div className="grid max-w-prose gap-x-10 gap-y-10 sm:grid-cols-2">
            <div>
              <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Responsibilities
              </h4>
              <ul className="mt-4 space-y-2.5">
                {exp.responsibilities.map((r) => (
                  <li key={r} className="border-t border-line pt-2.5 text-[0.96rem] leading-relaxed text-ink-2">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            {exp.results.length > 0 && (
              <div>
                <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  Results
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {exp.results.map((a) => (
                    <li key={a} className="border-t border-line pt-2.5 text-[0.96rem] leading-relaxed text-ink-2">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Challenges — narrative blocks */}
        {exp.challenges.length > 0 && (
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-[12rem_1fr]">
            <div className="hidden md:block">
              <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Challenges
              </h4>
            </div>
            <ol className="max-w-prose space-y-7">
              {exp.challenges.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[auto_1fr] gap-x-5">
                  <span className="font-mono text-[0.8rem] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h5 className="text-[1.05rem] font-semibold leading-snug text-ink">{c.title}</h5>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2">{c.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Lessons + gallery */}
        {(exp.lessons.length > 0 || (exp.gallery ?? []).length > 0) && (
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-[12rem_1fr]">
            <div />
            <div className="grid max-w-prose gap-10 lg:grid-cols-[1fr_1fr]">
              {exp.lessons.length > 0 && (
                <div>
                  <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                    What I took from it
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {exp.lessons.map((l) => (
                      <li key={l} className="text-[1rem] leading-relaxed text-ink-2">
                        — {l}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className={exp.lessons.length > 0 ? "space-y-4" : "grid gap-4 sm:grid-cols-2 lg:col-span-2"}>
                {(exp.gallery ?? []).map((g, i) => (
                  // A set aspect keeps its own height; otherwise the photo fills the column.
                  <div key={i} className={g.aspect ? undefined : "h-full"}>
                    <Media src={g.src} alt={g.caption} caption={g.caption} pending={g.pending} aspect={g.aspect ?? "aspect-[30/10]"} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience & Award"
        description="Award, professional, leadership and volunteer experience — including a remote internship with a Japanese software company."
        path="/experience"
      />
      <PageHeader
        index="Experience & Award"
        eyebrow="Where I've worked & led"
        title="From a student to engineer."
        description="My experience runs on two tracks — engineering and leadership — and they reinforce each other. Here's each role, honestly, with what it asked of me and what I learned."
      />

      {/* Jump links */}
      <nav aria-label="On this page" className="measure mt-8">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {jumpLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="a-underline text-[0.95rem] text-ink">
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {sections.map((sec, si) => {
        const items = experiences.filter((e) => sec.types.includes(e.type));
        if (items.length === 0) return null;
        return (
          <section
            key={sec.id}
            id={sec.id}
            aria-labelledby={`${sec.id}-heading`}
            className={`measure scroll-mt-20 ${si === 0 ? "mt-16" : "mt-26 sm:mt-38"}`}
          >
            <SectionHeading id={sec.id} label={sec.label} title={sec.title} />
            <div className="mt-14 space-y-20">
              {items.map((exp, i) => (
                <ExperienceEntry key={exp.id} exp={exp} n={String(i + 1).padStart(2, "0")} first={i === 0} />
              ))}
            </div>
          </section>
        );
      })}

      <section id="award" className="measure mt-26 scroll-mt-20 sm:mt-38" aria-labelledby="award-heading">
        <SectionHeading id="award" label="Recognition" title="Award" />

        <div className="mt-12 space-y-16">
          {awards.map((a) => (
            <Reveal key={a.id}>
              <article className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
                <div>
                  <Media src={a.image.src} alt={a.image.caption} caption={a.image.caption} aspect="aspect-[3/2]" />
                </div>
                <div className="max-w-prose">
                  <span className="font-mono text-[0.82rem] text-accent">{a.date}</span>
                  <h3 className="mt-3 text-title font-semibold tracking-tight text-ink text-balance">{a.title}</h3>
                  <div className="mt-2 text-[1.05rem] text-ink-2">{a.org}</div>
                  <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2 text-pretty">{a.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
