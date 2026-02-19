import { motion } from 'framer-motion'
import { CRYPTO_ASSETS } from '@/constants'

const floatVariants = [
  { x: 40, y: 60 },
  { x: 260, y: 20 },
  { x: 160, y: 200 },
  { x: 300, y: 260 },
]

const floatDelays = [0, 0.4, 0.8, 1.2]
const floatDurations = [4, 5.5, 3.5, 6]
const floatAmplitudes = [-12, -16, -10, -14]

export default function FloatingCards() {
  return (
    <div className="relative w-full h-full">
      {CRYPTO_ASSETS.map((asset, i) => (
        <motion.div
          key={asset.symbol}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, floatAmplitudes[i], 0],
          }}
          transition={{
            opacity: { delay: 0.5 + floatDelays[i], duration: 0.5 },
            scale: { delay: 0.5 + floatDelays[i], duration: 0.5 },
            y: {
              delay: floatDelays[i],
              duration: floatDurations[i],
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          style={{
            position: 'absolute',
            left: floatVariants[i].x,
            top: floatVariants[i].y,
          }}
          className="glass rounded-2xl p-4 min-w-[160px] hover:border-white/15 transition-colors cursor-default"
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black"
              style={{ background: asset.bgColor, color: asset.color }}
            >
              {asset.symbol.slice(0, 3)}
            </div>
            <div>
              <div className="text-text font-bold text-sm leading-none">{asset.symbol}</div>
              <div className="text-muted text-xs mt-0.5">{asset.name}</div>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-text font-black text-base">{asset.price}</span>
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                asset.positive
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-red-500/10 text-red-400'
              }`}
            >
              {asset.change}
            </span>
          </div>

          {/* Sparkline mock */}
          <div className="mt-3 flex items-end gap-0.5 h-6">
            {(asset.positive
              ? [40, 55, 45, 60, 52, 70, 65, 80]
              : [80, 70, 65, 75, 55, 60, 48, 42]
            ).map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: asset.positive
                    ? 'rgba(34,197,94,0.5)'
                    : 'rgba(239,68,68,0.5)',
                }}
              />
            ))}
          </div>
        </motion.div>
      ))}

      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)' }}
      />
    </div>
  )
}
