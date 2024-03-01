import React from 'react'

import "../../styles/pages/_verify-email.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from 'next/link';
import checkVerify from "../../public/images/check-verify.png";

function ThankYouSpecial() {
  return (
    <div>
      <div className="container w-full h-full   bg-cover bg-center">
        <div className="verify h-screen w-full">
          <div className="verify--content flex flex-col  h-screen justify-center items-center">
            <div className="verify--logo mx-auto justify-center pb-10  ">
              <Image
                src={vacabeeLogo}
                width={240}
                height={90}
                alt="Logo Vacabee"
              />
            </div>
            <div className='verify--check pb-10'>
            <Image
                  src={checkVerify}
                  width={90}
                  height={100}
                  alt="Check Verify"
                />
            </div>
            <div className="verify--box flex justify-center items-center mx-2 gap-x-8">
              <div className="verify--info  text-center">
                <h1 className="text-white font-bold text-4xl ">
                Your purchase has been<br/> completed successfully!
                </h1>
                <h3 className="text-white text-2xl  py-5">
                We have sent instructions and a link to create<br/> a password for our application to your email address
                </h3>
              </div>
          
            </div>
            <div className="verify--cta pt-10 ">
              <div className="btn">
                <Link href="/sign-in" className="btn">
                  Start new experience
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThankYouSpecial