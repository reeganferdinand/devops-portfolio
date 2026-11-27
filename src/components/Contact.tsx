import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const links = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: 'text-[#2563EB] bg-blue-50 border-blue-100' },
  { icon: GithubIcon, label: 'GitHub', value: 'github.com/reeganferdinand', href: profile.github, color: 'text-[#14243A] bg-gray-50 border-gray-200' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/reegan-ferdinand-k', href: profile.linkedin, color: 'text-[#0F766E] bg-teal-50 border-teal-100' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Contact
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            Let's connect.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-10 max-w-md">
            Interested in Cloud, DevOps, infrastructure engineering or exciting opportunities? Feel free to
            connect.
          </motion.p>

          <motion.div variants={stagger} className="grid sm:grid-cols-3 gap-4 max-w-2xl mb-8">
            {links.map((l) => (
              <motion.a
                key={l.label}
                variants={fadeUp}
                href={l.href}
                target={l.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`group flex flex-col gap-3 p-5 bg-[#F7F9FC] border rounded-xl hover:shadow-md transition-all ${l.color}`}
              >
                <div className={`inline-flex p-2.5 rounded-lg border ${l.color}`}>
                  <l.icon size={16} />
                </div>
                <div>
                  <p className="text-xs text-[#64748B] mb-0.5">{l.label}</p>
                  <p className="text-xs font-medium text-[#14243A] break-all leading-snug">{l.value}</p>
                </div>
                <ArrowUpRight size={14} className="text-[#64748B] group-hover:text-[#2563EB] transition-colors mt-auto" />
              </motion.a>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Mail size={15} /> Send an Email
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
