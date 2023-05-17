import { useState } from "react";

export default function SignIn() {

	const [email,setEmail]=useState(''); 
	const [password, setPassword]=useState(''); 
	const[dataInput, setDataInput]=useState(''); 
	const submitThis=()=>{
		//const info={email:email,password:password}; 
		//setDataInput([info]);
	}

	return (
		<div>
				<form action=""> 
					<div> 
						<label htmlFor="email">Email</label>
						<input type="text" name="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/> 
					</div> 
					<div> 
						<label htmlFor="passw">Password</label>
						<input type="text" name="password" id="passw" value={password} onChange={(e)=>setPassword(e.target.value)}/> 
					</div>  
					<button type="submit">Login</button>
				</form>
			</div>
	)
}
