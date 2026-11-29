import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { FeaturedWork } from "@/components/FeaturedWork";
import { site, currentStatus, highlights, featuredTech, stats } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { achievements } from "@/data/achievements";

export default function Home() {
  return (
    <>
      <Seo />

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="measure pt-16 sm:pt-24">
        <div className="grid items-end gap-x-16 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="label"
            >
              Phnom Penh, Cambodia
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-display-lg font-semibold tracking-tight text-ink"
            >
              Tang Sonika
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-title font-normal tracking-tight text-ink-2"
            >
              {site.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty"
            >
              {site.intro}
            </motion.p>

            {/* Current status */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-10 max-w-xl border-t border-line"
            >
              {currentStatus.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                  <dt className="flex items-baseline gap-2.5 text-[0.95rem] text-ink">
                    {"available" in s && s.available && (
                      <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent" aria-hidden />
                    )}
                    {s.label}
                  </dt>
                  <dd className="shrink-0 text-right text-[0.85rem] text-ink-3">{s.detail}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              <LinkButton to="/projects" variant="solid" size="md">
                View selected work
              </LinkButton>
              <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="a-underline text-[0.95rem] text-ink">
                Résumé
              </a>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="a-underline text-[0.95rem] text-ink">
                GitHub
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="a-underline text-[0.95rem] text-ink">
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.12 }}
          >
            <Media
              src="/portrait.jpg"
              alt="Tang Sonika"
              caption="Professional portrait"
              aspect="aspect-[3.6/5]"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Quick overview ─────────────────────────────── */}
      <section className="measure mt-26 sm:mt-38">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-[0.8rem] text-accent">01</span>
            <span className="label">In brief</span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-14 gap-y-0 border-t border-line md:grid-cols-2">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={Math.min(i * 0.04, 0.16)}>
              <div className="border-b border-line py-7">
                <h3 className="text-[1.15rem] font-semibold tracking-tight text-ink">{h.title}</h3>
                <p className="mt-2 max-w-prose text-[0.98rem] leading-relaxed text-ink-2">{h.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Figures */}
        <Reveal>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-4xl tabular-nums text-ink sm:text-5xl">{s.value}</dt>
                <dd className="mt-3 text-[0.95rem] font-medium text-ink">{s.label}</dd>
                <dd className="mt-1 text-[0.85rem] text-ink-3">{s.hint}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ── Featured technologies ──────────────────────── */}
      <section className="measure mt-26 sm:mt-38">
        <Reveal>
          <div className="grid gap-x-14 gap-y-8 border-t border-line pt-10 lg:grid-cols-[0.5fr_1fr]">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.8rem] text-accent">02</span>
                <span className="label">Technologies</span>
              </div>
              <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-ink-3">
                The stack I work in day to day, across production and personal projects.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {featuredTech.map((t) => (
                <li key={t} className="border-b border-line py-3 text-[1rem] text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ── Featured work ──────────────────────────────── */}
      <section className="measure mt-26 sm:mt-38">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-10">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.8rem] text-accent">03</span>
                <span className="label">Selected work</span>
              </div>
              <h2 className="mt-4 max-w-xl text-title font-semibold tracking-tight text-balance">
                Software and machine learning projects that show how I think.
              </h2>
            </div>
            <Link to="/projects" className="a-underline text-[0.95rem] text-ink">
              All work →
            </Link>
          </div>
        </Reveal>

        <div className="mt-16">
          <FeaturedWork projects={featuredProjects.slice(0, 5)} />
        </div>
      </section>

      {/* ── Latest achievements ────────────────────────── */}
      <section className="measure mt-26 sm:mt-38">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-10">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[0.8rem] text-accent">04</span>
              <span className="label">Recent recognition</span>
            </div>
            <Link to="/achievements" className="a-underline text-[0.95rem] text-ink">
              All achievements →
            </Link>
          </div>
        </Reveal>

        <ol className="mt-10">
          {achievements.slice(0, 4).map((a, i) => (
            <Reveal key={a.id} delay={Math.min(i * 0.04, 0.16)}>
              <li className="grid grid-cols-[1fr] gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[9rem_1fr_auto]">
                <span className="font-mono text-[0.8rem] text-ink-3">{a.date}</span>
                <span className="max-w-prose">
                  <span className="block text-[1.08rem] font-medium text-ink">{a.title}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-2">{a.org}</span>
                </span>
                <span className="label md:text-right">{a.category}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ── Call to action ─────────────────────────────── */}
      <section className="measure mt-26 sm:mt-38">
        <Reveal>
          <div className="border-t border-line pt-12">
            <h2 className="max-w-2xl text-display font-semibold tracking-tight text-balance">
              Interested in working together?
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">
              I'm looking for software engineering and machine learning opportunities where I can
              keep building with people who care about the craft.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              <LinkButton to="/contact" variant="solid" size="md">
                Contact me
              </LinkButton>
              <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="a-underline text-[0.95rem] text-ink">
                Download résumé
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
