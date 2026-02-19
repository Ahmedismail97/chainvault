import { motion } from 'framer-motion'
import { ShieldCheckIcon, LockClosedIcon, ClockIcon } from '@heroicons/react/24/outline'
import { SECURITY_PILLARS, AUDIT_BADGES } from '@/constants'

const pillarIcons = [ShieldCheckIcon, LockClosedIcon, ClockIcon]

export default function Security() {
  return (
    <section id="security" className="py-20 sm:py-28 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Shield icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan/20 to-purple/20 border border-cyan/20 flex items-center justify-center mb-8"
        >
          <ShieldCheckIcon className="w-10 h-10 text-cyan" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-cyan font-semibold text-sm tracking-widest uppercase"
        >
          Security First
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
        >
          Fort Knox for{' '}
          <span className="gradient-text-cyan">Your Assets</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted text-lg max-w-2xl mx-auto mb-12"
        >
          Every line of code has been scrutinized by the industry's top security
          researchers. Formal verification. Continuous monitoring. No shortcuts.
        </motion.p>

        {/* Audit badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {AUDIT_BADGES.map((badge) => (
            <div
              key={badge.name}
              className="glass-cyan rounded-xl px-5 py-3 flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-cyan" />
              <span className="text-text font-semibold text-sm">{badge.name}</span>
              <span className="text-cyan text-xs font-bold bg-cyan/10 px-2 py-0.5 rounded-full">
                {badge.score}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Security pillars */}
        <div className="grid md:grid-cols-3 gap-6 text-left">
          {SECURITY_PILLARS.map((pillar, i) => {
            const Icon = pillarIcons[i]
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="glass rounded-2xl p-6 hover:border-cyan/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan" />
                </div>
                <h3 className="text-text font-bold mb-2">{pillar.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{pillar.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bug bounty callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 glass-purple rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-left">
            <p className="text-text font-bold">Active Bug Bounty Program</p>
            <p className="text-muted text-sm">Report vulnerabilities and earn up to $2,000,000 USDC</p>
          </div>
          <a
            href="#"
            className="flex-shrink-0 px-6 py-2.5 rounded-full glass-purple border border-purple/30 text-purple font-bold text-sm hover:bg-purple/10 transition-colors"
          >
            View Program →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
