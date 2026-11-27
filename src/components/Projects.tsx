import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Cloud, Code2 } from 'lucide-react'
import { projects, type Project } from '../data/projects'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const isCloud = project.category === 'cloud'

  return (
    <motion.div
      variants={fadeUp}
      className={`bg-white rounded-xl border overflow-hidden hover:shadow-md transition-all ${
        isCloud ? 'border-[#2563EB]/20' : 'border-[#E2E8F0]'
      }`}
    >
      <div className={`h-1 ${isCloud ? 'bg-[#2563EB]' : 'bg-[#0F766E]'}`} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${isCloud ? 'bg-blue-50 text-[#2563EB]' : 'bg-teal-50 text-[#0F766E]'}`}>
            {isCloud ? <Cloud size={10} /> : <Code2 size={10} />}
            {isCloud ? 'Cloud & DevOps' : 'Dev / AI·ML'}
          </span>
        </div>

        <h3 className="text-base font-semibold text-[#14243A] mb-2 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-sm text-[#64748B] leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs bg-[#F7F9FC] border border-[#E2E8F0] text-[#64748B] rounded-md">
              {t}
            </span>
          ))}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:text-blue-700 transition-colors"
        >
          {expanded ? <><ChevronUp size={13} /> Hide details</> : <><ChevronDown size={13} /> View details</>}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 space-y-1.5 overflow-hidden"
            >
              {project.details.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#64748B]">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#2563EB] shrink-0" />
                  {d}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const cloudProjects = projects.filter((p) => p.category === 'cloud')
  const devProjects = projects.filter((p) => p.category === 'dev')

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Projects
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            Things I've built and explored.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-12 max-w-lg">
            Hands-on implementations, technical experiments and engineering projects.
          </motion.p>

          <motion.div variants={fadeUp} className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Cloud size={16} className="text-[#2563EB]" />
                <h3 className="text-sm font-semibold text-[#14243A]">Cloud &amp; DevOps</h3>
              </div>
              <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#2563EB] rounded-full font-medium">Primary</span>
              <div className="flex-1 h-px bg-[#E2E8F0]" />
            </div>
            <motion.div variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {cloudProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Code2 size={16} className="text-[#0F766E]" />
                <h3 className="text-sm font-semibold text-[#14243A]">Development &amp; AI/ML</h3>
              </div>
              <span className="px-2 py-0.5 text-xs bg-teal-50 text-[#0F766E] rounded-full font-medium">Supporting</span>
              <div className="flex-1 h-px bg-[#E2E8F0]" />
            </div>
            <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {devProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
