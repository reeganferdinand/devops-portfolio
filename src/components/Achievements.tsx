import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Award, Star } from 'lucide-react'
import { achievements } from '../data/profile'

const iconMap = { trophy: Trophy, award: Award, star: Star }

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="achievements" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Achievements
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-10"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            Recognition &amp; Awards
          </motion.h2>

          <motion.div variants={stagger} className="grid sm:grid-cols-3 gap-5 max-w-3xl">
            {achievements.map((a) => {
              const Icon = iconMap[a.icon as keyof typeof iconMap]
              return (
                <motion.div
                  key={a.title}
                  variants={fadeUp}
                  className="bg-[#F7F9FC] border border-[#E2E8F0] rounded-xl p-5 hover:border-[#2563EB]/30 hover:shadow-sm transition-all"
                >
                  <div className="inline-flex p-2.5 bg-amber-50 border border-amber-100 rounded-lg mb-4">
                    <Icon size={16} className="text-amber-600" />
                  </div>
                  <span className="inline-block text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5 mb-2">
                    {a.label}
                  </span>
                  <h3 className="text-sm font-semibold text-[#14243A] mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {a.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{a.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
