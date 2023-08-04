'use client';
import '../../styles/pages/_checkout-success.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import checkVerify from '../../public/images/check-verify.png'
import { useState } from 'react'

export default function CheckoutSuccess() {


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
                    <Image 
                    src={checkVerify}
                    width={180}
                    height={180}
                    alt='Check Verify'/>
                    </div>
                    <div className="checkout--info  text-center">
                        <h1 className='text-white font-bold text-4xl leading-relaxed'>Congratulations, your purchase has <br/> been successfully completed!</h1>
                    </div>
                   
                <div className="checkout--cta pt-10 ">
                    <button className='btn'>Start new experience</button>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}
