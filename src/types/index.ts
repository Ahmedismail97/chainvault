export interface CryptoAsset {
  symbol: string
  name: string
  price: string
  change: string
  positive: boolean
  color: string
  bgColor: string
}

export interface StatMetric {
  label: string
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  description: string
}

export interface FeatureCard {
  title: string
  description: string
  iconBg: string
  iconColor: string
  points: string[]
}

export interface SecurityPillar {
  title: string
  description: string
}

export interface TokenomicsSlice {
  label: string
  percentage: number
  color: string
}

export interface NavLink {
  label: string
  href: string
}
