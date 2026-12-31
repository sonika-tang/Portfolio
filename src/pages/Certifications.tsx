import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { badges, certifications } from "@/data/certifications";

const linkClass = "a-underline text-[0.95rem] text-ink";

export default function Certifications() {
  return (
    <>
      <Seo
        title="Certifications"
        description="Certificates from self-study courses in quantum computing, applied AI, sustainable development and space sustainability."
        path="/certifications"
      />
      <PageHeader
        index="Certifications"
        eyebrow="Self-study"
        title="What I learned?"
        description="Courses I chose and finished in my own time, outside of university."
      />

      <section className="measure" aria-label="Certificates">
        <ol>
          {certifications.map((c, i) => (
            <li key={c.id} className="border-b border-line">
              <Reveal>
                <article className="grid items-center gap-x-14 gap-y-7 py-10 sm:py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                  <a
                    href={c.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open certificate: ${c.title}`}
                    className="focus-ring group block overflow-hidden border border-line bg-paper-2"
                  >
                    <Media
                      src={c.image}
                      alt={`${c.title} certificate, ${c.issuer}`}
                      caption={c.title}
                      aspect="aspect-[4/3]"
                      className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </a>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.8rem] tabular-nums text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="label">{c.topic}</span>
                      <span className="ml-auto shrink-0 font-mono text-[0.8rem] text-ink-3">{c.date}</span>
                    </div>
                    <h2 className="mt-4 text-title font-semibold tracking-tight text-ink text-balance">{c.title}</h2>
                    <p className="mt-2 text-[0.95rem] text-ink-3">{c.issuer}</p>
                    <p className="mt-4 max-w-prose text-[1rem] leading-relaxed text-ink-2 text-pretty">{c.description}</p>
                    {c.project && (
                      <p className="mt-3 text-[0.95rem] text-ink-2">
                        Related project:{" "}
                        <Link to={`/projects/${c.project.slug}`} className={linkClass}>
                          {c.project.title}
                        </Link>
                      </p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
                      <a href={c.file} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        View certificate ↗
                      </a>
                      {c.verifyUrl && (
                        <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          Verify ↗
                        </a>
                      )}
                      {c.courseUrl && (
                        <a href={c.courseUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          Course page ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {badges.length > 0 && (
        <section className="measure mt-24" aria-labelledby="badges-heading">
          <h2 id="badges-heading" className="text-title font-semibold tracking-tight text-ink">
            Badges
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {badges.map((b) => (
              <li key={b.id}>
                <img src={b.image} alt={`${b.title} badge`} loading="lazy" className="h-28 w-28 object-contain" />
                <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-ink">{b.title}</h3>
                <p className="mt-1 text-[0.85rem] text-ink-3">
                  {b.issuer} · {b.date}
                </p>
                {b.verifyUrl && (
                  <a href={b.verifyUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2 inline-block`}>
                    Verify ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
