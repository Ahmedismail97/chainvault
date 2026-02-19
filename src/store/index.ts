import { create } from 'zustand'

interface WalletState {
  connected: boolean
  address: string
  toggleWallet: () => void
}

export const useWalletStore = create<WalletState>((set) => ({
  connected: false,
  address: '0x742d35Cc6634C0532925a3b8D4C9Cf3a7B8e2d',
  toggleWallet: () => set((state) => ({ connected: !state.connected })),
}))
