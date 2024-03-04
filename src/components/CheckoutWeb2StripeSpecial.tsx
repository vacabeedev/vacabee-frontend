import "../styles/components/_checkout-web2.scss";

import "../styles/_button.scss";

import React, { useEffect, useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import { StripePaymentElementOptions } from "@stripe/stripe-js";

let newTierLet = -1;
export const CheckoutWeb2StripeSpecial = ({objectIn, 
  showInfoStripeModal,
  setInfoStripeModalError,
  postDataBeforePayment
}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
    postDataBeforePayment: () => Promise<boolean>;
  }) => {

  const special_use = objectIn.obj1.special_use; //TODO:
  const paymentType = objectIn.obj1.type;

  if(newTierLet < 0){
    newTierLet = special_use;
  }

  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    try{
      if(!(await postDataBeforePayment())){
        setIsLoading(false);
        return;
      }
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          // return_url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/redirect-to-home` || "",
          return_url:
            `${process.env.NEXT_PUBLIC_FRONTEND_URL}/checkout-fiat-special-loading?special_use=${newTierLet}` || "",
        },
      });
  
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "");
      } else {
        setMessage("An unexpected error occurred.");
      }
  
      if(error){
        setInfoStripeModalError(error.message);
        showInfoStripeModal(true);
      }
    }catch(error:any){
      setInfoStripeModalError(error.message);
      showInfoStripeModal(true);
    }   

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "tabs"
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement
        id="payment-element"
        options={paymentElementOptions as StripePaymentElementOptions}
      />
      <button
        disabled={isLoading || !stripe || !elements}
        id="submit"
        className="checkout--btnPay mx-auto"
      >
        <span id="button-text">
          {isLoading ? "Processing..." : "Pay now"}
        </span>
      </button>
      {message && <div id="payment-message" className="text-rose-600 text-sm text-center">{message}</div>}
    </form>
  );
};
