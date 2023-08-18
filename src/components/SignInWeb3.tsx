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

let isWalletDataLoaded = false;

export const SignInWeb3 = () => {
  const { getSignature, loading } = useSignMessage();

  const [loginEnabled, setLoginEnabled] = useState(true);

  const router = useRouter();

  const [error, setError] = useState("");

  const closeModalAndLogin = (e: any) => {
    hideModalWallets();
    //console.log(account);
    //loginFunctionWeb3(e)
  };

  const loginFunctionWeb3 = async (e: any) => {
    console.log("loginFunctionWeb3");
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

      const signature = await getSignature(
        `Nonce: ${responseNonce.data.nonce}`
      );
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
        saveWalletConnectionType(connectionType);
        if (response.data.hasNft) {
          router.push("/home");
        } else {
          router.push("/membership");
        }
      }
      setLoginEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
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
    setConnectionType(getWalletConnectionType());
    isWalletDataLoaded = true;
  }

  const connectNewWalletLocal = async (e: any) => {
    e.preventDefault();
    try{
      await connector?.deactivate?.();
      await connector?.resetState();
      setConnectionType(null);
      saveWalletConnectionType(null);
      showShowModalWallets();
    }catch{}
  };

  return (
    <>
      <button
        id="test"
        onClick={!isActive ? connectNewWalletLocal : loginFunctionWeb3}
        disabled={!loginEnabled}
        className="btn2 inline-flex text-center gap-2 justify-center"
      >
        {!isActive ? <>Connect wallet</> : <>Login using wallet</>}
        <Image src={digiWallet} width={25} height={25} alt="backtolanding" />
      </button>
      {error && (
        <p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
      )}
      {isActive ? (
        <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
          <a onClick={connectNewWalletLocal} style={{ cursor: "pointer" }}>
            Change wallet
          </a>
        </div>
      ) : null}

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
                    closeModal={closeModalAndLogin}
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
