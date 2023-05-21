'use client';
import '../../styles/pages/_sign-in.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import signBack from '../../public/images/sign-in-back.png'
import digiWallet from '../../public/icons/digital-wallet.svg'
import googleIcon from '../../public/icons/google-icon.svg'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

const backend = "http://127.0.0.1:8080";

export default function SignIn() {

    const [currentUser, setCurrentUser] = useState();

	useEffect(() => {
		if(localStorage && localStorage.getItem('user')){
			let tmpUser = localStorage.getItem('user');
			let currentUserTmp = tmpUser ? JSON.parse(tmpUser) : null;
			setCurrentUser(currentUserTmp);
			//TODO: validate token
			router.push('/membership');
		}
	  }, []);

	const [email, setEmail] = useState("");
	const handleChangeEmail = (event:any) => {
	  setEmail(event.target.value);
	};
	
	const [password, setPassword] = useState("");
	const handleChangePassword = (event:any) => {
		setPassword(event.target.value);
	};
	
	const [loginEnabled, setLoginEnabled] = useState(true);

	const router = useRouter();

	const loginFunction = async () => {
			try{
				if(!email || !password)
				{
					return;
				}
				setLoginEnabled(false);
		
				const requestBody = {
					email: email,
					password: password
				};
	
				const response = await axios.post(
				`${backend}/user/login-web2`,
				requestBody,
				{
					timeout: 5000
				}
				);

				console.log(response.status);

				if(response.status == 200){
					//console.log(response.data.jwt);	
					//localStorage.removeItem("user");
					localStorage.setItem("user", JSON.stringify(response.data));
					router.push('/membership');
				}
			}
			catch{
				//console.log('error');
				setLoginEnabled(true);
			}
		};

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
						<div>
							<input  type="email" id='email-address' onChange={handleChangeEmail} name='email' autoComplete='email' required placeholder='Your email' className='signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2' />
							<input  type="password" id='password' onChange={handleChangePassword} name='password' autoComplete='password' required placeholder='Password' className='signin--inputPassword p-2 text-center border  rounded-3xl w-full placeholder-gray-500' />
							<button disabled={!loginEnabled} onClick={loginFunction} className='btn'>Login</button>
						</div>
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
						<Link href='/sign-up' className='font-bold text-base'>Sign up</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
		
	)
}
