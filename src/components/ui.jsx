import { motion } from 'framer-motion'

// Section wrapper: consistent spacing + a single quiet fade-in for the heading block.
export function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} className="mb-14 max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-slate-400">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  )
}

// Pill: "tech" = neutral mono badge, "tag" = violet→pink highlight.
export function Pill({ children, variant = 'tech' }) {
  const styles = variant === 'tag'
    ? 'rounded-full border border-nebula-pink/30 bg-gradient-to-r from-nebula/25 to-nebula-pink/25 text-pink-200'
    : 'rounded-md border border-white/10 bg-white/[0.04] text-slate-300'
  return <span className={`inline-block px-2.5 py-1 font-mono text-xs ${styles}`}>{children}</span>
}
