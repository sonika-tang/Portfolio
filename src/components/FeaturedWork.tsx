import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Media } from "@/components/ui/Media";
import type { Project } from "@/data/projects";

/**
 * Featured work — full-width editorial entries, alternating image side.
 * Not cards: a large plate, a short read, the stack, the impact, and a way in.
 */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-24 sm:space-y-32">
      {projects.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <motion.article
            key={p.slug}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-2"
          >
            {/* Plate */}
            <Link
              to={`/projects/${p.slug}`}
              aria-label={`${p.title} case study`}
              className={`focus-ring group block overflow-hidden ${flip ? "lg:order-2" : ""}`}
            >
              <Media
                src={p.gallery[0]?.src}
                alt={`${p.title} — lead image`}
                caption={p.gallery[0]?.caption ?? p.title}
                pending={p.gallery[0]?.pending}
                aspect="aspect-[4/3]"
                className="transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
              />
            </Link>

            {/* Read */}
            <div className={flip ? "lg:order-1" : ""}>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.8rem] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="label">{p.indexNote}</span>
              </div>

              <h3 className="mt-5 text-title font-semibold tracking-tight text-ink">
                <Link to={`/projects/${p.slug}`} className="focus-ring transition-colors hover:text-ink-2">
                  {p.title}
                </Link>
              </h3>

              <p className="mt-4 max-w-prose text-[1.05rem] leading-relaxed text-ink-2 text-pretty">
                {p.summary}
              </p>

              {p.impact && (
                <div className="mt-6 border-l-2 border-accent pl-5">
                  <div className="label">Impact</div>
                  <p className="mt-1.5 max-w-prose text-[1rem] leading-relaxed text-ink">{p.impact}</p>
                </div>
              )}

              <p className="mt-6 text-[0.85rem] text-ink-3">{p.tech.join(" · ")}</p>

              {/* <Link
                to={`/projects/${p.slug}`}
                className="a-underline mt-6 inline-block text-[0.98rem] text-ink"
              >
                View case study →
              </Link> */}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
