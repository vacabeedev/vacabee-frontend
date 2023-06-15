'use client';
import '../../styles/pages/_sign-up.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import { useEffect, useState } from 'react'

import { CheckoutWeb3 } from '@/components/CheckoutWeb3';

import { getToken, validateToken } from '@/util/auth';
import Web3ContextProvider from '../web3-stuff/context/Web3Context';
import { useRouter } from 'next/navigation';
import { Loading } from '@/components/Loading';


export default function CheckoutCrypto(params:any) {
  
  const router = useRouter();
	const [validated, setValidated] = useState(false);  

  const tier = (params && params.searchParams && params.searchParams.tier) ? params.searchParams.tier : 0;
  const referralId = (params && params.searchParams && params.searchParams.ref) ? params.searchParams.ref : '';
  const obj1 = {tier:tier, referralId: referralId};


  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(validateTokenData && validateTokenData.tokenValid && !validateTokenData.hasNft){
        setValidated(true);
      }
      else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
        router.push('/home');
      }else{
        router.push("/sign-in");
      }
    }
    validateTokenTemp();
  },[router]);
  
  if(!validated){
    return (<Loading/>)
  }

  return (
    <div className="container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed">
      <div className="signup w-full  pt-8 justify-center items-center text-center " >
        <div className="signup--logo pb-6  ">
        <Image 
        className='mx-auto'
          src={vacabeeLogo}
          width={200}
          height={70}
          alt='Logo Vacabee'/>
        </div>
        <div className="signup--title">
          <h1 className='text-white font-bold text-6xl p-6'>Get Started</h1>
        </div>
        <div className="signup--content w-1/2  mx-auto content-center  justify-center pt-5 items-center rounded-3xl pb-10">
						<Web3ContextProvider>
              <CheckoutWeb3 {...{obj1}}/>
            </Web3ContextProvider>
        </div>
      </div>
    </div>	
  )
}
