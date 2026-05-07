import { motion } from 'framer-motion'
import { Section, SectionHeading, StaggerContainer, StaggerItem, AnimateOnScroll, FloatingOrb } from './ui'
import { ShieldCheck, UserCog, Briefcase, User, Check, X, Lock, Key } from 'lucide-react'

const roles = [
  {
    icon: ShieldCheck,
    title: 'Admin',
    description: 'Full system access with complete oversight and control',
    color: 'from-rose to-pink-400',
    borderColor: 'border-rose/20',
    glowColor: 'hover:shadow-rose/20',
    permissions: [
      { label: 'Manage all users', allowed: true },
      { label: 'Create/Edit employees', allowed: true },
      { label: 'Conduct evaluations', allowed: true },
      { label: 'Delete records', allowed: true },
      { label: 'View audit logs', allowed: true },
      { label: 'Z-score analytics', allowed: true },
      { label: 'Full analytics access', allowed: true },
    ],
  },
  {
    icon: UserCog,
    title: 'HR',
    description: 'Employee and evaluation management with analytics',
    color: 'from-violet to-purple-400',
    borderColor: 'border-violet/20',
    glowColor: 'hover:shadow-violet/20',
    permissions: [
      { label: 'Manage all users', allowed: false },
      { label: 'Create/Edit employees', allowed: true },
      { label: 'Conduct evaluations', allowed: true },
      { label: 'Delete records', allowed: false },
      { label: 'View audit logs', allowed: false },
      { label: 'Z-score analytics', allowed: true },
      { label: 'Full analytics access', allowed: true },
    ],
  },
  {
    icon: Briefcase,
    title: 'Manager',
    description: 'Team evaluations and departmental dashboards',
    color: 'from-electric to-blue-400',
    borderColor: 'border-electric/20',
    glowColor: 'hover:shadow-electric/20',
    permissions: [
      { label: 'Manage all users', allowed: false },
      { label: 'Create/Edit employees', allowed: false },
      { label: 'Conduct evaluations', allowed: true },
      { label: 'Delete records', allowed: false },
      { label: 'View audit logs', allowed: false },
      { label: 'Z-score analytics', allowed: false },
      { label: 'Team dashboards', allowed: true },
    ],
  },
  {
    icon: User,
    title: 'Employee',
    description: 'Personal evaluation history and score visibility',
    color: 'from-cyan to-teal-400',
    borderColor: 'border-cyan/20',
    glowColor: 'hover:shadow-cyan/20',
    permissions: [
      { label: 'Manage all users', allowed: false },
      { label: 'Create/Edit employees', allowed: false },
      { label: 'Conduct evaluations', allowed: false },
      { label: 'Delete records', allowed: false },
      { label: 'View audit logs', allowed: false },
      { label: 'Z-score analytics', allowed: false },
      { label: 'Own evaluations only', allowed: true },
    ],
  },
]

export default function RBAC() {
  return (
    <Section id="rbac" className="section-gradient-2">
      <FloatingOrb color="violet" size={400} top="10%" left="-8%" />
      <FloatingOrb color="cyan" size={350} bottom="15%" right="-5%" delay={2} />

      <SectionHeading
        badge="Security & Access Control"
        title={<>Enterprise-Grade <span className="gradient-text">Role-Based Security</span></>}
        subtitle="Four distinct roles with carefully scoped permissions — enforced both in the UI and at every API endpoint. Zero unauthorized access, even if the frontend is bypassed."
      />

      {/* Security highlight */}
      <AnimateOnScroll className="mb-16">
        <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 border border-emerald/10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald to-teal-400 flex items-center justify-center shrink-0 shadow-lg shadow-emerald/20">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Dual-Layer Security Enforcement</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Permissions are enforced in the user interface <span className="text-white font-medium">(pages and buttons are hidden)</span> and independently at the server level <span className="text-white font-medium">(every API endpoint validates the user's role)</span>. This prevents unauthorized access even if a user bypasses the frontend.
            </p>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Role Cards */}
      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.1}>
        {roles.map((role) => (
          <StaggerItem key={role.title}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass-card p-6 h-full border ${role.borderColor} ${role.glowColor} hover:shadow-lg transition-all duration-500 relative overflow-hidden group`}
            >
              {/* Top gradient line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${role.color}`} />

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <role.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{role.title}</h3>
              <p className="text-xs text-slate-500 mb-5">{role.description}</p>

              <div className="space-y-2.5">
                {role.permissions.map((perm) => (
                  <div key={perm.label} className="flex items-center gap-2">
                    {perm.allowed ? (
                      <Check className="w-4 h-4 text-emerald shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 shrink-0" />
                    )}
                    <span className={`text-xs ${perm.allowed ? 'text-slate-300' : 'text-slate-600'}`}>
                      {perm.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Security features bar */}
      <AnimateOnScroll delay={0.2} className="mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Key, label: 'JWT Authentication', desc: 'HS256 signed tokens' },
            { icon: Lock, label: 'bcrypt Hashing', desc: 'Industry-standard passwords' },
            { icon: ShieldCheck, label: 'Session Expiry', desc: '8-hour auto-logout' },
            { icon: UserCog, label: 'Server-Side RBAC', desc: 'Every endpoint protected' },
          ].map((item) => (
            <div key={item.label} className="glass-card p-5 text-center">
              <item.icon className="w-6 h-6 text-violet-light mx-auto mb-3" />
              <div className="text-sm font-semibold text-white mb-1">{item.label}</div>
              <div className="text-xs text-slate-500">{item.desc}</div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </Section>
  )
}
