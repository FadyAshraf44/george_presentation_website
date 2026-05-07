import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Section, SectionHeading, AnimateOnScroll, StaggerContainer, StaggerItem, FloatingOrb, BrowserMockup } from './ui'
import { Zap, Sparkles, SmilePlus, Clock, Handshake, Brain, MessageSquare, Lightbulb, Trophy, Star, TrendingUp, AlertTriangle, XCircle } from 'lucide-react'

const kpis = [
  { icon: Zap, name: 'Productivity', weight: 25, color: 'from-violet to-purple-400', score: 92 },
  { icon: Sparkles, name: 'Quality of Work', weight: 15, color: 'from-electric to-blue-400', score: 88 },
  { icon: SmilePlus, name: 'Customer Satisfaction', weight: 15, color: 'from-cyan to-teal-400', score: 85 },
  { icon: Clock, name: 'Attendance', weight: 15, color: 'from-emerald to-green-400', score: 95 },
  { icon: Handshake, name: 'Teamwork', weight: 10, color: 'from-amber to-yellow-400', score: 78 },
  { icon: Brain, name: 'Problem Solving', weight: 10, color: 'from-rose to-pink-400', score: 82 },
  { icon: MessageSquare, name: 'Communication', weight: 5, color: 'from-indigo-400 to-violet', score: 90 },
  { icon: Lightbulb, name: 'Innovation', weight: 5, color: 'from-orange-400 to-amber', score: 75 },
]

const categories = [
  { range: '90–100', label: 'Outstanding', icon: Trophy, color: 'text-emerald', bg: 'bg-emerald/10', border: 'border-emerald/20', incentive: '20%' },
  { range: '80–89', label: 'Very Good', icon: Star, color: 'text-violet-light', bg: 'bg-violet/10', border: 'border-violet/20', incentive: '15%' },
  { range: '70–79', label: 'Good', icon: TrendingUp, color: 'text-electric-light', bg: 'bg-electric/10', border: 'border-electric/20', incentive: '10%' },
  { range: '60–69', label: 'Needs Improvement', icon: AlertTriangle, color: 'text-amber', bg: 'bg-amber/10', border: 'border-amber/20', incentive: '0%' },
  { range: 'Below 60', label: 'Poor', icon: XCircle, color: 'text-rose', bg: 'bg-rose/10', border: 'border-rose/20', incentive: '0%' },
]

function AnimatedScore({ value }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value * 10) / 10)
      if (progress < 1) requestAnimationFrame(animate)
    }
    animate()
  }, [isInView, value])

  return <span ref={ref}>{display.toFixed(1)}</span>
}

function RadialProgress({ value, max = 100, size = 100, stroke = 8, color = '#8b5cf6' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const radius = (size - stroke) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (isInView ? (value / max) * circumference : 0)

  return (
    <div ref={ref} className="radial-progress" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-white">{isInView ? value : 0}</span>
      </div>
    </div>
  )
}

export default function KPIShowcase() {
  const compositeScore = kpis.reduce((sum, k) => sum + (k.score * k.weight / 100), 0)

  return (
    <Section id="kpi" className="section-gradient-3">
      <FloatingOrb color="violet" size={500} top="5%" right="-10%" />
      <FloatingOrb color="blue" size={400} bottom="10%" left="-8%" delay={2} />

      <SectionHeading
        badge="KPI Engine"
        title={<>Precision Scoring. <span className="gradient-text">Zero Guesswork.</span></>}
        subtitle="Every employee is evaluated across 8 standardized KPIs with predefined weights. The system computes a weighted composite score, assigns a performance category, and recommends an incentive — automatically."
      />

      {/* KPI Grid */}
      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16" staggerDelay={0.06}>
        {kpis.map((kpi) => (
          <StaggerItem key={kpi.name}>
            <div className="glass-card p-5 group relative overflow-hidden text-center">
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${kpi.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="flex justify-center mb-4">
                <RadialProgress
                  value={kpi.score}
                  color={kpi.name === 'Productivity' ? '#8b5cf6' : kpi.name === 'Quality of Work' ? '#3b82f6' : kpi.name === 'Customer Satisfaction' ? '#06b6d4' : kpi.name === 'Attendance' ? '#10b981' : kpi.name === 'Teamwork' ? '#f59e0b' : kpi.name === 'Problem Solving' ? '#f43f5e' : kpi.name === 'Communication' ? '#6366f1' : '#f97316'}
                />
              </div>

              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${kpi.color} bg-clip-text mb-2`}>
                <kpi.icon className="w-3.5 h-3.5 text-slate-300" />
                <span className="text-xs font-semibold text-slate-200">{kpi.name}</span>
              </div>

              <div className="text-xs text-slate-500 mt-1">Weight: <span className="text-white font-semibold">{kpi.weight}%</span></div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Live Score Calculation Concept */}
      <AnimateOnScroll className="mb-16">
        <div className="glass-card p-8 md:p-10 animate-pulse-glow">
          <div className="grid md:grid-cols-3 gap-8 items-center text-center">
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Composite Score</div>
              <div className="text-5xl md:text-6xl font-extrabold gradient-text">
                <AnimatedScore value={compositeScore} />
              </div>
              <div className="text-sm text-slate-400 mt-2">out of 100</div>
            </div>

            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Performance Category</div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald/10 border border-emerald/20">
                <Trophy className="w-5 h-5 text-emerald" />
                <span className="text-lg font-bold text-emerald">
                  {compositeScore >= 90 ? 'Outstanding' : compositeScore >= 80 ? 'Very Good' : 'Good'}
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Recommended Incentive</div>
              <div className="text-5xl md:text-6xl font-extrabold text-emerald">
                {compositeScore >= 90 ? '20%' : compositeScore >= 80 ? '15%' : '10%'}
              </div>
              <div className="text-sm text-slate-400 mt-2">bonus recommendation</div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Performance Categories */}
      <AnimateOnScroll className="mb-16">
        <h3 className="text-xl font-bold text-white text-center mb-8">Performance Classification & Incentive Tiers</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`glass-card p-5 text-center ${cat.bg} border ${cat.border} cursor-default`}
            >
              <cat.icon className={`w-8 h-8 ${cat.color} mx-auto mb-3`} />
              <div className={`text-sm font-bold ${cat.color} mb-1`}>{cat.label}</div>
              <div className="text-xs text-slate-500 mb-2">{cat.range}</div>
              <div className={`text-lg font-extrabold ${cat.color}`}>{cat.incentive}</div>
              <div className="text-[10px] text-slate-600 uppercase tracking-wider">bonus</div>
            </motion.div>
          ))}
        </div>
      </AnimateOnScroll>

      {/* KPI Screenshots */}
      <div className="grid lg:grid-cols-2 gap-8">
        <AnimateOnScroll direction="left">
          <BrowserMockup
            src="/screenshots/KPI Scores 1.png"
            alt="KPI Scoring Interface"
            className="shadow-xl"
          />
        </AnimateOnScroll>
        <AnimateOnScroll direction="right" delay={0.15}>
          <BrowserMockup
            src="/screenshots/KPI Scores 2.png"
            alt="KPI Score Results"
            className="shadow-xl"
          />
        </AnimateOnScroll>
      </div>
    </Section>
  )
}
