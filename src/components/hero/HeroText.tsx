import { motion } from 'framer-motion'
import { ArrowRightIcon, PlayCircleIcon } from '@heroicons/react/24/outline'
import { useWalletStore } from '@/store'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function HeroText() {
  const { toggleWallet } = useWalletStore()

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Badge */}
      <motion.div variants={itemVariants} className="inline-flex items-center gap-2 glass-cyan rounded-full px-4 py-1.5 mb-6">
        <span className="w-2 h-2 rounded-full bg-cyan pulse-dot" />
        <span className="text-cyan text-xs font-semibold tracking-wide uppercase">
          Live on 18 Networks
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none mb-6">
        <span className="text-text">The Future</span>
        <br />
        <span className="text-text">of </span>
        <span className="gradient-text-multi">DeFi</span>
        <br />
        <span className="text-text">is Here.</span>
      </motion.h1>

      <motion.p variants={itemVariants} className="text-muted text-lg leading-relaxed mb-8 max-w-lg">
        ChainVault is a non-custodial, multi-chain protocol for lending, swapping, and
        yield farming. Audited by Trail of Bits. $2.84B TVL. Zero compromises.
      </motion.p>

      {/* Key stats inline */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-6 mb-10">
        {[
          { label: 'TVL', value: '$2.84B' },
          { label: 'APY up to', value: '24.7%' },
          { label: 'Security Score', value: '98/100' },
        ].map((s) => (
          <div key={s.label}>
            <div className="text-2xl font-black gradient-text-cyan">{s.value}</div>
            <div className="text-muted text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* CTAs */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
        <button
          onClick={toggleWallet}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan to-purple text-white font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity hover:shadow-xl hover:shadow-cyan/20"
        >
          Launch App
          <ArrowRightIcon className="w-4 h-4" />
        </button>
        <a
          href="#features"
          className="flex items-center gap-2 glass border border-white/10 text-text font-semibold px-7 py-3.5 rounded-full hover:border-cyan/30 transition-all"
        >
          <PlayCircleIcon className="w-5 h-5 text-cyan" />
          How it Works
        </a>
      </motion.div>
    </motion.div>
  )
}
