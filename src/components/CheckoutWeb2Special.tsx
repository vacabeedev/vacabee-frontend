import Image from "next/image";
import hotelImage from "../public/images/vacabee-hotel-offer-ny.jpeg"
import "../styles/components/_checkout-web2.scss";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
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
import Link from "next/link";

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


  //special 

  const [phoneNumber, setPhoneNumber] = useState("");
  const handleChangePhoneNumber = (event: any) => {
    setPhoneNumber(event.target.value);
  };
  const [firstName, setFirstName] = useState("");
  const handleChangeFirstName = (event: any) => {
    setFirstName(event.target.value);
  };
  const [lastName, setLastName] = useState("");
  const handleChangeLastName = (event: any) => {
    setLastName(event.target.value);
  };
  const [country, setCountry] = useState("");
  const handleChangeCountry = (event: any) => {
    setCountry(event.target.value);
  };
  const [city, setCity] = useState("");
  const handleChangeCity = (event: any) => {
    setCity(event.target.value);
  };
  const [postalCode, setPostalCode] = useState("");
  const handleChangePostalCode = (event: any) => {
    setPostalCode(event.target.value);
  };

  const [isChecked, setCheckbox] = useState(false);

  const handleCheckboxChange = () => {
    setCheckbox(!isChecked);
  };
  const [errorDc, setErrorDc] = useState("");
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
    setErrorDc("")
    if(!email || !phoneNumber || !firstName 
      || !lastName || !country  || !city 
        || !postalCode || !isChecked){
      setErrorDc("Please check all fields.")
      return false;
    }
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/update-special-use-payment-intent`,
      { email:email, intentSecret: options.clientSecret,
        phoneNumber, firstName, lastName, country, city, postalCode},
      getAxiosConfig(17000)
    );
    return true;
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
       
      </div>
      <div className="checkout--hotelImg flex  justify-center items-center content-center">
        <div className="checkout--title mb-2 flex flex-col "  style={{ display: 'flex' }}>
            <button className={""} style={{ width: '100%' }}>
              <h1>
              Explore NFTNYC 2024 with Our Exclusive Hotel Package! 
              </h1>
            </button>
            <p>April 2nd - April 5th (3 nights / 4 days) </p>
            <p className="italic">Stay at the Luxurious Virgin Hotel in New York</p>
            
          </div>
      </div>
      <h2 className="text-center text-white py-4">Choose Your Experience:</h2>
      <div className="checkout--tiersBox flex">
       
        <div className={newTier==1 ? "checkout--package checkout--tierActive" : "checkout--package"}
          onClick={()=>{
            setNewTier(1);
            newTierLet = 1;
            objectIn.obj1.special_use = 1;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--packageItem flex flex-col items-strech justify-center content-center">
            <h2 className="checkout--packageName">👑 VIP Package</h2>
            <div className="checkout--tierPrice">
            <h2> {tiersLoaded ? <>{tier1price} USD</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
          </div>
        
        </div>
        <div className={newTier==2 ? "checkout--package checkout--tierActive" : "checkout--package"}
          onClick={()=>{
            setNewTier(2);
            newTierLet = 2;
            objectIn.obj1.special_use = 2;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--packageItem flex flex-col items-center justify-start content-center">
            <h2 className="checkout--packageName">🕺 Club Package </h2>
          <div className="checkout--tierPrice">
            <h2> {tiersLoaded ? <>{tier2price} USD</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
          </div>
         
        </div>
        <div className={newTier==3 ? "checkout--package checkout--tierActive" : "checkout--package"}
          onClick={()=>{
            setNewTier(3);
            newTierLet = 3;
            objectIn.obj1.special_use = 3;
            changeStripeClientSecret(newTierLet);
          }}>
          <div className="checkout--packageItem flex flex-col items-center justify-start content-center">
          <h2 className="checkout--packageName">🌟 Celebrity Package</h2>
          <div className="checkout--tierPrice">
            <h2> {tiersLoaded ? <>{tier3price} USD</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
          </div>
          
        </div>        
      </div>
     
      <div className="checkout--formSpecial ">
        <form>
          <div className="checkout--form flex flex-col justify-center content-center items-center">
            <div className="checkout--formGroup flex  gap-x-2 ">
              <input
                type="text"
                className="checkout--inputSpecial "
                placeholder="First Name"
                onChange={handleChangeFirstName}
                value={firstName}
                required
              />
               <input
                type="text"
                className="checkout--inputSpecial"
                placeholder="Last name"
                onChange={handleChangeLastName}
                value={lastName}
                required
              />
            </div>
            <div className="checkout--formGroup flex  gap-x-2  ">
              <input
                type="text"
                className="checkout--inputSpecial "
                placeholder="Email"
                onChange={handleEmailChange}
                value={email}
                required
              />
               <input
                type="text"
                className="checkout--inputSpecial"
                placeholder="Country/Region"
                onChange={handleChangeCountry}
                value={country}
                required
              />
            </div>
            <div className="checkout--formGroup flex  gap-x-2 gap-y-2">
              <input
                type="text"
                className="checkout--inputSpecial "
                placeholder="City/Town"
                onChange={handleChangeCity}
                value={city}
                required
              />
               <input
                type="text"
                className="checkout--inputSpecial"
                placeholder="Postal Code"
                onChange={handleChangePostalCode}
                value={postalCode}
                required
              />
            </div>
            <div className="checkout--formGroup flex justify-center items-center content-center  gap-4 ">
              <label htmlFor="phoneNumber">Phone number:</label>
                    <PhoneInput
                        className="checkout--phoneNumber"
                        international
                        defaultCountry="US"
                        placeholder="Phone Number"
                        onChange={(ev) => {
                          setPhoneNumber(ev?.toString() ? ev?.toString() : "");
                        }}
                        value={phoneNumber}
                      />
            </div>
            <div className="checkout--checkBox flex ">
              <input
                type="checkbox"
                defaultChecked={isChecked}
                onClick={handleCheckboxChange}
                id="privacy-check"
                name="privacy-check"
                className="h-4 w-4 rounded border-gray-300 text-amber-300 focus:ring-amber-400"
              />
             <label className="checkout--checkLabel pl-2"> High-five for responsibility! <br />  By checking the <Link href={'/terms-and-conditions'}><span>&apos;I agree to Terms and Conditions&apos;</span></Link>  box, you&apos;re not just hitting &apos;OK&apos;, you&apos;re embarking on a journey of trust and understanding. Here&apos;s to a harmonious agreement!</label>
            </div>
            {errorDc && (
              <div className="checkout--formTerms">
                <p className="text-red-600 text-m pt-2 text-center">{errorDc}</p>
              </div>
            )}
          </div>
        </form>
      </div>
      <div><hr style={{color: "#b8b8b887"}} /></div>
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
