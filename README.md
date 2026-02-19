# ChainVault — Web3 / DeFi Landing Page

A production-quality DeFi protocol landing page built with React 19, Vite 6, Framer Motion, and Tailwind CSS v4.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 + Vite 6 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 (dark theme only) |
| Animation | Framer Motion v11 |
| State Management | Zustand v5 |
| Icons | @heroicons/react v2 |
| Counters | react-countup v6 |
| Utilities | clsx + tailwind-merge |

## Sections

1. **Navbar** — Framer Motion slide-down on mount, Connect Wallet button with Zustand mock state (toggles connected/disconnected, shows truncated address with pulsing dot)
2. **Hero** — Gradient headline, staggered Framer Motion text reveal, 4 floating crypto asset cards (ETH/BTC/SOL/CVT) with independent float animations and sparklines, cyberpunk grid background
3. **Live Stats Bar** — TVL, 24h Volume, Active Users, Chains Supported — react-countup animates on scroll enter, live pulsing dot
4. **Features** — 3-column glassmorphism cards (Non-Custodial / Multi-Chain / Audited Contracts), Framer Motion stagger from bottom on scroll
5. **Security** — Centered shield icon with spring animation, 4 audit badges (Trail of Bits / Certik / OpenZeppelin / Quantstamp), 3 security pillars, $2M bug bounty callout
6. **Tokenomics** — Pure SVG/CSS interactive donut chart (hover highlights slice + shows label in center), token stats grid, animated vesting schedule bars
7. **CTA** — "Launch App Now" with animated border gradient button (CSS keyframe), Framer Motion entrance
8. **Footer** — 4-column links grid, social icons, legal disclaimer

## Design

- **Theme**: Pure dark (`#0a0a0a` bg), neon cyan (`#06b6d4`) + purple (`#a855f7`) accents
- **Cards**: Glassmorphism with `backdrop-filter: blur`, subtle white/5 borders
- **Background**: Cyberpunk CSS grid pattern across all sections
- **Typography**: Black-weight headings, gradient text effects

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── navbar/       # Navbar with wallet connect (Zustand)
│   ├── hero/         # Hero + HeroText + FloatingCards
│   ├── stats/        # StatsBar (react-countup)
│   ├── features/     # Features grid (Framer Motion stagger)
│   ├── security/     # Security section + audit badges
│   ├── tokenomics/   # Tokenomics + DonutChart (pure SVG)
│   ├── cta/          # CTA with animated border gradient
│   └── footer/       # Footer
├── hooks/
│   └── useInView.ts  # Intersection Observer hook
├── store/            # Zustand wallet store
├── lib/              # cn() utility, truncateAddress
├── types/            # TypeScript interfaces
└── constants/        # Static data
```
