import { motion } from "framer-motion";

/**
 * Editorial masthead: a small index label, a large restrained heading,
 * an optional standfirst, and a hairline rule. Left-aligned, generous top space.
 */
export function PageHeader({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="measure pt-20 sm:pt-26">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-baseline gap-4">
          {index && <span className="font-mono text-[0.8rem] text-ink-3">{index}</span>}
          <span className="label">{eyebrow}</span>
        </div>
        <h1 className="mt-6 max-w-4xl text-display font-semibold text-ink text-balance">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 text-pretty">{description}</p>
        )}
      </motion.div>
      <div className="mt-12 rule sm:mt-16" />
    </header>
  );
}
