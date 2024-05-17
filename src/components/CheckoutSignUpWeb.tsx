import Image from "next/image";
import tierStandard from "../public/images/vacabee-nft-standard.png";
import tierPremium from "../public/images/vacabee-nft-premium.png";
import tierFirst from "../public/images/vacabee-nft-first.png";
import "../styles/components/_checkout-web2.scss";

import "../styles/_button.scss";

import { Switch } from '@headlessui/react'

import React, {  useEffect, useState } from "react";
import {
  Elements,
} from "@stripe/react-stripe-js";

import { StripeElementsOptions, StripePaymentElementOptions, loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import { getAxiosConfig, getPaymentUuid, getTapfClickId, getTapfRefId, getTierPrices, getTokenLocalStorage } from "@/util/auth";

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
import Link from "next/link";

let newTierLet = -1;
let discountCodeLet = "";

const stripeKey = process.env["NEXT_PUBLIC_STRIPE_KEY"] as string;
const stripePromise = loadStripe(stripeKey);


function classNames(...classes :any) {
  return classes.filter(Boolean).join(' ')
} 


export const CheckoutSignUpWeb = ({objectIn, 
  showInfoStripeModal,
  setInfoStripeModalError
}
  : {
    objectIn: any;
    showInfoStripeModal:(e: any) => void;
    setInfoStripeModalError:(e: any) => void;
  }) => {

  const tier = objectIn.obj1.tier; //TODO:
  const paymentType = "MEMBERSHIP";//objectIn.obj1.type;
  const referralId = objectIn.obj1.referralId; //TODO:
  const discountCodeIn = objectIn.obj1.discountCode;
  const isCrypto = objectIn.obj1.isCrypto;
  const [showDiscountCodeIn, setShowDiscountCodeIn] = useState(objectIn.obj1.showDiscountCode ? objectIn.obj1.showDiscountCode : false);

  if(newTierLet < 0){
    newTierLet = tier;
  }

  const router = useRouter();

  const [oneTime, setOneTime] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState(false);


  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rerender, setRerender] = useState(false);

  const [tier1price, setTier1price] = useState("");
  const [tier2price, setTier2price] = useState("");
  const [tier3price, setTier3price] = useState("");
  const [tier4price, setTier4price] = useState("");
  const [tiersLoaded, setTiersLoaded] = useState(false);

  let paypalIntentId = "";
  
  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }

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
    components: ["messages", "buttons"]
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
  const [errorDc1, setErrorDc1] = useState("");
  const [errorDc, setErrorDc] = useState("");
  const [showClearCode, setShowClearCode] = useState(false);
  const [newTier, setNewTier] = useState(tier);
  
  const [selectedCryptoPayment, setSelectedCryptoPayment] = useState(isCrypto ? true : false);

  
  const [isChecked, setCheckbox] = useState(false);
  const handleCheckboxChange = () => {
    setCheckbox(!isChecked);
  };  
  const [firstName, setFirstName] = useState("");
  const handleChangeFirstName = (event: any) => {
    setFirstName(event.target.value);
  };
  const [lastName, setLastName] = useState("");
  const handleChangeLastName = (event: any) => {
    setLastName(event.target.value);
  };  
  const [email, setEmail] = useState("");
  function handleEmailChange(event: any) {
    setEmail(event.target.value);
  }

  function handleDiscountCodeChange(event: any) {
    setDiscountCode(event.target.value);
  }

  async function clearDiscountCode(event: any) {
    if(!event?.update){event.preventDefault()};
    setShowClearCode(false);
    setTiersLoaded(false);
    setStatus("");
    setErrorDc1("");
    setDiscountCode("");
    discountCodeLet = "";

    const tierPrices = await getTierPrices(paymentType, "USD");
    
    if (!(tierPrices && tierPrices.length <= 4)) {
      return;
    }

    const tmpNewTier = getFirstTier(tierPrices);
    if(tmpNewTier != null){        
      newTierLet = tmpNewTier;
    }
    setNewTier(getFirstTier(tierPrices));

    await changeStripeClientSecret("",event.update ? event.newTier : newTierLet);
    setRerender(!rerender);

    setTier1price(tierPrices[0]);
    setTier2price(tierPrices[1]);
    setTier3price(tierPrices[2]);
    setTier4price(tierPrices[3]);
    setTiersLoaded(true);
  }

  const PRODUCT_CATEGORY = "Vacabee Membership";

  async function checkDiscountCode(e: any) {
    if(!e?.update){e.preventDefault()};
    setErrorDc1("");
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
      setTier4price(formattedPrices[3] as string);

      setNewTier(getFirstTier(tierPrices));
      setTiersLoaded(true);

      setStatus(`${description}`);
      discountCodeLet = discountCode;

      const tmpNewTier = getFirstTier(tierPrices);
      if(tmpNewTier != null){        
        newTierLet = tmpNewTier;
      }
      setNewTier(getFirstTier(tierPrices));

      await changeStripeClientSecret(discountCode, e.update ? e.newTier : newTierLet);
      setRerender(!rerender);

      setShowClearCode(true);
    } catch {
      setErrorDc1("The code is not active.");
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
          setErrorDc1("");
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
          setTier4price(formattedPrices[3] as string);

          setNewTier(getFirstTier(tierPrices));
          setTiersLoaded(true);

          setDiscountCode(discountCodeIn);
          discountCodeLet = discountCodeIn;
          setStatus(`${description}`);
          setShowClearCode(true);
        } catch {
          if(showDiscountCodeIn){
            setErrorDc1("The code is not active.");
          }
          setStatus("");
        }
        try{
          tierPrices = await applyDiscountCode(discountCodeIn, "USD");
        }catch{
          tierPrices = await getTierPrices(paymentType, "USD");
        }
      } else {
        tierPrices = await getTierPrices(paymentType, "USD");
      }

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
      setTier4price(formattedPrices[3] as string);

      setNewTier(getFirstTier(tierPrices));
      setTiersLoaded(true);

      // try {
      //   // todo: cemu ovo sluzi i koji price treba uzeti u obzir?
      //   await priceGhlOpportunity(
      //     tierPrices[newTierLet]
      //   );
      // } catch {}
      
      // const PRODUCT_CATEGORY = "Vacabee Membership";

      try{
        await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
          {
            discountCode:discountCodeIn,
            productCategory: PRODUCT_CATEGORY,
            currency: "USD",
          },
          getAxiosConfig(15000)
        );
        
        const res1 = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent-sign-up`,
          { tier: getFirstTier(tierPrices), type: paymentType, discountCode:discountCodeIn,
            tapf: getTapfClickId(), tapfRef: getTapfRefId(),
            uuid: await getPaymentUuid() },
          getAxiosConfig(17000)
        );
        setOptions({clientSecret:res1.data.clientSecret,appearance});
      }catch{
        
        setShowDiscountCodeIn(true);

        try{
          const res1 = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent-sign-up`,
            { tier: getFirstTier(tierPrices), type: paymentType, tapf: getTapfClickId(), tapfRef: getTapfRefId(),
              uuid: await getPaymentUuid()},
            getAxiosConfig(17000)
          );
          setOptions({clientSecret:res1.data.clientSecret,appearance});
        }catch(error:any){
          setInfoStripeModalError(error.message);
          showInfoStripeModal(true);
        }
      }    
      setNewTier(getFirstTier(tierPrices));
    };
    getTierPricesTemp();
  }, []);

  const changeStripeClientSecret = async (newDiscount:string, newTier:number = tier) => {
    const PRODUCT_CATEGORY = "Vacabee Membership";
    newTierLet = newTier;
    
    setOptions({clientSecret:"",appearance});
    try{
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
        {
          discountCode: newDiscount,
          productCategory: PRODUCT_CATEGORY,
          currency: "USD",
        },
        getAxiosConfig(15000)
      );
      
      const res1 = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent-sign-up`,
        { tier: newTier, type: paymentType, discountCode: newDiscount, tapf: getTapfClickId(), tapfRef: getTapfRefId(),
          uuid: await getPaymentUuid() },
        getAxiosConfig(17000)
      );
      setOptions({clientSecret:res1.data.clientSecret,appearance});
    }catch{
      try{
        const res1 = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-payment-intent-sign-up`,
          { tier: newTier, type: paymentType, tapf: getTapfClickId(), tapfRef: getTapfRefId(),
            uuid: await getPaymentUuid()},
          getAxiosConfig(17000)
        );
        setOptions({clientSecret:res1.data.clientSecret,appearance});
      }catch(error:any){
        setInfoStripeModalError(error.message);
        showInfoStripeModal(true);
      }
    }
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
  
  const [showModalCoinbase, setShowModalCoinbase] = useState(false);
  const hideModalCoinbase = () => {
    setShowModalCoinbase(false);
    setShowCoinbaseButton(false);
  };
  const showShowModalCoinbase = async () => {
    try {
      
      setErrorDc("");
      if(!email || !firstName 
        || !lastName || !isChecked){
        setErrorDc("Please check all fields.")
        return false;
      }

      if(!isValidEmail(email)){
        setErrorDc("Email is invalid.")
        return false;
      }

      const chargeCode = (await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-membership-coinbase-purchase-sign-up`,
        {
          tier:newTierLet,
          type:paymentType,
          discountCode,
          tapf: getTapfClickId(), tapfRef: getTapfRefId(),
          currency:"USD", email, firstName, lastName 
        },
        getAxiosConfig(15000)
      )).data.code;

      setCoinbaseChargeId(chargeCode);
      setShowCoinbaseButton(true);
      setShowModalCoinbase(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {          
        setInfoStripeModalError(err.response?.data?.errors[0]);
        showInfoStripeModal(true);
      } else {
        setInfoStripeModalError("Unknown error occured.");
        showInfoStripeModal(true);
      }
    }
  };
  const checkStatus = () => {
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${newTierLet}&anonymous=true`
    );
  };

  const [showCoinbaseButton, setShowCoinbaseButton] = useState(false);
  const [coinbaseChargeId, setCoinbaseChargeId] = useState("");
  const [loadingCoinbase, setLoadingCoinbase] = useState(false);

  const coinbaseChargeSuccess = (messageData: any) => {
    console.log("Coinbase success " + messageData);
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${newTierLet}&anonymous=true`
    );
  };
  const coinbaseChargeFailed = (messageData: any) => {
    console.log("Coinbase failed " + messageData);       
    setInfoStripeModalError(messageData);
    showInfoStripeModal(true);
    setLoadingCoinbase(false);
  };
  const coinbaseChargePayment = (messageData: any) => {
    console.log("Coinbase payment " + messageData);
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${newTierLet}&anonymous=true`
    );
  };

  const postDataBeforeStripePayment = async () => {
    setErrorDc("");
    if(!email || !firstName 
      || !lastName || !isChecked){
      setErrorDc("Please check all fields.")
      return false;
    }
    
    if(!isValidEmail(email)){
      setErrorDc("Email is invalid.")
      return false;
    }

    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/update-normal-use-payment-intent-stripe`,
      { email:email, //intentSecret: options.clientSecret, 
        uuid: await getPaymentUuid(),
        firstName, lastName},
      getAxiosConfig(17000)
    );
    return true;
  }

  function getFirstTier(tierPrices: number[]) {
    if (tierPrices[newTierLet]) {
      return newTierLet;
    }
    for (let i = 0; i < tierPrices.length; i++) {
      if (tierPrices[i]) {
        newTierLet = i;
        return i;
      }
    }

    return null; // Return null if no non-empty value is found
  }

  useEffect(()=>{},[rerender]);
  
  return (
    <>
    <div className="checkout ">
      <div className="checkout--titles ">
        <div className="checkout--title"  style={{ display: 'flex' }}>
          <button className={selectedCryptoPayment ? "checkout--paymentInactive" : "checkout--paymentActive"} style={{ width: '50%' }}
            onClick={()=>{
              setSelectedCryptoPayment(false);
            }}>
            <h1>
              Fiat Payment Options
            </h1>
          </button>
          <button className={selectedCryptoPayment ? "checkout--paymentActive" : "checkout--paymentInactive"} style={{ width: '50%' }}
            onClick={()=>{
              setSelectedCryptoPayment(true);
            }}>
            <h1>
            Crypto Payment Options
            </h1>
          </button>
        </div>
      </div>
      {(false && !selectedCryptoPayment) &&
        <>
        <div className="checkout--paymentWay flex justify-center items-center content-center">
          <label className={oneTime ? "checkout--switchLabel": "checkout--switchLabelActive"}>One time </label>
          <Switch
                checked={oneTime}
                onChange={setOneTime}
                className={classNames(
                  oneTime ? 'bg-yellow-300' : 'bg-gray-200',
                  'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-1 focus:ring-yellow-200 focus:ring-offset-2'
                )}
                >
                <span className="sr-only">Use setting</span>
                <span
                  aria-hidden="true"
                  className={classNames(
                    oneTime ? 'translate-x-5' : 'translate-x-0',
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                  )}
                />
          </Switch>
          <label className={oneTime ? "checkout--switchLabelActive": "checkout--switchLabel"}>Monthly</label>
        </div>
        {oneTime && 
          <div className="checkout--monthlyPeriod">
            <form className="max-w-sm mx-auto">
              <select id="periods" className="bg-zinc-800 border  border-zinc-500 text-white text-sm  rounded-lg focus:ring-zinc-500 focus:border-zinc-500 block w-full p-2.5 ">
                <option selected>Choose a period</option>
                <option value="1">6 months</option>
                <option value="2">12 months</option>
              </select>
            </form>
          </div>
          }
        </>
      }

      {(showDiscountCode && showDiscountCodeIn) &&
        <div className="pt-8">
          <form>
            <div className="checkout--discountBox flex justify-center content-center items-center">
              <div className="checkout--formName flex  gap-1 ">
                <input
                  type="text"
                  className="checkout--inputCode"
                  placeholder="Enter promo code"
                  onChange={handleDiscountCodeChange}
                  value={discountCode}
                  disabled={showClearCode}
                  required
                />
              </div>
              <div className="checkout--formBtn flex justify-center">
                {!showClearCode ? (
                  <button type="submit" onClick={checkDiscountCode}>
                    Apply
                  </button>
                ) : (
                  <button type="submit" onClick={clearDiscountCode}>
                    Clear
                  </button>
                )}
              </div>
            </div>
            {errorDc1 && (
              <div className="checkout--formTerms">
                <p className="text-red-600 text-m pt-2 text-center">{errorDc1}</p>
              </div>
            )}
            {status && (
              <div className="checkout--formTerms">
                <p
                  className=" text-m pt-2  text-center"
                  style={{ color: "#10a839" }}
                >
                  {status}
                </p>
              </div>
            )}
          </form>
        </div>
      }

      <div className="checkout--tiersBox">
        
        {tier1price && <div className={newTier==0 ? "checkout--tier0 checkout--tierActive" : "checkout--tier0"}
          onClick={()=>{
            if(showClearCode){
              setNewTier(0);
              objectIn.obj1.tier = 0;
              newTierLet = 0;
              checkDiscountCode({newTier:0,update:true});
            }else{
              setNewTier(0);
              objectIn.obj1.tier = 0;
              newTierLet = 0;
              clearDiscountCode({newTier:0,update:true});
            }
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
            <button className="checkout--tier0btn">Standard Boarding Pass</button>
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
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>}
        {tier2price && <div className={newTier==1 ? "checkout--tier1 checkout--tierActive" : "checkout--tier1"}
          onClick={()=>{
            if(showClearCode){
              setNewTier(1);
              newTierLet = 1;
              objectIn.obj1.tier = 1;
              checkDiscountCode({newTier:1,update:true});
            }else{
              setNewTier(1);
              newTierLet = 1;
              objectIn.obj1.tier = 1;
              clearDiscountCode({newTier:1,update:true});
            }
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier1btn">Premium Boarding Pass</button>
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
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>}
        {tier4price && <div className={newTier==3 ? "checkout--tier2 checkout--tierActive" : "checkout--tier2"}
          onClick={()=>{
            if(showClearCode){
              setNewTier(3);
              newTierLet = 3;
              objectIn.obj1.tier = 3;
              checkDiscountCode({newTier:3,update:true});
            }else{
              setNewTier(3);
              newTierLet = 3;
              objectIn.obj1.tier = 3;
              clearDiscountCode({newTier:3,update:true});
            }
          }}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier2btn">Vacabee Trial</button>
          <div className="checkout--tierBadge">

            <h3 className="checkout--badge">NEW</h3>
          </div>
            <div className="checkout--tierImg">
            
            </div>
          </div>
          <div className="checkout--tierPrice">
          <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier4price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>}        
      </div>
      <div className="checkout--formSpecial1">
        <form>
          <div className="checkout--form flex flex-col justify-center content-center items-center">
          <div className="checkout--formGroup1 flex  gap-x-2 ">
              <input
                type="text"
                className="checkout--inputSpecial "
                placeholder="First Name"
                onChange={handleChangeFirstName}
                value={firstName}
                required
              />
            </div>
            <div className="checkout--formGroup1 flex  gap-x-2 ">
               <input
                type="text"
                className="checkout--inputSpecial"
                placeholder="Last name"
                onChange={handleChangeLastName}
                value={lastName}
                required
              />
            </div>
            <div className="checkout--formGroup1 flex  gap-x-2  ">
              <input
                type="text"
                className="checkout--inputSpecial "
                placeholder="Email"
                onChange={handleEmailChange}
                value={email}
                required
              />
            </div>
            <div className="checkout--checkBoxNew flex ">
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
                <p className="text-red-600 text-m py-2 text-center">{errorDc}</p>
              </div>
            )}
          </div>
        </form>
      </div>
      <div><hr style={{color: "#b8b8b887"}} /></div>
      
      {!selectedCryptoPayment ?
      <div className="checkout--paymentBox   items-center content-center ">
        
        {
          (options.clientSecret && tiersLoaded) ?     
          <>  
            <PayPalScriptProvider options={initialPayPalOptions}>
              <PayPalButtons
                style={{
                  shape: "rect",
                  layout: "horizontal", //default value. Can be changed to horizontal
                  color: "white",
                  tagline: false,
                  disableMaxWidth: true,
                }}
                forceReRender={[email, firstName, lastName, isChecked, newTier, discountCode]}
                createOrder={async () => {
                  try {

                    setErrorDc("");
                    if(!email || !firstName 
                      || !lastName || !isChecked){
                      setErrorDc("Please check all fields.")
                      return;
                    }
                    
                    if(!isValidEmail(email)){
                      setErrorDc("Email is invalid.")
                      return false;
                    }
                    
                    const response = await axios.post(
                      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/create-paypal-payment-intent-sign-up`,
                      { tier:newTierLet, type: paymentType, 
                        tapf: getTapfClickId(), tapfRef: getTapfRefId(),
                        discountCode:discountCodeLet, email, firstName, lastName },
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
                      `/checkout-fiat-loading?paypalIntent=${paypalIntentId}&tier=${newTierLet}&type=${paymentType}&anonymous=true`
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
                style={{ layout: "text", text:{
                  color: "white",
                  align:"center"
                } }}
                forceReRender={[{ layout: "text" }]}
                className="p-2"
              />
             
            </PayPalScriptProvider>    
            <Elements
            options={options as StripeElementsOptions}
            stripe={stripePromise}>
              <CheckoutWeb2Stripe
                  objectIn={objectIn} 
                  showInfoStripeModal={showInfoStripeModal} 
                  setInfoStripeModalError={setInfoStripeModalError} 
                  postDataBeforePayment={postDataBeforeStripePayment}/>
            </Elements>
          </>
          : <div className="flex text-2xl items-center justify-center text-white">Loading...</div>
        }
      </div>
      :
      <div className="checkout--paymentBox items-center content-center">
          <div className="checkout--tier  ">
              <div className="checkout--btnCoinbase">
                {loadingCoinbase ? "Loading" : <a onClick={showShowModalCoinbase}>Pay using Crypto</a>}
              </div>
          </div>
      </div>
      }
    </div>
    {showModalCoinbase ? (
        <>
          <div className="modalWeb3">
            <div className="modalWeb3--content">
              {/*content*/}
              <div className="modalWeb3--header border-0 rounded-3xl items-center relative flex flex-col w-full outline-none focus:outline-none">
                {/*header*/}
                <div className="flex w-auto">
                  <div className="coinbaseWrapper flex  mx-auto justify-center items-center w-full px-1 pb-2 pt-4">
                    {(isMobile || true) ? (
                      <a
                        href={`https://commerce.coinbase.com/charges/${coinbaseChargeId}`}
                        target="_blank"
                        onClick={checkStatus}
                        className="checkout--btnProceed  "
                      >
                        Proceed to Crypto payment
                      </a>
                    ) : (
                      <CoinbaseCommerceButton
                        chargeId={coinbaseChargeId}
                        onChargeSuccess={coinbaseChargeSuccess}
                        onChargeFailure={coinbaseChargeFailed}
                        onPaymentDetected={coinbaseChargePayment}
                        className="checkout--btnProceed "
                      >
                        Proceed to Crypto payment
                      </CoinbaseCommerceButton>
                    )}
                  </div>
                </div>

                <div className="flex items-center  mx-auto justify-cente">
                  <button
                    className="modalWeb3--closeBtn"
                    onClick={hideModalCoinbase}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
};
