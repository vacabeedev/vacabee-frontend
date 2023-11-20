"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import { CheckoutWeb3 } from "@/components/CheckoutWeb3";

import { getTokenLocalStorage, shouldUserHaveAccess, shouldUserPay, validateToken } from "@/util/auth";
import Web3ContextProvider from "../web3-stuff/context/Web3Context";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/Loading";

let emailTmp = "";

export default function CheckoutCrypto(params: any) {
  const router = useRouter();
  const [validated, setValidated] = useState(false);

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;
  if (tier > 1) {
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

  const oppGhl =
  params && params.searchParams && params.searchParams.oppGhl
    ? params.searchParams.oppGhl
    : "";

  const paymentType =
    params && params.searchParams && params.searchParams.type
      ? params.searchParams.type
      : "";
      
  let obj1 = { tier: tier, referralId: referralId, oppGhl, email:emailTmp, type: paymentType, discountCode };

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!validateTokenData) {
        return false; // Ne valja token;
      }
      if (validateTokenData && shouldUserPay(validateTokenData)) {
        setValidated(true);
        emailTmp =  validateTokenData.email;
        obj1.email = emailTmp;
      } else if (shouldUserHaveAccess(validateTokenData) && paymentType == "MEMBERSHIP") {
        router.push("/home");
      } else if (shouldUserHaveAccess(validateTokenData) && paymentType == "UPGRADE_TIER") {
        setValidated(true);
        emailTmp =  validateTokenData.email;
        obj1.email = emailTmp;
      } 
      else {
        router.push("/sign-in");
      }
    };
    validateTokenTemp();
  }, [router]);
  const steps = [
    { name: "Sign up", href: "#", status: "complete" },
    { name: "Checkout", href: "#", status: "current" },
  ];
  if (!validated) {
    return <Loading />;
  }

  return (
    <div className="container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed">
      <div className="signup w-full  pt-8 justify-center items-center text-center ">
        <div className="signup--logo pb-6  ">
          <Image
            className="mx-auto"
            src={vacabeeLogo}
            width={200}
            height={70}
            alt="Logo Vacabee"
          />
        </div>
        <div className="signup--title">
          <h1 className="text-white font-bold ">Get Started</h1>
        </div>
        <nav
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
        </nav>
        <div className="signup--content w-1/2  mx-auto content-center  justify-center pt-5 items-center rounded-3xl pb-10">
          <Web3ContextProvider>
            <CheckoutWeb3 {...{ obj1 }} />
          </Web3ContextProvider>
        </div>
      </div>
    </div>
  );
}
