"use client";
import "../../styles/pages/_settings-page.scss";
import "../../styles/pages/_sign-in.scss";
import "../../styles/_button.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

import Image from "next/image";
import eyeIcon from "../../public/icons/password_eye.svg";
import eyeCrossedIcon from "../../public/icons/password_eye_crossed.svg";
import { WalletChoice } from "../web3-stuff/libs/components/WalletChoice";
import digiWallet from "../../public/icons/digital-wallet.svg";
import { getWalletConnectionType, saveWalletConnectionType } from "@/util/auth";
import { useWeb3React } from "@web3-react/core";
import { ConnectionType } from "../web3-stuff/libs/connections";

let isWalletDataLoaded = false;

export default function WalletSet(params: any) {
  const passwordResetCode =
    params && params.searchParams && params.searchParams.passwordResetCode
      ? params.searchParams.passwordResetCode
      : "";

  const router = useRouter();
  const [error, setError] = useState("");
    
  const [resetEnabled, setResetEnabled] = useState(true);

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

  const resetPasswordFunction = async () => {
    if (!account) {
      setError(
        "Please use Connect Wallet feature above."
      );
      return;
    }
    setError("");

    try {
      setResetEnabled(false);

      const requestBody = {
        address: account,
        passwordResetCode: passwordResetCode,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/set-wallet-web3`,
        requestBody,
        {
          timeout: 15000,
        }
      );

      if (response.status == 200) {
        router.push("/sign-in");
      }
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setResetEnabled(true);
    }
  };

  return (
    <>
    <div className="container w-full   h-full  mx-auto flex bg-cover  ">
      <div className="settings   w-full">
        <div className="settings--header pt-5 mx-12 flex justify-center">
          <div className="settings--logo pt-5">
            <Link href={"/"}>
              <Image
                src={vacabeeLogo}
                width={180}
                height={90}
                alt="Logo Vacabee"
              />
            </Link>
          </div>
        </div>
        <div className="settings--content flex justify-center  items-center text-center">
          <div className="settings--form bg-white/20 p-20  mx-2 rounded-3xl ">
            <h2 className="text-white text-2xl pb-4">Set Wallet Login</h2>
            <button
              id="test"
              onClick={connectNewWalletLocal}
              disabled={isActive}
              className="signin--connectBtn inline-flex text-center gap-2 justify-center"
            >
              <Image src={digiWallet} width={25} height={25} alt="backtolanding" />
              {!isActive ? <>Connect wallet</> : <>Wallet connected.</>}            
            </button>            
            {isActive ? (
              <div className="text-center  text-white italic text-sm mt-3 mb-5  hover:underline">
                <a
                  onClick={connectNewWalletLocal}
                  style={{ cursor: "pointer" }}
                >
                  Change wallet
                </a>
              </div>
            ) : null}
            <div className="error-info pb-4 w-2/3 text-center justify-center mx-auto">
              {" "}
              {error && (
                <p className="text-rose-600 pt-2 text-sm text-center">
                  {error}
                </p>
              )}
            </div>

            <button
              className="signin--btn  mx-auto  "
              onClick={resetPasswordFunction}
              disabled={!resetEnabled}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
    {showModalWallets ? (
      <>
        <div className="modalWeb3 ">
          <div className="modalWeb3--content ">
            {/*content*/}
            <div className="modalWeb3--header border-0 rounded-3xl items-center  relative flex flex-col w-full outline-none focus:outline-none">
              {/*header*/}
              <div className="flex w-auto ">
                <h3 className="modalWeb3--title pb-2">
                  Choose Your Desired Wallet
                </h3>
              </div>
              {/*body*/}
              <div className="flex items-center w-auto ">
                <WalletChoice
                  connectionType={connectionType}
                  setConnectionType={setConnectionType}
                  closeModal={hideModalWallets}
                />
              </div>
              <div className="flex items-center  mx-auto justify-center ">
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
        <div className="modalWeb3--opacity "></div>
      </>
    ) : null}
    </>
  );
}
