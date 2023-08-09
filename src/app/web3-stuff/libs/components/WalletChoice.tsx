'use client';
import { useWeb3React } from "@web3-react/core"
import { useEffect, useState } from "react"
import { ConnectionType } from "../connections"
import { ConnectionOptions } from "./ConnectionOptions"

export const WalletChoice =({
    connectionType,
    setConnectionType,
    closeModal
  }: {
    connectionType: ConnectionType | null
    setConnectionType: (connectionType: ConnectionType | null) => void
    closeModal: (e:any) => void
  }) => {
    // Listen for new blocks and update the wallet
    const useOnBlockUpdated = (callback: (blockNumber: number) => void) => {
        const { provider } = useWeb3React()
        useEffect(() => {
            if (!provider) {
                return
            }
            const subscription = provider.on('block', callback)
            return () => {
                subscription.removeAllListeners()
            }
        })
    }

    // Listen for new blocks and update the wallet
    useOnBlockUpdated((blockNumber: number) => {
        setBlockNumber(blockNumber)
    })

    const { chainId, account, isActive } = useWeb3React()
    const [blockNumber, setBlockNumber] = useState<number>(0)
    

    return (
        <>
            {/* <h3>{`Block Number: ${blockNumber + 1}`}</h3> */}
            <ConnectionOptions
                activeConnectionType={connectionType}
                isConnectionActive={isActive}
                onActivate={setConnectionType}
                onDeactivate={setConnectionType}
                closeModal={closeModal}
            />
        </>
    )
}