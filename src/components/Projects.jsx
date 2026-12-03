import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Github, LayoutDashboard, Orbit } from 'lucide-react'
import { Section, Pill } from './ui'
import { projects } from '../data'

const icons = { dashboard: LayoutDashboard, orbit: Orbit }

function ProjectCard({ project }) {
  const ref = useRef(null)
  const Icon = icons[project.icon]
  // Pointer position inside the card, normalised to -0.5…0.5, then spring-smoothed.
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 200, damping: 20 })
  const sy = useSpring(py, { stiffness: 200, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])   // tilt toward the cursor
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const gx = useTransform(sx, (v) => `${(v + 0.5) * 100}%`)
  const gy = useTransform(sy, (v) => `${(v + 0.5) * 100}%`)
  const glow = useMotionTemplate`radial-gradient(320px circle at ${gx} ${gy}, rgba(0,242,254,0.14), transparent 60%)`

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return // no tilt on touch: it fights scrolling
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { px.set(0); py.set(0) }

  return (
    <div className="[perspective:1000px]">
      <motion.article ref={ref} onPointerMove={onMove} onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} whileHover={{ y: -6 }}
        className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl">
        <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="flex h-36 items-center justify-center bg-gradient-to-br from-nebula/30 via-obsidian to-neon/20">
          <Icon size={44} className="text-neon" strokeWidth={1.25} />
        </div>
        <div className="relative flex flex-1 flex-col p-6">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-2">{project.tech.map((t) => <Pill key={t}>{t}</Pill>)}</div>
          <div className="mt-6 flex gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-neon/60 hover:text-neon">
              <Github size={16} /> Code
            </a>
            <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon to-azure px-4 py-2 text-sm font-bold text-obsidian">
              <ExternalLink size={16} /> Live demo
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects" subtitle="Full-stack work with real auth, data and deployment.">
      <div className="grid gap-8 md:grid-cols-2">{projects.map((p) => <ProjectCard key={p.title} project={p} />)}</div>
    </Section>
  )
}
