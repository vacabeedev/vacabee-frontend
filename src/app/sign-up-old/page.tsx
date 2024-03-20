"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useEffect, useState } from "react";

import Link from "next/link";
import { SignUpWeb2 } from "@/components/SignUpWeb2";
import { SignUpWeb3 } from "@/components/SignUpWeb3";
import Web3ContextProvider from "../web3-stuff/context/Web3Context";
import { Web3ContextProviderNsfw } from "../web3-stuff/libs/components/Web3ContextProviderNsfw";
import axios from "axios";
import { getTapfClickId } from "@/util/auth";

export default function SignUp(params: any) {
  const tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : -1;
  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";

  const utm1 =
    params && params.searchParams && params.searchParams.utm_source
      ? params.searchParams.utm_source
      : "";
  const utm2 =
    params && params.searchParams && params.searchParams.utm_campaign
      ? params.searchParams.utm_campaign
      : "";
  const utm3 =
    params && params.searchParams && params.searchParams.utm_name
      ? params.searchParams.utm_name
      : "";
  const utm4 =
    params && params.searchParams && params.searchParams.utm_term
      ? params.searchParams.utm_term
      : "";
  const utm5 =
    params && params.searchParams && params.searchParams.utm_content
      ? params.searchParams.utm_content
      : "";

  const tapfiliateId =
    params && params.searchParams && params.searchParams.tapfiliateId
      ? params.searchParams.tapfiliateId
      : null;

  const discountCode =
    params && params.searchParams && params.searchParams.discountCode
      ? params.searchParams.discountCode
      : "";
      
  const currency =
    params && params.searchParams && params.searchParams.currency
      ? params.searchParams.currency
      : "USD";

  const obj1 = {
    tier: tier,
    referralId: referralId,
    utm1,
    utm2,
    utm3,
    utm4,
    utm5,
    discountCode,
    currency
  };

  const [activeTab, setActiveTab] = useState("web2");
  const handleWeb2 = () => {
    setActiveTab("web2");
  };
  const handleWeb3 = () => {
    setActiveTab("web3");
  };
  const steps = [
    { name: "Sign up", href: "#", status: "current" },
    { name: "Checkout", href: "#", status: "" },
  ];

  useEffect(() => {
    if(currency == "ETH"){
      setActiveTab("web3");
    }

    const tapfiliateClickTemp = async () => {
      try {
        //console.log(tapfiliateId);
        if (referralId && !tapfiliateId) {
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
              localStorage.setItem("tapf_click_id", tapfResp.data.click_id);
            } catch (e: any) {
              console.log(e.message);
            }
          }
        } else if (tapfiliateId) {
          try {
            localStorage.setItem("tapf_click_id", tapfiliateId);
          } catch (e: any) {
            console.log(e.message);
          }
        }
      } catch {}
    };
    if (!tapfiliateId || (tapfiliateId && getTapfClickId() != tapfiliateId)) {
      tapfiliateClickTemp();
    }
  }, [referralId]);

  return (
    <div
      className={
        activeTab === "web2"
          ? "container web2bckg "
          : "container web3bckg "
      }
    >
      <div className="signup w-full ">
          <div className="signup--header flex items-center content-center justify-left ">
            <a
              href="https://www.vacabee.com"
            >
              <Image
                src={vacabeeLogo}
                width={200}
                height={70}
                alt="Logo Vacabee"
              />
              </a>
          </div>
        <div className="signup--title">
          <h1>Get Started</h1>
        </div>
        <div className="signup--steps">
        <nav
          className="flex items-center flex-col justify-center"
          aria-label="Progress"
        >
          <p className="signup--stepsTitle">
            Step {steps.findIndex((step) => step.status === "current") + 1} of{" "}
            {steps.length} | Sign Up
          </p>
          <ol role="list" className="signup--stepsList space-x-3">
            {steps.map((step) => (
              <li key={step.name}>
                {step.status === "complete" ? (
                  <p className="signup--stepPoint">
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
                      <span className="signup--stepDot h-full w-full rounded-full" />
                    </span>
                    <span
                      className="signup--stepPoint"
                      aria-hidden="true"
                    />
                    <span className="sr-only">{step.name}</span>
                  </p>
                ) : (
                  <p className="signup--stepPoint ">
                    <span className="sr-only">{step.name}</span>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </nav>
        </div>
        
        <div className="signup--content  mx-auto content-center  justify-center items-center ">
          <h2 className="signup--contentTitle">Create your account</h2>

          <div className="signup--tabs mx-auto flex flex-row   mb-5">
            <button
              onClick={handleWeb2}
              className={
                activeTab == "web2"
                  ? "signup--activeTab1  basis-1/2"
                  : "signup--passiveTab1  basis-1/2 "
              }
            >
              Web2
            </button>
            <button
              onClick={handleWeb3}
              className={
                activeTab == "web3"
                  ? "signup--activeTab2  basis-1/2"
                  : "signup--passiveTab2  basis-1/2"
              }
            >
              Web3
            </button>
          </div>

          {
            activeTab === "web2" ? (
              <SignUpWeb2 {...{ obj1 }} />
            ) : (
              // <Web3ContextProvider>
              // 	<SignUpWeb3 {...{obj1}}/>
              // </Web3ContextProvider>

              // <Web3ContextProviderNsfw>
              <SignUpWeb3 {...{ obj1 }} />
            )
            // </Web3ContextProviderNsfw>
          }

          <div className="signup--alreadyAcc text-center">
           <p>Already have an account?</p> 
            <Link
              href="/sign-in"
              passHref={true}
              className="font-bold text-base "
              legacyBehavior
            >
              <a> Log In</a>
            </Link>
            <hr />
          </div>
          <div className="signup--support flex justify-center">
            <a
              href="mailto:support@vacabee.com"
              className=" hover:underline"
            >
              support@vacabee.com
            </a>
          </div>
        </div>
      </div>
      <script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
      ></script>
    </div>
  );
}
