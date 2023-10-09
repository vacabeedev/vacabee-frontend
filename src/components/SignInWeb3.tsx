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

import "../styles/pages/_sign-up.scss";
import "../styles/_button.scss";
import Image from "next/image";
//import useSignMessage from '@/app/web3-stuff/hooks/signMessage';
import useSignMessage from "@/app/web3-stuff/hooks/web3react/signMessageWeb3React";

import { WalletChoice } from "@/app/web3-stuff/libs/components/WalletChoice";
import { useWeb3React } from "@web3-react/core";
import { ConnectionType } from "@/app/web3-stuff/libs/connections";
import { useTurnstile } from "react-turnstile";

let isWalletDataLoaded = false;

export const SignInWeb3 = () => {
  const { getSignature, loading } = useSignMessage();

  const [loginEnabled, setLoginEnabled] = useState(true);

  const router = useRouter();

  const [error, setError] = useState("");

  const [emailResend, setEmailResend] = useState("");

  const turnstile = useTurnstile();
  let turnstileId = "";

  const closeModalAndLogin = (e: any) => {
    //console.log("CLOSE MODAL");
    //TODO:
    if (isActive) {
      hideModalWallets();
    }
    //console.log(account);
    //loginFunctionWeb3(e)
  };

  const loginFunctionWeb3 = async (e: any) => {
    //console.log("loginFunctionWeb3");
    e.preventDefault();
    try {
      setError("");
      if (!isActive) {
        setError("No wallet connected.");
      }

      setLoginEnabled(false);

      const responseNonce = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/nonce/${account}`
      );

      let signature;

      const sendSignatureRequestAgain = async () => {
        signature = await getSignature(`Nonce: ${responseNonce.data.nonce}`);
      };

      //let signatureTimeout = setTimeout(sendSignatureRequestAgain, 10000);

      signature = await getSignature(`Nonce: ${responseNonce.data.nonce}`);

      //clearTimeout(signatureTimeout);

      const requestBody1 = {
        signature: signature,
        nonce: responseNonce.data.nonce,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/login-web3`,
        requestBody1,
        {
          timeout: 5000,
        }
      );

      if (response.status == 200) {
        saveToken(JSON.stringify(response.data));
        if (response.data.hasNft) {
          router.push("/home");
        } else {
          router.push("/membership");
        }
      }
      //   setLoginEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
        if(err.response?.data?.email){
          setEmailResend(err.response?.data?.email);
        }
      } else {
        setError("Unknown error occured.");
      }
      //disconnect();
      setLoginEnabled(true);
    }
  };

  const [showModalWallets, setShowModalWallets] = useState(false);
  const hideModalWallets = () => {
    setShowModalWallets(false);
  };
  const showShowModalWallets = () => {
    setError("");
    setShowModalWallets(true);
  };

  const { chainId, account, isActive, connector } = useWeb3React();
  const [connectionType, setConnectionType] = useState<ConnectionType | null>(
    null
  );

  if (!isWalletDataLoaded) {
    const tmpWallet = getWalletConnectionType();
    if (tmpWallet) {
      setConnectionType(tmpWallet);
    }
    isWalletDataLoaded = true;
  }

  const connectNewWalletLocal = async (e: any) => {
    e.preventDefault();
    try {
      await connector?.deactivate?.();
      await connector?.resetState();
      setConnectionType(null);
      saveWalletConnectionType(null);
      showShowModalWallets();
    } catch {}
  };

  
  function captchaResendEmail(e: any) {
    e.preventDefault();

    try{
      setError("");
      turnstileId = turnstile.render('#captcha-container-1', {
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
              await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/resend-verification-email`,
                {email: emailResend},
                {
                  timeout: 5000,
                }
              );
              
              if(turnstileId){
                try{
                  turnstile.remove(turnstileId);
                }catch{}
              }
              setEmailResend("");
            } else {
              setError("Invalid captcha.");
            }
        },
      });
    }catch{
    }
  }

  return (
    <>
      <button
        id="test"
        onClick={!isActive ? connectNewWalletLocal : loginFunctionWeb3}
        disabled={!loginEnabled}
        className="btn2 inline-flex text-center gap-2 justify-center"
      >
        {!isActive ? <>Connect wallet</> : <>Login using wallet</>}

        {!loginEnabled ? (
          <>
            <svg
              aria-hidden="true"
              className="w-5 h-5  text-gray-200 animate-spin fill-gray-900"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
          </>
        ) : (
          <Image src={digiWallet} width={25} height={25} alt="backtolanding" />
        )}
      </button>
      
      {error && (<>
          <p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
          {emailResend && (
            <p className="pt-1 text-sm text-center hover:cursor-pointer hover:underline" 
            onClick={captchaResendEmail}>Resend email?</p>
          )}
          </>
        )}
      
      {isActive ? (
        <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
          <a
            onClick={loginEnabled ? connectNewWalletLocal : undefined}
            style={{ cursor: "pointer" }}
          >
            Change wallet
          </a>
        </div>
      ) : null}
      
      <div id="captcha-container-1" className="px-2" >
        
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
