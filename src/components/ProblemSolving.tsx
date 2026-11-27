import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon } from './SocialIcons'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const stats = [
  { platform: 'LeetCode', stat: '200+', label: 'Problems Solved', color: 'text-[#2563EB] bg-blue-50 border-blue-100' },
  { platform: 'Skillrack', stat: '700+', label: 'Problems Solved', color: 'text-[#0F766E] bg-teal-50 border-teal-100' },
]

export default function ProblemSolving() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="problem-solving" className="py-24 bg-[#F7F9FC]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Problem Solving
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            Beyond building, I solve.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-10 max-w-lg">
            Consistently practicing programming and problem-solving to strengthen algorithmic thinking and
            technical fundamentals.
          </motion.p>

          <motion.div variants={stagger} className="flex flex-wrap gap-5 mb-8">
            {stats.map((s) => (
              <motion.div
                key={s.platform}
                variants={fadeUp}
                className={`bg-white border rounded-xl p-6 flex items-center gap-5 min-w-[220px] hover:shadow-md transition-all ${s.color}`}
              >
                <div className={`p-3 rounded-xl border ${s.color}`}>
                  <Code2 size={20} />
                </div>
                <div>
                  <p className="text-2xl text-[#14243A]" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
                    {s.stat}
                  </p>
                  <p className="text-xs text-[#64748B]">{s.label}</p>
                  <p className="text-xs font-medium text-[#14243A] mt-0.5">{s.platform}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#14243A] transition-colors"
          >
            <GithubIcon size={16} /> View GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
