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
import { getAxiosConfig, getTierPrices, getTokenLocalStorage } from "@/util/auth";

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
  setInfoStripeModalError,
  changeStripeClientSecret}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
    changeStripeClientSecret:(e: any) => void;
  }) => {

  const tier = objectIn.obj1.tier; //TODO:
  const paymentType = objectIn.obj1.type;
  const referralId = objectIn.obj1.referralId; //TODO:
  const discountCodeIn = objectIn.obj1.discountCode;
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

  async function applyDiscountCode(discountCode: string, currency: string) {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-discounted-membership-prices`,
      { discountCode, currency },
      getAxiosConfig(15000)
    );

    const { prices } = response.data;

    return prices;
  }

  const [showDiscountCode, setShowDiscountCode] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [status, setStatus] = useState("");
  const [errorDc, setErrorDc] = useState("");
  const [showClearCode, setShowClearCode] = useState(false);

  function handleDiscountCodeChange(event: any) {
    setDiscountCode(event.target.value);
  }

  async function clearDiscountCode(event: any) {
    event.preventDefault();
    setShowClearCode(false);
    setTiersLoaded(false);
    setStatus("");
    setErrorDc("");
    setDiscountCode("");
    changeStripeClientSecret("");
    const tierPrices = await getTierPrices(paymentType, "USD");

    if (!(tierPrices && tierPrices.length <= 3)) {
      return;
    }

    setTier1price(tierPrices[0]);
    setTier2price(tierPrices[1]);
    setTier3price(tierPrices[2]);
    setTiersLoaded(true);
  }

  const PRODUCT_CATEGORY = "Vacabee Membership";

  async function checkDiscountCode(e: any) {
    e.preventDefault();
    setErrorDc("");

    try {
      setTiersLoaded(false);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
        {
          discountCode,
          productCategory: PRODUCT_CATEGORY,
          currency: "USD",
        },
        getAxiosConfig(15000)
      );

      const { description } = response.data;

      let tierPrices: Array<number> | null = null;
      tierPrices = await applyDiscountCode(discountCode, "USD");
      
      if (!(tierPrices && tierPrices.length <= 3)) {
        return;
      }

      let formattedPrices = tierPrices.map((price) => {
        return price
          ? price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          : price;
      });

      setTier1price(formattedPrices[0] as string);
      setTier2price(formattedPrices[1] as string);
      setTier3price(formattedPrices[2] as string);

      setTiersLoaded(true);

      setStatus(`${description}`);
      changeStripeClientSecret(discountCode);
      setShowClearCode(true);
    } catch {
      setErrorDc("The code is not active.");
      setStatus("");
    }
    setTiersLoaded(true);
  }

  useEffect(() => {
    const getTierPricesTemp = async () => {
      if(paymentType == 'MEMBERSHIP'){
        setShowDiscountCode(true);
      }

      let tierPrices: Array<number> | null = null;
      if (discountCodeIn && paymentType == 'MEMBERSHIP') {        
        try {
          setErrorDc("");
          setTiersLoaded(false);

          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
            {
              discountCode:discountCodeIn,
              productCategory: PRODUCT_CATEGORY,
              currency: "USD",
            },
            getAxiosConfig(15000)
          );

          const { description } = response.data;

          tierPrices = await applyDiscountCode(discountCodeIn, "USD");
          
          if (!(tierPrices && tierPrices.length <= 3)) {
            return;
          }

          let formattedPrices = tierPrices.map((price) => {
            return price
              ? price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : price;
          });

          setTier1price(formattedPrices[0] as string);
          setTier2price(formattedPrices[1] as string);
          setTier3price(formattedPrices[2] as string);

          setTiersLoaded(true);

          setDiscountCode(discountCodeIn);
          setStatus(`${description}`);
          setShowClearCode(true);
        } catch {
          setErrorDc("The code is not active.");
          setStatus("");
        }
        tierPrices = await applyDiscountCode(discountCodeIn, "USD");
      } else {
        tierPrices = await getTierPrices(paymentType, "USD");
      }

      if (!(tierPrices && tierPrices.length <= 3)) {
        return;
      }

      let formattedPrices = tierPrices.map((price) => {
        return price
          ? price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          : price;
      });

      setTier1price(formattedPrices[0] as string);
      setTier2price(formattedPrices[1] as string);
      setTier3price(formattedPrices[2] as string);

      setTiersLoaded(true);

      try {
        // todo: cemu ovo sluzi i koji price treba uzeti u obzir?
        await priceGhlOpportunity(
          tierPrices[tier == "0" ? 0 : tier == "1" ? 1 : 2]
        );
      } catch {}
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
      {showDiscountCode &&
        <div className="py-2">
          <form>
            <div className="checkout--discountBox flex justify-center content-center items-center">
              <div className="checkout--formName flex  gap-2 my-2 px-2">
                <input
                  type="text"
                  placeholder="Promo Code"
                  onChange={handleDiscountCodeChange}
                  value={discountCode}
                  disabled={showClearCode}
                  required
                />
              </div>
              <div className="checkout--formBtn  justify-center">
                {!showClearCode ? (
                  <button type="submit" onClick={checkDiscountCode}>
                    Activate
                  </button>
                ) : (
                  <button type="submit" onClick={clearDiscountCode}>
                    Clear Promo Code
                  </button>
                )}
              </div>
            </div>
            {errorDc && (
              <div className="checkout--formTerms">
                <p className="text-red-600 pb-2 text-m  text-center">{errorDc}</p>
              </div>
            )}
            {status && (
              <div className="checkout--formTerms">
                <p
                  className="pb-2 text-m  text-center"
                  style={{ color: "#ffb800" }}
                >
                  {status}
                </p>
              </div>
            )}
          </form>
        </div>
      }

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
                const response = await axios.post(
                  `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-paypal-payment-intent`,
                  { tier, type: paymentType, discountCode },
                  getAxiosConfig(17000)
                );

                const orderData = await response.data;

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
