// import { Link } from "react-router-dom";
import { motion } from "framer-motion";
// import { mouseReducedMotiontion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

/**
 * The work index — projects as a typographic, numbered list (Read.cv style),
 * not cards. Each row is a large restrained link into the case study.
 */
export function WorkIndex({ projects, startIndex = 1 }: { projects: Project[]; startIndex?: number }) {
  // const reduce = useReducedMotion();
  return (
    <ol className="border-t border-line">
      {projects.map((p, i) => (
        <motion.li
          // key={p.slug}
          // initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          // whileInView={{ opacity: 1, y: 0 }}
          // viewport={{ once: true, margin: "-40px" }}
          // transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-line"
        >
          {/* <Link
            to={`/projects/${p.slug}`}
            className="focus-ring group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 py-7 sm:gap-x-8 sm:py-9"
          > */}
          <div className="gap-x-5 py-7 sm:gap-x-8 sm:py-9">
            <span className="font-mono text-[0.8rem] tabular-nums text-ink-3">
              {String(startIndex + i).padStart(2, "0")}
            </span>

            <span className="min-w-0">
              <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-title font-semibold tracking-tight text-ink transition-colors group-hover:text-ink-2">
                  {p.title}
                </span>
                <span className="text-[0.9rem] text-ink-3">{p.period}</span>
              </span>
              <span className="mt-2 block max-w-2xl text-[0.98rem] leading-relaxed text-ink-2">
                {p.summary}
              </span>
              <span className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[0.78rem] text-ink-3">
                {p.tech.slice(0, 5).map((t, ti) => (
                  <span key={t}>
                    {t}
                    {ti < Math.min(p.tech.length, 5) - 1 && <span className="ml-2 text-ink-3/50">·</span>}
                  </span>
                ))}
              </span>
            </span>

            <span className="mt-1 hidden shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:block">
              {/* <ArrowUpRight className="h-5 w-5" /> */}
            </span>
          </div>
          {/* </Link> */}
        </motion.li>
      ))}
    </ol>
  );
}
