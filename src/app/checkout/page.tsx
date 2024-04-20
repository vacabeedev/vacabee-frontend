"use client";
// import "../../styles/pages/_sign-up.scss";
import "../../styles/pages/_checkout.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import { CheckoutWeb2 } from "@/components/CheckoutWeb2";

import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getAxiosConfig, shouldUserHaveAccess, shouldUserPay, shouldUserPayUpgrade, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";
import { InfoModalStripe } from "@/components/InfoModalStripe";
import axios from "axios";

let emailTmp = "";
let userTierTmp = -1;

export default function CheckoutFiat(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;

  if (tier > 1 && tier != 3) {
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
    
  let obj1 = { tier: tier, referralId: referralId, oppGhl, email: emailTmp, type: paymentType, discountCode, isCrypto, showDiscountCode, userTier: userTierTmp };

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      // if (!validateTokenData) {
      //   throw new Error("Invalid token data");
      // }
      //console.log(validateTokenData)
      if (validateTokenData && shouldUserPay(validateTokenData)) {
        emailTmp = validateTokenData.email;
        obj1.email = emailTmp;
        setValidated(true);
      } else if (validateTokenData && shouldUserHaveAccess(validateTokenData) && paymentType != "UPGRADE_TIER") {   // NOTE: pogledati ovo za upgrade
        router.push("/home");
      } else if (validateTokenData && shouldUserPayUpgrade(validateTokenData) && paymentType === "UPGRADE_TIER") {   // NOTE: pogledati ovo za upgrade
        emailTmp = validateTokenData.email;
        obj1.email = emailTmp;
        userTierTmp = validateTokenData.tier
        obj1.userTier = userTierTmp;
        setValidated(true);
      }
      else {
        router.push("/sign-in?returnUrl=" + encodeURIComponent(window.location.toString()));
      }
    };

    validateTokenTemp();

  }, [tier, router]);

  const steps = [
    { name: "Sign up", href: "#", status: "complete" },
    { name: "Checkout", href: "#", status: "current" },
  ];

  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalError, setInfoModalError] = useState("");

  const setShowInfoModalStripe = (e: any) => {
    setShowInfoModal(true);
  }


  if (!validated) {
    return <>
      <Loading />
      {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => { setShowInfoModal(false); }} />}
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

          {/* <nav
            className="flex items-center flex-col justify-center"
            aria-label="Progress"
          >
            <p className="text-sm font-bold text-white">
              Step {steps.findIndex((step) => step.status === "current") + 1} of{" "}
              {steps.length} - Checkout
            </p>
            <ol role="list" className="mt-2 flex items-center space-x-5">
              {steps.map((step) => (
                <li key={step.name}>
                  {step.status === "complete" ? (
                    <p className="block h-2.5 w-2.5 rounded-full bg-yellow-600">
                      <span className="sr-only">{step.name}</span>
                    </p>
                  ) : step.status === "current" ? (
                    <p
                      className="relative flex items-center justify-center"
                      aria-current="step"
                    >
                      <span
                        className="absolute flex h-5 w-5 p-px"
                        aria-hidden="true"
                      >
                        <span className="h-full w-full rounded-full bg-white" />
                      </span>
                      <span
                        className="relative block h-2.5 w-2.5 rounded-full bg-yellow-600"
                        aria-hidden="true"
                      />
                      <span className="sr-only">{step.name}</span>
                    </p>
                  ) : (
                    <p className="block h-2.5 w-2.5 rounded-full bg-gray-100 ">
                      <span className="sr-only">{step.name}</span>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </nav> */}
          <div className="checkout--content  mx-auto content-center  justify-center items-center ">

            <CheckoutWeb2
              objectIn={{ ...{ obj1 } }}
              showInfoStripeModal={setShowInfoModalStripe}
              setInfoStripeModalError={setInfoModalError} />
            {showInfoModal && <InfoModalStripe message={infoModalError} closeModal={() => { setShowInfoModal(false); }} />}

          </div>
        </div>
      </div>
    </>
  );
}
