'use client';
import Image from "next/image";
import tierStandard from "../public/images/vacabee-standard.png";
import tierPremium from "../public/images/vacabee-premium.png";
import tierFirst from "../public/images/vacabee-first.png";
import "../styles/components/_checkout-web2.scss";

import '../styles/_button.scss'

import React, { useEffect, useState } from "react";
import {
  PaymentElement,
  LinkAuthenticationElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";

import axios from "axios";
import { StripePaymentElementOptions } from "@stripe/stripe-js";
import { getToken, getTokenEmailOnBackend, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { Button } from "@chakra-ui/react";

export const CheckoutWeb2 = (params: any) => {

  const tier = (params && params.tier) ? params.tier : 0;
  
  const router = useRouter();

  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
        if(!(validateTokenData && validateTokenData.tokenValid)){
          router.push('/sign-in');
        }
        else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
          router.push('/home');
        }
      }

    validateTokenTemp();
    },[router]);

  // useEffect(() => {

  //   if (!stripe) {
  //     return;
  //   }
    
	// 	const asyncStripeTemp = async () => 
  //   {        
  //     const clientSecret_request = await axios.post(
  //       `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent`,
  //       {
  //         tier:{id:tier}
  //       },
  //       {
  //           timeout: 5000,
  //           headers:{"x-access-token":getToken()}
  //       }
  //     );

  //     const clientSecret = clientSecret_request.data.client_secret;

  //     //console.log(clientSecret_request);

  //     if (!clientSecret) {
  //       return;
  //     }

  //     stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
  //       switch (paymentIntent?.status) {
  //         case "succeeded":
  //           setMessage("Payment succeeded!");
  //           break;
  //         case "processing":
  //           setMessage("Your payment is processing.");
  //           break;
  //         case "requires_payment_method":
  //           setMessage("Your payment was not successful, please try again.");
  //           break;
  //         default:
  //           setMessage("Something went wrong.");
  //           break;
  //       }
  //     });

  //   }

  //   asyncStripeTemp();

  // }, [stripe]);


  const handleSubmit = async (e:any) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/payment-done` || "",
      },
    });

    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message || "");
    } else {
      setMessage("An unexpected error occurred.");
    }

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: 'tabs'
  }

  return (
    <div className="checkout ">
      <h1 className="checkout--title text-2xl font-bold mb-4">
        Fiat Payment Options
      </h1>
      { tier == 0 ?
      <div className="checkout--head justify-around p-5   rounded-3xl mx-12 bg-gradient-to-l from-yellow-100 via-yellow-300 to-yellow-500 flex  align-middle items-center  ">
        <div className="checkout--price  text-center">
          <h2 className="font-bold">Standard Boarding Pass</h2>
          <h2 className="">You are about to pay.</h2>
          <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
            $490,00
          </h1>
        </div>

        <div className="checkout--tier ">
          <Image
            className="mx-auto  hover:scale-110"
            src={tierStandard}
            width={300}
            height={250}
            alt="Logo Vacabee"
          />
        </div>
      </div>
      : null }
      
      { tier == 1 ?
      <div className="checkout--head justify-around p-5   rounded-3xl mx-12 bg-gradient-to-l from-yellow-100 via-yellow-300 to-yellow-500 flex  align-middle items-center  ">
        <div className="checkout--price  text-center">
          <h2 className="font-bold">Premium Boarding Pass</h2>
          <h2 className="">You are about to pay.</h2>
          <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
            $990,00
          </h1>
        </div>

        <div className="checkout--tier ">
          <Image
            className="mx-auto  hover:scale-110"
            src={tierPremium}
            width={300}
            height={250}
            alt="Logo Vacabee"
          />
        </div>
      </div>
      : null }
      
      { tier == 2 ?
      <div className="checkout--head justify-around p-5   rounded-3xl mx-12 bg-gradient-to-l from-yellow-100 via-yellow-300 to-yellow-500 flex  align-middle items-center  ">
        <div className="checkout--price  text-center">
          <h2 className="font-bold">First Boarding Pass</h2>
          <h2 className="">You are about to pay.</h2>
          <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
            $1.990,00
          </h1>
        </div>

        <div className="checkout--tier ">
          <Image
            className="mx-auto  hover:scale-110"
            src={tierFirst}
            width={300}
            height={250}
            alt="Logo Vacabee"
          />
        </div>
      </div>
      : null }

    <div className="mx-12 mt-6">
      <form id="payment-form" onSubmit={handleSubmit} >
          {/* <LinkAuthenticationElement
            id="link-authentication-element"
          /> */}
          <PaymentElement id="payment-element" options={paymentElementOptions as StripePaymentElementOptions} />
          <button disabled={isLoading || !stripe || !elements} id="submit" className="btn mt-4" >
            <span id="button-text">
              {isLoading ? "Processing..." : "Pay now"}
            </span>
          </button>
          {/* Show any error or success messages */}
          {message && <div id="payment-message">{message}</div>}
        </form>
      </div>
    </div>
  );
};