import CountUp from 'react-countup'
import { useInView } from '@/hooks/useInView'
import { STATS } from '@/constants'

export default function StatsBar() {
  const { ref, inView } = useInView(0.2)

  return (
    <section className="py-10 border-y border-white/5 bg-surface relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Live indicator */}
      <div className="absolute top-4 right-6 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
        <span className="text-green-400 text-xs font-semibold">LIVE</span>
      </div>

      <div
        ref={ref}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-white/5">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center lg:px-8">
              <div className="text-3xl sm:text-4xl font-black gradient-text-cyan mb-1">
                {stat.prefix}
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.2}
                    decimals={stat.decimals ?? 0}
                    separator=","
                    useEasing
                  />
                ) : (
                  '0'
                )}
                {stat.suffix}
              </div>
              <div className="text-text font-semibold text-sm">{stat.label}</div>
              <div className="text-muted text-xs mt-1">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
