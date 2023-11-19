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

import {
  PayPalScriptProvider,
  PayPalButtons,
  ReactPayPalScriptOptions,
  FUNDING,
  PayPalMessages,
} from "@paypal/react-paypal-js";
import { useRouter } from "next/navigation";
import { priceGhlOpportunity } from "@/util/ghl";

export const CheckoutWeb2 = ({objectIn, 
  showInfoStripeModal,
  setInfoStripeModalError}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
  }) => {

  const tier = objectIn.obj1.tier; //TODO:
  const paymentType = objectIn.obj1.type;
  const referralId = objectIn.obj1.referralId; //TODO:
  const discountCode = objectIn.obj1.discountCode;
  console.log(objectIn);

  const stripe = useStripe();
  const elements = useElements();

  const router = useRouter();

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [tier1price, setTier1price] = useState("670");
  const [tier2price, setTier2price] = useState("990");
  const [tier3price, setTier3price] = useState("1990");
  const [tiersLoaded, setTiersLoaded] = useState(false);

  let paypalIntentId = "";

  const initialPayPalOptions: ReactPayPalScriptOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
      ? process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
      : "",
    enableFunding: [
      FUNDING.PAYPAL,
      FUNDING.VENMO,
      FUNDING.PAYLATER,
      FUNDING.CREDIT,
    ],
    components: ["messages", "buttons"],
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // return_url: `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/redirect-to-home` || "",
        return_url:
          `${process.env.NEXT_PUBLIC_FRONTEND_URL}/checkout-fiat-loading?tier=${tier}&type=${paymentType}` || "",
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
    layout: "tabs",
  };

  async function applyDiscountCode(discountCode: string) {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-discounted-membership-prices`,
      {
        discountCode
      },
      {
        timeout: 5000,
        headers: { "x-access-token": getToken() },
      }
    );

    const { prices } = response.data;

    return prices;
  }

  useEffect(() => {
    const getTierPricesTemp = async () => {
      console.log("CALLED GET TIER PRICES");
      console.log("DISCOUNT", discountCode);
      let tierPrices: Array<number> | null = null;
      if (discountCode) {
        console.log(discountCode, "ytes");
        tierPrices = await applyDiscountCode(discountCode);
      } else {
        tierPrices = await getTierPrices(paymentType);
      }

      if (!(tierPrices && tierPrices.length <= 3)) {
        return;
      }

      let formattedPrices = tierPrices.map(price => {
        return price ? price.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) : price;
      });

      console.log(formattedPrices);

      setTier1price(formattedPrices[0] as string);
      setTier2price(formattedPrices[1] as string);
      setTier3price(formattedPrices[2] as string);

      setTiersLoaded(true);

      try{
        await priceGhlOpportunity(tierPrices[tier == '0' ? 0 : (tier == '1' ? 1 : 2)]);
      }catch{}
      
      // try {
      //   if (referralId) {
      //     const requestBody = {
      //       referral: referralId,
      //     };
      //     const response = await axios.put(
      //       `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
      //       requestBody,
      //       {
      //         timeout: 5000,
      //         headers: { "x-access-token": getToken() },
      //       }
      //     );
      //   }
      // } catch {}
    };
    getTierPricesTemp();
  }, []);

  const style = { layout: "text" };

  return (
    <>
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
                {tiersLoaded ? <>${tier1price}</>  : <>Loading...</>}
              </h1>
              <p>+ 7$ processing fee</p>
              <p>+ 7% taxes</p>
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
                {tiersLoaded ? <>${tier2price}</>  : <>Loading...</>}
              </h1>
              <p>+ 7$ processing fee</p>
              <p>+ 7% taxes</p>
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
                {tiersLoaded ? <>${tier3price}</> : <>Loading...</>}
              </h1>
              <p>+ 7$ processing fee</p>
              <p>+ 7% taxes</p>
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
                    body: JSON.stringify({ tier: tier, type: paymentType, discountCode }),
                  }
                );

                const orderData = await response.json();

                if (orderData.id) {
                  paypalIntentId = orderData.id;
                  return orderData.id;
                }
              } catch (error) {
                setMessage(
                  `${error}`
                );
                //console.log(error);
                setInfoStripeModalError('An error occured while processing PayPal intent.');
                showInfoStripeModal(true);
              }
            }}
            onApprove={async (data, actions) => {
              try {
                router.push(
                  `/checkout-fiat-loading?paypalIntent=${paypalIntentId}&tier=${tier}&type=${paymentType}`
                );
              } catch (error) {
                console.error(error);
                setMessage(
                  `${error}`
                );
                console.log(error);
                setInfoStripeModalError('An error occured while processing PayPal intent.');
                showInfoStripeModal(true);
              }
            }}
            onError={async (error) => {
              console.log(error);
              if(!`${error}`.includes("popup")){
                setMessage(
                  `${error}`
                );
                setInfoStripeModalError('An error occured while processing PayPal intent.');
                showInfoStripeModal(true);

              }
            }}
          />
          <PayPalMessages
            style={{ layout: "text" }}
            forceReRender={[{ layout: "text" }]}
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
          {message && <div id="payment-message" className="text-rose-600 text-sm text-center">{message}</div>}
        </form>
      </div>
    </div>
    </>
  );
};
