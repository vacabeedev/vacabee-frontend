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

export default function CheckoutFiat(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : -1;

  if (tier > 1 && tier != 3) {
    tier = 1;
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
    (params && params.searchParams && params.searchParams.isCrypto
      ? params.searchParams.isCrypto
      : "") == 'true';

  const oppGhl =
    params && params.searchParams && params.searchParams.oppGhl
      ? params.searchParams.oppGhl
      : "";
  let obj1 = { tier: tier, referralId: referralId, oppGhl, email: emailTmp, type: paymentType, discountCode, isCrypto };

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      // if (!validateTokenData) {
      //   throw new Error("Invalid token data");
      // }

      if (validateTokenData && shouldUserPay(validateTokenData)) {
        emailTmp = validateTokenData.email;
        obj1.email = emailTmp;
        setValidated(true);
      } else if (validateTokenData && shouldUserHaveAccess(validateTokenData) && paymentType != "UPGRADE_TIER") {   // NOTE: pogledati ovo za upgrade
        router.push("/home");
      } else if (validateTokenData && (shouldUserHaveAccess(validateTokenData) || shouldUserPayUpgrade(validateTokenData)) && paymentType == "UPGRADE_TIER") {   // NOTE: pogledati ovo za upgrade
        emailTmp = validateTokenData.email;
        obj1.email = emailTmp;
        setValidated(true);
      }
      else {
        router.push("/sign-in?returnUrl=" + encodeURIComponent(window.location.toString()));
      }
      setValidated(true);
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
