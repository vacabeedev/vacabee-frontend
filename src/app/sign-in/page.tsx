
import '../../styles/pages/_sign-in.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import signBack from '../../public/images/sign-in-back.png'
import digiWallet from '../../public/icons/digital-wallet.svg'
import googleIcon from '../../public/icons/google-icon.svg'

export default function SignIn() {

	return (
		
		<div className='container w-full h-full mx-auto flex bg-cover bg-center  '>
			<div className='signin w-full  h-screen pt-8 justify-center items-center  '>
				<div className="signin--header flex justify-between p-8 ">
					<div className="signin--logo">
					<Image 
                        src={vacabeeLogo}
                        width={200}
                        height={70}
                        alt='Logo Vacabee'/>
					</div>
					<div className="signinn--back">
					<Image 
                        src={signBack}
                        width={50}
                        height={50}
                        alt='backtolanding'/>
					</div>
				</div>
				<div className="signin--content flex  justify-center  items-center ">
					<div className="signin--title">
						<h1 className='text-white  font-bold text-8xl sm:text-7xl'>Welcome to <span className='text-amber-400 font-bold '>Vacabee</span> community!</h1>
					</div>
					<div className="signin--form bg-white  basis-2/3  p-20  rounded-3xl text-left ">
						<h2>Login with email</h2>
						<form action='#' method='POST'>
							<input  type="email" id='email-address' name='email' autoComplete='email' required placeholder='Your email' className='signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2' />
							<input  type="password" id='password' name='password' autoComplete='password' required placeholder='Password' className='signin--inputPassword p-2 text-center border  rounded-3xl w-full placeholder-gray-500' />
							<button className='btn'>Login</button>
						</form>
						<div className='text-center  text-gray-800 italic text-sm mt-3 mb-5'>
						<a href='#' >Forgot password?</a>
						</div>
						<h2>Other login options</h2>
						<button className='btn2 inline-flex text-center gap-2 justify-center'>
							Connect wallet 
							<Image 
                        src={digiWallet}
                        width={25}
                        height={25}
                        alt='backtolanding'/>
						</button>
						<button className='btn2 inline-flex text-center gap-2 justify-center'>
							Login with Google
							<Image 
							src={googleIcon}
							width={20}
							height={20}
							alt='backtolanding'/>
						</button>

						<div className='text-center  text-gray-800 text-sm mt-5'>
						Don`t have an account? <br/>
						<a href='#' className='font-bold text-base'> Sing up</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		
	)
}
