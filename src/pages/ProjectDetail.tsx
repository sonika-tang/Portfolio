import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ProjectResults } from "@/components/ProjectResults";
import { LeadShot, ProjectShots } from "@/components/ProjectShots";
import { briefs } from "@/data/briefs";
import { architectures } from "@/data/architecture";
import { getProject, allProjects, type Project } from "@/data/projects";

/** A numbered section, the core unit of the case study. */
function Chapter({
  n,
  title,
  wide,
  children,
}: {
  n: string;
  title: string;
  /** Use the full column, for diagrams and grids */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="grid gap-x-12 gap-y-6 border-t border-line py-12 md:grid-cols-[10rem_minmax(0,1fr)]">
        <div className="flex items-baseline gap-4 md:flex-col md:gap-2">
          <span className="font-mono text-[0.8rem] text-ink-3">{n}</span>
          <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-3">
            {title}
          </h2>
        </div>
        <div className={wide ? "min-w-0" : "max-w-prose"}>{children}</div>
      </section>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  if (!project) return <Navigate to="/projects" replace />;

  const idx = allProjects.findIndex((p) => p.slug === project.slug);
  const next: Project = allProjects[(idx + 1) % allProjects.length];

  const brief = briefs[project.slug];
  const diagram = architectures[project.slug];

  // Concise chapters, with visuals where they help. Empty optional ones are skipped.
  const chapters: { title: string; node: React.ReactNode; wide?: boolean }[] = [
    {
      title: "Overview",
      wide: true,
      node: (
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {[
            { k: "Problem", v: brief?.problem ?? project.problem },
            { k: "Solution", v: brief?.solution ?? project.solution },
          ].map((o) => (
            <div key={o.k}>
              <dt className="text-[1.02rem] font-semibold text-ink">{o.k}</dt>
              <dd className="mt-2 text-[1.05rem] leading-relaxed text-ink-2 text-pretty">{o.v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    { title: "Features", wide: true, node: <FeatureGrid features={project.features} /> },
  ];

  if (diagram)
    chapters.push({ title: "Architecture", wide: true, node: <ArchitectureDiagram architecture={diagram} /> });

  if (brief?.steps?.length)
    chapters.push({
      title: "How it works",
      wide: true,
      node: (
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {brief.steps.map((s, i) => (
            <li key={s.title} className="border-t border-line-2 pt-4">
              <span className="font-mono text-[0.8rem] tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[1.02rem] font-semibold leading-snug text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2 text-pretty">{s.detail}</p>
            </li>
          ))}
        </ol>
      ),
    });

  if (brief?.decisions?.length)
    chapters.push({
      title: "Key decisions",
      wide: true,
      node: (
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {brief.decisions.map((d) => (
            <li key={d.choice} className="border-t border-line-2 pt-4">
              <h3 className="text-[1.02rem] font-semibold leading-snug text-ink">{d.choice}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2 text-pretty">{d.why}</p>
            </li>
          ))}
        </ul>
      ),
    });

  chapters.push({
    title: "My contribution",
    wide: true,
    node: (
      <>
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {project.contribution.map((c, i) => (
            <li key={c} className="flex items-baseline gap-4 border-t border-line py-4">
              <span className="font-mono text-[0.8rem] tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[1.02rem] leading-relaxed text-ink">{c}</span>
            </li>
          ))}
        </ol>
        {brief?.team && <p className="mt-6 max-w-prose text-[0.95rem] leading-relaxed text-ink-3">{brief.team}</p>}
      </>
    ),
  });

  if (brief?.results) chapters.push({ title: "Results", wide: true, node: <ProjectResults results={brief.results} /> });

  chapters.push({
    title: "Reflection",
    wide: true,
    node: (
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {[
          { k: "What was hard", items: project.challenges },
          { k: "What I learned", items: project.lessons },
        ].map((col) => (
          <div key={col.k}>
            <h3 className="text-[1.02rem] font-semibold text-ink">{col.k}</h3>
            <ul className="mt-4">
              {col.items.slice(0, 3).map((item) => (
                <li key={item} className="border-t border-line py-3.5 text-[0.98rem] leading-relaxed text-ink-2 text-pretty">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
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

      <LeadShot key={project.slug} shot={project.gallery[0]} title={project.title} />

      {/* ── Narrative chapters ──────────────────────── */}
      <div className="measure mt-16">
        {chapters.map((c, i) => (
          <Chapter key={c.title} n={String(i + 1).padStart(2, "0")} title={c.title} wide={c.wide}>
            {c.node}
          </Chapter>
        ))}
      </div>

      <ProjectShots key={`${project.slug}-shots`} shots={project.gallery.slice(1)} />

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
