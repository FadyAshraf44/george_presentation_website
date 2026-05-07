import { motion } from 'framer-motion'
import { ArrowRight, Play, BarChart3, Users, TrendingUp, Shield } from 'lucide-react'
import { FloatingOrb, BrowserMockup } from './ui'

const kpiCards = [
  { icon: Users, label: 'Active Employees', value: '27', color: 'from-violet to-purple-400' },
  { icon: BarChart3, label: 'Avg. Score', value: '83.1', color: 'from-electric to-cyan' },
  { icon: TrendingUp, label: 'Top Performer', value: '100.0', color: 'from-emerald to-teal-400' },
  { icon: Shield, label: 'Secure Roles', value: '4', color: 'from-amber to-orange-400' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <FloatingOrb color="violet" size={600} top="-10%" right="-15%" />
      <FloatingOrb color="blue" size={500} bottom="10%" left="-10%" delay={2} />
      <FloatingOrb color="cyan" size={300} top="50%" right="30%" delay={4} />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.08),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Content */}
          <div>
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              <span className="text-xs font-medium text-slate-300">Enterprise-Grade HR Platform</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
            >
              Transforming Employee{' '}
              <span className="gradient-text">Performance</span>{' '}
              Into Data-Driven{' '}
              <span className="gradient-text">Decisions</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-xl"
            >
              Automate KPI-based evaluations, eliminate bias with standardized scoring,
              and unlock real-time analytics — all in one{' '}
              <span className="text-white font-medium">secure, role-controlled platform</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#solution"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet to-electric text-white shadow-xl shadow-violet/25 hover:shadow-violet/40 hover:scale-105 transition-all duration-300"
              >
                Explore Platform
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#analytics"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                View Dashboards
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex flex-wrap items-center gap-6 text-xs text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald" /> Role-Based Security
              </span>
              <span className="flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-electric" /> Real-Time Analytics
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-violet-light" /> Automated Scoring
              </span>
            </motion.div>
          </div>

          {/* Right: Dashboard mockup + floating cards */}
          <div className="relative">
            {/* Main dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="relative z-10"
            >
              <BrowserMockup
                src="/screenshots/dashboard.png"
                alt="Bright Future Dashboard"
                className="shadow-2xl shadow-violet/10"
              />
            </motion.div>

            {/* Floating KPI Cards */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="absolute -left-8 top-1/4 z-20 hidden md:block"
            >
              <div className="glass-card p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald to-teal-400 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Performance</div>
                    <div className="text-lg font-bold text-white">+12.5%</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="absolute -right-4 top-8 z-20 hidden md:block"
            >
              <div className="glass-card p-4 animate-float-delayed">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet to-purple-400 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Avg Score</div>
                    <div className="text-lg font-bold text-white">83.1</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:block"
            >
              <div className="glass-card p-3 px-5 animate-float-slow">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {['bg-violet', 'bg-electric', 'bg-cyan', 'bg-emerald'].map((c, i) => (
                      <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-navy-950 flex items-center justify-center text-[10px] font-bold text-white`}>
                        {['A', 'H', 'M', 'E'][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Active Users</div>
                    <div className="text-sm font-semibold text-white">27 Employees Tracked</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* KPI Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-20 md:mt-28"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {kpiCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="glass-card p-5 group cursor-default"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
                <div className="text-xs text-slate-400">{card.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
