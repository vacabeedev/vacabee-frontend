"use client";
import "../../styles/pages/_home.scss";
import "../../styles/_button.scss";
import Image from "next/image";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import travelImg from "../../public/images/travel.png";
import educationImg from "../../public/images/education.png";
import experienceImg from "../../public/images/experience-coach.png";
import hamburgerMenu from "../../public/images/hamburger-menu.png";
import closeIcon from "../../public/images/close-icon.png";
import waLogo from "../../public/images/wa-logo.png";

import Link from "next/link";

import {
  getAxiosConfig,
  removeToken,
  shouldUserPay,
  shouldUserPayUpgrade,
  validateToken,
} from "@/util/auth";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";
import axios from "axios";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { WalletChoice } from "../web3-stuff/libs/components/WalletChoice";
import { ConnectionType } from "../web3-stuff/libs/connections";
import { useWeb3React } from "@web3-react/core";
// TODO: Add typechain for generating the contracts from the ABI
// TOOD: Make the ABIs lean - remove what we don't use
import useNftCustodyContract from "../web3-stuff/hooks/web3react/useCustodyContractWeb3React";

import { CoinbaseCommerceButton } from "@iofate/react-coinbase-commerce";
import { getCoinbaseChargeCode } from "../web3-stuff/hooks/getCoinbaseCharge";
import { InfoModal } from "@/components/InfoModal";

import { isMobile } from "react-device-detect";

export default function Home() {
  const router = useRouter();

  const [validated, setValidated] = useState(false);
  const [showModalPhone, setShowModalPhone] = useState(false);
  const [showModalRewardPoints, setShowModalRewardPoints] = useState(false);
  const hideModalRewardPoints = () => {
    setCoinbaseStatus("");
    setShowModalRewardPoints(false);
    setShowCoinbaseButton(false);
  };
  const showShowModalRewardPoints = () => {
    setCoinbaseStatus("");
    setShowModalRewardPoints(true);
    setIsOpen(false);
  };

  const [showModalExtractNft, setShowModalExtractNft] = useState(false);
  const hideModalExtractNft = () => {
    setShowModalExtractNft(false);
  };
  const showShowModalExtractNft = () => {
    setShowModalExtractNft(true);
    setIsOpen(false);
  };
  const walletChosenExtractNft = () => {};

  const [isChecked, setCheckbox] = useState(false);

  const handleCheckboxChange = () => {
    setCheckbox(!isChecked);
  };

  const [isWeb3, setIsWeb3] = useState(false);
  const [walletAttached, setWalletAttached] = useState(false);

  const nftCustodyContract = useNftCustodyContract();

  const [isUserWhitelisted, setIsUserWhitelisted] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
    setShowModalRewardPoints(false);
    setShowModalExtractNft(false);
  };

  const [referralId, setReferralId] = useState(-1);
  const [currentTier, setCurrentTier] = useState(-1);

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (validateTokenData && shouldUserPay(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=MEMBERSHIP&tier=0`
        );
      } else if (validateTokenData && shouldUserPayUpgrade(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=UPGRADE_TIER`
        );
      } else {
        setIsWeb3(validateTokenData.isWeb3);
        setWalletAttached(validateTokenData.walletAttached);
        setValidated(true);
        setAriviaLoading(false);
        setShowModalPhone(!validateTokenData.phoneNumberVerified);
        setIsUserWhitelisted(validateTokenData.isWhitelisted);

        if (!validateTokenData.isWhitelisted) {
          setShowModalPlatformAccess(true);
        }

        if (
          !validateTokenData.phoneNumberVerified &&
          validateTokenData.phoneNumber
        ) {
          setPhoneNumber(validateTokenData.phoneNumber);
          setVerificationVisible(true);
          setVerificationResendVisible(true);
        }

        setReferralId(validateTokenData.referralId);
        setCurrentTier(validateTokenData.tier);
      }
    };
    validateTokenTemp();
  }, [router]);

  const logoutFunction = async () => {
    try {
      removeToken();
      router.push("/sign-in");
    } catch {}
  };

  const [phoneNumber, setPhoneNumber] = useState("");
  const handleChangePhoneNumber = (event: any) => {
    setPhoneNumber(event.target.value);
  };

  const [verificationCode, setVerificationCode] = useState("");
  const handleChangeVerification = (event: any) => {
    setVerificationCode(event.target.value);
  };

  const [verificationVisible, setVerificationVisible] = useState(false);
  const [verificationResendVisible, setVerificationResendVisible] =
    useState(true);

  const [verificationEnabled, setVerificationEnabled] = useState(true);
  const [ariviaEnabled, setAriviaEnabled] = useState(true);
  const [ariviaLoading, setAriviaLoading] = useState(false);
  const [ariviaToken, setAriviaToken] = useState("");
  // const [eduhiveEnabled, setEduhiveEnabled] = useState(true);
  const [eduhiveEnabled, setEduhiveEnabled] = useState(false);
  const [eduhiveLoading, setEduhiveLoading] = useState(false);

  // const [extractEnabled, setExtractEnabled] = useState(true);
  const [extractEnabled, setExtractEnabled] = useState(false);

  const [error, setError] = useState("");
  const [errorWallet, setErrorWallet] = useState("");

  function isValidPhoneNumber(event: any) {
    let em = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return em.test(event);
  }

  const sendSmsFunction = async (e: any) => {
    e.preventDefault();
    // if (!isValidPhoneNumber(phoneNumber)) {
    //   setError("Phone number is invalid");
    //   return;
    // }
    setError("");

    try {
      setVerificationEnabled(false);
      const requestBody = {
        phoneNumber: phoneNumber,
      };
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/update-phone-number`,
        requestBody,
        getAxiosConfig(15000)
      );

      setVerificationVisible(true);
      setVerificationEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setVerificationEnabled(true);
    }
  };

  const extractNftFunction = async (event: any) => {
    event.preventDefault();
    //return;

    if (!account) {
      setErrorWallet("Wallet not connected.");
      return;
    }
    setErrorWallet(""); // TOOD: Should this be here?

    try {
      setExtractEnabled(false);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/nft-extraction-signature`,
        { userAddress: account },
        getAxiosConfig(15000)
      );
      //console.log(response);

      const { withdrawalSignature, nftId, address } = response.data;

      if (!withdrawalSignature) {
        throw new Error("Erorčina, fali ti withdrawal signature. Mamlaze.");
      }

      if (!nftCustodyContract) {
        throw new Error("Erorčina, fali ti kontrakt. Mamlaze.");
      }

      await nftCustodyContract?.withdraw(nftId, address, withdrawalSignature);

      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (shouldUserPay(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=MEMBERSHIP&tier=0`
        );
      } else if (validateTokenData && shouldUserPayUpgrade(validateTokenData)) {
        router.push(
          `/checkout?${
            validateTokenData?.isWeb3 ? "isCrypto=true&" : ""
          }type=UPGRADE_TIER`
        );
      } else {
        setIsWeb3(validateTokenData.isWeb3);
        setWalletAttached(validateTokenData.walletAttached);
        setValidated(true);
        setShowModalPhone(!validateTokenData.phoneNumberVerified);
      }

      hideModalExtractNft();

      //setExtractEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setErrorWallet(err.response?.data?.errors[0]);
      } else {
        // setErrorWallet("Unknown error occured.");
        setErrorWallet(err);
      }

      //setExtractEnabled(true);
    }
  };

  const verifyCodeFunction = async (e: any) => {
    e.preventDefault();
    try {
      if (!verificationCode) {
        return;
      }

      setVerificationEnabled(false);

      const requestBody = {
        phoneNumberVerificationCode: verificationCode,
      };

      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/verify-phone-number`,
        requestBody,
        getAxiosConfig(15000)
      );

      if (response.status == 200) {
        setShowModalPhone(false);
      }

      setVerificationEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setVerificationEnabled(true);
    }
  };

  const loginToAriviaFunction = async (e?: any) => {
    e?.preventDefault();
    //return;

    try {
      setAriviaEnabled(false);
      setAriviaLoading(true);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/single-sign-on-token`,
        getAxiosConfig(15000)
      );

      if (response.status == 200) {
        //setAriviaToken(response.data.singleSignOnToken);
        window.location.href = `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/redirect-to-arivia/${response.data.singleSignOnToken}`;
        //window.location.href = `https://members.vacabee.com/vacationclub/logincheck.aspx?Token=${response.data.singleSignOnToken}`;
      }

      setAriviaEnabled(true);
    } catch {
      setAriviaEnabled(true);
      setAriviaLoading(false);
    }
  };

  const resendVerificationFunction = async (e: any) => {
    e.preventDefault();
    // if (!isValidPhoneNumber(phoneNumber)) {
    //   setError("Phone number is invalid");
    //   return;
    // }
    setError("");

    try {
      setVerificationEnabled(false);
      setVerificationVisible(false);
      setVerificationResendVisible(false);
      const requestBody = {
        phoneNumber: phoneNumber,
      };
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/update-phone-number`,
        requestBody,
        getAxiosConfig(15000)
      );

      setVerificationVisible(true);
      setVerificationEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
      setVerificationEnabled(true);
    }
  };

  const changePhoneNumberFunction = async (e: any) => {
    e.preventDefault();
    setError("");

    setVerificationEnabled(true);
    setVerificationVisible(false);
  };

  const { chainId, account, isActive } = useWeb3React();
  const [connectionType, setConnectionType] = useState<ConnectionType | null>(
    null
  );

  const pointsToUsdFactor = 0.01125;

  const [points, setPoints] = useState(0);
  const [dollars, setDollars] = useState(0);

  const [showCoinbaseButton, setShowCoinbaseButton] = useState(false);
  const [coinbaseChargeId, setCoinbaseChargeId] = useState("");

  const handlePointsChange = (event: any) => {
    setPoints(event.target.value);
    setDollars(event.target.value * pointsToUsdFactor);
  };

  const handleDollarsChange = (event: any) => {
    setDollars(event.target.value);
    const pointsValue = Math.ceil(event.target.value / pointsToUsdFactor);
    setPoints(pointsValue);
  };

  const handleCheckout = async (event: any) => {
    const chargeCode = await getCoinbaseChargeCode(dollars, "USD");
    setCoinbaseChargeId(chargeCode);
    setShowCoinbaseButton(true);
  };

  async function eduhiveSignOn() {
    try {
      setEduhiveEnabled(false);
      setEduhiveLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/eduhive-sso`,
        getAxiosConfig(15000)
      );
      window.location.href = response.data.url;
      setEduhiveEnabled(true);
    } catch (e) {
      console.log(
        "Eduhive loading failed. Handle this, some error message, something."
      );
      setEduhiveEnabled(true);
      setEduhiveLoading(false);
    }
  }

  const [coinbaseStatus, setCoinbaseStatus] = useState("");

  let coinbasePolling = 30;

  const coinbaseChargePayment = (messageData: any) => {
    coinbasePolling = 200;
    console.log("Coinbase payment " + messageData);

    const makeCoinbasePaymentStatusFetch = async () => {
      let allok = false;
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/coinbase-charge/status/${coinbaseChargeId}`,
          getAxiosConfig(15000)
        );

        switch (response.data.status) {
          case "completed":
            allok = true;
            setCoinbaseStatus("Congrats! Let's find a trip now!");
            break;
          default:
            coinbasePolling = coinbasePolling - 1;
            if (coinbasePolling === 0) {
              allok = true;
              setCoinbaseStatus("An error occured. Please try again!");
            }
            break;
        }
      } catch {}

      if (!allok) {
        setTimeout(makeCoinbasePaymentStatusFetch, 3000);
      }
    };

    setTimeout(makeCoinbasePaymentStatusFetch, 100);
  };

  const coinbaseChargePaymentMobile = () => {
    coinbasePolling = 60;

    setCoinbaseStatus("");
    setShowModalRewardPoints(false);
    setShowCoinbaseButton(false);

    const makeCoinbasePaymentStatusFetch = async () => {
      let allok = false;
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/coinbase-charge/status/${coinbaseChargeId}`,
          getAxiosConfig(15000)
        );

        switch (response.data.status) {
          case "completed":
            allok = true;
            setCoinbaseStatus("Congrats! Let's find a trip now!");
            break;
          default:
            coinbasePolling = coinbasePolling - 1;
            if (coinbasePolling === 0) {
              allok = true;
              setCoinbaseStatus("An error occured. Please try again!");
            }
            break;
        }
      } catch {}

      if (!allok) {
        setTimeout(makeCoinbasePaymentStatusFetch, 3000);
      }
    };

    setTimeout(makeCoinbasePaymentStatusFetch, 100);
  };

  const [showModalPlatformAccess, setShowModalPlatformAccess] = useState(false);
  const hideModalPlatformAccess = () => {
    setShowModalPlatformAccess(false);
  };

  if (!validated || ariviaLoading || eduhiveLoading) {
    return <Loading />;
  }

  return (
    <>
      <div className="container w-full   h-full  mx-auto flex bg-cover bg-center ">
        <div className="home w-full">
          <div className="home--header item-center content-center  flex justify-between">
            <div className="home--logo flex justify-center items-center content-center ">
              <Link href={"/"}>
                <Image
                  src={vacabeeLogo}
                  width={180}
                  height={90}
                  alt="Logo Vacabee"
                />
              </Link>
            </div>
            <div className="home--hamburger">
              <ul className={`home--menu ${isOpen ? "home--showMenu" : ""} `}>
                <li className="mx-auto py-6">
                  <Image
                    className="mx-auto"
                    src={vacabeeLogo}
                    width={130}
                    height={90}
                    alt="Logo Vacabee"
                  />
                </li>
                <hr className="h-px w-48 mx-auto my-4 bg-gray-200 border-0 dark:bg-gray-700" />
                <li className="py-2 font-bold ">
                  {/* <a>
                    <Link href={
                      `/upgrade-tier?type=UPGRADE_TIER` +
                      (!referralId ? "" : `&ref=${referralId}`) +
                      `&isCrypto=` + isWeb3
                    }>
                      <p className="home--upBtn text-white   hover:text-amber-300">
                        Upgrade Membership
                      </p>
                    </Link>
                  </a> */}
                </li>
                <li className="py-2 font-bold">
                  <a
                    onClick={showShowModalRewardPoints}
                    style={{ cursor: "pointer" }}
                    className="hover:text-amber-300   text-white"
                  >
                    Buy reward points
                  </a>
                </li>
                <li className="py-2 font-bold">
                  {!walletAttached && isUserWhitelisted ? (
                    <a
                      onClick={showShowModalExtractNft}
                      style={{ cursor: "pointer" }}
                      className="hover:text-amber-300   text-white"
                    >
                      Get Digital Membership
                    </a>
                  ) : null}
                </li>
                <li className="py-2 font-bold">
                  {!isWeb3 ? (
                    <Link href="/settings-page">
                      <p className="text-white  hover:text-amber-300">
                        Settings
                      </p>
                    </Link>
                  ) : null}
                </li>
                <li className="py-2 font-bold">
                  <a onClick={logoutFunction} style={{ cursor: "pointer" }}>
                    <p className="text-white   hover:text-amber-300">Logout</p>
                  </a>
                </li>
              </ul>
              <a onClick={handleClick} className="home--btnHamburger">
                {!isOpen ? (
                  <Image
                    className="home--menuIcon"
                    src={hamburgerMenu}
                    width={30}
                    height={30}
                    alt="Logo Vacabee"
                  />
                ) : (
                  <Image
                    className="home--closeIcon"
                    src={closeIcon}
                    width={30}
                    height={30}
                    alt="Logo Vacabee"
                  />
                )}
              </a>
            </div>
            <div className="home--actions mt-2 flex gap-x-6  justify-center items-center content-center">
              {/* <Link href={
                `/upgrade-tier?type=UPGRADE_TIER`+
                (!referralId ? "" : `&ref=${referralId}`) +
                `&isCrypto=` + isWeb3
              }>
                <p className="home--upgradeBtn text-white   hover:text-amber-300">
                  Upgrade Membership
                </p>
              </Link> */}
              <a
                onClick={showShowModalRewardPoints}
                style={{ cursor: "pointer" }}
                className="hover:text-amber-300   text-white"
              >
                Buy reward points
              </a>

              {!walletAttached && isUserWhitelisted ? (
                <a
                  onClick={showShowModalExtractNft}
                  style={{ cursor: "pointer" }}
                  className="hover:text-amber-300   text-white"
                >
                  Get Digital Membership
                </a>
              ) : null}

              {!isWeb3 ? (
                <Link href="/settings-page">
                  <p className="text-white  hover:text-amber-300">Settings</p>
                </Link>
              ) : null}
              <a onClick={logoutFunction} style={{ cursor: "pointer" }}>
                <p className="text-white   hover:text-amber-300">Logout</p>
              </a>
            </div>
          </div>
          <div className="home--cardBox gap-x-6 w-full flex justify-stretch ">
            <div className=" home--card  ">
              <div className="home--cartItem   shadow">
                <div className="home--cartImg">
                  <Image
                    className=" mx-auto"
                    src={travelImg}
                    width={250}
                    height={263}
                    alt="Travel Vacabee"
                  />
                </div>
                <div className="px-5 description pb-5 mb-2 text-center">
                  <div>
                    <h5 className="home--cartTitle">Travel</h5>
                    <p className="home--cardDesc mb-4  text-gray-300">
                      Step to a world filled with awe-inspiring and utterly
                      breathtaking destinations.
                    </p>
                  </div>

                  {/* <a href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/user/redirect-to-arivia/${ariviaToken}`}>
                    <button className="btn mt-5 w-full mb-10 ">Open</button>
                  </a> */}

                  <button
                    disabled={!ariviaEnabled || !isUserWhitelisted}
                    onClick={loginToAriviaFunction}
                    className="btnHome mt-5 w-full mb-10"
                  >
                    Open
                  </button>
                </div>
              </div>
            </div>

            <div className="home--card  ">
              <div className="home--cartItem   shadow">
                <div className="home--cartImg">
                  <Image
                    className=" mx-auto"
                    src={experienceImg}
                    width={250}
                    height={263}
                    alt="Travel Vacabee"
                  />
                </div>
                <div className="px-5 description pb-5 mb-2 text-center">
                  <div>
                    <h5 className="home--cartTitle">AI Experience coach</h5>
                    <p className="home--cardDesc mb-4   text-gray-300">
                      Experience hassle-free travel planning with Mr. Bee, your
                      trusted AI Travel companion.
                    </p>
                  </div>
                  <Link
                    href={isUserWhitelisted ? "/mrbee-home" : {}}
                    passHref={true}
                    legacyBehavior
                  >
                    <a
                      onClick={(event) =>
                        !isUserWhitelisted ? event.preventDefault() : null
                      }
                    >
                      <button
                        className={
                          isUserWhitelisted
                            ? "btnHome mt-5 w-full mb-10 "
                            : "btnHomeDisabled mt-5 w-full mb-10 "
                        }
                      >
                        Open
                      </button>
                    </a>
                  </Link>
                </div>
              </div>
            </div>
            <div className="home--card ">
              <div className="home--cartItem   ">
                <div className="home--cartImg">
                  <Image
                    className=" mx-auto"
                    src={educationImg}
                    width={250}
                    height={263}
                    alt="Travel Vacabee"
                  />
                </div>
                <div className="px-5 description pb-5 mb-2 text-center">
                  <div>
                    <h5 className="home--cartTitle ">Education</h5>
                    <p className="home--cardDesc mb-4   text-gray-300">
                      Join our learning journey to unlock a lifestyle where
                      travel and earning blend together.
                    </p>
                  </div>
                  <button
                    className="btnHome mt-5 mb-10 w-full "
                    disabled={!eduhiveEnabled || !isUserWhitelisted}
                    onClick={eduhiveSignOn}
                  >
                    {/* Open */}
                    Coming soon...
                  </button>
                </div>
              </div>
            </div>
          </div>
          {!isUserWhitelisted && (
            <div className="flex justify-center items-center content-center">
              <p className="text-gray-300 text-sm">
                Your membership and contracted benefits will be available before
                October, 31st.
              </p>
            </div>
          )}
        </div>
      </div>

      {showModalPhone ? (
        <>
          <div className="justify-center mx-5 items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative w-auto my-6 mx-auto max-w-3xl">
              {/*content*/}
              <div className="border-0 rounded-3xl items-center shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                {/*header*/}
                <div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                  <h3 className="home--verifyHeading text-xl text-center font-semibold">
                    Please verify your phone number
                  </h3>
                </div>
                {/*body*/}
                <form>
                  <div className="relative pt-8 px-8 pb-1 flex-auto">
                    <p className="my-4 text-slate-500 text-lg text-center leading-relaxed">
                      In order to proceed, you have to verify phone number.
                    </p>
                    <div className="home--web2 w-2/3 mx-auto pt-4">
                      {/* <input  type="text" id='phone-number' name='phonenumber'  disabled={verificationVisible} required placeholder='Phone Number' className='p-2 text-center border  rounded-full w-full placeholder-gray-500 mb-3' /> */}

                      <PhoneInput
                        className="sign-up--phone"
                        international
                        defaultCountry="US"
                        placeholder="Phone Number"
                        disabled={verificationVisible}
                        value={phoneNumber}
                        onChange={(ev) => {
                          setPhoneNumber(ev?.toString() ? ev?.toString() : "");
                        }}
                      />

                      {verificationVisible ? (
                        <input
                          type="text"
                          id="verification-code"
                          name="verification"
                          onChange={handleChangeVerification}
                          required
                          placeholder="SMS Verification Code"
                          className="p-2 text-center border  rounded-full w-full placeholder-gray-500"
                        />
                      ) : null}

                      {verificationVisible && verificationResendVisible ? (
                        <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
                          <a
                            className="text-link hover:underline hover:cursor-pointer"
                            onClick={changePhoneNumberFunction}
                          >
                            Change phone number
                          </a>
                        </div>
                      ) : null}

                      {verificationVisible && verificationResendVisible ? (
                        <div className="text-center  text-gray-800 italic text-sm mt-3 mb-5">
                          <a
                            className="text-link hover:underline hover:cursor-pointer"
                            onClick={resendVerificationFunction}
                          >
                            Resend SMS
                          </a>
                        </div>
                      ) : null}

                      {error && (
                        <p className="text-rose-600  text-sm text-center">
                          {error}
                        </p>
                      )}
                    </div>
                  </div>
                  {/*footer*/}
                  <div className="home--verifyBtn flex  mx-auto justify-center items-center p-6 border-t border-solid border-slate-200 rounded-b">
                    <button
                      className="btnHome background-transparent font-bold  px-6 py-5 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="submit"
                      onClick={
                        verificationVisible
                          ? verifyCodeFunction
                          : sendSmsFunction
                      }
                      disabled={!verificationEnabled}
                    >
                      Verify phone number
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}

      {showModalRewardPoints ? (
        <>
          <div className="justify-center mx-5 items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="home--rewardsModal    mx-auto">
              {/*content*/}
              <div className="home--modalContent border-0 rounded-xl items-center shadow-lg relative flex flex-col w-full  outline-none focus:outline-none mx-auto">
                {/*header*/}
                {!showCoinbaseButton ? (
                  <div className="w-full h-full bg-cover bg-center">
                    <div>
                      <div className="home--rewardsPrice text-center m-6 p-2 font-bold ">
                        1 Reward Point = $ {pointsToUsdFactor}
                      </div>
                      <div className="home--rewardsText text-center m-2">
                        Reward Points
                      </div>
                      <div className="flex  mx-auto justify-center items-center px-6 py-1">
                        <input
                          type="number"
                          placeholder="100"
                          className="p-1.5 text-center border  rounded-xl w-full placeholder-gray-500"
                          name="points"
                          value={points}
                          onChange={handlePointsChange}
                        />
                      </div>
                      <div className="home--rewardsText text-center m-2">
                        or Dollars
                      </div>
                      <div className="flex  mx-auto justify-center items-center px-6 py-1">
                        <input
                          type="number"
                          placeholder="0.125"
                          className="p-1.5 text-center border  rounded-xl w-full placeholder-gray-500"
                          name="dollars"
                          value={dollars}
                          onChange={handleDollarsChange}
                        />
                      </div>
                      <div className="flex   mx-auto justify-center items-center pb-6 pt-3 px-6 border-solid border-slate-200 rounded-b">
                        <button
                          className="home--btnProceed font-bold  px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                          onClick={handleCheckout}
                        >
                          Proceed to Checkout
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-full">
                      <div className="home--rewardsCoin">
                        {points}{" "}
                        {points == 1 ? "Reward Point" : "Reward Points"} (${" "}
                        {Number(dollars).toFixed(2)}
                      </div>

                      <div className="coinbaseWrapper flex  mx-auto justify-center items-center w-full px-1 pb-2">
                        {coinbaseStatus ? (
                          <div className="home--rewardsText text-center m-2">
                            {coinbaseStatus}
                          </div>
                        ) : isMobile || true ? (
                          <a
                            href={`https://commerce.coinbase.com/charges/${coinbaseChargeId}`}
                            target="_blank"
                            onClick={coinbaseChargePaymentMobile}
                            className="home--btnProceed font-bold mx-4 h-full text-center"
                          >
                            Proceed to Crypto payment
                          </a>
                        ) : (
                          <CoinbaseCommerceButton
                            chargeId={coinbaseChargeId}
                            onPaymentDetected={coinbaseChargePayment}
                            className="home--btnProceed font-bold w-full h-full text-center"
                          >
                            Proceed to Payment
                          </CoinbaseCommerceButton>
                        )}
                      </div>
                    </div>
                  </>
                )}

                <div className="flex  w-2/3 mx-auto justify-center items-center px-6 pb-4 pt-1 border-t border-solid border-slate-200 rounded-b">
                  <button
                    className="home--closeBtn background-transparent font-bold  px-6 py-4 text-sm outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                    onClick={hideModalRewardPoints}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="home--opacity fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}

      {showModalExtractNft ? (
        <>
          <div className=" justify-center mx-5 items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="home--extractModal  mx-auto ">
              {/*content*/}
              <div className="home--extractContent border-0 rounded-xl items-center shadow-lg relative flex flex-col w-full outline-none focus:outline-none">
                {/*header*/}
                <div className="flex items-start justify-between ">
                  <h3 className="home--extractText text-center ">
                    Please choose desired Wallet
                  </h3>
                </div>

                {/*body*/}
                <div className="flex items-center mx-auto justify-end p-2 border-solid border-slate-200 rounded-b">
                  <WalletChoice
                    connectionType={connectionType}
                    setConnectionType={setConnectionType}
                    closeModal={walletChosenExtractNft}
                  />
                </div>

                <div className="flex items-center w-2/3 mx-auto justify-center  border-t border-solid border-slate-400 rounded-b">
                  <div className="flex h-6 items-center justify-center gap-x-2 mt-2 mb-2">
                    <input
                      type="checkbox"
                      defaultChecked={isChecked}
                      onClick={handleCheckboxChange}
                      id="privacy-check"
                      name="privacy-check"
                      className="home--checkBox h-4 w-4 rounded "
                    />
                    <label
                      htmlFor="privacy-check"
                      className="font-light text-white text-xs  "
                    >
                      I accept{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="underline text-white font-semibold hover:text-amber-400"
                        target="_blank"
                      >
                        Terms & Conditions
                      </Link>
                    </label>
                  </div>
                </div>

                {errorWallet && (
                  <div className="flex  w-2/3 mx-auto justify-center items-center p-2">
                    <p className="text-rose-600 pb-4 text-sm text-center">
                      {errorWallet}
                    </p>
                  </div>
                )}

                <div className="flex  w-2/3 mx-auto justify-center items-center pt-2 ">
                  <button
                    disabled={!(isActive && isChecked && extractEnabled)}
                    className="btnDigiMem font-bold py-5 text-sm outline-none focus:outline-none mb-1 ease-linear transition-all duration-150 w-full justify-center items-center text-center"
                    onClick={extractNftFunction}
                  >
                    {/* {extractEnabled ? (
                      <>
                      Get Digital Membership
                      </>
                    ) : (
                      <div className="mx-auto flex w-full justify-center items-center text-center">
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
                      </div>
                    )} */}

                    {!extractEnabled ? (
                      <>Coming soon ...</>
                    ) : (
                      <div className="mx-auto flex w-full justify-center items-center text-center ">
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
                      </div>
                    )}
                  </button>
                </div>
                <div className="flex items-center w-2/3 mx-auto justify-center  mt-4">
                  <button
                    className="home--closeBtn "
                    onClick={hideModalExtractNft}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>

            {/*      				
              {errorWallet && (
                <div className="flex items-center w-2/3 mx-auto justify-center items-center p-2">
                    <p className="text-rose-600 pb-4 text-sm text-center">{errorWallet}</p>                    
						    </div>
                  )}
       
						<div className="flex items-center w-2/3 mx-auto justify-center items-center p-2 border-t border-solid border-slate-200 rounded-b">
							<button
              disabled={!(isActive && isChecked)}
							className="btn font-bold py-5 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
							onClick={extractNftFunction}>
								Extract NFT
							</button>
						</div>
            <div className="flex items-center w-2/3 mx-auto justify-center items-center p-1 pb-3 rounded-b">
              <button
                className="btn2 background-transparent font-bold  px-6 py-5 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                onClick={hideModalExtractNft}>
                  Close
              </button>
            </div> */}
          </div>
          <div className="home--opacity "></div>
        </>
      ) : null}
      {showModalPlatformAccess && !showModalPhone && (
        <InfoModal
          closeModal={hideModalPlatformAccess}
          message="Your membership and contracted benefits will be available before October, 31st."
        />
      )}
      <div className="float ">
        {/* <a href="https://api.whatsapp.com/send?phone=+17869404642" className="floatWA dm" target="_blank">
      <Image
        src={waLogo}
        width={30}
        height={30}
        className="my-float"
        alt="Logo Vacabee"
      />
    </a> */}
        <a href="https://wa.me/17869404642" className="floatWA" target="_blank">
          <Image
            src={waLogo}
            width={30}
            height={30}
            className="my-float"
            alt="Logo Vacabee"
          />
        </a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlLang="en"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 800 800"
        >
          <defs>
            <path
              id="textcircle"
              d="M250,400
                       a100,100 0 0,1 0,-300a150,150 0 0,1 0,300Z"
              transform="rotate(12,250,250)"
            />
          </defs>
          <g className="textcircle">
            <text textLength="940">
              <textPath
                xlinkHref="#textcircle"
                aria-label="CSS & SVG are awesome"
                textLength="940"
              >
                VIP Travel Concierge |&#160;
              </textPath>
            </text>
          </g>
        </svg>
      </div>
    </>
  );
}
