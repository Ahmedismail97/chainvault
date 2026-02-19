import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { FEATURES } from '@/constants'
import {
  LockClosedIcon,
  ArrowsRightLeftIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline'

const iconMap = {
  'Non-Custodial': LockClosedIcon,
  'Multi-Chain': ArrowsRightLeftIcon,
  'Audited Contracts': ShieldCheckIcon,
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Features() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="features" className="py-20 sm:py-28 bg-bg relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-cyan font-semibold text-sm tracking-widest uppercase"
          >
            Core Protocol
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black"
          >
            Built Different,{' '}
            <span className="gradient-text-multi">Built Better</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-muted text-lg max-w-2xl mx-auto"
          >
            Three core pillars that make ChainVault the most trusted DeFi protocol
            in the ecosystem.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6"
        >
          {FEATURES.map((feat) => {
            const Icon = iconMap[feat.title as keyof typeof iconMap] ?? ShieldCheckIcon
            return (
              <motion.div
                key={feat.title}
                variants={cardVariants}
                className="glass rounded-2xl p-8 hover:border-cyan/20 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: feat.iconBg }}
                >
                  <Icon className="w-6 h-6" style={{ color: feat.iconColor }} />
                </div>

                <h3 className="text-xl font-black text-text mb-3">{feat.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{feat.description}</p>

                <ul className="space-y-2.5">
                  {feat.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <CheckCircleIcon
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: feat.iconColor }}
                      />
                      <span className="text-sm text-muted/80">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom accent */}
                <div
                  className="mt-8 h-px w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(to right, transparent, ${feat.iconColor}, transparent)`,
                  }}
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
