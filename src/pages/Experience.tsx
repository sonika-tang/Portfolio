import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { experiences, type Experience } from "@/data/experience";

const typeLabel: Record<Experience["type"], string> = {
  internship: "Internship",
  leadership: "Leadership",
  volunteer: "Volunteer",
  education: "Education",
};

function ExperienceEntry({ exp, n }: { exp: Experience; n: string }) {
  return (
    <Reveal>
      <article className="border-t border-line pt-12">
        {/* Header row */}
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-[12rem_1fr]">
          <div className="flex items-baseline gap-4 md:flex-col md:gap-3">
            <span className="font-mono text-[0.8rem] text-ink-3">{n}</span>
            <span className="label">{typeLabel[exp.type]}</span>
            <span className="font-mono text-[0.82rem] text-ink-3">{exp.period}</span>
            <span className="text-[0.85rem] text-ink-3">{exp.location}</span>
          </div>
          <div className="max-w-prose">
            <h2 className="text-title font-semibold tracking-tight text-ink">{exp.role}</h2>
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
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Responsibilities
              </h3>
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
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  Results
                </h3>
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
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Challenges
              </h3>
            </div>
            <ol className="max-w-prose space-y-7">
              {exp.challenges.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[auto_1fr] gap-x-5">
                  <span className="font-mono text-[0.8rem] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-[1.05rem] font-semibold leading-snug text-ink">{c.title}</h4>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2">{c.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Lessons + gallery */}
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-[12rem_1fr]">
          <div />
          <div className="grid max-w-prose gap-10 lg:grid-cols-[1fr_1fr]">
            {exp.lessons.length > 0 && (
              <div>
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  What I took from it
                </h3>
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
                <Media key={i} src={g.src} alt={g.caption} caption={g.caption} pending={g.pending} aspect={g.aspect ?? "aspect-[30/10]"} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience"
        description="Professional, leadership and volunteer experience — including a remote internship with a Japanese software company."
        path="/experience"
      />
      <PageHeader
        index="Experience"
        eyebrow="Where I've worked & led"
        title="From a student to engineer."
        description="My experience runs on two tracks — engineering and leadership — and they reinforce each other. Here's each role, honestly, with what it asked of me and what I learned."
      />

      <section className="measure mt-16 space-y-20">
        {experiences.map((exp, i) => (
          <ExperienceEntry key={exp.id} exp={exp} n={String(i + 1).padStart(2, "0")} />
        ))}
      </section>
    </>
  );
}
