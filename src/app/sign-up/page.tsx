'use client';
import '../../styles/pages/_sign-up.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import { useState } from 'react'

import Link from 'next/link'
import { SignUpWeb2 } from '@/components/SignUpWeb2';
import { SignUpWeb3 } from '@/components/SignUpWeb3';

import { WagmiConfig, createConfig, configureChains, mainnet } from 'wagmi'
import { CoinbaseWalletConnector } from 'wagmi/connectors/coinbaseWallet'
import { InjectedConnector } from 'wagmi/connectors/injected'
import { MetaMaskConnector } from 'wagmi/connectors/metaMask'
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect'
import { alchemyProvider } from 'wagmi/providers/alchemy'
import { publicProvider } from 'wagmi/providers/public'
import { CheckoutWeb2 } from '@/components/CheckoutWeb2';

const { chains, publicClient, webSocketPublicClient } = configureChains(
	[mainnet],
	[alchemyProvider({ apiKey: 
		process.env.NEXT_PUBLIC_ALCHEMY_KEY || ""
	}), publicProvider()],
  )

const config = createConfig({
	autoConnect: true,
	connectors: [
	  new MetaMaskConnector({ chains }),
	  new CoinbaseWalletConnector({
		chains,
		options: {
		  appName: 'wagmi',
		},
	  }),
	  new WalletConnectConnector({
		chains,
		options: {
		  projectId: '...',
		},
	  }),
	  new InjectedConnector({
		chains,
		options: {
		  name: 'Injected',
		  shimDisconnect: true,
		},
	  }),
	],
	publicClient,
	webSocketPublicClient,
  })

export default function SignUp(params:any) {
	const [activeTab, setActiveTab] = useState("web2");
	const handleWeb2 = () => {
		setActiveTab("web2");
	};
	const handleWeb3 = () => {
		setActiveTab("web3");
	};
	return (
		<WagmiConfig config={config}>
		<div className={activeTab=="web2"?"container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed": "container web3bckg w-full  mx-auto flex bg-cover bg-center bg-fixed"}>
			<div className="signup w-full  pt-8 justify-center items-center text-center " >
				<div className="signup--logo pb-6  ">
				<Image 
				className='mx-auto'
					src={vacabeeLogo}
					width={200}
					height={70}
					alt='Logo Vacabee'/>
				</div>
				<div className="signup--title">
					<h1 className='text-white font-bold text-6xl p-6'>Get Started</h1>
				</div>
				<div className="signup--content w-1/2  mx-auto content-center  justify-center pt-5 items-center rounded-3xl ">
					<h2 className='font-bold m-3'>Create your account now</h2>
					
					<div className="signup--tabs mx-auto flex flex-row bg-white w-1/2 rounded-full mb-5">
						<button onClick={handleWeb2} className={activeTab=="web2"?"bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold":" p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"}>Web2</button>
						<button onClick={handleWeb3} className={activeTab=="web3"?"bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold":" p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"}>Web3</button>
					</div>
					
					{activeTab === "web2" ? <SignUpWeb2 {...params.searchParams}/> : <SignUpWeb3 {...params.searchParams}/>}

					<div className='text-center  text-gray-900 text-sm pt-5 pb-5'>
						Have an account?
						<Link href='/sign-in' className='font-bold text-base'> Login</Link>
					</div>
				</div>
			</div>
			
		</div>		
		</WagmiConfig>
	)
}
