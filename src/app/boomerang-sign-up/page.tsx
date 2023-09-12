"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useState } from "react";

import Link from "next/link";
import Web3ContextProvider from "../web3-stuff/context/Web3Context";
import { Web3ContextProviderNsfw } from "../web3-stuff/libs/components/Web3ContextProviderNsfw";
import { SignUpWeb2Boomerang } from "@/components/SignUpWeb2Boomerang";
import { SignUpWeb3Boomerang } from "@/components/SignUpWeb3Boomerang";

export default function SignUpBoomerang(params: any) {
  const tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;
  const referralId =
    params && params.searchParams && params.searchParams.ref
      ? params.searchParams.ref
      : "";
  const referringTravelEmail =
    params && params.searchParams && params.searchParams.referringTravelEmail
      ? params.searchParams.referringTravelEmail
      : "";

  const obj1 = {
    tier: tier,
    referralId: referralId,
    referringTravelEmail: referringTravelEmail,
  };

  const [activeTab, setActiveTab] = useState("web2");
  const handleWeb2 = () => {
    setActiveTab("web2");
  };
  const handleWeb3 = () => {
    setActiveTab("web3");
  };

  return (
    <div
      className={
        activeTab === "web2"
          ? "container web2bckg h-full  mx-auto flex bg-cover bg-center bg-fixed"
          : "container web3bckg w-full  mx-auto flex bg-cover bg-center bg-fixed"
      }
    >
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
          <h1 className="text-white font-bold text-5xl p-6">Get Started</h1>
        </div>
        {/* <div>
					{referringTravelEmail}
				</div> */}
        <div className="signup--content w-1/2  mx-auto content-center  justify-center pt-5 items-center rounded-3xl ">
          <h2 className="font-bold m-3">Create your account now</h2>

          <div className="signup--tabs mx-auto flex flex-row bg-white w-1/2 rounded-full mb-5">
            <button
              onClick={handleWeb2}
              className={
                activeTab == "web2"
                  ? "bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"
                  : " p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"
              }
            >
              Web2
            </button>
            <button
              onClick={handleWeb3}
              className={
                activeTab == "web3"
                  ? "bg-white p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"
                  : " p-2 basis-1/2 hover:bg-white  m-1 rounded-full font-bold"
              }
            >
              Web3
            </button>
          </div>

          {
            activeTab === "web2" ? (
              <SignUpWeb2Boomerang {...{ obj1 }} />
            ) : (
              // <Web3ContextProvider>
              // 	<SignUpWeb3 {...{obj1}}/>
              // </Web3ContextProvider>

              // <Web3ContextProviderNsfw>
              <SignUpWeb3Boomerang {...{ obj1 }} />
            )
            // </Web3ContextProviderNsfw>
          }

          <div className="text-center  text-gray-900 text-sm pt-5 pb-5">
            Have an account?
            <Link
              href="/sign-in"
              passHref={true}
              className="font-bold text-base "
              legacyBehavior
            >
              <a className="ml-1 font-bold text-base hover:underline"> Login</a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
