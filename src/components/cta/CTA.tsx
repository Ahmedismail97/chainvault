import { motion } from 'framer-motion'
import { ArrowRightIcon, RocketLaunchIcon } from '@heroicons/react/24/outline'
import { useWalletStore } from '@/store'
import { truncateAddress } from '@/lib/utils'

export default function CTA() {
  const { connected, address, toggleWallet } = useWalletStore()

  return (
    <section className="py-20 sm:py-28 bg-surface relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-purple/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-radial from-cyan/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-purple/20 border border-white/10 mb-6">
            <RocketLaunchIcon className="w-8 h-8 text-cyan" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
            Ready to{' '}
            <span className="gradient-text-multi">Earn More</span>
            <br />
            From Your Crypto?
          </h2>

          <p className="text-muted text-lg max-w-2xl mx-auto mb-10">
            Join 142,000+ users already generating yield with ChainVault.
            Non-custodial. Audited. Transparent. Available right now.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { label: 'Best APY', value: '24.7%' },
              { label: 'Avg. Monthly Returns', value: '2.1%' },
              { label: 'Uptime', value: '99.98%' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-black gradient-text-cyan">{s.value}</div>
                <div className="text-muted text-sm mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {/* Animated border gradient button */}
          <div className="animated-border">
            <button
              onClick={toggleWallet}
              className="animated-border-inner flex items-center gap-2.5"
            >
              <RocketLaunchIcon className="w-5 h-5 text-cyan" />
              {connected ? `${truncateAddress(address)} · Disconnect` : 'Launch App Now'}
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          <a
            href="#features"
            className="flex items-center gap-2 glass border border-white/10 text-muted hover:text-text px-8 py-3.5 rounded-full font-semibold transition-all hover:border-white/20"
          >
            Read the Docs
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-muted text-xs"
        >
          Smart contracts audited by Trail of Bits & Certik · Non-custodial · Open source
        </motion.p>
      </div>
    </section>
  )
}
