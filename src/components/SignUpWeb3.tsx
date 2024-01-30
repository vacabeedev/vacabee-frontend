"use client";
import {
  getTapfClickId,
  getWalletConnectionType,
  removeTapfClickId,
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
import { createGhlContact } from "@/util/ghl";
import { TurnstileIdWrapper, getVerifyCaptchaToken } from "@/captcha";

let isWalletDataLoaded = false;
export const SignUpWeb3 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralIdIn = objectIn.obj1.referralId; //TODO:

  const utm1 = objectIn.obj1.utm1; //TODO:
  const utm2 = objectIn.obj1.utm2; //TODO:
  const utm3 = objectIn.obj1.utm3; //TODO:
  const utm4 = objectIn.obj1.utm4; //TODO:
  const utm5 = objectIn.obj1.utm5; //TODO:
  const discountCode = objectIn.obj1.discountCode;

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
  const [lastname, setLastname] = useState("");
  const handleChangeLastname = (event: any) => {
    setLastname(event.target.value);
  };

  const { getSignatureTimeoutable, loading } = useSignMessage();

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

  const turnstileIdWrapper: TurnstileIdWrapper = {
    turnstileId: "",
  };
  
  const signUpFunction = async (e: any) => {
    e.preventDefault();
    if (fullname === "") {
      setError("First name is required");
      setSignUpEnabled(true);
      return;
    }
    if (lastname === "") {
      setError("Last name is required");
      setSignUpEnabled(true);
      return;
    }
    if (!isValidEmail(email)) {
      setError("Email is invalid");
      setSignUpEnabled(true);
      return;
    }

    setError("");

    if (!email || !fullname || !account || !lastname) {
      setSignUpEnabled(true);
      return;
    }

    let signature = null;
    setSignUpEnabled(false);
    try {
      signature = await getSignatureTimeoutable(email);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        if(err.message){
          setError(err.message);
        }else{
          setError("Unknown error occured. Please try again.");
        }
        //setError("Error getting signature. Please, open your wallet application and confirm. Click the button to try again.");
      }
      setSignUpEnabled(true);
      return;
    }
    try {
      const requestBody = {
        email: email,
        address: account,
        signature: signature,
        firstname: fullname,
        lastname: lastname,
        referral: referralIdIn,
        tapf_click_id: getTapfClickId(),
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/signup-web3`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      removeTapfClickId();

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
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
          timeout: 15000,
        }
      );

      setVerificationVisible(true);
      setSignUpEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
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
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
        //saveWalletConnectionType(connectionType);
      }

      const referralId = referralIdIn ? `ref=${referralIdIn}` : "";

      let ghlOportunityId = "";

      try {
        await createGhlContact(utm1, utm2, utm3, utm4, utm5);
      } catch {}

      if (tier >= 0) {
        router.push(
          `/checkout?isCrypto=true&tier=${tier}&discountCode=${discountCode}&isCrypto=true&type=MEMBERSHIP&${referralId}&${ghlOportunityId}`
        );
      } else {
        router.push(`/checkout?isCrypto=true&${referralId}&discountCode=${discountCode}&type=MEMBERSHIP&tier=0`);
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured. Please try again.");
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

  const implementationVerifyCaptchaToken = getVerifyCaptchaToken(
    setSignUpEnabled,
    setError,
    signUpFunction,
    turnstile,
    turnstileIdWrapper,
    process.env.NEXT_PUBLIC_ENABLE_CAPTCHA == "true"
  );

  function verifyCaptchaToken(e: any) {
    implementationVerifyCaptchaToken(e);
  }

  if (isActive) {
    return (
      <div className="signup--web3  mx-auto">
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
            className="signup--inputNetwork  p-2  w-full placeholder-gray-500"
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
            className="signup--inputAddress  p-2  w-full placeholder-gray-500"
          />
          <input
            type="text"
            id="full-name"
            disabled={verificationVisible}
            name="fullname"
            onChange={handleChangeFullname}
            autoComplete="text"
            required
            placeholder="First name"
            className="signup--inputName  p-2  w-full placeholder-gray-500"
          />
           <input
            type="text"
            id="last-name"
            disabled={verificationVisible}
            name="lastname"
            onChange={handleChangeLastname}
            autoComplete="text"
            required
            placeholder="Last name"
            className="signup--inputName  p-2  w-full placeholder-gray-500"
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
            className="signup--inputEmail  p-2  w-full placeholder-gray-500"
          />

          {verificationVisible ? (
            <input
              type="text"
              id="verification-code"
              name="verification"
              onChange={handleChangeVerification}
              required
              placeholder="Email Verification Code"
              className="signup--inputName  p-2  w-full placeholder-gray-500"
            />
          ) : (
            <>
              {isActive ? (
                <div className="text-center  text-white italic text-sm mt-1/2 mb-3">
                  <a
                    className="text-link"
                    onClick={disconnectWalletLocal}
                    style={{ cursor: "pointer" }}
                  >
                    Change wallet
                  </a>
                </div>
              ) : null}
           
              <div className="signup--checkBoxW3 flex">
                <input
                  type="checkbox"
                  defaultChecked={isChecked}
                  onClick={handleCheckboxChange}
                  id="privacy-check"
                  name="privacy-check"
                  className="h-4 w-4 rounded border-gray-300 text-amber-300 focus:ring-amber-400"
                />

                <label className="signup--checkLabel pl-2"> High-five for responsibility! <br />  By checking the &apos;I agree to Terms and Conditions&apos; box, you&apos;re not just hitting &apos;OK&apos;, you&apos;re embarking on a journey of trust and understanding. Here&apos;s to a harmonious agreement!</label>
                
                {/* <label htmlFor="privacy-check" className="font-light text-xs  ">
                  I accept{" "}
                  <Link
                    href="/terms-and-conditions"
                    className="underline font-semibold hover:text-amber-400"
                  >
                    Terms & Conditions
                  </Link>
                </label> */}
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
            <div className="signup--cta flex justify-center  mx-auto">
              <div id="captcha-container" className="px-2 pb-2"></div>

              {(account?.length || 0) > 0 ? (
                <button
                  type="submit"
                  onClick={
                    verificationVisible
                      ? verifyEmailFunction
                      : verifyCaptchaToken
                    //verificationVisible ? verifyEmailFunction : signUpFunction
                  }
                  className="signup--btn "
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
      <div className="signup--web3 flex flex-col justify-center mx-auto">
        <button
          onClick={showShowModalWallets}
          className="signup--connectBtn  inline-flex text-center mx-auto gap-2 justify-center"
        >
          <Image src={digiWallet} width={25} height={25} alt="connect wallet" />
          Connect Wallet 
        </button>
        {errorWallet && (
          <p className="text-rose-600 pb-4 text-sm text-center">
            {errorWallet}
          </p>
        )}
        <div className="signup--cta w-full flex justify-center  mx-auto">
          <button disabled className="signup--btn  ">
            {" "}
            Create Account
          </button>
        </div>
      </div>
      {showModalWallets ? (
        <>
          <div className="modalWeb3">
            <div className="modalWeb3--content">
              {/*content*/}
              <div className="modalWeb3--header border-0 rounded-3xl items-center relative flex flex-col w-full outline-none focus:outline-none">
                {/*header*/}
                <div className="flex w-auto">
                  <h3 className="modalWeb3--title  pb-2">
                    Please choose desired Wallet
                  </h3>
                </div>
                {/*body*/}
                <div className="flex items-center w-auto">
                  <WalletChoice
                    connectionType={connectionType}
                    setConnectionType={setConnectionType}
                    closeModal={hideModalWallets}
                  />
                </div>
                <div className="flex items-center  mx-auto justify-center">
                  <button
                    className="modalWeb3--closeBtn "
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
