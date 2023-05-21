'use client';
import '../../styles/pages/_verify-email.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import checkVerify from '../../public/images/check-verify.png'

import axios from 'axios';
import { useEffect } from 'react';

import Link from 'next/link'

//const backend = process.env.REACT_APP_BACKEND_URL;
const backend = "http://127.0.0.1:8080";

export default async function VerifyEmail(params:any) {  

    if(params && params.searchParams && params.searchParams.emailVerificationCode)
    {
        //console.log(params.searchParams.emailVerificationCode);

        const verifyFunction = async () => {
            try{
                const requestBody = {
                    emailVerificationCode: params.searchParams.emailVerificationCode
                };
            
                const response = await axios.post(
                `${backend}/user/verify-email`,
                requestBody,
                {
                    timeout: 5000
                }
                );
            }
            catch{}
        };

        useEffect(() => {
            const verifyTemp = async () => {
                await verifyFunction();
              }

              verifyTemp();
          }, []);
    }
  return (
    <div>
        <div className="container w-full h-full   bg-cover bg-center">
            <div className="verify h-screen w-full">
                
                <div className="verify--content flex flex-col  h-screen justify-center items-center">
                    <div className="verify--logo mx-auto justify-center pb-20  ">
                    <Image 
                        src={vacabeeLogo}
                        width={280}
                        height={90}
                        alt='Logo Vacabee'/>
                    </div>
                    <div className="verify--box flex justify-center items-center gap-x-8">
                        <div className="verify--info  text-center">
                            <h1 className='text-white font-bold text-4xl '>You are ready for a <br/> new experience!</h1>
                            <h3 className='text-white py-5'>Your email has been verified.</h3>
                        </div>
                        <div className='verify--check'>
                        <Image 
                        src={checkVerify}
                        width={180}
                        height={180}
                        alt='Check Verify'/>
                        </div>
                    </div>
                    <div className="verify--cta pt-10 ">                    
                        <div className='btn'>
                            <Link href='/sign-in' className='btn'>Start new experience</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
