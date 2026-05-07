import { motion } from 'framer-motion'
import { Section, SectionHeading, AnimateOnScroll, FloatingOrb, BrowserMockup } from './ui'
import { BarChart3, PieChart, TrendingUp, Users, Activity, Target } from 'lucide-react'

const features = [
  { icon: BarChart3, label: 'Department Performance', desc: 'Compare average scores across all departments instantly' },
  { icon: PieChart, label: 'Score Distribution', desc: 'See how employees fall across performance tiers' },
  { icon: TrendingUp, label: 'Attendance Trends', desc: 'Track reliability and presence patterns over time' },
  { icon: Users, label: 'Top Performers', desc: 'Living leaderboard of highest-scoring employees' },
  { icon: Activity, label: 'Radar Profiling', desc: 'Visualize strengths and weaknesses across 8 KPIs' },
  { icon: Target, label: 'Z-Score Analysis', desc: 'Statistical peer comparison within each department' },
]

export default function Analytics() {
  return (
    <Section id="analytics" className="section-gradient-1">
      <FloatingOrb color="blue" size={500} top="0%" right="-10%" />
      <FloatingOrb color="violet" size={400} bottom="5%" left="-8%" delay={3} />

      <SectionHeading
        badge="Analytics & Dashboards"
        title={<>Intelligence at <span className="gradient-text">Every Level</span></>}
        subtitle="From organizational overviews to individual employee profiles — every insight is visualized, interactive, and updated in real time."
      />

      {/* Feature pills */}
      <AnimateOnScroll className="flex flex-wrap justify-center gap-3 mb-16">
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            whileHover={{ scale: 1.05, y: -2 }}
            className="glass-card px-4 py-3 flex items-center gap-2.5 cursor-default"
          >
            <f.icon className="w-4 h-4 text-electric-light" />
            <div>
              <div className="text-xs font-semibold text-white">{f.label}</div>
              <div className="text-[10px] text-slate-500">{f.desc}</div>
            </div>
          </motion.div>
        ))}
      </AnimateOnScroll>

      {/* Cinematic Screenshot Showcase */}
      {/* Main dashboard — full width spotlight */}
      <AnimateOnScroll className="mb-12">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-violet/20 via-electric/10 to-cyan/20 rounded-3xl blur-xl opacity-50" />
          <div className="relative">
            <BrowserMockup
              src="/screenshots/Analytics.png"
              alt="Analytics Dashboard — Organization Performance"
              className="shadow-2xl"
            />
          </div>
        </div>
      </AnimateOnScroll>

      {/* Side by side analytics */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        <AnimateOnScroll direction="left">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-violet/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
            <BrowserMockup
              src="/screenshots/Analytics2.png"
              alt="Top Performers & Attendance Trends"
              className="relative shadow-xl"
            />
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll direction="right" delay={0.1}>
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-electric/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
            <BrowserMockup
              src="/screenshots/profile 1.png"
              alt="Employee Profile with Radar Chart"
              className="relative shadow-xl"
            />
          </div>
        </AnimateOnScroll>
      </div>

      {/* Full width profile view */}
      <AnimateOnScroll delay={0.1}>
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan/20 via-violet/10 to-electric/20 rounded-3xl blur-xl opacity-40" />
          <div className="relative">
            <BrowserMockup
              src="/screenshots/profile 2.png"
              alt="Detailed Employee Performance Profile"
              className="shadow-2xl"
            />
          </div>
        </div>
      </AnimateOnScroll>

      {/* Employees and Evaluation views */}
      <div className="grid lg:grid-cols-2 gap-8 mt-12">
        <AnimateOnScroll direction="left">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-emerald/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
            <BrowserMockup
              src="/screenshots/Employees.png"
              alt="Employee Management List"
              className="relative shadow-xl"
            />
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll direction="right" delay={0.1}>
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-amber/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
            <BrowserMockup
              src="/screenshots/Evaluation Report.png"
              alt="PDF Evaluation Report"
              className="relative shadow-xl"
            />
          </div>
        </AnimateOnScroll>
      </div>

      {/* Bottom insight */}
      <AnimateOnScroll delay={0.2} className="mt-16">
        <div className="glass-card p-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '6+', label: 'Chart Types' },
              { value: 'Real-Time', label: 'Data Refresh' },
              { value: 'PDF & CSV', label: 'Export Formats' },
              { value: '∞', label: 'Historical Records' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{s.value}</div>
                <div className="text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
