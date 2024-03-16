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
export const CheckoutWeb2Stripe = ({objectIn, 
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

  const tier = objectIn.obj1.tier; //TODO:
  const paymentType = objectIn.obj1.type;
  const anon = objectIn.obj1.anonymous ? true : undefined;

  if(newTierLet < 0){
    newTierLet = tier;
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

    if(!(await postDataBeforePayment())){
      setIsLoading(false);
      return;
    }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // return_url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/redirect-to-home` || "",
        return_url:
          `${process.env.NEXT_PUBLIC_FRONTEND_URL}/checkout-fiat-loading?tier=${newTierLet}&type=${paymentType}&anonymous=${anon}` || "",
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
