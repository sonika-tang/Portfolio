import type { Brief } from "@/data/briefs";

/** Big numbers and a labelled bar per method. Bars always start at zero. */
export function ProjectResults({ results }: { results: NonNullable<Brief["results"]> }) {
  const { figures, chart, note, table, findings } = results;
  return (
    <div>
      <div className={chart ? "grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" : undefined}>
        {figures && (
          <dl className={`grid grid-cols-2 gap-x-8 gap-y-8 ${chart ? "lg:grid-cols-1" : "max-w-prose"}`}>
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-[0.92rem] leading-snug text-ink-2">{f.label}</dt>
                <dd className="text-display font-normal leading-none text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {chart && (
          <figure className="min-w-0">
            <figcaption className="text-[0.95rem] font-semibold text-ink">
              {chart.title}
              {chart.caption && (
                <span className="mt-1.5 block text-[0.88rem] font-normal leading-relaxed text-ink-3">{chart.caption}</span>
              )}
            </figcaption>
            <ul className="mt-6 space-y-6">
              {chart.rows.map((r) => (
                <li key={r.label}>
                  <div className="flex items-baseline justify-between gap-4 text-[0.95rem]">
                    <span className={r.best ? "font-semibold text-ink" : "text-ink-2"}>{r.label}</span>
                    <span className={`font-mono shrink-0 text-[0.88rem] tabular-nums ${r.best ? "text-ink" : "text-ink-2"}`}>{r.display}</span>
                  </div>
                  <div className="mt-2.5 h-2.5 bg-paper-2" aria-hidden>
                    <div
                      className={`h-full rounded-r ${r.best ? "bg-accent" : "bg-ink-3"}`}
                      style={{ width: `${(r.value / chart.max) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </figure>
        )}
      </div>
      {note && <p className="mt-8 max-w-prose whitespace-pre-line text-[0.95rem] leading-relaxed text-ink-2">{note}</p>}

      {table && (
        <div className="mt-14">
          <h3 id="results-table" className="text-[0.95rem] font-semibold text-ink">{table.title}</h3>
          <div className="focus-ring mt-4 overflow-x-auto" role="region" aria-labelledby="results-table" tabIndex={0}>
            <table className="w-full border-collapse text-left text-[0.82rem] sm:text-[0.95rem]">
              <thead>
                <tr className="border-b border-line-2">
                  {table.columns.map((c, i) => (
                    <th key={i} scope="col" className="py-3 pr-3 sm:pr-6 font-semibold text-ink">
                      {c || <span className="sr-only">Measure</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-line align-baseline">
                    <th scope="row" className="py-3.5 pr-3 sm:pr-6 font-normal text-ink-2">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i} className="py-3.5 pr-3 sm:pr-6 tabular-nums text-ink">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {table.note && <p className="mt-4 max-w-prose text-[0.88rem] leading-relaxed text-ink-3">{table.note}</p>}
        </div>
      )}

      {findings?.map((g) => (
        <div key={g.title} className="mt-14">
          <h3 className="text-[1.15rem] font-semibold tracking-tight text-ink">{g.title}</h3>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {g.items.map((f) => (
              <div key={f.finding} className="border-t border-line py-5">
                <dt className="text-[1.02rem] font-semibold leading-snug text-ink">{f.finding}</dt>
                <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink-2 text-pretty">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
