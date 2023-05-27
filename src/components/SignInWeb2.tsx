'use client';
import { saveToken } from '@/util/auth';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import '../styles/pages/_sign-up.scss'
import '../styles/_button.scss'


export const SignInWeb2 = () =>{	
		
	const [email, setEmail] = useState("");
	const handleChangeEmail = (event:any) => {
	  setEmail(event.target.value);
	};
	
	const [password, setPassword] = useState("");
	const handleChangePassword = (event:any) => {
		setPassword(event.target.value);
	};
	
	const loginFunction = async (e:any) => {
		e.preventDefault();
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
				`${process.env.NEXT_PUBLIC_BACKEND_URL}/user/login-web2`,
				requestBody,
				{
					timeout: 5000
				}
			);

			if(response.status == 200){
				saveToken(JSON.stringify(response.data));
				//TODO: if has NFT
				//router.push('/home');
				//else
				router.push('/membership');
			}
		}
		catch{
			//console.log('error');
			setLoginEnabled(true);
		}
	};
	
	  	
	const [loginEnabled, setLoginEnabled] = useState(true);

	const router = useRouter();

	return(
		<>
			<h2>Login with email</h2>
			<form>
				<input  type="email" id='email-address' onChange={handleChangeEmail} name='email' autoComplete='email' required placeholder='Your email' className='signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2' />
				<input  type="password" id='password' onChange={handleChangePassword} name='password' autoComplete='password' required placeholder='Password' className='signin--inputPassword p-2 text-center border  rounded-3xl w-full placeholder-gray-500' />
				<button type="submit" disabled={!loginEnabled} onClick={loginFunction} className='btn'>Login</button>
			</form>
		</>
	);
}

