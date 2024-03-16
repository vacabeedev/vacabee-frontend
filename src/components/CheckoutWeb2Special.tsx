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
import { CheckoutWeb2StripeSpecial } from "./CheckoutWeb2StripeSpecial";
import Link from "next/link";

let newTierLet = -1;
let newOfferLet = -1;
let discountCodeLet = "";

const stripeKey = process.env["NEXT_PUBLIC_STRIPE_KEY"] as string;
const stripePromise = loadStripe(stripeKey);

export const CheckoutWeb2Special = (
{
  objectIn, 
  showInfoStripeModal,
  setInfoStripeModalError
}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
  }) => {

  const special_use = objectIn.special_use; //TODO:
  const special_offer = objectIn.special_offer; //TODO:

  const [objGlobal, setObjGlobal] = useState(objectIn);
  const [offerEvent, setOfferEvent] = useState(objectIn);

  if(newTierLet < 0){
    newTierLet = special_use;
  }
  
  if(newOfferLet < 0){
    newTierLet = special_offer;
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

  const [tiersLoaded, setTiersLoaded] = useState(true);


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
  const [newOffer, setNewOffer] = useState(special_offer);
  
  useEffect(() => {
    setNewTier(objectIn.special_use);
    setOfferEvent(objectIn.offerEvent);
    setObjGlobal(objectIn);

    const getClientSecretTemp = async () => {
      setOptions({clientSecret:"",appearance});
      try{        
        const res1 = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-special-use-payment-intent`,
          { special_use:objectIn.special_use, special_offer: objectIn.special_offer },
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
  
  useEffect(() => {
    setNewTier(objectIn.special_use);
    setOfferEvent(objectIn.offerEvent);
    setObjGlobal(objectIn);

    const getClientSecretTemp = async () => {
      setOptions({clientSecret:"",appearance});
      try{        
        const res1 = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-special-use-payment-intent`,
          { special_use:objectIn.special_use, special_offer: objectIn.special_offer },
          getAxiosConfig(17000)
        );
        setOptions({clientSecret:res1.data.clientSecret,appearance});
      }catch(error:any){
        setInfoStripeModalError(error.message);
        showInfoStripeModal(true);
      }
    }
    getClientSecretTemp();

  }, [objectIn]);
  
  useEffect(()=>{},[rerender]);

  const changeStripeClientSecret = async (newTier:number = special_use, newOffer: number = special_offer) => {    
    setOptions({clientSecret:"",appearance});
    try{        
      const res1 = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-special-use-payment-intent`,
        { special_use:newTier, special_offer:newOffer },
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
    
    if(!isValidEmail(email)){
      setErrorDc("Email is invalid.")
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
  
  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }

  return (
    <>
    <div className="checkout ">
      <div className="checkout--titles ">
       
      </div>
      <div className="checkout--hotelImg flex  justify-center items-center content-center" 
      style={{ backgroundImage: `url(${offerEvent.imgUrl})`}}>
        <div className="checkout--title mb-2 flex flex-col "  style={{ display: 'flex' }}>
            <button className={""} style={{ width: '100%' }}>
              <h1>
              {offerEvent.h1_1}
              </h1>
            </button>
            <p>
              {offerEvent.h1_2}
            </p>
            <p className="italic">
              {offerEvent.h1_3}
            </p>
          </div>
      </div>
      <h2 className="text-center text-white py-4">Choose Your Experience:</h2>
      <div className="checkout--tiersBox flex flex-wrap">
       {
        offerEvent.events?.filter((el:any) => {return el.active;}).map((evnt:any) =>{
          return (
        <div key={evnt.idNum} className={newTier==evnt.idNum ? "checkout--package checkout--tierActive" : "checkout--package"}
          onClick={()=>{
            setNewTier(evnt.idNum);
            newTierLet = evnt.idNum;
            let objTmp = objGlobal;
            objTmp.special_use = evnt.idNum;
            setObjGlobal(objTmp);
            changeStripeClientSecret(newTierLet);
          }}>
          
          <div className="checkout--packageItem flex flex-col items-strech justify-center content-center">
            <h2 className="checkout--packageName">{evnt.h1}</h2>
            <div className="checkout--tierPrice">
            <h2> {tiersLoaded ? <>{
              evnt.price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })
            } USD</>  : <>Loading...</>}</h2>
            <p>+ 7% taxes</p>
          </div>
          </div>
        </div>
          )})
       }    
      </div>
       <div className="checkout--suportInfo flex justify-center items-center mx-auto">
        <p>*For inquiries about special occupancy preferences and extra nights bookings, please reach out to our customer team at <a href="mailto:support@vacabee.com">support@vacabee.com</a> and we`ll be happy to assist you. Kindly note that all occupancy requests are subject to availability.</p>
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
             <label className="checkout--checkLabel pl-2"> High-five for responsibility! <br />  By checking the <span>&apos;I agree to Terms and Conditions&apos;</span> box, you&apos;re not just hitting &apos;OK&apos;, you&apos;re embarking on a journey of trust and understanding. Here&apos;s to a harmonious agreement!</label>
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
                  objectIn={objGlobal} 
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
