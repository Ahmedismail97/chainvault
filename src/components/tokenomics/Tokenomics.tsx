import { useState } from 'react'
import { motion } from 'framer-motion'
import { TOKENOMICS } from '@/constants'
import DonutChart from './DonutChart'

const TOKEN_STATS = [
  { label: 'Token Name', value: 'ChainVault Token (CVT)' },
  { label: 'Total Supply', value: '1,000,000,000 CVT' },
  { label: 'Circulating Supply', value: '342,500,000 CVT' },
  { label: 'Market Cap', value: '$4.87B' },
  { label: 'Fully Diluted Val.', value: '$14.2B' },
  { label: 'Vesting Schedule', value: '4-year linear' },
]

export default function Tokenomics() {
  const [activeSlice, setActiveSlice] = useState<number | null>(null)

  return (
    <section id="tokenomics" className="py-20 sm:py-28 bg-bg relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-cyan font-semibold text-sm tracking-widest uppercase"
          >
            Token Distribution
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black"
          >
            CVT <span className="gradient-text-purple">Tokenomics</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-muted text-lg max-w-xl mx-auto"
          >
            Designed for long-term sustainability, community ownership, and protocol growth.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Donut chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <DonutChart
              slices={TOKENOMICS}
              activeSlice={activeSlice}
              onSliceHover={setActiveSlice}
            />

            {/* Legend */}
            <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-sm">
              {TOKENOMICS.map((slice, i) => (
                <button
                  key={slice.label}
                  onMouseEnter={() => setActiveSlice(i)}
                  onMouseLeave={() => setActiveSlice(null)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl transition-all text-left ${
                    activeSlice === i ? 'glass-cyan' : 'glass hover:border-white/12'
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: slice.color }}
                  />
                  <div>
                    <div className="text-text text-xs font-bold">{slice.percentage}%</div>
                    <div className="text-muted text-[10px] leading-tight">{slice.label}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Token stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-black text-text mb-6">Token Statistics</h3>
            <div className="space-y-3">
              {TOKEN_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl px-5 py-4 flex items-center justify-between"
                >
                  <span className="text-muted text-sm">{stat.label}</span>
                  <span className="text-text font-bold text-sm">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Vesting visual */}
            <div className="mt-8 glass rounded-2xl p-6">
              <p className="text-text font-bold mb-4">Token Unlock Schedule</p>
              <div className="space-y-3">
                {[
                  { label: 'TGE (Day 0)', unlocked: 10 },
                  { label: 'Year 1', unlocked: 25 },
                  { label: 'Year 2', unlocked: 55 },
                  { label: 'Year 3', unlocked: 80 },
                  { label: 'Year 4 (Full)', unlocked: 100 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs text-muted mb-1">
                      <span>{row.label}</span>
                      <span>{row.unlocked}%</span>
                    </div>
                    <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.unlocked}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{
                          background: 'linear-gradient(to right, #06b6d4, #a855f7)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
