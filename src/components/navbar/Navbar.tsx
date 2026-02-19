import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useWalletStore } from '@/store'
import { truncateAddress } from '@/lib/utils'
import { NAV_LINKS } from '@/constants'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { connected, address, toggleWallet } = useWalletStore()

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-bg/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-purple flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-tight">
              Chain<span className="gradient-text-cyan">Vault</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-text transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Connect Wallet */}
          <div className="hidden md:flex items-center gap-3">
            {connected && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-cyan">
                <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
                {truncateAddress(address)}
              </div>
            )}
            <button
              onClick={toggleWallet}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                connected
                  ? 'glass-cyan text-cyan hover:bg-cyan/10'
                  : 'bg-gradient-to-r from-cyan to-purple text-white hover:opacity-90 hover:shadow-lg hover:shadow-cyan/20'
              }`}
            >
              {connected ? 'Disconnect' : 'Connect Wallet'}
            </button>
          </div>

          <button
            className="md:hidden p-2 text-muted hover:text-text"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-surface"
          >
            <div className="px-4 py-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-muted hover:text-text py-2 font-medium"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { toggleWallet(); setMobileOpen(false) }}
                className="w-full mt-2 py-3 rounded-full bg-gradient-to-r from-cyan to-purple text-white font-bold text-sm"
              >
                {connected ? `${truncateAddress(address)} · Disconnect` : 'Connect Wallet'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
