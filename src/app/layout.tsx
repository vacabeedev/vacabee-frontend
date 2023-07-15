import './globals.css'
import { Inter } from 'next/font/google'
import '../styles/_main.scss'

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Travel and Earn | Vacabee'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Web3ContextProviderNsfw>
          {children}
        </Web3ContextProviderNsfw>
      </body>
    </html>
  )
}
