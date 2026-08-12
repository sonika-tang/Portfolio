import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, allProjects, type Project } from "@/data/projects";

/** A numbered narrative section — the core unit of the case study. */
function Chapter({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="grid gap-x-12 gap-y-4 border-t border-line py-12 md:grid-cols-[10rem_1fr]">
        <div className="flex items-baseline gap-4 md:flex-col md:gap-2">
          <span className="font-mono text-[0.8rem] text-ink-3">{n}</span>
          <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
            {title}
          </h2>
        </div>
        <div className="max-w-prose">{children}</div>
      </section>
    </Reveal>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-relaxed text-ink-2 text-pretty">{children}</p>;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  if (!project) return <Navigate to="/projects" replace />;

  const idx = allProjects.findIndex((p) => p.slug === project.slug);
  const next: Project = allProjects[(idx + 1) % allProjects.length];

  // Build the ordered chapter list, skipping empty optional ones.
  const chapters: { title: string; node: React.ReactNode }[] = [];
  chapters.push({ title: "Overview", node: <Prose>{project.overview}</Prose> });
  chapters.push({ title: "The problem", node: <Prose>{project.problem}</Prose> });
  if (project.research) chapters.push({ title: "Research", node: <Prose>{project.research}</Prose> });
  if (project.design) chapters.push({ title: "Design", node: <Prose>{project.design}</Prose> });

  if (project.decisions?.length)
    chapters.push({
      title: "Design decisions",
      node: (
        <ol className="space-y-8">
          {project.decisions.map((d, i) => (
            <li key={d.choice} className="grid grid-cols-[auto_1fr] gap-x-5">
              <span className="font-mono text-[0.8rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[1.1rem] font-semibold leading-snug text-ink">{d.choice}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-ink-2">{d.why}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    });

  chapters.push({ title: "The solution", node: <Prose>{project.solution}</Prose> });

  chapters.push({
    title: "Features",
    node: (
      <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
        {project.features.map((f) => (
          <li key={f} className="border-t border-line pt-3 text-[0.98rem] leading-relaxed text-ink-2">
            {f}
          </li>
        ))}
      </ul>
    ),
  });

  if (project.architecture)
    chapters.push({
      title: "Architecture",
      node: (
        <>
          <Prose>{project.architecture}</Prose>
          {project.database && <p className="mt-5 text-[0.98rem] leading-relaxed text-ink-2">{project.database}</p>}
        </>
      ),
    });

  if (project.implementation)
    chapters.push({ title: "Implementation", node: <Prose>{project.implementation}</Prose> });

  chapters.push({
    title: "My contribution",
    node: (
      <ul className="space-y-3">
        {project.contribution.map((c) => (
          <li key={c} className="text-[1.02rem] leading-relaxed text-ink-2">
            {c}
          </li>
        ))}
      </ul>
    ),
  });

  chapters.push({
    title: "Challenges",
    node: (
      <ul className="space-y-3">
        {project.challenges.map((c) => (
          <li key={c} className="text-[1.02rem] leading-relaxed text-ink-2">
            {c}
          </li>
        ))}
      </ul>
    ),
  });

  if (project.results) chapters.push({ title: "Results", node: <Prose>{project.results}</Prose> });

  chapters.push({
    title: "Lessons learned",
    node: (
      <ul className="space-y-3">
        {project.lessons.map((l) => (
          <li key={l} className="text-[1.02rem] leading-relaxed text-ink-2">
            {l}
          </li>
        ))}
      </ul>
    ),
  });

  return (
    <>
      <Seo title={project.title} description={project.summary} path={`/projects/${project.slug}`} />

      {/* ── Title block ─────────────────────────────── */}
      <div className="measure pt-16 sm:pt-20">
        <Link
          to="/projects"
          className="focus-ring group inline-flex items-center gap-2 text-[0.9rem] text-ink-3 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Work
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mt-12 label">{project.indexNote}</p>
          <h1 className="mt-6 max-w-4xl text-display font-semibold text-ink text-balance">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2 text-pretty">
            {project.subtitle}
          </p>
        </motion.div>

        {/* Meta row */}
        <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
          {[
            { k: "Role", v: project.role },
            { k: "Timeline", v: project.period },
            { k: "Category", v: project.category },
            { k: "Type", v: project.status.charAt(0).toUpperCase() + project.status.slice(1) },
          ].map((m) => (
            <div key={m.k}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-2 text-[0.95rem] text-ink">{m.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-[0.85rem] text-ink-3">
          {project.tech.map((t, i) => (
            <span key={t}>
              {t}
              {i < project.tech.length - 1 && <span className="ml-2 text-line-2">·</span>}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="a-underline inline-flex items-center gap-1 text-[0.95rem] text-ink"
              >
                {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* ── Lead image ──────────────────────────────── */}
      <div className="measure mt-16">
        <Media
          src={project.gallery[0]?.src}
          alt={`${project.title} — lead image`}
          caption={project.gallery[0]?.caption ?? "Lead image"}
          pending={project.gallery[0]?.pending}
          aspect="aspect-[16/9]"
        />
      </div>

      {/* ── Narrative chapters ──────────────────────── */}
      <div className="measure mt-16">
        {chapters.map((c, i) => (
          <Chapter key={c.title} n={String(i + 1).padStart(2, "0")} title={c.title}>
            {c.node}
          </Chapter>
        ))}

        {/* Development timeline */}
        {project.timeline && (
          <Chapter n={String(chapters.length + 1).padStart(2, "0")} title="Timeline">
            <ol className="space-y-6">
              {project.timeline.map((t) => (
                <li key={t.date} className="grid grid-cols-[7rem_1fr] gap-4">
                  <span className="font-mono text-[0.8rem] text-ink-3">{t.date}</span>
                  <div>
                    <div className="text-[1rem] font-semibold text-ink">{t.title}</div>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{t.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Chapter>
        )}
      </div>

      {/* ── Gallery ─────────────────────────────────── */}
      <section className="measure mt-16 border-t border-line pt-16">
        <span className="label">Screens &amp; gallery</span>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {project.gallery.map((g, i) => (
            <Media
              key={i}
              src={g.src}
              alt={g.caption}
              caption={g.caption}
              pending={g.pending}
              aspect={i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}
            />
          ))}
        </div>
      </section>

      {/* ── Next ────────────────────────────────────── */}
      <section className="measure mt-24">
        <Link to={`/projects/${next.slug}`} className="focus-ring group block border-t border-line pt-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="label">Next case study</span>
              <div className="mt-3 text-title font-semibold tracking-tight text-ink transition-colors group-hover:text-ink-2">
                {next.title}
              </div>
              <p className="mt-2 max-w-xl text-[0.95rem] text-ink-2">{next.indexNote}</p>
            </div>
            <ArrowUpRight className="h-6 w-6 shrink-0 text-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </div>
        </Link>
      </section>
    </>
  );
}
