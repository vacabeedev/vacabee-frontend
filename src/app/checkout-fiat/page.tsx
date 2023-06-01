'use client';
import '../../styles/pages/_sign-up.scss'
import '../../styles/_button.scss'
import Image from 'next/image'
import vacabeeLogo from '../../public/images/vacabe-logo-white.png'
import { useEffect, useState } from 'react'

import Link from 'next/link'
import { CheckoutWeb2 } from '@/components/CheckoutWeb2';

import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getToken, validateToken } from '@/util/auth';
import { useRouter } from 'next/navigation';
import { Loading } from '@/components/Loading';

const stripeKey = process.env["NEXT_PUBLIC_STRIPE_KEY"] as string; // TODO: Put in config
console.log("STRIPE KEY", stripeKey);
// "pk_test_51N9tCgDDXgD3r9u0sUr4g5TPlIlrV7LneoBjTQzqPcdLIAHQfvsafoCKAE2ikGB29wzGYGy49sEx3e5IdTe3H4Si00x81p2IZK";
const stripePromise = loadStripe(stripeKey);
let firstTime = true;
export default function CheckoutFiat(params:any) {
  
  const router = useRouter();

  const [clientSecret, setClientSecret] = useState("");

	const [validated, setValidated] = useState(false);  
  
  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(!(validateTokenData && validateTokenData.tokenValid)){
        router.push('/sign-in');
      }
      else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
        router.push('/home');
      }
      setValidated(true);
    }
    validateTokenTemp();

    
    const tier = (params && params.searchParams  &&params.searchParams.tier) ? params.searchParams.tier : 1;
    console.log("CHOSEN TIER", tier);
    console.log("params", params);
    console.log("search params", params.searchParams);
    console.log("params.searchParams.tier", params.searchParams.tier);

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-access-token":getToken() },
      body: JSON.stringify({ tier })
    })
      .then((res1) => res1.json())
      .then((data1) => 
      {
        setClientSecret(data1.clientSecret);
      });
  }, [params, router]);
  
  const appearance = {
    theme: 'stripe',
  };

  const options = {
    clientSecret,
    appearance,
  };

  if(!validated || !clientSecret){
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
        <div className="signup--content w-1/2  mx-auto content-center  justify-center pt-5 items-center rounded-3xl ">
          
          <Elements options={options as StripeElementsOptions} stripe={stripePromise}>
            <CheckoutWeb2 {...params.searchParams}/>
          </Elements>
        </div>
      </div>
    </div>	
  )
}
