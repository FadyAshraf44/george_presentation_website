import { motion } from 'framer-motion'
import { Section, SectionHeading, AnimateOnScroll, StaggerContainer, StaggerItem, FloatingOrb } from './ui'
import { Container, Cloud, Settings, Rocket, Terminal, CheckCircle2 } from 'lucide-react'

export default function Deployment() {
  return (
    <Section id="deploy" className="section-gradient-2">
      <FloatingOrb color="cyan" size={350} top="5%" right="-5%" />
      <FloatingOrb color="violet" size={300} bottom="10%" left="-5%" delay={2} />

      <SectionHeading
        badge="DevOps & Deployment"
        title={<>Production-Ready. <span className="gradient-text">One Command.</span></>}
        subtitle="Fully containerized with Docker Compose. The entire stack — database, backend, and frontend — launches in a single command with zero manual configuration."
      />

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Terminal Block */}
        <AnimateOnScroll direction="left">
          <div className="terminal-block">
            <div className="terminal-header">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-slate-500 font-mono">terminal — bash</span>
            </div>
            <div className="p-5 text-sm font-mono leading-relaxed space-y-3">
              <div>
                <span className="text-slate-500">$</span>{' '}
                <span className="text-emerald">docker compose up --build</span>
              </div>
              <div className="text-slate-600">
                [+] Building 3/3 services...
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                  <span className="text-slate-400">PostgreSQL 16 — <span className="text-cyan">port 5432</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                  <span className="text-slate-400">FastAPI Backend — <span className="text-cyan">port 8000</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                  <span className="text-slate-400">React Frontend — <span className="text-cyan">port 5173</span></span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5">
                <span className="text-slate-500">$</span>{' '}
                <span className="text-slate-400">All services running ✓</span>
              </div>
              <div>
                <span className="text-slate-500">$</span>{' '}
                <span className="text-violet-light">API docs → localhost:8000/docs</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500">$</span>
                <span className="w-2 h-4 bg-emerald animate-pulse inline-block" />
              </div>
            </div>
          </div>

          {/* Environment config */}
          <div className="terminal-block mt-5">
            <div className="terminal-header">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-slate-500 font-mono">.env.example</span>
            </div>
            <div className="p-5 text-xs font-mono leading-relaxed space-y-1">
              <div><span className="text-slate-600"># Database</span></div>
              <div><span className="text-cyan">DATABASE_URL</span>=<span className="text-amber">postgresql://...</span></div>
              <div className="pt-2"><span className="text-slate-600"># Security</span></div>
              <div><span className="text-cyan">JWT_SECRET</span>=<span className="text-amber">your-secret-key</span></div>
              <div><span className="text-cyan">JWT_EXPIRY</span>=<span className="text-amber">8h</span></div>
              <div className="pt-2"><span className="text-slate-600"># CORS</span></div>
              <div><span className="text-cyan">CORS_ORIGINS</span>=<span className="text-amber">http://localhost:5173</span></div>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Right: Feature cards */}
        <div>
          <StaggerContainer className="space-y-4" staggerDelay={0.1}>
            {[
              {
                icon: Container,
                title: 'Docker Compose',
                description: 'Three services orchestrated together: PostgreSQL, FastAPI, and React. Single-command deployment with automatic networking.',
                color: 'from-electric to-cyan',
              },
              {
                icon: Cloud,
                title: 'Containerized Architecture',
                description: 'Each service runs in its own isolated container. Consistent behavior across development, staging, and production environments.',
                color: 'from-violet to-purple-400',
              },
              {
                icon: Settings,
                title: 'Environment Configuration',
                description: 'All sensitive values (database URLs, JWT secrets, CORS settings) managed through environment variables. Includes .env.example template.',
                color: 'from-amber to-orange-400',
              },
              {
                icon: Rocket,
                title: 'Production Ready',
                description: 'PostgreSQL for production-grade persistence, bcrypt password hashing, session expiry, and server-side RBAC. Built for real-world deployment.',
                color: 'from-emerald to-teal-400',
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="glass-card p-6 group">
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Service table */}
          <AnimateOnScroll delay={0.2} className="mt-6">
            <div className="glass-card p-5 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-xs text-slate-500 font-medium py-2 pr-4">Service</th>
                    <th className="text-left text-xs text-slate-500 font-medium py-2 pr-4">Port</th>
                    <th className="text-left text-xs text-slate-500 font-medium py-2">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-white/[0.03]">
                    <td className="py-2.5 pr-4 font-mono text-emerald text-xs">PostgreSQL</td>
                    <td className="py-2.5 pr-4 font-mono text-cyan text-xs">5432</td>
                    <td className="py-2.5 text-xs text-slate-400">Production-grade relational database</td>
                  </tr>
                  <tr className="border-b border-white/[0.03]">
                    <td className="py-2.5 pr-4 font-mono text-violet-light text-xs">FastAPI</td>
                    <td className="py-2.5 pr-4 font-mono text-cyan text-xs">8000</td>
                    <td className="py-2.5 text-xs text-slate-400">Application server + Swagger at /docs</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-electric-light text-xs">React</td>
                    <td className="py-2.5 pr-4 font-mono text-cyan text-xs">5173</td>
                    <td className="py-2.5 text-xs text-slate-400">Frontend web application</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </Section>
  )
}
