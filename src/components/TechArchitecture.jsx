import { motion } from 'framer-motion'
import { Section, SectionHeading, AnimateOnScroll, StaggerContainer, StaggerItem, FloatingOrb } from './ui'
import { Monitor, Server, Database, ArrowDown, Shield, Layers, Code2, Palette, Gauge, FileJson, Lock, Container } from 'lucide-react'

const frontendTech = [
  { name: 'React 19', desc: 'Modern UI framework', icon: Code2 },
  { name: 'Vite', desc: 'Lightning-fast build tool', icon: Gauge },
  { name: 'Tailwind CSS', desc: 'Utility-first styling', icon: Palette },
  { name: 'Recharts', desc: 'Interactive charts', icon: Layers },
  { name: 'Framer Motion', desc: 'Smooth animations', icon: Layers },
]

const backendTech = [
  { name: 'Python 3.11', desc: 'Core runtime', icon: Code2 },
  { name: 'FastAPI', desc: 'High-performance API', icon: Server },
  { name: 'SQLAlchemy', desc: 'ORM layer', icon: Database },
  { name: 'JWT (HS256)', desc: 'Authentication', icon: Lock },
  { name: 'ReportLab', desc: 'PDF generation', icon: FileJson },
]

const dbTech = [
  { name: 'PostgreSQL 16', desc: 'Production database', icon: Database },
  { name: 'SQLite', desc: 'Development database', icon: Database },
]

export default function TechArchitecture() {
  return (
    <Section id="tech" className="section-gradient-1">
      <FloatingOrb color="cyan" size={400} top="10%" left="-8%" />
      <FloatingOrb color="violet" size={350} bottom="15%" right="-5%" delay={2} />

      <SectionHeading
        badge="Architecture"
        title={<>Built on a <span className="gradient-text">Modern Stack</span></>}
        subtitle="A clean three-tier architecture designed for performance, scalability, and maintainability. Every layer is purpose-built with industry-leading technologies."
      />

      {/* Architecture Diagram */}
      <AnimateOnScroll className="mb-20">
        <div className="max-w-4xl mx-auto">
          {/* Frontend Layer */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass-card p-6 md:p-8 border border-electric/20 mb-3 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric to-cyan" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric to-cyan flex items-center justify-center shadow-lg">
                <Monitor className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Frontend — User Interface</h3>
                <p className="text-xs text-slate-500">React-based SPA accessible from any modern browser</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {frontendTech.map((t) => (
                <div key={t.name} className="bg-white/[0.03] rounded-lg p-3 text-center border border-white/[0.04] group-hover:border-electric/10 transition-colors">
                  <t.icon className="w-5 h-5 text-electric-light mx-auto mb-2" />
                  <div className="text-xs font-semibold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-500">{t.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Arrow */}
          <div className="flex justify-center py-2">
            <div className="flex flex-col items-center gap-1 text-slate-600">
              <div className="text-[10px] uppercase tracking-wider">Secure HTTPS</div>
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </div>
          </div>

          {/* Backend Layer */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass-card p-6 md:p-8 border border-violet/20 mb-3 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet to-purple-400" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet to-purple-400 flex items-center justify-center shadow-lg">
                <Server className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Backend — Application Server</h3>
                <p className="text-xs text-slate-500">Business logic, scoring engine, security, and audit logging</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {backendTech.map((t) => (
                <div key={t.name} className="bg-white/[0.03] rounded-lg p-3 text-center border border-white/[0.04] group-hover:border-violet/10 transition-colors">
                  <t.icon className="w-5 h-5 text-violet-light mx-auto mb-2" />
                  <div className="text-xs font-semibold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-500">{t.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Arrow */}
          <div className="flex justify-center py-2">
            <div className="flex flex-col items-center gap-1 text-slate-600">
              <div className="text-[10px] uppercase tracking-wider">SQL Queries</div>
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </div>
          </div>

          {/* Database Layer */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass-card p-6 md:p-8 border border-emerald/20 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald to-teal-400" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald to-teal-400 flex items-center justify-center shadow-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Database — Persistent Storage</h3>
                <p className="text-xs text-slate-500">Employees, evaluations, users, and audit logs</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-sm">
              {dbTech.map((t) => (
                <div key={t.name} className="bg-white/[0.03] rounded-lg p-3 text-center border border-white/[0.04] group-hover:border-emerald/10 transition-colors">
                  <t.icon className="w-5 h-5 text-emerald mx-auto mb-2" />
                  <div className="text-xs font-semibold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-500">{t.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </AnimateOnScroll>

      {/* Integration Points */}
      <AnimateOnScroll delay={0.1}>
        <div className="glass-card p-8">
          <h3 className="text-lg font-bold text-white mb-6 text-center">Integration Points</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: FileJson, title: 'CSV → Payroll', desc: 'Export evaluation data directly into any payroll or HRIS platform' },
              { icon: Shield, title: 'PDF → Records', desc: 'Professional evaluation reports for archiving in document management systems' },
              { icon: Code2, title: 'REST API', desc: 'Documented Swagger API at /docs for third-party HR tool integrations' },
            ].map((item) => (
              <div key={item.title} className="bg-white/[0.02] rounded-xl p-5 border border-white/[0.04] text-center">
                <item.icon className="w-8 h-8 text-cyan mx-auto mb-3" />
                <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                <div className="text-xs text-slate-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
