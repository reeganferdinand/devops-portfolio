import { motion } from 'framer-motion'
import { ArrowRight, Download, Circle } from 'lucide-react'
import { profile } from '../data/profile'
import CloudIllustration from './CloudIllustration'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#F7F9FC]"
    >
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 30%, rgba(37,99,235,0.07) 0%, transparent 65%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left */}
          <div className="space-y-6">
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-full text-xs text-[#64748B] shadow-sm">
              <Circle size={7} className="fill-emerald-500 text-emerald-500" />
              Available for internships &amp; opportunities
            </motion.div>

            {/* Name — primary visual identity */}
            <motion.div {...fadeUp(0.2)} className="space-y-0.5">
              <p
                className="text-[64px] sm:text-[80px] lg:text-[88px] leading-none tracking-[-0.03em] text-[#14243A]"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
              >
                REEGAN
              </p>
              <p
                className="text-[28px] sm:text-[36px] lg:text-[40px] leading-none tracking-[-0.01em] text-[#2563EB]"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
              >
                FERDINAND KANNAN
              </p>
            </motion.div>

            <motion.h2
              {...fadeUp(0.3)}
              className="text-xl sm:text-2xl lg:text-[26px] leading-snug tracking-tight text-[#14243A]"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
            >
              Building, Automating{' '}
              <span className="text-[#2563EB]">&amp; Scaling</span>{' '}
              Cloud Infrastructure.
            </motion.h2>

            <motion.p {...fadeUp(0.4)} className="text-[#64748B] text-base leading-relaxed max-w-md">
              Pre-final year B.E. AI &amp; ML student at Sri Eshwar College of Engineering — specializing in
              AWS, Kubernetes, Docker and infrastructure automation.
            </motion.p>

            <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-2">
              {['AWS', 'Kubernetes', 'Docker', 'Linux', 'CI/CD'].map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs font-medium bg-blue-50 text-[#2563EB] border border-blue-100 rounded-md">
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Projects <ArrowRight size={15} />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E2E8F0] text-[#14243A] text-sm font-medium rounded-lg hover:border-[#2563EB] hover:text-[#2563EB] transition-colors shadow-sm"
              >
                <Download size={15} /> Download Resume
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.55)} className="flex items-center gap-4 pt-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#64748B] hover:text-[#14243A] transition-colors">
                <GithubIcon size={16} /> GitHub
              </a>
              <span className="text-[#E2E8F0]">|</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-[#64748B] hover:text-[#2563EB] transition-colors">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right — portrait + illustration stacked as one composition */}
          <div className="flex flex-col items-center lg:items-end gap-4">

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="relative"
            >
              {/* Soft glow behind photo */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ boxShadow: '0 0 40px 8px rgba(37,99,235,0.08)' }}
              />
              {/* Photo card */}
              <div
                className="relative bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden"
                style={{ boxShadow: '0 4px 24px rgba(20,36,58,0.08), 0 1px 4px rgba(20,36,58,0.04)' }}
              >
                <img
                  src="/src/assets/REEGAN_DP.jpg"
                  alt="Reegan Ferdinand Kannan — Cloud & DevOps Engineer"
                  className="block w-[200px] sm:w-[240px] lg:w-[260px] aspect-[3/4] object-cover object-top"
                />
                {/* Name strip at bottom of photo */}
                <div className="px-4 py-2.5 border-t border-[#E2E8F0] bg-white flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#14243A]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Reegan Ferdinand Kannan</p>
                    <p className="text-[10px] text-[#64748B] mt-0.5">Cloud &amp; DevOps Engineer</p>
                  </div>
                  <span className="text-[10px] font-medium px-2 py-0.5 bg-blue-50 text-[#2563EB] border border-blue-100 rounded-full">AWS ✓</span>
                </div>
              </div>
            </motion.div>

            {/* Cloud illustration — sits below portrait, same width */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
              className="w-[200px] sm:w-[240px] lg:w-[280px]"
            >
              <CloudIllustration />
            </motion.div>

          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-xs text-[#64748B]">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-gradient-to-b from-[#64748B] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
