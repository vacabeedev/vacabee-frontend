'use client';
import '../../styles/pages/_sign-up.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import digiWallet from '../../public/icons/digital-wallet.svg'
import { useState } from 'react'


  
  
  
export default function SignUp() {
	const [activeTab, setActiveTab] = useState("web2");
	const [show, setShow] = useState(false);
	const [showFinal, setFinal] = useState(false);
	

	const openModal = () => {
		setShow(true);
	};
	const closeModal = () => {
		setShow(false);
	};
	const handleWeb2 = () => {
		setActiveTab("web2");
		setShow(false);
		setFinal(false);
	};
	const handleWeb3 = () => {
		setActiveTab("web3");
	};

	const openFinal = () => {
		setFinal(true);
		setShow(false);
	};
	

	const Web3 = () =>{
		return(
			<div className="signup--web3 ">
			<button onClick={openModal}  className='btn2 w-1/2 border-2 mb-8 border-amber-600 inline-flex text-center gap-2 justify-center'>
					Connect wallet 
					<Image 
					src={digiWallet}
					width={25}
					height={25}
					alt='backtolanding'/>
				</button>
				<div className="signup--cta">
						<button disabled className='btn w-1/2'> Create Account</button>
					</div>
			</div>
		)
	  }
	  const Web3modal = () =>{
		return(
			<div id="crypto-modal"  className=" z-50 flex justify-center w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full">
			<div className="flex justify-center w-full max-w-md max-h-full">
			<div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
				<button onClick={closeModal} type="button" className="absolute top-3 right-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-800 dark:hover:text-white" data-modal-hide="crypto-modal">
					<svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>  
					<span className="sr-only">Close modal</span>
				</button>
				
				<div className="px-6 py-4 border-b rounded-t dark:border-gray-600">
					<h3 className="text-base font-semibold text-gray-900 lg:text-xl dark:text-white">
						Connect wallet
					</h3>
				</div>
				
				<div className="p-6">
					<p className="text-sm font-normal text-gray-500 dark:text-gray-400">Connect with one of our available wallet providers or create a new one.</p>
					<ul className="my-4 space-y-3">
						<li>
							<a onClick={openFinal} href='#'  className="flex items-center p-3 text-base font-bold text-gray-900 rounded-lg bg-gray-50 hover:bg-gray-100 group hover:shadow dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white">
								<svg aria-hidden="true" className="h-4" viewBox="0 0 40 38" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M39.0728 0L21.9092 12.6999L25.1009 5.21543L39.0728 0Z" fill="#E17726"/><path d="M0.966797 0.0151367L14.9013 5.21656L17.932 12.7992L0.966797 0.0151367Z" fill="#E27625"/><path d="M32.1656 27.0093L39.7516 27.1537L37.1004 36.1603L27.8438 33.6116L32.1656 27.0093Z" fill="#E27625"/><path d="M7.83409 27.0093L12.1399 33.6116L2.89876 36.1604L0.263672 27.1537L7.83409 27.0093Z" fill="#E27625"/><path d="M17.5203 10.8677L17.8304 20.8807L8.55371 20.4587L11.1924 16.4778L11.2258 16.4394L17.5203 10.8677Z" fill="#E27625"/><path d="M22.3831 10.7559L28.7737 16.4397L28.8067 16.4778L31.4455 20.4586L22.1709 20.8806L22.3831 10.7559Z" fill="#E27625"/><path d="M12.4115 27.0381L17.4768 30.9848L11.5928 33.8257L12.4115 27.0381Z" fill="#E27625"/><path d="M27.5893 27.0376L28.391 33.8258L22.5234 30.9847L27.5893 27.0376Z" fill="#E27625"/><path d="M22.6523 30.6128L28.6066 33.4959L23.0679 36.1282L23.1255 34.3884L22.6523 30.6128Z" fill="#D5BFB2"/><path d="M17.3458 30.6143L16.8913 34.3601L16.9286 36.1263L11.377 33.4961L17.3458 30.6143Z" fill="#D5BFB2"/><path d="M15.6263 22.1875L17.1822 25.4575L11.8848 23.9057L15.6263 22.1875Z" fill="#233447"/><path d="M24.3739 22.1875L28.133 23.9053L22.8184 25.4567L24.3739 22.1875Z" fill="#233447"/><path d="M12.8169 27.0049L11.9606 34.0423L7.37109 27.1587L12.8169 27.0049Z" fill="#CC6228"/><path d="M27.1836 27.0049L32.6296 27.1587L28.0228 34.0425L27.1836 27.0049Z" fill="#CC6228"/><path d="M31.5799 20.0605L27.6165 24.0998L24.5608 22.7034L23.0978 25.779L22.1387 20.4901L31.5799 20.0605Z" fill="#CC6228"/><path d="M8.41797 20.0605L17.8608 20.4902L16.9017 25.779L15.4384 22.7038L12.3988 24.0999L8.41797 20.0605Z" fill="#CC6228"/><path d="M8.15039 19.2314L12.6345 23.7816L12.7899 28.2736L8.15039 19.2314Z" fill="#E27525"/><path d="M31.8538 19.2236L27.2061 28.2819L27.381 23.7819L31.8538 19.2236Z" fill="#E27525"/><path d="M17.6412 19.5088L17.8217 20.6447L18.2676 23.4745L17.9809 32.166L16.6254 25.1841L16.625 25.1119L17.6412 19.5088Z" fill="#E27525"/><path d="M22.3562 19.4932L23.3751 25.1119L23.3747 25.1841L22.0158 32.1835L21.962 30.4328L21.75 23.4231L22.3562 19.4932Z" fill="#E27525"/><path d="M27.7797 23.6011L27.628 27.5039L22.8977 31.1894L21.9414 30.5138L23.0133 24.9926L27.7797 23.6011Z" fill="#F5841F"/><path d="M12.2373 23.6011L16.9873 24.9926L18.0591 30.5137L17.1029 31.1893L12.3723 27.5035L12.2373 23.6011Z" fill="#F5841F"/><path d="M10.4717 32.6338L16.5236 35.5013L16.4979 34.2768L17.0043 33.8323H22.994L23.5187 34.2753L23.48 35.4989L29.4935 32.641L26.5673 35.0591L23.0289 37.4894H16.9558L13.4197 35.0492L10.4717 32.6338Z" fill="#C0AC9D"/><path d="M22.2191 30.231L23.0748 30.8354L23.5763 34.8361L22.8506 34.2234H17.1513L16.4395 34.8485L16.9244 30.8357L17.7804 30.231H22.2191Z" fill="#161616"/><path d="M37.9395 0.351562L39.9998 6.53242L38.7131 12.7819L39.6293 13.4887L38.3895 14.4346L39.3213 15.1542L38.0875 16.2779L38.8449 16.8264L36.8347 19.1742L28.5894 16.7735L28.5179 16.7352L22.5762 11.723L37.9395 0.351562Z" fill="#763E1A"/><path d="M2.06031 0.351562L17.4237 11.723L11.4819 16.7352L11.4105 16.7735L3.16512 19.1742L1.15488 16.8264L1.91176 16.2783L0.678517 15.1542L1.60852 14.4354L0.350209 13.4868L1.30098 12.7795L0 6.53265L2.06031 0.351562Z" fill="#763E1A"/><path d="M28.1861 16.2485L36.9226 18.7921L39.7609 27.5398L32.2728 27.5398L27.1133 27.6049L30.8655 20.2912L28.1861 16.2485Z" fill="#F5841F"/><path d="M11.8139 16.2485L9.13399 20.2912L12.8867 27.6049L7.72971 27.5398H0.254883L3.07728 18.7922L11.8139 16.2485Z" fill="#F5841F"/><path d="M25.5283 5.17383L23.0847 11.7736L22.5661 20.6894L22.3677 23.4839L22.352 30.6225H17.6471L17.6318 23.4973L17.4327 20.6869L16.9139 11.7736L14.4707 5.17383H25.5283Z" fill="#F5841F"/></svg>
								<span className="flex-1 ml-3 whitespace-nowrap">MetaMask</span>
								<span className="inline-flex items-center justify-center px-2 py-0.5 ml-3 text-xs font-medium text-gray-500 bg-gray-200 rounded dark:bg-gray-700 dark:text-gray-400">Popular</span>
							</a>
						</li>
						<li>
							<a href="#" className="flex items-center p-3 text-base font-bold text-gray-900 rounded-lg bg-gray-50 hover:bg-gray-100 group hover:shadow dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white">
								<svg aria-hidden="true" className="h-5" viewBox="0 0 292 292" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M145.7 291.66C226.146 291.66 291.36 226.446 291.36 146C291.36 65.5541 226.146 0.339844 145.7 0.339844C65.2542 0.339844 0.0400391 65.5541 0.0400391 146C0.0400391 226.446 65.2542 291.66 145.7 291.66Z" fill="#3259A5"/><path d="M195.94 155.5C191.49 179.08 170.8 196.91 145.93 196.91C117.81 196.91 95.0204 174.12 95.0204 146C95.0204 117.88 117.81 95.0897 145.93 95.0897C170.8 95.0897 191.49 112.93 195.94 136.5H247.31C242.52 84.7197 198.96 44.1797 145.93 44.1797C89.6904 44.1797 44.1104 89.7697 44.1104 146C44.1104 202.24 89.7004 247.82 145.93 247.82C198.96 247.82 242.52 207.28 247.31 155.5H195.94Z" fill="white"/></svg>
								<span className="flex-1 ml-3 whitespace-nowrap">Coinbase Wallet</span>
							</a>
						</li>
						
					</ul>                  
				</div>
			</div>
		</div>
		</div>
		)
	  }

const Web2 = () =>{
	return(
		<div className="signup--web2 w-1/2 mx-auto">
						
		<form action='#' method='POST'>
			<input  type="text" id='full-name' name='fullname' autoComplete='text' required placeholder='Full Name' className='signin--inputFullname p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' />
			<input  type="email" id='email-address' name='email' autoComplete='email' required placeholder='Your email' className='signin--inputEmail p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' />
			<input  type="password" id='password' name='password' autoComplete='password' required placeholder='Password' className='signin--inputPassword p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' />
			<input  type="password" id='cpassword' name='cpassword' autoComplete='password' required placeholder='Confirm Password' className='signin--inputPassword p-2 text-center border  rounded-full w-full placeholder-gray-500' />
		
			<div className='text-center  text-gray-800 italic text-sm mt-3 mb-5'>
				<a href='#' >Forgot password?</a>
			</div>
			<div className="signup--cta">
				<button className='btn w-1/2'> Create Account</button>
			</div>
		</form>
	</div>
	)
  }
  const Web3final = () =>{
	return(
		<div className="signup--web2 w-1/2 mx-auto">
						
		<form action='#' method='POST'>
			<input  type="text" id='network' name='network' autoComplete='text' required placeholder='Network' className='signin--inputNetwork p-2 text-center border bg-gray-300 rounded-full w-full placeholder-gray-700 mb-3' />
			<input  type="text" id='address' name='address' autoComplete='text' required placeholder='Address' className='signin--inputAddress p-2 text-center border bg-gray-300 rounded-full w-full placeholder-gray-700 mb-3' />
			<input  type="text" id='full-name' name='fullname' autoComplete='text' required placeholder='Full Name' className='signin--inputFullname p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' />
			<input  type="email" id='email-address' name='email' autoComplete='email' required placeholder='Your email' className='signin--inputEmail p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' />
			
			<div className="signup--cta">
				<button className='btn w-1/2'> Create Account</button>
			</div>
		</form>
	</div>
	)
  }
	
	
	
	return (
		<>
		<div className={activeTab=="web2"?"container web2bckg  mx-auto flex bg-cover bg-center": "container web3bckg  mx-auto flex bg-cover bg-center"}>
			<div className="signup w-full  h-screen pt-8 justify-center items-center text-center " >
				<div className="signup--logo pb-6  ">
				<Image 
				className='mx-auto'
					src={vacabeeLogo}
					width={200}
					height={70}
					alt='Logo Vacabee'/>
				</div>
				<div className="signup--title">
					<h1 className='text-white font-bold text-7xl p-6'>Get Started</h1>
				</div>
				<div className="signup--content w-2/3 mx-auto  justify-center pt-5 items-center rounded-3xl ">
					<h2 className='font-bold m-3'>Create your account now</h2>
					
					<div className="signup--tabs mx-auto flex flex-row bg-white w-1/2 rounded-full mb-5">
						<button onClick={handleWeb2} className={activeTab=="web2"?"bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold":" p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"}>Web2</button>
						<button onClick={handleWeb3} className={activeTab=="web3"?"bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold":" p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"}>Web3</button>
					</div>
					<div className='justify-center  items-center mx-auto '>
					{show === true && showFinal===false ? <Web3modal/> : <></>}
					</div>
					
					{activeTab === "web2" ? <Web2 /> : (show===false && showFinal===false ?<Web3 /> :<></>)  }
					{activeTab === "web3" && showFinal=== true && show === false ? <Web3final/> : <></>}

					<div className='text-center  text-gray-900 text-sm pt-5 pb-5'>
						Have an account? 
						<a href='#' className='font-bold text-base'> Login</a>
						</div>
				</div>
				
			</div>
			
		</div>
		
		</>
	)
}
