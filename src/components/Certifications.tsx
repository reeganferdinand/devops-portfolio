import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, Clock, Zap } from 'lucide-react'
import { certifications } from '../data/profile'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.15 } } }

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="py-24 bg-[#F7F9FC]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            Certifications
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl text-[#14243A] mb-10"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
          >
            AWS Credentials
          </motion.h2>

          <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-6 max-w-2xl">
            {certifications.map((cert) => {
              const certified = cert.status === 'certified'
              return (
                <motion.div
                  key={cert.exam}
                  variants={fadeUp}
                  className={`bg-white rounded-xl border p-6 hover:shadow-md transition-all ${certified ? 'border-[#2563EB]/30' : 'border-[#E2E8F0]'}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-xl text-white font-bold text-xs ${certified ? 'bg-[#2563EB]' : 'bg-[#64748B]'}`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      AWS
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${certified ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                      {certified ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                      {certified ? 'Certified' : 'In Progress'}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#14243A] mb-1 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {cert.name}
                  </h3>
                  <p className="text-xs text-[#64748B] mb-3">{cert.issuer}</p>

                  <div className="flex items-center gap-2">
                    <Zap size={12} className={certified ? 'text-[#2563EB]' : 'text-[#64748B]'} />
                    <span className="text-xs font-mono text-[#64748B]">{cert.exam}</span>
                  </div>

                  {!certified && (
                    <p className="mt-3 text-xs text-[#64748B] bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                      Currently preparing for this certification.
                    </p>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
