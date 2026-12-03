import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data'

// Lazy-load the 3D bundle so text paints immediately and three.js loads in the background.
const HeroScene = lazy(() => import('./HeroScene'))

// Orchestrated entry: parent staggers children; each child fades up. This is the page's one big motion moment.
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero() {
  const [el, setEl] = useState(null)
  const [active, setActive] = useState(true)

  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [el])

  const socials = [[Github, profile.github, 'GitHub'], [Linkedin, profile.linkedin, 'LinkedIn'], [Mail, `mailto:${profile.email}`, 'Email']]

  return (
    <section id="home" ref={setEl} className="relative flex min-h-screen items-center overflow-hidden px-5 pt-20">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {el && <Suspense fallback={null}><HeroScene eventSource={el} active={active} /></Suspense>}
        {/* Legibility scrim behind the text column */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <motion.div variants={item} className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-slate-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Roles &amp; Projects
          </motion.div>

          <motion.h1 variants={item} className="mt-6 bg-gradient-to-r from-neon to-azure bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-3 text-xl font-semibold text-white md:text-2xl">{profile.title}</motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed text-slate-400">
            I build MERN applications with clean component architecture, fast interfaces and APIs that hold up.
            Studying AI at CodeQuotient and shipping real projects alongside.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-neon to-azure px-6 py-3 text-sm font-bold text-obsidian shadow-[0_0_30px_-5px_#00F2FE] transition-transform hover:-translate-y-0.5">
              View projects <ArrowDown size={16} />
            </a>
            <a href={profile.resume} download className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-neon/50">
              <Download size={16} /> Download résumé
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-5">
            {socials.map(([Icon, href, label]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-slate-400 transition-colors hover:text-neon"><Icon size={20} /></a>
            ))}
            <span className="flex items-center gap-1.5 font-mono text-xs text-slate-500"><MapPin size={14} />{profile.location}</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
