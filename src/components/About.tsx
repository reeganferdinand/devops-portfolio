import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Target, TrendingUp } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const cards = [
  { icon: GraduationCap, label: 'Education', value: 'B.E. AI & ML', color: 'text-[#2563EB] bg-blue-50' },
  { icon: TrendingUp, label: 'CGPA', value: '8.77 / 10', color: 'text-[#0F766E] bg-teal-50' },
  { icon: Award, label: 'Certification', value: 'AWS Cloud Practitioner', color: 'text-[#2563EB] bg-blue-50' },
  { icon: Target, label: 'Current Focus', value: 'Cloud & DevOps', color: 'text-[#0F766E] bg-teal-50' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p variants={fadeUp} className="text-xs font-medium tracking-widest text-[#2563EB] uppercase mb-3">
            About
          </motion.p>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl text-[#14243A] mb-6 leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
              >
                A little about me.
              </motion.h2>

              <motion.p variants={fadeUp} className="text-[#64748B] leading-relaxed mb-4">
                I'm a pre-final-year engineering student passionate about Cloud Computing and DevOps. I enjoy
                working with cloud infrastructure, containerization, Kubernetes orchestration and automation
                workflows.
              </motion.p>

              <motion.p variants={fadeUp} className="text-[#64748B] leading-relaxed">
                I continuously explore technologies that help build scalable and reliable systems. Alongside my
                cloud journey, I also work with Full-Stack Development and AI/ML, while improving my
                problem-solving abilities through coding practice.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-1.5 text-sm text-[#64748B]">
                <span>📍 Coimbatore, Tamil Nadu, India</span>
                <span>🎓 Sri Eshwar College of Engineering</span>
              </motion.div>
            </div>

            <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
              {cards.map((c) => (
                <motion.div
                  key={c.label}
                  variants={fadeUp}
                  className="bg-[#F7F9FC] border border-[#E2E8F0] rounded-xl p-4 hover:border-[#2563EB]/30 hover:shadow-sm transition-all"
                >
                  <div className={`inline-flex p-2 rounded-lg mb-3 ${c.color}`}>
                    <c.icon size={16} />
                  </div>
                  <p className="text-xs text-[#64748B] mb-1">{c.label}</p>
                  <p className="text-sm font-semibold text-[#14243A] leading-snug">{c.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
