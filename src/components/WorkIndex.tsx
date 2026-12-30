import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";

const MAX_TECH = 5;

/**
 * The work index — numbered rows separated by hairlines, each one a link into
 * its case study. `showImages` adds a lead plate beside the text; without it
 * the rows stay purely typographic (used for the archive).
 */
export function WorkIndex({
  projects,
  startIndex = 1,
  showImages = false,
}: {
  projects: Project[];
  startIndex?: number;
  showImages?: boolean;
}) {
  return (
    <ol className={showImages ? undefined : "border-t border-line"}>
      {projects.map((p, i) => (
        <li key={p.slug} className="border-b border-line">
          <Reveal>
            <Link
              to={`/projects/${p.slug}`}
              className={`focus-ring group grid items-center gap-x-14 gap-y-7 ${
                showImages ? "py-10 sm:py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : "py-8"
              }`}
            >
              {showImages && (
                <div className="overflow-hidden border border-line bg-paper-2">
                  <Media
                    src={p.gallery[0]?.src}
                    alt={`${p.title} — ${p.gallery[0]?.caption ?? "lead image"}`}
                    caption={p.gallery[0]?.caption ?? p.title}
                    pending={p.gallery[0]?.pending}
                    aspect="aspect-[16/10]"
                    className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.8rem] tabular-nums text-accent">
                    {String(startIndex + i).padStart(2, "0")}
                  </span>
                  <span className="label">{p.category}</span>
                  <span className="ml-auto shrink-0 font-mono text-[0.8rem] text-ink-3">{p.period}</span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-5">
                  <h2 className="text-title font-semibold tracking-tight text-ink text-balance">{p.title}</h2>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1.5 h-5 w-5 shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
                <p className="mt-2 text-[0.95rem] text-ink-3">{p.role}</p>

                <p className="mt-4 max-w-prose text-[1rem] leading-relaxed text-ink-2 text-pretty">{p.summary}</p>
                <p className="mt-5 text-[0.85rem] leading-relaxed text-ink-3">
                  {p.tech.slice(0, MAX_TECH).join(" · ")}
                </p>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
