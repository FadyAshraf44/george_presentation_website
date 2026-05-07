import { motion } from 'framer-motion'
import { Section, SectionHeading, StaggerContainer, StaggerItem, AnimateOnScroll, FloatingOrb } from './ui'
import { Clock, ShieldCheck, TrendingUp, Scale, Building2, CreditCard, Eye, Zap, Users, BarChart3, FileCheck, HeartHandshake } from 'lucide-react'

const valueCards = [
  {
    icon: Clock,
    title: 'Reduced HR Workload',
    stat: '70%',
    statLabel: 'less admin time',
    description: 'Automation eliminates hours of manual score calculation, formula checking, and report compilation every review cycle.',
    color: 'from-violet to-purple-400',
  },
  {
    icon: ShieldCheck,
    title: 'Eliminate Manual Errors',
    stat: '100%',
    statLabel: 'accuracy',
    description: 'No more broken formulas, copy-paste errors, or miscalculated incentive payouts. Every score is computed reliably.',
    color: 'from-emerald to-teal-400',
  },
  {
    icon: Scale,
    title: 'Objective Evaluations',
    stat: '8',
    statLabel: 'standardized KPIs',
    description: 'Every employee is evaluated against the same criteria and formula. Decisions are data-backed and fully auditable.',
    color: 'from-electric to-blue-400',
  },
  {
    icon: Building2,
    title: 'Enterprise Scalability',
    stat: '1000+',
    statLabel: 'employees supported',
    description: 'From tens to thousands of employees — the platform scales without changing the process or adding complexity.',
    color: 'from-cyan to-teal-400',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    stat: '100%',
    statLabel: 'audit coverage',
    description: 'Complete audit trail means every evaluation action is traceable — essential for compliance, disputes, and governance.',
    color: 'from-amber to-orange-400',
  },
  {
    icon: CreditCard,
    title: 'Payroll Integration',
    stat: 'Instant',
    statLabel: 'CSV export',
    description: 'Export evaluation data with auto-calculated incentive percentages directly into payroll systems. Zero manual processing.',
    color: 'from-rose to-pink-400',
  },
]

const benefitGroups = [
  {
    title: 'For the Organization',
    icon: Building2,
    items: [
      'Reduced administrative burden through automation',
      'Consistent, defensible, data-backed evaluations',
      'Real-time dashboards replace quarterly reports',
      'Lower compliance risk with full audit logging',
    ],
  },
  {
    title: 'For HR Teams',
    icon: Users,
    items: [
      'Standardized 8-KPI framework eliminates ambiguity',
      'Single platform for all HR performance operations',
      'Z-score rankings identify training needs instantly',
    ],
  },
  {
    title: 'For Managers',
    icon: BarChart3,
    items: [
      'Guided forms with live feedback — no formulas needed',
      'Instant scores, categories, and incentive recommendations',
      'Clear team performance visibility via dashboards',
    ],
  },
  {
    title: 'For Employees',
    icon: HeartHandshake,
    items: [
      'Transparency into evaluation history and scores',
      'Fairness: same objective criteria applied to all peers',
    ],
  },
]

export default function BusinessValue() {
  return (
    <Section id="value" className="section-gradient-3">
      <FloatingOrb color="violet" size={450} top="5%" right="-8%" />
      <FloatingOrb color="blue" size={350} bottom="10%" left="-6%" delay={2} />

      <SectionHeading
        badge="Business Impact"
        title={<>Measurable ROI. <span className="gradient-text">Real Business Value.</span></>}
        subtitle="Bright Future isn't just a tool — it's a strategic investment that delivers measurable operational efficiency gains, compliance assurance, and workforce intelligence."
      />

      {/* Value metrics grid */}
      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20" staggerDelay={0.08}>
        {valueCards.map((card) => (
          <StaggerItem key={card.title}>
            <div className="glass-card p-7 h-full group relative overflow-hidden stat-block">
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="flex items-start justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-extrabold gradient-text">{card.stat}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">{card.statLabel}</div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{card.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Benefit groups */}
      <AnimateOnScroll>
        <div className="grid md:grid-cols-2 gap-6">
          {benefitGroups.map((group) => (
            <div key={group.title} className="glass-card p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet to-electric flex items-center justify-center">
                  <group.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">{group.title}</h3>
              </div>
              <div className="space-y-3">
                {group.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Zap className="w-4 h-4 text-violet-light mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-400 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
