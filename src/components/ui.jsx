import { useEffect, useRef } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'

// Scroll-triggered animation wrapper
export function AnimateOnScroll({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const controls = useAnimation()

  const directionMap = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
  }

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden: { opacity: 0, ...directionMap[direction] },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration: 0.7,
            delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Staggered children container
export function StaggerContainer({ children, className = '', staggerDelay = 0.1 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Individual stagger item
export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Section wrapper with consistent padding
export function Section({ children, className = '', id = '' }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto relative z-10">
        {children}
      </div>
    </section>
  )
}

// Section heading
export function SectionHeading({ badge, title, subtitle, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'

  return (
    <AnimateOnScroll className={`mb-16 md:mb-20 ${alignClass}`}>
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-violet/10 text-violet-light border border-violet/20 mb-6">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base md:text-lg text-slate-400 max-w-3xl leading-relaxed" style={align === 'center' ? { margin: '0 auto' } : {}}>
          {subtitle}
        </p>
      )}
    </AnimateOnScroll>
  )
}

// Browser mockup component
export function BrowserMockup({ src, alt, className = '' }) {
  return (
    <div className={`browser-mockup ${className}`}>
      <div className="browser-mockup-bar">
        <div className="browser-dot bg-red-500/80"></div>
        <div className="browser-dot bg-yellow-500/80"></div>
        <div className="browser-dot bg-green-500/80"></div>
        <div className="flex-1 mx-4">
          <div className="bg-white/5 rounded-md px-3 py-1 text-xs text-slate-500 max-w-xs">
            brightfuture.app/dashboard
          </div>
        </div>
      </div>
      <img src={src} alt={alt} className="w-full block" loading="lazy" />
    </div>
  )
}

// Floating orb background element
export function FloatingOrb({ color = 'violet', size = 400, top, left, right, bottom, delay = 0 }) {
  const colors = {
    violet: 'rgba(139, 92, 246, 0.12)',
    blue: 'rgba(59, 130, 246, 0.12)',
    cyan: 'rgba(6, 182, 212, 0.12)',
    rose: 'rgba(244, 63, 94, 0.08)',
  }

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${colors[color]}, transparent 70%)`,
        filter: 'blur(60px)',
        top, left, right, bottom,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}
