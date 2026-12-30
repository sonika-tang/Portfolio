import { ArrowDown, ArrowRight } from "lucide-react";
import type { Architecture, ArchitectureNode } from "@/data/architecture";

function Node({ node }: { node: ArchitectureNode }) {
  const Icon = node.icon;
  return (
    <div className="flex min-w-0 flex-1 items-start gap-3.5 p-5">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
      <div className="min-w-0">
        <div className="text-[1.02rem] font-semibold leading-snug text-ink">{node.name}</div>
        {node.detail && <p className="mt-1 text-[0.88rem] leading-relaxed text-ink-3">{node.detail}</p>}
      </div>
    </div>
  );
}

const panel = "flex flex-col divide-y divide-line border border-line bg-paper-2 sm:flex-row sm:divide-x sm:divide-y-0";

/** Draws a project's architecture as stacked layers or as numbered steps. */
export function ArchitectureDiagram({ architecture: a }: { architecture: Architecture }) {
  return (
    <div>
      {a.kind === "layers" ? (
        <ol>
          {a.layers.map((layer, i) => (
            <li key={layer.label}>
              {i > 0 && (
                <div className="flex h-10 flex-col items-center text-ink-3" aria-hidden>
                  <span className="w-px flex-1 bg-line-2" />
                  <ArrowDown className="-mt-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
                </div>
              )}
              <div className="label mb-2.5">{layer.label}</div>
              <div className={panel}>
                {layer.nodes.map((n) => (
                  <Node key={n.name} node={n} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {a.steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.name} className="border-t border-line-2 pt-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.8rem] tabular-nums text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
                  {i < a.steps.length - 1 && (
                    <ArrowRight className="ml-auto h-4 w-4 rotate-90 text-ink-3 sm:rotate-0" strokeWidth={1.5} aria-hidden />
                  )}
                </div>
                <div className="mt-4 text-[1.02rem] font-semibold leading-snug text-ink">{step.name}</div>
                {step.detail && <p className="mt-1 text-[0.88rem] leading-relaxed text-ink-3">{step.detail}</p>}
              </li>
            );
          })}
        </ol>
      )}

      {a.beside && (
        <div className="mt-10">
          <div className="label mb-2.5">{a.beside.label}</div>
          <div className={`${panel} border-dashed`}>
            {a.beside.nodes.map((n) => (
              <Node key={n.name} node={n} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
