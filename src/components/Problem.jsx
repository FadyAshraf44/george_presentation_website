import { Section, SectionHeading, StaggerContainer, StaggerItem, AnimateOnScroll, FloatingOrb } from './ui'
import { FileSpreadsheet, Scale, Eye, Clock, Lock, AlertTriangle } from 'lucide-react'

const problems = [
  {
    icon: FileSpreadsheet,
    title: 'Spreadsheet Chaos',
    description: 'Critical performance data scattered across dozens of spreadsheets, emails, and paper forms. No single source of truth.',
    impact: 'Hours lost compiling data every review cycle',
    color: 'from-rose to-pink-400',
  },
  {
    icon: Scale,
    title: 'Evaluation Bias',
    description: 'Different managers apply different criteria. Subjective scoring skews results toward personal favoritism — not actual performance.',
    impact: 'Unfair, incomparable evaluations across teams',
    color: 'from-amber to-orange-400',
  },
  {
    icon: Eye,
    title: 'Zero Audit Trail',
    description: 'Changes to evaluations are invisible. No accountability for who changed what, when. Critical for compliance — completely missing.',
    impact: 'Compliance risk and dispute vulnerability',
    color: 'from-violet to-purple-400',
  },
  {
    icon: Clock,
    title: 'Delayed Insights',
    description: 'Reports and analytics require manual compilation — often weeks after evaluations conclude. Leaders fly blind.',
    impact: 'Decisions made on outdated information',
    color: 'from-electric to-blue-400',
  },
  {
    icon: Lock,
    title: 'No Access Control',
    description: 'Sensitive data — salaries, performance scores, incentive decisions — accessible to anyone who has the file.',
    impact: 'Data breaches and privacy violations',
    color: 'from-cyan to-teal-400',
  },
  {
    icon: AlertTriangle,
    title: 'Manual Calculation Errors',
    description: 'Copy-paste errors and broken formulas lead to incorrect incentive payouts. One wrong formula = thousands lost.',
    impact: 'Financial losses from payroll mistakes',
    color: 'from-red-500 to-rose',
  },
]

export default function Problem() {
  return (
    <Section id="problem" className="section-gradient-1">
      <FloatingOrb color="rose" size={400} top="20%" right="-5%" />
      <FloatingOrb color="violet" size={300} bottom="10%" left="-5%" delay={3} />

      <SectionHeading
        badge="The Problem"
        title={<>The Hidden Cost of <span className="gradient-text-warm">Manual HR Reviews</span></>}
        subtitle="Most organizations still rely on fragmented, subjective processes that introduce bias, errors, and compliance risks. The impact is measurable — and costly."
      />

      {/* Before/After comparison header */}
      <AnimateOnScroll className="text-center mb-12">
        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-rose/10 border border-rose/20">
          <div className="w-2 h-2 rounded-full bg-rose animate-pulse" />
          <span className="text-sm font-medium text-rose">Every organization faces these challenges</span>
        </div>
      </AnimateOnScroll>

      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
        {problems.map((problem) => (
          <StaggerItem key={problem.title}>
            <div className="glass-card p-7 h-full group relative overflow-hidden">
              {/* Gradient border top */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${problem.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <problem.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-white mb-3">{problem.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{problem.description}</p>

              {/* Impact callout */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <AlertTriangle className="w-4 h-4 text-amber mt-0.5 shrink-0" />
                <span className="text-xs text-slate-500 leading-relaxed">{problem.impact}</span>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Bottom stat line */}
      <AnimateOnScroll delay={0.3} className="mt-16">
        <div className="glass-card p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '60%', label: 'of HR time spent on admin' },
              { value: '73%', label: 'of employees feel reviews are biased' },
              { value: '90%', label: 'of spreadsheets contain errors' },
              { value: '$3.5M', label: 'avg cost of compliance failure' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold gradient-text-warm mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
