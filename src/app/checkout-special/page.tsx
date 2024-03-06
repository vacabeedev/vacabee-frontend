"use client";
// import "../../styles/pages/_sign-up.scss";
import "../../styles/pages/_checkout.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import bg from '../../public/images/vacabee-hotel-offer-ny.jpeg';
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import { CheckoutWeb2 } from "@/components/CheckoutWeb2";

import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getAxiosConfig, shouldUserHaveAccess, shouldUserPay, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";
import { InfoModalStripe } from "@/components/InfoModalStripe";
import axios from "axios";
import { CheckoutWeb2Special } from "@/components/CheckoutWeb2Special";

let emailTmp = "";

export default function CheckoutFiatSpecial(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let special_use =
    params && params.searchParams && params.searchParams.special
      ? params.searchParams.special
      : 1;
      
  if (special_use > 3) {
    special_use = 3;
  }

  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";

  const discountCode = 
    params && params.searchParams && params.searchParams.discountCode
    ? params.searchParams.discountCode
    : "";

  const paymentType =
    params && params.searchParams && params.searchParams.type
    ? params.searchParams.type
    : "";
      
  const isCrypto =
    params && params.searchParams && params.searchParams.isCrypto
    ? params.searchParams.isCrypto
    : "";

  // console.log("payment type " + paymentType)
      
  const oppGhl =
  params && params.searchParams && params.searchParams.oppGhl
    ? params.searchParams.oppGhl
    : "";
  let obj1 = { special_use: special_use, referralId: referralId, oppGhl, email:emailTmp, type: paymentType, discountCode, isCrypto };

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();      
      if (validateTokenData && shouldUserHaveAccess(validateTokenData)) {   // NOTE: pogledati ovo za upgrade
        router.push("/home");
      }
      setValidated(true);
    };

    validateTokenTemp();
    
  }, [special_use, router]);
  
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalError, setInfoModalError] = useState("");

  const setShowInfoModalStripe = (e:any) => {
    setShowInfoModal(true);
  }  

  if (!validated) {
    return <>
      <Loading />
      {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => {setShowInfoModal(false);}}/>}
    </>;
  }

  return (
    <>
      <div className="container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed">
        <div className="checkout w-full   ">
          <div className="checkout--header flex justify-left items-center content-center  ">
            <Image
              src={vacabeeLogo}
              width={200}
              height={70}
              alt="Logo Vacabee"
            />
          </div>
         
          <div className="checkout--contentSpecial  mx-auto content-center   justify-center items-center ">
              <div>
                <h2 className="text-center text-white uppercase">Choose Event</h2>
              </div>
              <div className="checkout--chooseEvent flex justify-between content-center items-center">
        
                <div className="checkout--eventBox" style={{ backgroundImage: `url(${bg.src})`,backgroundRepeat:'no-repeat',backgroundSize:'cover', boxShadow:'inset 0 0 0 2000px rgba(23, 23, 23, 0.8)'}}>
                  <h1>NFT NYC</h1>
                  <p>03-05 OF APRIL, 2024 NEW YORK, USA</p>
                </div>
                <div className="checkout--eventBox" style={{ backgroundImage: `url(${bg.src})`,backgroundRepeat:'no-repeat',backgroundSize:'cover', boxShadow:'inset 0 0 0 2000px rgba(23, 23, 23, 0.8)'}}>
                  <h1>BITCOIN 2024</h1>
                  <p>25-27 OF JULY 2024 NASHVILLE, USA</p>
                </div>
                <div className="checkout--eventBox" style={{ backgroundImage: `url(${bg.src})`,backgroundRepeat:'no-repeat',backgroundSize:'cover', boxShadow:'inset 0 0 0 2000px rgba(23, 23, 23, 0.8)'}}>
                  <h1>TOKEN 2049</h1>
                  <p>18-19 APRIL 2024 DUBAI, UAE</p>
                </div>
              </div>
              <CheckoutWeb2Special 
                objectIn={{...{ obj1 }}} 
                showInfoStripeModal={setShowInfoModalStripe} 
                setInfoStripeModalError={setInfoModalError}/>
              {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => {setShowInfoModal(false);}}/>}
            
          </div>
        </div>
      </div>
    </>
  );
}
