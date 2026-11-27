import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { skills } from '../data/skills'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 bg-[#F7F9FC]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Technical Skills
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            Tools &amp; Technologies
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[#64748B] mb-10 max-w-lg">
            Cloud &amp; DevOps is the primary focus. Full-stack and AI/ML are supporting areas.
          </motion.p>

          <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {skills.map((cat) => (
              <motion.div
                key={cat.category}
                variants={fadeUp}
                className={`bg-white rounded-xl border p-5 hover:shadow-md transition-all ${
                  cat.emphasis === 'primary' ? 'border-[#2563EB]/20 shadow-sm' : 'border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  {cat.emphasis === 'primary' && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />}
                  <h3 className={`text-xs font-semibold uppercase tracking-wider ${cat.emphasis === 'primary' ? 'text-[#2563EB]' : 'text-[#64748B]'}`}>
                    {cat.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium ${
                        cat.emphasis === 'primary'
                          ? 'bg-blue-50 text-[#2563EB] border border-blue-100'
                          : 'bg-[#F7F9FC] text-[#64748B] border border-[#E2E8F0]'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
