import { motion } from 'framer-motion'
import { AnimateOnScroll, FloatingOrb } from './ui'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-32 md:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid" />
      <FloatingOrb color="violet" size={600} top="-20%" left="20%" />
      <FloatingOrb color="blue" size={500} bottom="-20%" right="10%" delay={2} />
      <FloatingOrb color="cyan" size={400} top="30%" right="-10%" delay={4} />

      {/* Radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_60%)]" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <AnimateOnScroll>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet/10 border border-violet/20 mb-8 cursor-default"
          >
            <Sparkles className="w-4 h-4 text-violet-light" />
            <span className="text-sm font-medium text-violet-light">The Future of HR Performance Management</span>
          </motion.div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
            Redefining Modern{' '}
            <br className="hidden sm:block" />
            <span className="gradient-text">HR Performance</span>{' '}
            <br className="hidden sm:block" />
            Management
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2}>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10">
            From manual spreadsheets to automated intelligence. From subjective bias to data-driven fairness.
            From scattered data to a unified, enterprise-grade platform.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-violet to-electric text-white shadow-2xl shadow-violet/30 hover:shadow-violet/50 transition-all duration-300"
            >
              <Zap className="w-5 h-5" />
              Explore the Platform
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#tech"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
            >
              View Architecture
            </motion.a>
          </div>
        </AnimateOnScroll>

        {/* Final product showcase stats */}
        <AnimateOnScroll delay={0.4}>
          <div className="glass-card p-8 md:p-10 animate-pulse-glow max-w-3xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '8', label: 'KPIs Tracked' },
                { value: '4', label: 'Secure Roles' },
                { value: '100%', label: 'Automated Scoring' },
                { value: '1-Click', label: 'Deployment' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl md:text-3xl font-extrabold gradient-text mb-1">{s.value}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
