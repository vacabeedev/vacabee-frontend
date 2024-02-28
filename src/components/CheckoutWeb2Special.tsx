import Image from "next/image";
import tierStandard from "../public/images/vacabee-nft-standard.png";
import tierPremium from "../public/images/vacabee-nft-premium.png";
import tierFirst from "../public/images/vacabee-nft-first.png";
import "../styles/components/_checkout-web2.scss";

import "../styles/_button.scss";

import React, { useEffect, useState } from "react";
import {
  Elements,
} from "@stripe/react-stripe-js";

import { StripeElementsOptions, StripePaymentElementOptions, loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import { getAxiosConfig, getSpecialUsePrices, getTierPrices, getTokenLocalStorage } from "@/util/auth";

import { isMobile } from "react-device-detect";

import {
  PayPalScriptProvider,
  PayPalButtons,
  ReactPayPalScriptOptions,
  FUNDING,
  PayPalMessages,
} from "@paypal/react-paypal-js";
import { useRouter } from "next/navigation";
import { priceGhlOpportunity } from "@/util/ghl";
import { getCoinbaseChargeCodeMembership } from "@/app/web3-stuff/hooks/getCoinbaseCharge";
import { CoinbaseCommerceButton } from "@iofate/react-coinbase-commerce";
import { CheckoutWeb2Stripe } from "./CheckoutWeb2Stripe";
import { CheckoutWeb2StripeSpecial } from "./CheckoutWeb2StripeSpecial";

let newTierLet = -1;
let discountCodeLet = "";

const stripeKey = process.env["NEXT_PUBLIC_STRIPE_KEY"] as string;
const stripePromise = loadStripe(stripeKey);

export const CheckoutWeb2Special = ({objectIn, 
  showInfoStripeModal,
  setInfoStripeModalError
}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
  }) => {

  const special_use = objectIn.obj1.special_use; //TODO:
  const referralId = objectIn.obj1.referralId; //TODO:
  const discountCodeIn = objectIn.obj1.discountCode;
  const isCrypto = objectIn.obj1.isCrypto;

  if(newTierLet < 0){
    newTierLet = special_use;
  }

  const router = useRouter();

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rerender, setRerender] = useState(false);

  const [tier1price, setTier1price] = useState("670");
  const [tier2price, setTier2price] = useState("990");
  const [tier3price, setTier3price] = useState("1990");
  // const [tier4price, setTier4price] = useState("199");
  const [tiersLoaded, setTiersLoaded] = useState(false);

  useEffect(()=>{},[rerender]);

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

  const [status, setStatus] = useState("");
  const [newTier, setNewTier] = useState(special_use);
  
  useEffect(() => {
    const getTierPricesTemp = async () => {

      const tierPrices = await getSpecialUsePrices("USD");
      if (!(tierPrices && tierPrices.length <= 4)) {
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
    };
    getTierPricesTemp();


    const getClientSecretTemp = async () => {
      try{        
        const res1 = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-special-use-payment-intent`,
          { special_use },
          getAxiosConfig(17000)
        );
        setOptions({clientSecret:res1.data.clientSecret,appearance});
      }catch(error:any){
        setInfoStripeModalError(error.message);
        showInfoStripeModal(true);
      }
    }
    getClientSecretTemp();

  }, []);

  const changeStripeClientSecret = async (newTier:number = special_use) => {    
    setOptions({clientSecret:"",appearance});
    try{        
      const res1 = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-special-use-payment-intent`,
        { special_use:newTier },
        getAxiosConfig(17000)
      );
      setOptions({clientSecret:res1.data.clientSecret,appearance});
    }catch(error:any){
      setInfoStripeModalError(error.message);
      showInfoStripeModal(true);
    }
  }
  
  const postDataBeforePayment = async () => {
    if(!email){
      console.log("Email invalid")
      throw "Email invalid";
    }
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/update-special-use-payment-intent`,
      { email:email, intentSecret: options.clientSecret},
      getAxiosConfig(17000)
    );
  }
  
  const appearance = {
    theme: "stripe",
    rules: {
      '.Label': {
        color: '#C8C8C8',
      },
      '.Checkbox': {
        color: '#C8C8C8',
      },
    }
  };

  const [options, setOptions] = useState({
    clientSecret:"",
    appearance,
  });
  
  const [email, setEmail] = useState("");
  function handleEmailChange(event: any) {
    setEmail(event.target.value);
  }

  return (
    <>
    <div className="checkout ">
      <div className="checkout--titles ">
        <div className="checkout--title"  style={{ display: 'flex' }}>
          <button className={""} style={{ width: '100%' }}>
            <h1>
              Fiat Payment Options
            </h1>
          </button>
        </div>
      </div>

      <div className="checkout--tiersBox">
        
        <div className={newTier==1 ? "checkout--tier0 checkout--tierActive" : "checkout--tier0"}
          onClick={()=>{
            setNewTier(1);
            newTierLet = 1;
            objectIn.obj1.special_use = 1;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
            <button className="checkout--tier0btn">Hotel 1</button>
            <div className="checkout--tierImg">
            <Image
              className="mx-auto "
              src={tierStandard}
              width={123}
              height={68}
              alt="Standard Membership Vacabee"
            />
            </div>
          </div>
          <div className="checkout--tierPrice">
            <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier1price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
        </div>
        <div className={newTier==2 ? "checkout--tier1 checkout--tierActive" : "checkout--tier1"}
          onClick={()=>{
            setNewTier(2);
            newTierLet = 2;
            objectIn.obj1.special_use = 2;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier1btn">Hotel 2</button>
            <div className="checkout--tierImg">
            <Image
              className="mx-auto "
              src={tierPremium}
              width={123}
              height={68}
              alt="Premium Membership Vacabee"
            />
            </div>
          </div>
          <div className="checkout--tierPrice">
          <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier2price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
        </div>
        <div className={newTier==3 ? "checkout--tier2 checkout--tierActive" : "checkout--tier2"}
          onClick={()=>{
            setNewTier(3);
            newTierLet = 3;
            objectIn.obj1.special_use = 3;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier2btn">Hotel 3</button>
            <div className="checkout--tierImg">
            <Image
              className="mx-auto "
              src={tierPremium}
              width={123}
              height={68}
              alt="Premium Membership Vacabee"
            />
            </div>
          </div>
          <div className="checkout--tierPrice">
          <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier3price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
        </div>        
      </div>
      <div className="py-1">
        <form>
          <div className="checkout--discountBox flex justify-center content-center items-center">
            <div className="checkout--formName flex  gap-1 ">
              <input
                type="text"
                placeholder="Enter your email address"
                onChange={handleEmailChange}
                value={email}
                required
              />
            </div>
          </div>
        </form>
      </div>
      
      <div className="checkout--paymentBox   items-center content-center ">        
        {
          (options.clientSecret && tiersLoaded) ?     
          <>  
            <Elements
            options={options as StripeElementsOptions}
            stripe={stripePromise}>
              <CheckoutWeb2StripeSpecial
                  objectIn={objectIn} 
                  showInfoStripeModal={showInfoStripeModal} 
                  setInfoStripeModalError={setInfoStripeModalError} 
                  postDataBeforePayment={postDataBeforePayment}/>
            </Elements>
          </>
          : <div className="flex text-2xl items-center justify-center text-white">Loading...</div>
        }
      </div>
    </div>
    </>
  );
};
