import { motion } from 'framer-motion'
import { Section, SectionHeading, StaggerContainer, StaggerItem, AnimateOnScroll, FloatingOrb, BrowserMockup } from './ui'
import { Gauge, BarChart3, Shield, FileCheck, LayoutDashboard, History, Download, Moon, ArrowRight, Check } from 'lucide-react'

const features = [
  {
    icon: Gauge,
    title: 'Automated KPI Scoring',
    description: 'Score employees across 8 weighted KPIs. The system instantly calculates composite scores, assigns performance tiers, and recommends incentives.',
    color: 'from-violet to-purple-400',
    highlights: ['8 standardized KPIs', 'Weighted composite scores', 'Zero formula errors'],
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Interactive dashboards with department comparisons, performance distributions, radar charts, and z-score peer rankings — updated after every evaluation.',
    color: 'from-electric to-cyan',
    highlights: ['Department comparisons', 'Z-score rankings', 'Live trend charts'],
  },
  {
    icon: Shield,
    title: 'Role-Based Security',
    description: 'Four-tier RBAC system (Admin, HR, Manager, Employee) with server-side enforcement. Every API endpoint validates permissions independently.',
    color: 'from-emerald to-teal-400',
    highlights: ['4 distinct roles', 'Server-side enforcement', 'JWT authentication'],
  },
  {
    icon: History,
    title: 'Complete Audit Trail',
    description: 'Every creation, update, or deletion is logged with actor identity, timestamp, and full before/after snapshots. Full accountability.',
    color: 'from-amber to-orange-400',
    highlights: ['Full change history', 'Actor tracking', 'Compliance-ready'],
  },
  {
    icon: Download,
    title: 'Export & Reporting',
    description: 'Generate professional PDF evaluation reports and structured CSV exports for payroll integration, archiving, or BI tools.',
    color: 'from-rose to-pink-400',
    highlights: ['PDF reports', 'CSV data export', 'Payroll-ready'],
  },
  {
    icon: LayoutDashboard,
    title: 'Unified Workspace',
    description: 'Employee records, evaluations, analytics, and exports — all centralized in one modern, intuitive interface. No more scattered tools.',
    color: 'from-cyan to-blue-400',
    highlights: ['Single source of truth', 'Intuitive UI', 'Dark/Light themes'],
  },
]

export default function Solution() {
  return (
    <Section id="solution" className="section-gradient-2">
      <FloatingOrb color="violet" size={500} top="-5%" left="-10%" />
      <FloatingOrb color="cyan" size={400} bottom="5%" right="-10%" delay={2} />

      <SectionHeading
        badge="The Solution"
        title={<>One Platform. <span className="gradient-text">Complete Control.</span></>}
        subtitle="Bright Future replaces fragmented HR processes with a centralized, automated, and secure performance evaluation system — purpose-built for modern organizations."
      />

      {/* Feature grid */}
      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20" staggerDelay={0.08}>
        {features.map((feature) => (
          <StaggerItem key={feature.title}>
            <div className="glass-card p-7 h-full group relative overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">{feature.description}</p>

              <div className="space-y-2">
                {feature.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald shrink-0" />
                    <span className="text-xs text-slate-500">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Visual showcase: before → after */}
      <AnimateOnScroll>
        <div className="glass-card p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald/10 text-emerald border border-emerald/20 mb-5">
                How It Works
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                From Login to Actionable Insights in <span className="gradient-text">Seconds</span>
              </h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                The moment an evaluation is submitted, the system automatically calculates scores, classifies performance tiers, recommends incentives, and updates every dashboard — in real time.
              </p>

              <div className="space-y-4">
                {[
                  'HR or Manager logs in securely',
                  'Adjust 8 KPI sliders with live score preview',
                  'Submit — scores, categories, and incentives auto-calculate',
                  'Dashboards refresh instantly with new analytics',
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet to-electric flex items-center justify-center shrink-0 text-xs font-bold text-white">
                      {i + 1}
                    </div>
                    <span className="text-sm text-slate-300 pt-1">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <BrowserMockup
                src="/screenshots/New Evaluation.png"
                alt="New Evaluation Interface"
                className="shadow-xl"
              />
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
