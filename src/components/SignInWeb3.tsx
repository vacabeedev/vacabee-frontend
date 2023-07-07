'use client';
import { saveToken } from '@/util/auth';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { IWeb3Context, useWeb3Context } from "@/app/web3-stuff/context/Web3Context";
import { getTokenEmailOnBackend } from '@/util/auth';

import digiWallet from '../public/icons/digital-wallet.svg'

import '../styles/pages/_sign-up.scss'
import '../styles/_button.scss'
import Image from 'next/image'
import useSignMessage from '@/app/web3-stuff/hooks/signMessage';
import Modal from '@/app/web3-stuff/libs/components/ChooseWalletModal';

export const SignInWeb3 = () => {

	const {
		connectWallet,
		disconnect,
		state: { isAuthenticated, address, currentChain, provider },
	} = useWeb3Context() as IWeb3Context;

	const { getSignature, loading } = useSignMessage();

	const [loginEnabled, setLoginEnabled] = useState(true);

	const router = useRouter();

	const [error, setError] = useState("");

	const loginFunctionWeb3 = async (e: any) => {
		e.preventDefault();
		try {
			setError('');
			if (!isAuthenticated) {
				const errorReturned = await connectWallet();
				if (errorReturned) {
					setError(errorReturned);
				}
			}

			if (!isAuthenticated) {
				return;
			}

			setLoginEnabled(false);

			const responseNonce = await axios.get(
				`${process.env.NEXT_PUBLIC_BACKEND_URL}/user/nonce/${address}`
			);

			const signature = await getSignature(`Nonce: ${responseNonce.data.nonce}`);
			const requestBody1 = {
				signature: signature,
				nonce: responseNonce.data.nonce,
			};

			const response = await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_URL}/user/login-web3`,
				requestBody1,
				{
					timeout: 5000
				}
			);

			if (response.status == 200) {
				saveToken(JSON.stringify(response.data));
				if (response.data.hasNft) {
					router.push('/home');
				}
				else {
					router.push('/membership');
				}
			}
		}
		catch (err: any) {
			if (err.response?.data?.errors) {
				setError(err.response?.data?.errors[0]);
			} else {
				setError("Unknown error occured.");
			}
			disconnect();
			setLoginEnabled(true);
		}
	};

	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = () => {
		console.log("OPEN MODAL")
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	useEffect(() => {
		// Check if running on the client-side
		if (typeof window !== 'undefined') {
			// Access client-side APIs or perform client-specific actions here
		}
	}, []); // Empty dependency array to run the effect only once on component mount

	return (
		<>
			<div>
				<button onClick={openModal}>Open Modal</button>
				<Modal isOpen={isModalOpen} onClose={closeModal} />
			</div>
			<button onClick={loginFunctionWeb3} disabled={!loginEnabled} className='btn2 inline-flex text-center gap-2 justify-center'>
				{!isAuthenticated ? <>Connect wallet</> : <>Login using wallet</>}
				<Image
					src={digiWallet}
					width={25}
					height={25}
					alt='backtolanding' />
			</button>
			{error && (
				<p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
			)}
			{isAuthenticated ?
				<div className='text-center  text-gray-800 italic text-sm mt-3 mb-5'>
					<a onClick={disconnect} style={{ cursor: 'pointer' }}>Disconnect wallet</a>
				</div>
				: null}
		</>
	);
}

