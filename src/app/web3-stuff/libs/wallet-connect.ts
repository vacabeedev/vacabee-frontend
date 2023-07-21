import { initializeConnector } from '@web3-react/core'
import { WalletConnect } from "@web3-react/walletconnect-v2"

import { Connection, ConnectionType, onConnectionError } from './connections'
import { CHAIN_TO_URL_MAP } from './constants'

export function buildWalletConnectConnector() {
  const [web3WalletConnect, web3WalletConnectHooks] = initializeConnector<WalletConnect>(
    (actions) =>
      new WalletConnect({
        actions,
        options: {
          projectId: "6b9ad1173b6e6c5288f6fe55e9a027ac", // Wallet-connect project id
          showQrModal: true,
          chains: [1] // Mainnet only
        },
        onError: onConnectionError,
      })
  )
  const walletConnectConnection: Connection = {
    connector: web3WalletConnect,
    hooks: web3WalletConnectHooks,
    type: ConnectionType.WALLET_CONNECT,
  }
  return walletConnectConnection
}
