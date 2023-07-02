'use client';
import '../../styles/pages/_checkout-success.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation';

export default function CheckoutError() {

    const router = useRouter();
  
    useEffect(() => {  
      const redirectToSignIn = async () => {
        router.push('/home');
      };
      
      setTimeout(redirectToSignIn, 5000); 
    }, [router]);
  

  return (
    <div>
         
    <div className="container w-full h-full   bg-cover bg-center">
        <div className="checkout h-screen w-full">
            
            <div className="checkout--content flex flex-col  h-screen justify-center items-center">
                <div className="checkout--logo mx-auto justify-center pb-20  ">
                <Image 
                    src={vacabeeLogo}
                    width={280}
                    height={90}
                    alt='Logo Vacabee'/>
                </div>
                <div className='checkout--check pb-5 pt-5'>
                    {/* <Image 
                    src={checkVerify}
                    width={180}
                    height={180}
                    alt='Check Verify'/> */}
                    </div>
                    <div className="checkout--info  text-center">
                        <h1 className='text-white font-bold text-4xl leading-relaxed'> An error occurred. <br/> Your funds will be refunded! <br/> Please try again.</h1>
                    </div>
                   
                {/* <div className="checkout--cta pt-10 ">
                    <button className='btn'>Return</button>
                </div> */}
            </div>
        </div>
    </div>
</div>
  )
}
