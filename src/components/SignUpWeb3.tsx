"use client";
import {
  getWalletConnectionType,
  saveToken,
  saveWalletConnectionType,
} from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import {
  IWeb3Context,
  useWeb3Context,
} from "@/app/web3-stuff/context/Web3Context";
import { getTokenEmailOnBackend } from "@/util/auth";

import digiWallet from "../public/icons/digital-wallet.svg";

import Turnstile, { useTurnstile } from "react-turnstile";

import "../styles/pages/_sign-up.scss";
import "../styles/_button.scss";
import Image from "next/image";
//import useSignMessage from '@/app/web3-stuff/hooks/signMessage';
import useSignMessage from "@/app/web3-stuff/hooks/web3react/signMessageWeb3React";
import Link from "next/link";

import { WalletChoice } from "@/app/web3-stuff/libs/components/WalletChoice";
import { ConnectionType } from "@/app/web3-stuff/libs/connections";
import { useWeb3React } from "@web3-react/core";

let isWalletDataLoaded = false;
export const SignUpWeb3 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralIdIn = objectIn.obj1.referralId; //TODO:

  const utm1 = objectIn.obj1.utm1; //TODO:
  const utm2 = objectIn.obj1.utm2; //TODO:
  const utm3 = objectIn.obj1.utm3; //TODO:
  const utm4 = objectIn.obj1.utm4; //TODO:
  const utm5 = objectIn.obj1.utm5; //TODO:

  const chainIdNetwork = process.env.NEXT_PUBLIC_CHAIN_ID;

  const turnstile = useTurnstile();

  // const {
  // 	connectWallet,
  // 	disconnect,
  // 	state: { isAuthenticated, address, currentChain, provider },
  // 	} = useWeb3Context() as IWeb3Context;

  const [error, setError] = useState("");
  const [errorWallet, setErrorWallet] = useState("");

  function isValidEmail(event: any) {
    let em =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return em.test(event);
  }

  const [email, setEmail] = useState("");
  const handleChange = (event: any) => {
    setEmail(event.target.value);
  };

  const [fullname, setFullname] = useState("");
  const handleChangeFullname = (event: any) => {
    setFullname(event.target.value);
  };

  const { getSignature, loading } = useSignMessage();

  const router = useRouter();

  const [verificationcode, setVerificationCode] = useState("");
  const handleChangeVerification = (event: any) => {
    setVerificationCode(event.target.value);
  };

  const [verificationVisible, setVerificationVisible] = useState(false);
  const [verificationResendVisible, setVerificationResendVisible] =
    useState(true);

  const [signUpEnabled, setSignUpEnabled] = useState(true);

  const [isChecked, setCheckbox] = useState(false);

  const handleCheckboxChange = () => {
    setCheckbox(!isChecked);
  };

  let turnstileId = "";
  
  const signUpFunction = async (e: any) => {
    e.preventDefault();
    if (fullname === "") {
      setError("Full name is required");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Email is invalid");
      return;
    }

    setError("");
    try {
      if (!email || !fullname || !account) {
        return;
      }

      setSignUpEnabled(false);

      const signature = await getSignature(email);
      const requestBody = {
        email: email,
        address: account,
        signature: signature,
        fullname: fullname,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/signup-web3`,
        requestBody,
        {
          timeout: 5000,
        }
      );

      if(turnstileId){
        try{
          turnstile.remove(turnstileId);
        }catch{}
      }

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setSignUpEnabled(true);
    }
  };

  const resendVerificationFunction = async (e: any) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Email is invalid");
      return;
    }

    setError("");

    try {
      setSignUpEnabled(false);
      setVerificationVisible(false);
      setVerificationResendVisible(false);

      const requestBody = {
        email: email,
      };
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
        requestBody,
        {
          timeout: 5000,
        }
      );

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setSignUpEnabled(true);
    }
  };

  const verifyEmailFunction = async (e: any) => {
    e.preventDefault();

    try {
      setSignUpEnabled(false);

      const requestBody = {
        email: email,
        emailVerificationCode: verificationcode,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-email`,
        requestBody,
        {
          timeout: 5000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
        //saveWalletConnectionType(connectionType);
      }

      const referralId = referralIdIn ? `ref=${referralIdIn}` : "";

      let ghlOportunityId = "";

      try{
        const bodyGHL = {
          "email": email,
          "name": fullname,
          "customField":[
            {
              "id": "7wX3z6bw57YafycxC1qL",
              "value": utm1
            },
            {
              "id": "SbX4ToCP4cs8QINGMMpD",
              "value": utm2
            },
            {
              "id": "2HRcstTJAEsoqnzrEui8",
              "value": utm3
            },
            {
              "id": "aOVZbrg0wiBSEPbEvuNE",
              "value": utm4
            },
            {
              "id": "P7RR4ySB4Yf37D7zh9Kx",
              "value": utm5
            }
          ],
        };

        const responseGHL = await axios.post(
          `https://rest.gohighlevel.com/v1/contacts/`,
          bodyGHL,
          { 
            headers: {
              'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
              //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
            },
            timeout: 5000
          }
        );
        if(responseGHL.data.contact){
          const responseGHLoppor = await axios.post(
            `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/`,
            {
              title: 'Sign Up Web3',
              status: 'open',
              contactId: responseGHL.data.contact.id
            },
            { 
              headers: {
                'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
                //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
              },
              timeout: 5000
            }
          );
          if(responseGHL.data.id){
            ghlOportunityId = 'oppGhl=' + responseGHL.data.id;
          }
        }
      }catch{}

      if (tier) {
        router.push(`/checkout-crypto?tier=${tier}&${referralId}&${ghlOportunityId}`);
      } else {
        router.push(`/membership?${referralId}&${ghlOportunityId}`);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setSignUpEnabled(true);
    }
  };

  const connectWalletLocal = async (e: any) => {
    // e.preventDefault();
    // try{
    // 	setErrorWallet('');
    // 	if(!isAuthenticated)
    // 	{
    // 		const errorReturned = await connectWallet();
    // 		if(errorReturned){
    // 			setErrorWallet(errorReturned);
    // 		}
    // 	}
    // }
    // catch{
    // 	disconnect();
    // }
  };

  const disconnectWalletLocal = async (e: any) => {
    e.preventDefault();
    setErrorWallet("");
    await connector?.deactivate?.();
    await connector?.resetState();
    setConnectionType(null);
    saveWalletConnectionType(null);
    showShowModalWallets();
  };

  const [showModalWallets, setShowModalWallets] = useState(false);
  const hideModalWallets = () => {
    setShowModalWallets(false);
  };
  const showShowModalWallets = () => {
    setShowModalWallets(true);
  };
  const { chainId, account, isActive, provider, connector } = useWeb3React();

  const correctNetwork = useMemo(() => {
    return chainId == chainIdNetwork;
  }, [chainId, chainIdNetwork]);

  const [connectionType, setConnectionType] = useState<ConnectionType | null>(
    null
  );

  const closeModalOnActive = (e: any) => {
    //TODO:
    if (isActive) {
      hideModalWallets();
    }
    //console.log(account);
    //loginFunctionWeb3(e)
  };

  if (!isWalletDataLoaded) {
    const tmpWallet = getWalletConnectionType();
    if (tmpWallet) {
      setConnectionType(tmpWallet);
    }
    isWalletDataLoaded = true;
  }

  function verifyCaptchaToken(e: any) {
    e.preventDefault();

    try{
      setSignUpEnabled(false);
      turnstileId = turnstile.render('#captcha-container', {
        sitekey: `${process.env.NEXT_PUBLIC_CAPTCHA_SITEKEY}`,
        theme: 'light',
        callback: async function(token: string) {
            console.log(`Challenge Success ${token}`);

            const captchaStatusResponse = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-captcha`,
              {token: token},
              {
                timeout: 5000,
              }
            );

            const captchaStatus = await captchaStatusResponse.data;

            if (captchaStatus.success) {
              console.log("verification ok")
              signUpFunction(e);
            } else {
              setError("Invalid captcha.")
              setSignUpEnabled(true);
            }
        },
      });
    }catch{
      signUpFunction(e);
    }
  }

  if (isActive) {
    return (
      <div className="signup--web3 w-1/2 mx-auto">
        <form>
          <input
            type="text"
            id="network"
            disabled={verificationVisible}
            name="network"
            value={
              provider?._network?.name
                ? provider?._network?.name
                : "Loading wallet..."
            }
            autoComplete="text"
            required
            placeholder="Network"
            className="signin--inputNetwork p-2 text-center border bg-gray-300 rounded-full w-full placeholder-gray-700 mb-3"
          />
          <input
            type="text"
            id="address"
            disabled={verificationVisible}
            name="address"
            value={account ? account : ""}
            autoComplete="text"
            required
            placeholder="Address"
            className="signin--inputAddress p-2 text-center border bg-gray-300 rounded-full w-full placeholder-gray-700 mb-3"
          />
          <input
            type="text"
            id="full-name"
            disabled={verificationVisible}
            name="fullname"
            onChange={handleChangeFullname}
            autoComplete="text"
            required
            placeholder="Full Name"
            className="signin--inputFullname p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
          />
          <input
            type="email"
            id="email-address"
            disabled={verificationVisible}
            name="email"
            onChange={handleChange}
            autoComplete="email"
            required
            placeholder="Your email"
            className="signin--inputEmail p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
          />

          {verificationVisible ? (
            <input
              type="text"
              id="verification-code"
              name="verification"
              onChange={handleChangeVerification}
              required
              placeholder="Email Verification Code"
              className="signin--inputFullname p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3"
            />
          ) : (
            <>
              {isActive ? (
                <div className="text-center  text-gray-800 italic text-sm mt-1/2 mb-3">
                  <a
                    className="text-link"
                    onClick={disconnectWalletLocal}
                    style={{ cursor: "pointer" }}
                  >
                    Change wallet
                  </a>
                </div>
              ) : null}
              <div className="flex h-6 items-center justify-center gap-x-2 mt-2 mb-2">
                <input
                  type="checkbox"
                  defaultChecked={isChecked}
                  onClick={handleCheckboxChange}
                  id="privacy-check"
                  name="privacy-check"
                  className="h-4 w-4 rounded border-gray-300 text-amber-300 focus:ring-amber-400"
                />
                <label htmlFor="privacy-check" className="font-light text-xs  ">
                  I accept{" "}
                  <Link
                    href="/terms-and-conditions"
                    className="underline font-semibold hover:text-amber-400"
                    target="_blank"
                  >
                    Terms & Conditions
                  </Link>
                </label>
              </div>
            </>
          )}
          {verificationVisible && verificationResendVisible ? (
            <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
              <a
                className="text-link"
                onClick={resendVerificationFunction}
                style={{ cursor: "pointer" }}
              >
                Resend email
              </a>
            </div>
          ) : null}
          {error && (
            <p className="text-rose-600 pb-4 text-sm text-center">{error}</p>
          )}

          {correctNetwork ? (
            
            <div className="signup--cta">
              <div id="captcha-container" className="p-2" >
        
        </div>

              {(account?.length || 0) > 0 ? (
                <button
                  type="submit"
                  onClick={
                    verificationVisible ? verifyEmailFunction : verifyCaptchaToken
                    //verificationVisible ? verifyEmailFunction : signUpFunction
                  }
                  className="btn "
                  disabled={!(signUpEnabled && isChecked)}
                >
                  Create Account
                </button>
              ) : null}
            </div>
          ) : (
            <p className="text-black-600 pb-4 text-sm text-center">
              Please switch to correct network.
            </p>
          )}
        </form>
      </div>
    );
  }

  return (
    <>
      <div className="signup--web3  mx-auto">
        <button
          onClick={showShowModalWallets}
          className="btn2  border-2 mb-6 mt-2 border-amber-600 inline-flex text-center gap-2 justify-center"
        >
          Connect Wallet
          <Image src={digiWallet} width={25} height={25} alt="connect wallet" />
        </button>
        {errorWallet && (
          <p className="text-rose-600 pb-4 text-sm text-center">
            {errorWallet}
          </p>
        )}
        <div className="signup--cta mt-4">
          <button disabled className="btn ">
            {" "}
            Create Account
          </button>
        </div>
      </div>
      {showModalWallets ? (
        <>
          <div className="justify-center mx-5 items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative w-auto my-6 mx-auto max-w-3xl">
              {/*content*/}
              <div className="border-0 rounded-3xl items-center shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                {/*header*/}
                <div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                  <h3 className="text-xl text-center font-semibold">
                    Please choose desired Wallet
                  </h3>
                </div>
                {/*body*/}
                <div className="flex items-center mx-auto justify-end p-2 border-solid border-slate-200 rounded-b">
                  <WalletChoice
                    connectionType={connectionType}
                    setConnectionType={setConnectionType}
                    closeModal={hideModalWallets}
                  />
                </div>
                <div className="flex items-center w-2/3 mx-auto justify-center items-center p-6 border-t border-solid border-slate-200 rounded-b">
                  <button
                    className="btn2 background-transparent font-bold py-5 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    onClick={hideModalWallets}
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
