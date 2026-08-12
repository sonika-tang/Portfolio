import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { achievements, type AchievementCategory } from "@/data/achievements";

/** Dedicated sections, in narrative order — strongest first. */
const sections: { key: AchievementCategory; title: string; }[] = [
  {
    key: "Professional",
    title: "Professional"
  },
  {
    key: "Leadership",
    title: "Leadership"
  },
  {
    key: "Academic",
    title: "Academic"
  },
  {
    key: "Volunteer",
    title: "Volunteer"
  },
  {
    key: "Competition",
    title: "Competitions"
  },
];

export default function Achievements() {
  return (
    <>
      <Seo
        title="Achievements"
        description="Professional, leadership, academic, research, volunteer and competition milestones."
        path="/achievements"
      />
      <PageHeader
        index="Achievements"
        eyebrow="Milestones & recognition"
        title="The moments that moved things forward."
        description="Not trophies for their own sake — the milestones that changed how I work, grouped by the part of my journey they belong to."
      />

      <div className="measure mt-16 space-y-24">
        {sections.map((section, si) => {
          const items = achievements.filter((a) => a.category === section.key);
          if (items.length === 0) return null;

          return (
            <section key={section.key}>
              <Reveal>
                <div className="grid gap-x-14 gap-y-4 border-t border-line pt-8 md:grid-cols-[14rem_1fr]">
                  <div className="flex items-baseline gap-4 md:flex-col md:gap-3">
                    <span className="font-mono text-[0.8rem] text-accent">
                      {String(si + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-title font-semibold tracking-tight text-ink">{section.title}</h2>
                  </div>
                </div>
              </Reveal>

              <ol className="mt-10">
                {items.map((a, i) => (
                  <Reveal key={a.id} delay={Math.min(i * 0.04, 0.16)}>
                    <li className="grid gap-x-14 gap-y-6 border-b border-line py-9 md:grid-cols-[1fr_16rem]">
                      <div className="max-w-prose">
                        <div className="font-mono text-[0.8rem] text-ink-3">{a.date}</div>
                        <h3 className="mt-3 text-[1.3rem] font-semibold leading-snug tracking-tight text-ink">
                          {a.title}
                        </h3>
                        <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-2">{a.description}</p>
                        <p className="mt-4 text-[0.9rem] text-ink-3">{a.org}</p>
                      </div>
                      <div>
                        <Media
                          src={a.media?.[0]?.src}
                          alt={a.title}
                          caption={a.media?.[0]?.caption}
                          pending={a.media?.[0]?.pending}
                          aspect="aspect-[4/3]"
                        />
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
