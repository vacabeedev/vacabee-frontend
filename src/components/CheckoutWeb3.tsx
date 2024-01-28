"use client";

import Image from "next/image";
import tierStandard from "../public/images/vacabee-nft-standard.png";
import tierPremium from "../public/images/vacabee-nft-premium.png";
import tierFirst from "../public/images/vacabee-nft-first.png";
import "../styles/pages/_checkout.scss";

import { useEffect, useMemo, useState } from "react";
import { Button, Text } from "@chakra-ui/react";
//import { IWeb3Context, useWeb3Context } from "../app/web3-stuff/context/Web3Context";
//import useSignMessage from '../app/web3-stuff/hooks/signMessage';
import useSignMessage from "../app/web3-stuff/hooks/web3react/signMessageWeb3React";
import useMint from "../app/web3-stuff/hooks/web3react/useMintWeb3React";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  getAxiosConfig,
  getTierPrices,
  getTokenLocalStorage,
} from "@/util/auth";
import { useWeb3React } from "@web3-react/core";
import { CoinbaseCommerceButton } from "@iofate/react-coinbase-commerce";
import { getCoinbaseChargeCodeMembership } from "@/app/web3-stuff/hooks/getCoinbaseCharge";
import { Loading } from "./Loading";
import { priceGhlOpportunity } from "@/util/ghl";
import Link from "next/link";

import { isMobile } from "react-device-detect";

let priceCalculated = false;

export const CheckoutWeb3 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const type = objectIn.obj1.type;
  const referralId = objectIn.obj1.referralId; //TODO:
  const discountCodeIn = objectIn.obj1.discountCode;

  const chainIdNetwork = process.env.NEXT_PUBLIC_CHAIN_ID;

  const { isActive, account, chainId } = useWeb3React();

  const router = useRouter();

  const [tier1price, setTier1price] = useState("670");
  const [tier2price, setTier2price] = useState("990");
  const [tier3price, setTier3price] = useState("1990");

  const [tiersLoaded, setTiersLoaded] = useState(false);

  const { getSignature, loading } = useSignMessage();
  const {
    mint,
    mintLoading,
    calculateFinalPriceForDisplay,
    erc20ContractDai,
    erc20ContractUsdt,
    erc721Contract,
  } = useMint(tier);

  const [chosenToken, setChosenToken] = useState("dai");

  if (!priceCalculated) {
    try {
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data) => {
          setValueWithCurrency(data + " DAI");
          priceCalculated = true;
        });
      }
    } catch {}
  }

  const correctNetwork = useMemo(() => {
    return chainId == chainIdNetwork;
  }, [chainId, chainIdNetwork]);

  // const handleSubmit = async (e: any) => {
  //   e.preventDefault();
  //   const email = await getTokenEmailOnBackend();
  //   if (email.trim() === "") return;
  //   await getSignature(email);
  // };

  const handleMint = async (e: any) => {
    e.preventDefault();

    if (!isActive) return;
    if ((await mint(chosenToken)) != 1) {
    } else {
      router.push("/home");
    }
  };

  const [valueWithCurrency, setValueWithCurrency] = useState("");

  const daiClick = async (e: any) => {
    e.preventDefault();
    setChosenToken("dai");
    try {
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data) => {
          setValueWithCurrency(data + " DAI");
        });
      }
    } catch {}
  };

  const usdtClick = async (e: any) => {
    e.preventDefault();

    setChosenToken("usdt");
    try {
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data) => {
          setValueWithCurrency(data + " USDT");
        });
      }
    } catch {}
  };

  async function applyDiscountCode(discountCode: string, currency: string) {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-discounted-membership-prices`,
      {
        discountCode,
        currency,
      },
      getAxiosConfig(15000)
    );

    const { prices } = response.data;

    return prices;
  }

  const [showModalCoinbase, setShowModalCoinbase] = useState(false);
  const hideModalCoinbase = () => {
    setShowModalCoinbase(false);
    setShowCoinbaseButton(false);
  };
  const showShowModalCoinbase = async () => {
    try {
      // const chargeCode = await getCoinbaseChargeCodeMembership(tier, type, discountCode, "ETH");
      const chargeCode = await getCoinbaseChargeCodeMembership(
        tier,
        type,
        discountCode,
        "USD"
      );
      setCoinbaseChargeId(chargeCode);
      setShowCoinbaseButton(true);
      setShowModalCoinbase(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(err.response?.data?.errors[0]);
      } else {
        setError("Unknown error occured.");
      }
    }
  };
  const checkStatus = () => {
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${tier}`
    );
  };

  const [showCoinbaseButton, setShowCoinbaseButton] = useState(false);
  const [coinbaseChargeId, setCoinbaseChargeId] = useState("");

  const coinbaseChargeSuccess = (messageData: any) => {
    console.log("Coinbase success " + messageData);
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${tier}`
    );
  };
  const coinbaseChargeFailed = (messageData: any) => {
    console.log("Coinbase failed " + messageData);
    setError(messageData);
    setLoadingCoinbase(false);
  };
  const coinbaseChargePayment = (messageData: any) => {
    console.log("Coinbase payment " + messageData);
    router.push(
      `/checkout-coinbase-loading?coinbaseIntentId=${coinbaseChargeId}&tier=${tier}`
    );
  };

  const [showDiscountCode, setShowDiscountCode] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [status, setStatus] = useState("");
  const [errorDc, setErrorDc] = useState("");
  const [showClearCode, setShowClearCode] = useState(false);

  function handleDiscountCodeChange(event: any) {
    setDiscountCode(event.target.value);
  }

  async function clearDiscountCode(event: any) {
    event.preventDefault();
    setShowClearCode(false);
    setTiersLoaded(false);
    setStatus("");
    setErrorDc("");
    setDiscountCode("");
    // const tierPrices = await getTierPrices(type, "ETH");
    const tierPrices = await getTierPrices(type, "USD");

    if (!(tierPrices && tierPrices.length <= 3)) {
      return;
    }

    setTier1price(tierPrices[0]);
    setTier2price(tierPrices[1]);
    setTier3price(tierPrices[2]);
    setTiersLoaded(true);
  }

  const PRODUCT_CATEGORY = "Vacabee Membership";

  async function checkDiscountCode(e: any) {
    e.preventDefault();
    setErrorDc("");

    try {
      setTiersLoaded(false);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
        {
          discountCode,
          productCategory: PRODUCT_CATEGORY,
          // currency: "ETH",
          currency: "USD",
        },
        getAxiosConfig(15000)
      );

      const { description } = response.data;

      let tierPrices: Array<number> | null = null;
      // tierPrices = await applyDiscountCode(discountCode, "ETH");
      tierPrices = await applyDiscountCode(discountCode, "USD");
      
      if (!(tierPrices && tierPrices.length <= 3)) {
        return;
      }

      let formattedPrices = tierPrices.map((price) => {
        return price
          ? price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          : price;
      });

      setTier1price(formattedPrices[0] as string);
      setTier2price(formattedPrices[1] as string);
      setTier3price(formattedPrices[2] as string);

      setTiersLoaded(true);

      setStatus(`${description}`);
      setShowClearCode(true);
    } catch {
      setErrorDc("The code is not active.");
      setStatus("");
    }
    setTiersLoaded(true);
  }

  useEffect(() => {
    const getTierPricesTemp = async () => {
      if(type == 'MEMBERSHIP'){
        setShowDiscountCode(true);
      }

      let tierPrices: Array<number> | null = null;
      if (discountCodeIn && type == 'MEMBERSHIP') {        
        try {
          setErrorDc("");
          setTiersLoaded(false);

          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/check-discount-code`,
            {
              discountCode:discountCodeIn,
              productCategory: PRODUCT_CATEGORY,
              // currency: "ETH",
              currency: "USD",
            },
            getAxiosConfig(15000)
          );

          const { description } = response.data;

          // tierPrices = await applyDiscountCode(discountCodeIn, "ETH");
          tierPrices = await applyDiscountCode(discountCodeIn, "USD");
          
          if (!(tierPrices && tierPrices.length <= 3)) {
            return;
          }

          let formattedPrices = tierPrices.map((price) => {
            return price
              ? price.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : price;
          });

          setTier1price(formattedPrices[0] as string);
          setTier2price(formattedPrices[1] as string);
          setTier3price(formattedPrices[2] as string);

          setTiersLoaded(true);

          setDiscountCode(discountCodeIn);
          setStatus(`${description}`);
          setShowClearCode(true);
        } catch {
          setErrorDc("The code is not active.");
          setStatus("");
        }
      } else {
        // tierPrices = await getTierPrices(type, "ETH");
        tierPrices = await getTierPrices(type, "USD");
      }

      if (!(tierPrices && tierPrices.length <= 3)) {
        return;
      }

      let formattedPrices = tierPrices.map((price) => {
        return price
          ? price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          : price;
      });

      setTier1price(formattedPrices[0] as string);
      setTier2price(formattedPrices[1] as string);
      setTier3price(formattedPrices[2] as string);

      setTiersLoaded(true);

      try {
        // todo: cemu ovo sluzi i koji price treba uzeti u obzir?
        await priceGhlOpportunity(
          tierPrices[tier == "0" ? 0 : tier == "1" ? 1 : 2]
        );
      } catch {}
    };
    getTierPricesTemp();
  }, []);

  const [loadingCoinbase, setLoadingCoinbase] = useState(false);
  const [error, setError] = useState("");

  if (loadingCoinbase) {
    return <Loading />;
  }

  return (
    <>
      <div className="checkout ">
      <div className="checkout--titles ">
        <div className="checkout--title">
          <h1>
            Crypto Payment Options
          </h1>
        </div>
      </div>
      <div className="checkout--tiersBox">
        
        <div className={tier==0 ? "checkout--tier0 checkout--tierActive" : "checkout--tier0"}>
          <div className="checkout--tierName flex items-center justify-start content-center">
            <button className="checkout--tier0btn">Standard Boarding Pass</button>
            <div className="checkout--tierImg">
            <Image
              className="mx-auto "
              src={tierStandard}
              width={123}
              height={68}
              alt="Standard Membership Vacabee"
            />
            </div>
          </div>
          <div className="checkout--tierPrice">
            <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier1price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>
        <div className={tier==1 ? "checkout--tier1 checkout--tierActive" : "checkout--tier1"}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier1btn">Premium Boarding Pass</button>
            <div className="checkout--tierImg">
            <Image
              className="mx-auto "
              src={tierPremium}
              width={123}
              height={68}
              alt="Premium Membership Vacabee"
            />
            </div>
          </div>
          <div className="checkout--tierPrice">
          <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>{tier2price} USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>
        <div className={tier==3 ? "checkout--tier2 checkout--tierActive" : "checkout--tier2"}>
          <div className="checkout--tierName flex items-center justify-start content-center">
          <button className="checkout--tier2btn">Vacabee Trial</button>
          <div className="checkout--tierBadge">

            <h3 className="checkout--badge">NEW</h3>
          </div>
            <div className="checkout--tierImg">
            
            </div>
          </div>
          <div className="checkout--tierPrice">
          <h4>You are about to pay</h4>
            <h2> {tiersLoaded ? <>199 USD(T)</>  : <>Loading...</>}</h2>
            <p>+ 7$ processing fee | + 7% taxes</p>
          </div>
        </div>
        
      </div>

        {showDiscountCode &&
          <div className="py-2">
            <form>
              <div className="checkout--discountBox flex justify-center content-center items-center">
                <div className="checkout--formName  gap-2 my-2 px-2">
                  <input
                    type="text"
                    placeholder="Promo Code"
                    onChange={handleDiscountCodeChange}
                    value={discountCode}
                    disabled={showClearCode}
                    required
                  />
                </div>
                <div className="checkout--formBtn  justify-center">
                  {!showClearCode ? (
                    <button type="submit" onClick={checkDiscountCode}>
                      Activate
                    </button>
                  ) : (
                    <button type="submit" onClick={clearDiscountCode}>
                      Clear Promo Code
                    </button>
                  )}
                </div>
              </div>
              {errorDc && (
                <div className="checkout--formTerms">
                  <p className="text-red-600 pb-2 text-m  text-center">{errorDc}</p>
                </div>
              )}
              {status && (
                <div className="checkout--formTerms">
                  <p
                    className="pb-2 text-m  text-center"
                    style={{ color: "#ffb800" }}
                  >
                    {status}
                  </p>
                </div>
              )}
            </form>
          </div>
        }
        <div className="checkout--paymentBox   items-center content-center   ">
          <div className="checkout--tier  ">
            {tier == 0 ? (
              <>
                <div className="checkout--btnCoinbase">
                  <a onClick={showShowModalCoinbase}>Pay using Crypto</a>
                </div>
                <div className=" flex justify-center">
                  <Link
                    href={`/checkout-fiat?tier=${tier}&type=${type}&discountCode=${discountCode}`}
                    className="checkout--payFiat text-center hover:text-amber-400"
                  >
                    or Pay using Fiat
                  </Link>
                </div>
                {error && (
                  <div className="pt-2 text-center text-rose-600">{error}</div>
                )}
              </>
            ) : null}

            {tier == 1 ? (
              <>
                <div className="checkout--btnCoinbase">
                  <a onClick={showShowModalCoinbase}>Pay using Crypto</a>
                </div>
                <div className="flex justify-center">
                  <Link
                    href={`/checkout-fiat?tier=${tier}&type=${type}`}
                    className="checkout--payFiat underline text-center hover:text-amber-400"
                  >
                    or Pay using Fiat
                  </Link>
                </div>
                {error && (
                  <div className="pt-2 text-center text-rose-600">{error}</div>
                )}
              </>
            ) : null}

            {tier == 2 ? (
              <>
                <div className="checkout--btnCoinbase">
                  <a onClick={showShowModalCoinbase}>Pay using Crypto</a>
                </div>
                <div className=" flex justify-center w-full">
                  <Link
                    href={`/checkout-fiat?tier=${tier}&type=${type}`}
                    className="checkout--payFiat "
                  >
                    or Pay using Fiat
                  </Link>
                </div>
                {error && (
                  <div className="pt-2 text-center text-rose-600">{error}</div>
                )}
              </>
            ) : null}
          </div>
         
        </div>
      </div>
      {showModalCoinbase ? (
        <>
          <div className="modalWeb3">
            <div className="modalWeb3--content">
              {/*content*/}
              <div className="modalWeb3--header border-0 rounded-3xl items-center relative flex flex-col w-full outline-none focus:outline-none">
                {/*header*/}
                <div className="flex w-auto">
                  <div className="coinbaseWrapper flex  mx-auto justify-center items-center w-full px-1 pb-2 pt-4">
                    {isMobile ? (
                      <a
                        href={`https://commerce.coinbase.com/charges/${coinbaseChargeId}`}
                        target="_blank"
                        onClick={checkStatus}
                        className="checkout--btnProceed  "
                      >
                        Proceed to Crypto payment
                      </a>
                    ) : (
                      <CoinbaseCommerceButton
                        chargeId={coinbaseChargeId}
                        onChargeSuccess={coinbaseChargeSuccess}
                        onChargeFailure={coinbaseChargeFailed}
                        onPaymentDetected={coinbaseChargePayment}
                        className="checkout--btnProceed "
                      >
                        Proceed to Crypto payment
                      </CoinbaseCommerceButton>
                    )}
                  </div>
                </div>

                <div className="flex items-center  mx-auto justify-cente">
                  <button
                    className="modalWeb3--closeBtn"
                    onClick={hideModalCoinbase}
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
