import { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'
import { Section, Pill } from './ui'
import { timeline } from '../data'

function Item({ entry, index }) {
  const ref = useRef(null)
  // "Active" while the card is near the viewport's vertical centre → lights the dot.
  const active = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const left = index % 2 === 0

  return (
    <div ref={ref} className={`relative flex pb-12 last:pb-0 ${left ? 'md:justify-start' : 'md:justify-end'}`}>
      <span className={`absolute left-4 top-7 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 transition-all duration-300 md:left-1/2
        ${active ? 'scale-150 border-neon bg-neon shadow-[0_0_16px_#00F2FE]' : 'border-slate-600 bg-obsidian'}`} />
      {/* Card slides in from its own side, once */}
      <motion.article initial={{ opacity: 0, x: left ? -32 : 32 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glass ml-10 w-full rounded-2xl p-6 md:ml-0 md:w-[calc(50%-2.5rem)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Pill variant={entry.type === 'Internship' ? 'tag' : 'tech'}>{entry.type}</Pill>
          <span className="font-mono text-xs text-neon">{entry.date}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-white">{entry.title}</h3>
        <p className="text-sm text-slate-400">{entry.org}</p>
        {entry.points.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
            {entry.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-azure" />{p}</li>)}
          </ul>
        )}
      </motion.article>
    </div>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  // Scroll-linked: progress runs 0→1 as the timeline passes through the viewport; spring smooths it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <Section id="journey" title="Education & experience" subtitle="From school to an AI-focused degree, with an internship building real frontend work.">
      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />
        <motion.div style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-neon to-nebula-pink md:left-1/2" />
        {timeline.map((entry, i) => <Item key={entry.title} entry={entry} index={i} />)}
      </div>
    </Section>
  )
}
