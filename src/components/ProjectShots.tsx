import { useState } from "react";
import type { Project } from "@/data/projects";

type Shot = Project["gallery"][number];

/** Tracks which image files are missing, so empty slots can be left out. */
function useShots(shots: Shot[]) {
  const [failed, setFailed] = useState<string[]>([]);
  return {
    shown: shots.filter((s) => !s.pending && !failed.includes(s.src)),
    fail: (src: string) => setFailed((f) => [...f, src]),
  };
}

export function LeadShot({ shot, title }: { shot?: Shot; title: string }) {
  const { shown, fail } = useShots(shot ? [shot] : []);
  if (!shown.length) return null;
  return (
    <div className="measure mt-16">
      <img
        src={shown[0].src}
        alt={`${title}: ${shown[0].caption}`}
        onError={() => fail(shown[0].src)}
        className="aspect-[16/9] w-full object-cover"
      />
    </div>
  );
}

export function ProjectShots({ shots }: { shots: Shot[] }) {
  const { shown, fail } = useShots(shots);
  if (!shown.length) return null;
  return (
    <section className="measure">
      <h2 className="label border-t border-line pt-12">Screens</h2>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {shown.map((s) => (
          <figure key={s.src}>
            <img src={s.src} alt={s.caption} onError={() => fail(s.src)} className="aspect-[4/3] w-full border border-line object-cover" />
            <figcaption className="mt-3 text-[0.88rem] text-ink-3">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
