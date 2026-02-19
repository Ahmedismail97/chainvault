import type { CryptoAsset, StatMetric, FeatureCard, SecurityPillar, TokenomicsSlice, NavLink } from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Protocol', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Tokenomics', href: '#tokenomics' },
  { label: 'Docs', href: '#' },
]

export const CRYPTO_ASSETS: CryptoAsset[] = [
  { symbol: 'ETH', name: 'Ethereum', price: '$3,847.20', change: '+4.2%', positive: true, color: '#a78bfa', bgColor: 'rgba(167,139,250,0.1)' },
  { symbol: 'BTC', name: 'Bitcoin', price: '$68,210.00', change: '+1.8%', positive: true, color: '#f59e0b', bgColor: 'rgba(245,158,11,0.1)' },
  { symbol: 'SOL', name: 'Solana', price: '$182.45', change: '-2.1%', positive: false, color: '#22d3ee', bgColor: 'rgba(34,211,238,0.1)' },
  { symbol: 'CVT', name: 'ChainVault', price: '$4.87', change: '+12.3%', positive: true, color: '#06b6d4', bgColor: 'rgba(6,182,212,0.1)' },
]

export const STATS: StatMetric[] = [
  { label: 'Total Value Locked', value: 2.84, prefix: '$', suffix: 'B', decimals: 2, description: 'Assets secured in protocol' },
  { label: '24h Volume', value: 487, prefix: '$', suffix: 'M', decimals: 0, description: 'Trades processed today' },
  { label: 'Active Users', value: 142800, prefix: '', suffix: '+', decimals: 0, description: 'Wallets connected' },
  { label: 'Chains Supported', value: 18, prefix: '', suffix: '', decimals: 0, description: 'Cross-chain compatibility' },
]

export const FEATURES: FeatureCard[] = [
  {
    title: 'Non-Custodial',
    description: 'Your keys, your assets. ChainVault never holds custody of your funds. Smart contracts execute trustlessly with full on-chain transparency.',
    iconBg: 'rgba(6,182,212,0.1)',
    iconColor: '#06b6d4',
    points: ['Self-custody by design', 'No KYC required', 'Permissionless access', 'On-chain settlement'],
  },
  {
    title: 'Multi-Chain',
    description: 'Seamlessly bridge and swap across 18 EVM-compatible chains. Unified liquidity pools eliminate fragmentation and reduce slippage.',
    iconBg: 'rgba(168,85,247,0.1)',
    iconColor: '#a855f7',
    points: ['18 supported chains', 'Native bridge protocol', 'Unified liquidity', 'Gas optimization'],
  },
  {
    title: 'Audited Contracts',
    description: 'Every contract line is audited by Trail of Bits and Certik. Formal verification, bug bounty program, and real-time monitoring.',
    iconBg: 'rgba(34,197,94,0.1)',
    iconColor: '#22c55e',
    points: ['Trail of Bits audit', 'Certik verification', '$2M bug bounty', 'Real-time monitoring'],
  },
]

export const SECURITY_PILLARS: SecurityPillar[] = [
  {
    title: 'Zero-Knowledge Proofs',
    description: 'Transaction validity is verified cryptographically without revealing sensitive data, ensuring privacy while maintaining auditability.',
  },
  {
    title: 'Multi-Sig Governance',
    description: 'Protocol upgrades require 7-of-11 multisig approval from independent security researchers and community elected representatives.',
  },
  {
    title: 'Time-Lock Contracts',
    description: 'All parameter changes are subject to a 48-hour time-lock, giving users time to react and withdraw before changes take effect.',
  },
]

export const TOKENOMICS: TokenomicsSlice[] = [
  { label: 'Community Treasury', percentage: 35, color: '#06b6d4' },
  { label: 'Protocol Rewards', percentage: 25, color: '#a855f7' },
  { label: 'Team & Advisors', percentage: 15, color: '#ec4899' },
  { label: 'Ecosystem Fund', percentage: 15, color: '#f59e0b' },
  { label: 'Public Sale', percentage: 10, color: '#22c55e' },
]

export const AUDIT_BADGES = [
  { name: 'Trail of Bits', score: '98/100' },
  { name: 'Certik', score: 'AAA' },
  { name: 'OpenZeppelin', score: 'Verified' },
  { name: 'Quantstamp', score: 'Passed' },
]
