import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import { Section } from './ui'
import { profile } from '../data'

// Set VITE_FORM_ENDPOINT (e.g. a Formspree URL) to POST messages. Without it, the form opens the visitor's email app.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const empty = { name: '', email: '', message: '' }
const field = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-neon/60 focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return setStatus('sent')
    }
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error()
      setForm(empty); setStatus('sent')
    } catch { setStatus('error') }
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true); setTimeout(() => setCopied(false), 1800)
  }

  const links = [[Github, 'GitHub', profile.github], [Linkedin, 'LinkedIn', profile.linkedin], [Mail, 'Email', `mailto:${profile.email}`]]

  return (
    <Section id="contact" title="Let's work together" subtitle="Open to roles, internships and freelance projects. I reply within a couple of days.">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          <button onClick={copyEmail} className="glass flex w-full items-center justify-between rounded-xl px-5 py-4 text-left transition-colors hover:border-neon/50">
            <span><span className="block text-xs text-slate-500">Email</span><span className="font-mono text-sm text-white">{profile.email}</span></span>
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} className="text-slate-400" />}
          </button>
          {links.map(([Icon, label, href]) => (
            <motion.a key={label} href={href} target="_blank" rel="noreferrer" whileHover={{ x: 6 }}
              className="glass flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-semibold text-white hover:border-neon/50">
              <Icon size={18} className="text-neon" /> {label}
            </motion.a>
          ))}
        </div>

        <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-6 md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="name" className="mb-1.5 block text-sm text-slate-400">Name</label>
              <input id="name" required value={form.name} onChange={set('name')} placeholder="Your name" className={field} /></div>
            <div><label htmlFor="email" className="mb-1.5 block text-sm text-slate-400">Email</label>
              <input id="email" type="email" required value={form.email} onChange={set('email')} placeholder="you@company.com" className={field} /></div>
          </div>
          <div><label htmlFor="message" className="mb-1.5 block text-sm text-slate-400">Message</label>
            <textarea id="message" required rows={5} value={form.message} onChange={set('message')} placeholder="What are you building?" className={`${field} resize-none`} /></div>
          <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-neon to-azure px-6 py-3 text-sm font-bold text-obsidian transition-transform hover:-translate-y-0.5 disabled:opacity-60">
            <Send size={16} /> {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {/* Status message fades in/out in response to the submit action */}
          <AnimatePresence mode="wait">
            {status === 'sent' && <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-emerald-400">Message ready. Thanks for reaching out.</motion.p>}
            {status === 'error' && <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-red-400">Couldn't send. Email {profile.email} directly instead.</motion.p>}
          </AnimatePresence>
        </form>
      </div>
      <p className="mt-16 text-center font-mono text-xs text-slate-600">© {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Framer Motion.</p>
    </Section>
  )
}
