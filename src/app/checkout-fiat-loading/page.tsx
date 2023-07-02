'use client';
import '../../styles/pages/_sign-up.scss'
import '../../styles/_button.scss'
import { useEffect } from 'react'

import { getToken, validateToken } from '@/util/auth';
import { useRouter } from 'next/navigation';
import { Loading } from '@/components/Loading';
import axios from 'axios';

export default function CheckoutFiatLoading() {
  
  const router = useRouter();
  
  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(!(validateTokenData && validateTokenData.tokenValid)){
        router.push('/sign-in');
      }
      else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
        //router.push('/home');
      }
    }
    validateTokenTemp();

    const makePaymentStatusFetch = async () => {

      try{
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/get-payment-status-web2`,
            {
                timeout: 5000,
                headers:{"x-access-token":getToken()}
            }
        );

        switch(response.data.payment_status)
        {
          case 'succeeded': router.push('/home'); break;
          case 'refund_needed': break; //TODO:
        }

      }catch{}

      setTimeout(makePaymentStatusFetch, 2000); 
    };
    
    // setTimeout(makePaymentStatusFetch, 100); 
    setTimeout(makePaymentStatusFetch, 5000); 
  }, [router]);

  return (<Loading/>)
}
