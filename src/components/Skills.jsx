import { motion } from 'framer-motion'
import { Layout, Server, Wrench } from 'lucide-react'
import { Section } from './ui'
import { skills } from '../data'

const icons = { layout: Layout, server: Server, wrench: Wrench }
// Pills pop in one after another when the card scrolls into view.
const list = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const pill = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="The tools I reach for to build and ship.">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map(({ group, icon, items }) => {
          const Icon = icons[icon]
          return (
            <div key={group} className="glass rounded-2xl p-6">
              <h3 className="flex items-center gap-2 font-bold text-white"><Icon size={18} className="text-neon" />{group}</h3>
              <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="mt-5 flex flex-wrap gap-2">
                {items.map((s) => (
                  <motion.li key={s} variants={pill}
                    whileHover={{ y: -3, borderColor: 'rgba(0,242,254,0.6)', boxShadow: '0 0 18px -4px rgba(0,242,254,0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-default rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200">
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
