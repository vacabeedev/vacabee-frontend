'use client';
import { useEffect, useState } from 'react';

import '../styles/pages/_sign-up.scss'
import '../styles/_button.scss'
import Modal from '@/app/web3-stuff/libs/components/ChooseWalletModal';

export const WalletLoading = () => {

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
		</>
	);
}

