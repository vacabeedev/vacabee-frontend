"use client";
import Image from "next/image";
import tierStandard from "../public/images/vacabee-nft-standard.png";
import tierPremium from "../public/images/vacabee-nft-premium.png";
import tierFirst from "../public/images/vacabee-nft-first.png";
import "../styles/components/_checkout-web2.scss";

import "../styles/_button.scss";

import React, { useEffect, useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import { StripePaymentElementOptions } from "@stripe/stripe-js";
import axios from "axios";
import { getTierPrices, getToken } from "@/util/auth";

import { PayPalScriptProvider, PayPalButtons, ReactPayPalScriptOptions, FUNDING } from "@paypal/react-paypal-js";
import { useRouter } from "next/navigation";

export const CheckoutWeb2 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralId = objectIn.obj1.referralId; //TODO:

  const stripe = useStripe();
  const elements = useElements();

  const router = useRouter();

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [tier1price, setTier1price] = useState(670);
  const [tier2price, setTier2price] = useState(990);
  const [tier3price, setTier3price] = useState(1990);

  let paypalIntentId = "";

  const initialPayPalOptions: ReactPayPalScriptOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ? process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID : "",
    enableFunding: [FUNDING.PAYPAL, FUNDING.VENMO, FUNDING.PAYLATER]
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    try {
      if (referralId) {
        const requestBody = {
          referral: referralId,
        };
        const response = await axios.put(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
          requestBody,
          {
            timeout: 5000,
            headers: { "x-access-token": getToken() },
          }
        );
      }
    } catch { }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // return_url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/redirect-to-home` || "",
        return_url:
          `${process.env.NEXT_PUBLIC_FRONTEND_URL}/checkout-fiat-loading` || "",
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
    layout: "tabs",
  };

  useEffect(() => {
    const getTierPricesTemp = async () => {
      const tierPrices = await getTierPrices();
      setTier1price(tierPrices[0]);
      setTier2price(tierPrices[1]);
      setTier3price(tierPrices[2]);
    };
    getTierPricesTemp();
  }, []);

  return (
    <div className="checkout ">
      <h1 className="checkout--title text-2xl font-bold mb-4">
        Fiat Payment Options
      </h1>
      {tier == "0" ? (
        <div className="checkout--headStandard justify-around p-5  mx-12 flex  align-middle items-center  ">
          <div className="checkout--price  text-center">
            <h2 className="font-bold">Standard Boarding Pass</h2>
            <h2 className="">You are about to pay.</h2>
            <div className="checkout--priceBox">
              <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
                ${tier1price},00
              </h1>
              <p>+ $7 processing fee</p>
              <p>+ 1% use tax</p>
              <p>+ 6% sales tax</p>
            </div>
          </div>

          <div className="checkout--tier ">
            <Image
              className="mx-auto "
              src={tierStandard}
              width={300}
              height={250}
              alt="Standard Membership Vacabee"
            />
          </div>
        </div>
      ) : null}

      {tier == 1 ? (
        <div className="checkout--headPremium justify-around p-5   mx-12 flex  align-middle items-center  ">
          <div className="checkout--price  text-center">
            <h2 className="font-bold">Premium Boarding Pass</h2>
            <h2 className="">You are about to pay.</h2>
            <div className="checkout--priceBox">
              <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
                ${tier2price},00
              </h1>
              <p>+ $7 processing fee</p>
              <p>+ 1% use tax</p>
              <p>+ 6% sales tax</p>
            </div>
          </div>

          <div className="checkout--tier ">
            <Image
              className="mx-auto  "
              src={tierPremium}
              width={300}
              height={250}
              alt="Premium Membership Vacabee"
            />
          </div>
        </div>
      ) : null}

      {tier == 2 ? (
        <div className="checkout--headFirst justify-around p-5   mx-12 flex  align-middle items-center  ">
          <div className="checkout--price  text-center">
            <h2 className="font-bold">First Boarding Pass</h2>
            <h2 className="">You are about to pay.</h2>
            <div className="checkout--priceBox">
              <h1 className="font-bold border mt-2 p-2 rounded-xl drop-shadow-xl bg-white text-xl">
                ${tier3price},00
              </h1>
              <p>+ $7 processing fee</p>
              <p>+ 1% use tax</p>
              <p>+ 6% sales tax</p>
            </div>
          </div>

          <div className="checkout--tier ">
            <Image
              className="mx-auto "
              src={tierFirst}
              width={300}
              height={250}
              alt="First Membership Vacabee"
            />
          </div>
        </div>
      ) : null}

      <div className="checkout--paymentBox mx-12 mt-6 items-center content-center ">
        <PayPalScriptProvider options={initialPayPalOptions}>
          <PayPalButtons
            fundingSource={FUNDING.PAYPAL}
            style={{
              shape: "rect",
              layout: "horizontal", //default value. Can be changed to horizontal
              color: "white",
              tagline: false,
            }}
            createOrder={async () => {
              try {
                const response = await fetch(
                  `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-paypal-payment-intent`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      "x-access-token": getToken(),
                    },
                    body: JSON.stringify({ tier: tier }),
                  }
                );

                const orderData = await response.json();

                if (orderData.id) {
                  paypalIntentId = orderData.id;
                  return orderData.id;
                }
              } catch (error) {
                setMessage(`Could not initiate PayPal Checkout...${error}`);
              }
            }}
            onApprove={async (data, actions) => {
              try {
                try {
                  if (referralId) {
                    const requestBody = {
                      referral: referralId,
                    };
                    const response = await axios.put(
                      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
                      requestBody,
                      {
                        timeout: 5000,
                        headers: { "x-access-token": getToken() },
                      }
                    );
                  }
                } catch { }

                router.push(
                  `/checkout-fiat-loading?paypalIntent=${paypalIntentId}`
                );
              } catch (error) {
                console.error(error);
                setMessage(
                  `Sorry, your transaction could not be processed...${error}`
                );
              }
            }}
          />
          <PayPalButtons
            fundingSource={FUNDING.PAYLATER}
            style={{
              shape: "rect",
              layout: "horizontal", //default value. Can be changed to horizontal
              color: "gold",
              tagline: false,
            }}
            createOrder={async () => {
              try {
                const response = await fetch(
                  `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-paypal-payment-intent`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      "x-access-token": getToken(),
                    },
                    body: JSON.stringify({ tier: tier }),
                  }
                );

                const orderData = await response.json();

                if (orderData.id) {
                  paypalIntentId = orderData.id;
                  return orderData.id;
                }
              } catch (error) {
                setMessage(`Could not initiate PayPal Checkout...${error}`);
              }
            }}
            onApprove={async (data, actions) => {
              try {
                try {
                  if (referralId) {
                    const requestBody = {
                      referral: referralId,
                    };
                    const response = await axios.put(
                      `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
                      requestBody,
                      {
                        timeout: 5000,
                        headers: { "x-access-token": getToken() },
                      }
                    );
                  }
                } catch { }

                router.push(
                  `/checkout-fiat-loading?paypalIntent=${paypalIntentId}`
                );
              } catch (error) {
                console.error(error);
                setMessage(
                  `Sorry, your transaction could not be processed...${error}`
                );
              }
            }}
          />
        </PayPalScriptProvider>

        <form id="payment-form" onSubmit={handleSubmit}>
          {/* <LinkAuthenticationElement
            id="link-authentication-element"
          /> */}
          <PaymentElement
            id="payment-element"
            options={paymentElementOptions as StripePaymentElementOptions}
          />
          <button
            disabled={isLoading || !stripe || !elements}
            id="submit"
            className="btn mt-4"
          >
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
