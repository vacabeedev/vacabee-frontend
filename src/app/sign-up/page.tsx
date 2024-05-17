"use client";
// import "../../styles/pages/_sign-up.scss";
import "../../styles/pages/_checkout.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import { CheckoutSignUpWeb } from "@/components/CheckoutSignUpWeb";

import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getAxiosConfig, shouldUserHaveAccess, shouldUserPay, shouldUserPayUpgrade, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";
import { InfoModalStripe } from "@/components/InfoModalStripe";
import axios from "axios";
import { getTapfClickId } from "@/util/auth";

let emailTmp = "";

export default function CheckoutSignUp(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;
      
  if (tier > 1 && tier!=3) {
    tier = 1;
  }

  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";

  let discountCode = 
    params && params.searchParams && params.searchParams.discountCode
    ? params.searchParams.discountCode
    : "";

  const paymentType =
    params && params.searchParams && params.searchParams.type
    ? params.searchParams.type
    : "";
      
  const isCrypto =
    (params && params.searchParams && params.searchParams.isCrypto
      ? params.searchParams.isCrypto
      : "") == 'true';
      
  // console.log("payment type " + paymentType)
      
  const oppGhl =
  params && params.searchParams && params.searchParams.oppGhl
    ? params.searchParams.oppGhl
    : "";
    
  const discountCodeEncrypted =
  params && params.searchParams && params.searchParams.specialOffer
    ? params.searchParams.specialOffer
    : undefined;

  let showDiscountCode = true;

  if(discountCodeEncrypted){
    const decryptedCode = atob(decodeURIComponent(discountCodeEncrypted)).split(':');
    const parts = decryptedCode[1].split('-');
    const mydate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2])); 
    const todaydate = new Date();
    if(todaydate < mydate){
      discountCode = decryptedCode[0];
      showDiscountCode = false;
    }else{
      discountCode = undefined;
    }
  }

  let obj1 = { tier: tier, referralId: referralId, oppGhl, email:emailTmp, type: paymentType, discountCode, showDiscountCode, isCrypto, anonymous: true };

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      
      if (validateTokenData && shouldUserPay(validateTokenData)) {
        emailTmp =  validateTokenData.email;
        obj1.email = emailTmp;
        router.push("/checkout");
      } 
      else if (validateTokenData && shouldUserPayUpgrade(validateTokenData)) {
        router.push(`/checkout?${validateTokenData?.isWeb3 ? 'isCrypto=true&' : ""}type=UPGRADE_TIER`);
      } 
      else if (validateTokenData && shouldUserHaveAccess(validateTokenData)) { 
        router.push("/home");
      }else{  
        if (!getTapfClickId() && referralId) {
          try{
            const tapfResp = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/tapfiliate-click`,
              {
                referral: referralId,
              },
              {
                timeout: 5000,
              }
            );
  
            if (tapfResp.status == 200) {
              try {
                localStorage.setItem("tapf_ref_id", tapfResp.data.click_id);
                localStorage.setItem("tapf_click_id", tapfResp.data.click_id);
              } catch (e: any) {
                console.log(e.message);
              }
            }
          } catch (e1: any) {
            console.log(e1.message);
          }
        }

        setValidated(true);
      }
    };

    validateTokenTemp();
    
  }, [tier, router]);
  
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

          <div className="checkout--content  mx-auto content-center  justify-center items-center ">
          
              <CheckoutSignUpWeb 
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
